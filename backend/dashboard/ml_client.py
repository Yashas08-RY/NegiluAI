"""Small server-to-server client for automatic market insights forecasting."""

import logging
import math

import requests
from django.conf import settings


logger = logging.getLogger(__name__)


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
