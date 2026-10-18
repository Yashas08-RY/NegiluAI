"""Small server-to-server client for automatic market insights forecasting."""

import logging
import math

import requests
from django.conf import settings


logger = logging.getLogger(__name__)

# Commodity → marketplace category mapping for display
_COMMODITY_CATEGORY_MAP = {
    "onion": "Vegetables",
    "cabbage": "Vegetables",
    "capsicum": "Vegetables",
    "cauliflower": "Vegetables",
    "ginger(green)": "Spices",
    "green chilli": "Vegetables",
    "potato": "Vegetables",
    "sweet potato": "Vegetables",
    "tomato": "Vegetables",
    "beetroot": "Vegetables",
    "bhindi(ladies finger)": "Vegetables",
    "brinjal": "Vegetables",
    "carrot": "Vegetables",
    "cucumbar(kheera)": "Vegetables",
    "drumstick": "Vegetables",
    "raddish": "Vegetables",
    "alsandikai": "Vegetables",
    "ashgourd": "Vegetables",
    "banana - green": "Fruits",
    "bitter gourd": "Vegetables",
    "bottle gourd": "Vegetables",
    "chapparad avare": "Grains",
    "garlic": "Spices",
    "green avare(w)": "Vegetables",
    "knool khol": "Vegetables",
    "ladies finger": "Vegetables",
    "peas wet": "Vegetables",
    "ridgeguard(tori)": "Vegetables",
    "seemebadnekai": "Vegetables",
    "snakeguard": "Vegetables",
    "arecanut": "Plantation",
    "coconut": "Plantation",
    "maize": "Grains",
    "ragi": "Grains",
    "groundnut": "Oilseeds",
    "sunflower": "Oilseeds",
    "cotton": "Others",
    "paddy": "Grains",
    "wheat": "Grains",
    "jowar": "Grains",
    "bajra": "Grains",
    "turmeric": "Spices",
    "coriander": "Spices",
    "chilli": "Spices",
    "black pepper": "Spices",
    "coffee": "Plantation",
    "cardamom": "Spices",
    "ginger": "Spices",
}


def _commodity_category(commodity_name: str) -> str:
    """Return display category for a mandi commodity name."""
    return _COMMODITY_CATEGORY_MAP.get(commodity_name.lower().strip(), "Others")


def _number(value, *, nonnegative=False):
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):
        return False
    return not nonnegative or value >= 0


def _forecast_points(values, *, field):
    points = []
    for item in values:
        if not isinstance(item, dict) or not isinstance(item.get("period"), str):
            continue
        if not isinstance(item.get("unit"), str):
            continue
        if not _number(item.get(field), nonnegative=True):
            continue
        change = item.get("change_percent")
        if change is not None and not _number(change):
            change = None
        points.append({
            "period": item["period"],
            "horizon_days": item.get("horizon_days"),
            field: item[field],
            "change_percent": change,
            "unit": item["unit"],
        })
    return points


def forecast_market_insights(payload):
    """Return a validated ML-service forecast response, or ``None`` if unavailable."""
    base_url = settings.ML_SERVICE_URL.rstrip("/")
    try:
        response = requests.post(
            f"{base_url}/insights/forecast",
            json=payload,
            timeout=settings.ML_SERVICE_TIMEOUT_SECONDS,
        )
        response.raise_for_status()
        result = response.json()
    except (requests.RequestException, ValueError) as error:
        logger.info("Market forecast service unavailable: %s", error.__class__.__name__)
        return None

    if (
        not isinstance(result, dict)
        or result.get("status") not in {"available", "baseline", "insufficient_data"}
        or not isinstance(result.get("price_outlook"), list)
        or not isinstance(result.get("demand_outlook"), list)
    ):
        logger.warning("Market forecast service returned an invalid response shape")
        return None
    price_outlook = _forecast_points(result["price_outlook"], field="expected_price")
    demand_outlook = _forecast_points(result["demand_outlook"], field="expected_volume")
    model = result.get("model")
    if not isinstance(model, dict) or not all(isinstance(model.get(key), str) for key in ("name", "version")):
        model = None
    else:
        model = {"name": model["name"], "version": model["version"], "trained": bool(model.get("trained", False))}
    has_forecast = bool(price_outlook or demand_outlook)
    return {
        "status": result["status"] if result["status"] in {"available", "baseline"} and has_forecast else "insufficient_data",
        "model": model if has_forecast else None,
        "price_outlook": price_outlook,
        "demand_outlook": demand_outlook,
        "disclaimer": result.get("disclaimer") if isinstance(result.get("disclaimer"), str) else "Forecast details are unavailable.",
    }


def fetch_ml_crop_predictions():
    """
    Fetch ML price predictions for all crops in the Karnataka mandi dataset.

    Returns a list of dicts, each with:
      commodity, district, current_price, expected_price, expected_change_percent,
      unit, last_available_date, forecast (1d/7d/14d/30d), category.

    Returns None if the ML service is unreachable.
    """
    base_url = settings.ML_SERVICE_URL.rstrip("/")
    try:
        response = requests.get(
            f"{base_url}/crops/predictions",
            timeout=getattr(settings, "ML_SERVICE_TIMEOUT_SECONDS", 10),
        )
        response.raise_for_status()
        data = response.json()
    except (requests.RequestException, ValueError) as error:
        logger.info("ML crop predictions unavailable: %s", error.__class__.__name__)
        return None

    if not isinstance(data, dict) or not isinstance(data.get("items"), list):
        logger.warning("ML crops/predictions returned an unexpected shape")
        return None

    items = []
    for item in data["items"]:
        if not isinstance(item, dict):
            continue
        commodity = item.get("commodity", "")
        if not commodity:
            continue
        current_price = item.get("current_price")
        expected_price = item.get("expected_price")
        change_percent = item.get("expected_change_percent")
        forecast = item.get("forecast", {})
        items.append({
            "commodity": commodity,
            "district": item.get("district", "Karnataka"),
            "current_price": round(float(current_price), 2) if current_price is not None else None,
            "expected_price": round(float(expected_price), 2) if expected_price is not None else None,
            "expected_change_percent": round(float(change_percent), 2) if change_percent is not None else None,
            "unit": "kg",
            "last_available_date": item.get("last_available_date"),
            "forecast": forecast,
            "category": _commodity_category(commodity),
        })
    return items
