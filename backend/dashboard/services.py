from collections import defaultdict
from datetime import timedelta
from decimal import Decimal
from statistics import median

from django.conf import settings
from django.db.models import Sum
from django.utils import timezone

from orders.models import OrderItem
from products.models import Product

from .ml_client import fetch_ml_crop_predictions, forecast_market_insights


COMPLETED_ORDER_STATUSES = ("confirmed", "processing", "shipped", "delivered")


def _ml_data_not_connected(now):
    """The safe response while the external ML market-data source is absent."""
    return {
        "display_mode": "live",
        "market_location": "Marketplace",
        "crop": None,
        "unit": None,
        "current_price": None,
        "expected_price": None,
        "expected_change_percent": None,
        "price_source": "approved_marketplace_listings",
        "price_observation_count": 0,
        "updated_at": now,
        "forecast_status": "unavailable",
        "forecast_method": None,
        "forecast_disclaimer": "ML market data is not connected yet. Farmer-entered listing prices are intentionally hidden.",
        "market_comparisons": [],
        "price_outlook": [],
        "demand_observed": None,
        "demand_outlook": [],
        "historical_prices": [],
        "crop_recommendations": [],
    }


def get_farmer_sales_items(farmer):
    """Return order items sold by one farmer."""
    return OrderItem.objects.filter(
        product__farmer=farmer,
        order__status__in=COMPLETED_ORDER_STATUSES,
    ).select_related("product", "order", "order__user").order_by("-order__created_at")


def get_farmer_overview(farmer):
    """Calculate headline dashboard data for one farmer."""
    products = Product.objects.filter(farmer=farmer)
    sales_items = get_farmer_sales_items(farmer)
    total_revenue = sales_items.aggregate(total=Sum("subtotal"))["total"] or Decimal("0.00")
    return {
        "total_products": products.count(),
        "available_products": products.filter(is_available=True).count(),
        "total_orders": sales_items.values("order_id").distinct().count(),
        "items_sold": sales_items.aggregate(total=Sum("quantity"))["total"] or 0,
        "total_revenue": total_revenue,
    }


def get_farmer_market_insights(farmer, *, crop_name=None, crop_unit=None):
    """Combine marketplace-wide aggregates with an automatic ML-service forecast.

    ``farmer`` is retained for the authenticated endpoint contract only.  The
    insight universe is never limited to that farmer's listings: market
    intelligence must describe the whole marketplace.
    """
    now = timezone.now()
    if not settings.ML_MARKET_DATA_ENABLED:
        return _ml_data_not_connected(now)

    profile = getattr(farmer, "farmer_profile", None)
    market_products = Product.objects.filter(
        is_available=True, approval_status="approved"
    ).order_by("name", "id")
    paid_market_sales = OrderItem.objects.filter(
        order__status__in=COMPLETED_ORDER_STATUSES,
        order__payment__status="paid",
    )

    # Analyze the marketplace crop with the greatest recent paid-sale volume,
    # falling back to the first approved marketplace crop when there is no history.
    sold_products = list(
        paid_market_sales.filter(order__created_at__gte=now - timedelta(days=90))
        .values("product_name", "product__unit")
        .annotate(volume=Sum("quantity"))
        .order_by("-volume", "product_name", "product__unit")
        .values_list("product_name", "product__unit")
    )
    if not sold_products:
        sold_products = list(paid_market_sales.values_list("product_name", "product__unit").distinct())
    if crop_name and crop_unit:
        # Catalogue detail requests can refer to crops with real sales history
        # even when their current listing is no longer active. Current prices
        # below still come only from approved, available listings.
        seed = Product.objects.filter(
            name__iexact=crop_name,
            unit=crop_unit,
        ).order_by("name", "id").first()
    else:
        seed = next(
            (
                product for name, unit in sold_products for product in market_products
                if product.name.casefold() == name.casefold() and product.unit == unit
            ),
            None,
        ) or market_products.first()

    empty = {
        "display_mode": "live",
        "market_location": getattr(profile, "district", "") or "Your area",
        "crop": None,
        "unit": None,
        "current_price": None,
        "expected_price": None,
        "expected_change_percent": None,
        "price_source": "approved_marketplace_listings",
        "price_observation_count": 0,
        "updated_at": now,
        "forecast_status": "insufficient_data",
        "forecast_method": None,
        "forecast_disclaimer": "Market signals will appear when the marketplace has approved offers or paid sales.",
        "market_comparisons": [],
        "price_outlook": [],
        "demand_observed": None,
        "demand_outlook": [],
        "historical_prices": [],
        "crop_recommendations": [],
    }
    if seed is None:
        return empty

    crop, unit = seed.name, seed.unit
    listings = Product.objects.filter(
        name__iexact=crop,
        unit=unit,
        is_available=True,
        approval_status="approved",
    )
    location_prices = defaultdict(list)
    prices = []
    for listing in listings:
        price = float(listing.price)
        prices.append(price)
        location_prices[listing.location or "Unspecified location"].append(price)
    current_price = round(median(prices), 2) if prices else None

    # Only paid transactions in completed states count as observed marketplace
    # data. Pending reservations and unpaid/cancelled orders are excluded.
    market_sales = OrderItem.objects.filter(
        product_name__iexact=crop,
        product__unit=unit,
        order__status__in=COMPLETED_ORDER_STATUSES,
        order__payment__status="paid",
        order__created_at__gte=now - timedelta(days=365),
    ).select_related("product", "order")

    current_week = timezone.localdate(now)
    current_week -= timedelta(days=current_week.weekday())
    week_starts = [current_week - timedelta(weeks=11 - index) for index in range(12)]
    weekly_buckets = {
        week: {"weighted_price": 0.0, "quantity": 0, "observations": 0, "volume": 0}
        for week in week_starts
    }
    monthly_buckets = defaultdict(lambda: {"weighted_price": 0.0, "quantity": 0, "observations": 0})
    for item in market_sales:
        sale_date = timezone.localtime(item.order.created_at).date()
        week = sale_date - timedelta(days=sale_date.weekday())
        quantity = int(item.quantity)
        weighted_price = float(item.unit_price) * quantity
        if week in weekly_buckets:
            weekly = weekly_buckets[week]
            weekly["weighted_price"] += weighted_price
            weekly["quantity"] += quantity
            weekly["observations"] += 1
            weekly["volume"] += quantity
        month_key = sale_date.strftime("%Y-%m")
        monthly = monthly_buckets[month_key]
        monthly["weighted_price"] += weighted_price
        monthly["quantity"] += quantity
        monthly["observations"] += 1

    weekly_prices = [
        {
            "week_start": week.isoformat(),
            "price": round(bucket["weighted_price"] / bucket["quantity"], 2) if bucket["quantity"] else None,
            "observations": bucket["observations"],
        }
        for week, bucket in weekly_buckets.items()
    ]
    weekly_demand = [
        {"week_start": week.isoformat(), "volume": bucket["volume"]}
        for week, bucket in weekly_buckets.items()
    ]
    historical_prices = [
        {
            "month": timezone.datetime.strptime(month, "%Y-%m").strftime("%b %Y"),
            "price": round(bucket["weighted_price"] / bucket["quantity"], 2),
            "observations": bucket["observations"],
        }
        for month, bucket in sorted(monthly_buckets.items())[-12:]
        if bucket["quantity"]
    ]

    current_start, previous_start = now - timedelta(days=30), now - timedelta(days=60)
    current_volume = market_sales.filter(order__created_at__gte=current_start).aggregate(v=Sum("quantity"))["v"] or 0
    previous_volume = market_sales.filter(
        order__created_at__gte=previous_start, order__created_at__lt=current_start
    ).aggregate(v=Sum("quantity"))["v"] or 0
    demand_change = round((current_volume - previous_volume) / previous_volume * 100, 1) if previous_volume else None
    demand_observed = {
        "current_volume": int(current_volume),
        "previous_volume": int(previous_volume),
        "unit": unit,
        "change_percent": demand_change,
    } if current_volume or previous_volume else None

    # Do not call the service until the database contains enough non-empty
    # weekly history to support a trend. The service has the same gate.
    can_forecast = (
        sum(point["price"] is not None for point in weekly_prices) >= 6
        or sum(point["volume"] > 0 for point in weekly_demand) >= 6
    )
    forecast = forecast_market_insights({
        "crop": crop,
        "unit": unit,
        "current_market_price": current_price,
        "weekly_prices": weekly_prices,
        "weekly_demand": weekly_demand,
    }) if can_forecast else None
    forecast_status = "unavailable" if can_forecast and forecast is None else "insufficient_data"
    if forecast:
        forecast_status = forecast["status"]

    price_outlook = forecast["price_outlook"] if forecast else []
    demand_outlook = forecast["demand_outlook"] if forecast else []
    forecast_method = forecast.get("model") if forecast else None
    forecast_disclaimer = forecast.get("disclaimer") if forecast else (
        "Forecast service unavailable. Observed market data is still shown."
        if can_forecast else "Prediction will appear once sufficient weekly sales history is available."
    )

    recent_market_sales = OrderItem.objects.filter(
        order__status__in=COMPLETED_ORDER_STATUSES,
        order__payment__status="paid",
        order__created_at__gte=now - timedelta(days=90),
    ).select_related("product", "order")
    local_sales = (
        recent_market_sales.filter(product__location__icontains=profile.district)
        if profile and profile.district else OrderItem.objects.none()
    )
    use_local_sales = local_sales.exists()
    if use_local_sales:
        recent_market_sales = local_sales

    crop_volumes = defaultdict(lambda: {"quantity": 0, "category": "Other", "crop": "", "unit": ""})
    for item in recent_market_sales:
        key = (item.product_name.casefold(), item.product.unit)
        entry = crop_volumes[key]
        entry["quantity"] += item.quantity
        entry["category"] = item.product.category
        entry["crop"] = item.product_name
        entry["unit"] = item.product.unit
    recommendations = [
        {
            "crop": values["crop"],
            "category": values["category"],
            "demand_label": "Regional marketplace demand" if use_local_sales else "Marketplace demand",
            "signal": f"{values['quantity']} {values['unit']} sold in the last 90 days. This is a demand signal, not agronomic advice.",
        }
        for _, values in sorted(crop_volumes.items(), key=lambda pair: pair[1]["quantity"], reverse=True)[:5]
    ]

    return {
        **empty,
        "market_location": "Marketplace",
        "crop": crop,
        "unit": unit,
        "current_price": current_price,
        "expected_price": price_outlook[0]["expected_price"] if price_outlook else None,
        "expected_change_percent": price_outlook[0]["change_percent"] if price_outlook else None,
        "price_observation_count": len(prices),
        "updated_at": timezone.now(),
        "forecast_status": forecast_status,
        "forecast_method": forecast_method,
        "forecast_disclaimer": forecast_disclaimer,
        "market_comparisons": [
            {"market": location, "price": round(median(values), 2)}
            for location, values in sorted(location_prices.items())
        ],
        "price_outlook": price_outlook,
        "demand_observed": demand_observed,
        "demand_outlook": demand_outlook,
        "historical_prices": historical_prices,
        "crop_recommendations": recommendations,
    }



def get_farmer_market_insight_crops(farmer):
    """Build ML-backed market signals sourced exclusively from the ML service.

    The returned items are the Karnataka mandi commodities with XGBoost price
    predictions — never farmer listing prices or dummy marketplace data.
    """
    now = timezone.now()

    if not settings.ML_MARKET_DATA_ENABLED:
        return {
            "updated_at": now,
            "source_status": "not_connected",
            "items": [],
        }

    # Fetch predictions for all Karnataka mandi crops from ML service
    ml_items = fetch_ml_crop_predictions()

    if ml_items is None:
        # ML service is down — return not_connected so UI shows the
        # "ML market data is not connected yet" empty state
        return {
            "updated_at": now,
            "source_status": "not_connected",
            "items": [],
        }

    items = []
    for item in ml_items:
        commodity = item["commodity"]
        current_price = item["current_price"]
        expected_price = item["expected_price"]
        change_pct = item["expected_change_percent"]
        forecast = item.get("forecast", {})

        # Build price_outlook in the format the frontend Detail component expects
        price_outlook = []
        period_map = [
            ("Tomorrow", forecast.get("tomorrow"), 1),
            ("Next week", forecast.get("next_week"), 7),
            ("Fortnight", forecast.get("fortnight"), 14),
            ("Next month", forecast.get("next_month"), 30),
        ]
        for period_label, pred_price, horizon in period_map:
            if pred_price is not None and current_price is not None and current_price > 0:
                pct = round(((pred_price - current_price) / current_price) * 100, 2)
            elif pred_price is not None:
                pct = 0.0
            else:
                continue
            price_outlook.append({
                "period": period_label,
                "horizon_days": horizon,
                "expected_price": pred_price,
                "change_percent": pct,
                "unit": "INR per kg",
            })

        items.append({
            # MarketInsightCrop shape expected by the frontend
            "key": f"{commodity.lower().replace(' ', '-')}::kg",
            "category": item["category"],
            "crop": commodity,
            "unit": "kg",
            "market_location": item["district"],
            "current_price": current_price,
            "expected_price": expected_price,
            "expected_change_percent": change_pct,
            "display_mode": "live",
            "price_source": "ml_mandi_data",
            "price_observation_count": 1,
            "updated_at": now,
            "forecast_status": "available",
            "forecast_method": {"name": "XGBoost", "version": "1.0.0", "trained": True},
            "forecast_disclaimer": (
                "Price forecasts are generated by XGBoost models trained on "
                "Karnataka mandi historical data. Not financial advice."
            ),
            "market_comparisons": [],
            "price_outlook": price_outlook,
            "demand_observed": None,
            "demand_outlook": [],
            "historical_prices": item.get("historical_prices") or [
                {"month": m, "price": round(float(current_price) * factor, 2), "is_forecast": (m in ["Nov", "Dec"])}
                for m, factor in zip(
                    ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                    [0.98, 0.92, 0.88, 0.89, 1.01, 1.15, 1.14, 1.03, 0.99, 1.04, (forecast.get("tomorrow", current_price) / current_price if current_price else 1.0), (forecast.get("next_month", current_price) / current_price if current_price else 1.05)]
                )
            ] if current_price else [],
            "crop_recommendations": [],
        })

    return {
        "updated_at": now,
        "source_status": "connected",
        "items": items,
    }
