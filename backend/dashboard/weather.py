"""Forecast-based Karnataka weather-risk feed.

This is deliberately labelled as a risk signal, not an official warning.  An
official IMD/CAP provider can replace ``_risk_level`` without changing the API
contract used by the map.
"""
from collections import Counter

import requests
from django.core.cache import cache
from django.utils import timezone


CACHE_KEY = "karnataka-weather-risk-v1"
CACHE_SECONDS = 15 * 60
OPEN_METEO_URL = "https://api.open-meteo.com/v1/forecast"

# District headquarters/representative coordinates. These are only used for
# forecast grid cells, not as exact district boundaries.
DISTRICTS = (
    ("Bagalkot", 16.1867, 75.6961), ("Ballari", 15.1394, 76.9214),
    ("Belagavi", 15.8497, 74.4977), ("Bengaluru Rural", 13.2847, 77.6070),
    ("Bengaluru Urban", 12.9716, 77.5946), ("Bidar", 17.9104, 77.5199),
    ("Chamarajanagar", 11.9261, 76.9437), ("Chikkaballapur", 13.4355, 77.7315),
    ("Chikkamagaluru", 13.3161, 75.7720), ("Chitradurga", 14.2306, 76.4005),
    ("Dakshina Kannada", 12.9141, 74.8560), ("Davanagere", 14.4644, 75.9218),
    ("Dharwad", 15.4589, 75.0078), ("Gadag", 15.4310, 75.6355),
    ("Hassan", 13.0068, 76.0996), ("Haveri", 14.7951, 75.3991),
    ("Kalaburagi", 17.3297, 76.8343), ("Kodagu", 12.4244, 75.7382),
    ("Kolar", 13.1362, 78.1291), ("Koppal", 15.3505, 76.1548),
    ("Mandya", 12.5222, 76.8958), ("Mysuru", 12.2958, 76.6394),
    ("Raichur", 16.2120, 77.3439), ("Ramanagara", 12.7223, 77.2810),
    ("Shivamogga", 13.9299, 75.5681), ("Tumakuru", 13.3409, 77.1010),
    ("Udupi", 13.3409, 74.7421), ("Uttara Kannada", 14.7937, 74.6869),
    ("Vijayanagara", 15.3350, 76.4620), ("Vijayapura", 16.8302, 75.7100),
    ("Yadgir", 16.7626, 77.1442),
)


def _risk_level(day):
    """Conservative, transparent temporary thresholds for forecast risk."""
    rain_probability = day.get("precipitation_probability_max") or 0
    precipitation = day.get("precipitation_sum") or 0
    gusts = day.get("wind_gusts_10m_max") or 0
    code = day.get("weather_code") or 0
    if code >= 95 or precipitation >= 80 or gusts >= 75:
        return "red", "Warning", "Severe forecast conditions"
    if precipitation >= 45 or gusts >= 55:
        return "orange", "Alert", "Heavy rain or strong winds forecast"
    if rain_probability >= 60 or precipitation >= 15 or gusts >= 35:
        return "yellow", "Watch", "Rain or wind may affect farm activity"
    return "green", "Normal", "No significant weather risk forecast"


def get_karnataka_weather_risks():
    cached = cache.get(CACHE_KEY)
    if cached:
        return cached

    params = {
        "latitude": ",".join(str(row[1]) for row in DISTRICTS),
        "longitude": ",".join(str(row[2]) for row in DISTRICTS),
        "current": "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
        "daily": "precipitation_probability_max,precipitation_sum,wind_gusts_10m_max,weather_code",
        "forecast_days": 1,
        "timezone": "Asia/Kolkata",
    }
    try:
        response = requests.get(OPEN_METEO_URL, params=params, timeout=8)
        response.raise_for_status()
        rows = response.json()
        rows = rows if isinstance(rows, list) else [rows]
    except (requests.RequestException, ValueError):
        return {"updated_at": timezone.now(), "source": "Open-Meteo", "available": False, "official": False, "districts": []}

    districts = []
    for (name, _lat, _lon), row in zip(DISTRICTS, rows):
        daily = row.get("daily", {}) if isinstance(row, dict) else {}
        day = {key: values[0] for key, values in daily.items() if isinstance(values, list) and values}
        current = row.get("current", {}) if isinstance(row, dict) else {}
        level, label, reason = _risk_level(day)
        districts.append({
            "name": name, "level": level, "label": label, "reason": reason,
            "temperature": current.get("temperature_2m"),
            "humidity": current.get("relative_humidity_2m"),
            "wind_kmh": current.get("wind_speed_10m"),
            "rain_probability": day.get("precipitation_probability_max"),
            "rain_mm": day.get("precipitation_sum"),
            "gust_kmh": day.get("wind_gusts_10m_max"),
        })
    payload = {
        "updated_at": timezone.now(), "source": "Open-Meteo forecast risk model",
        "available": True, "official": False, "districts": districts,
        "counts": dict(Counter(row["level"] for row in districts)),
    }
    cache.set(CACHE_KEY, payload, CACHE_SECONDS)
    return payload
