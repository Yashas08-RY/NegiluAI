from pathlib import Path
import joblib
import pandas as pd
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / "data" / "karnataka_mandi_final_features.csv"
MODELS_DIR = BASE_DIR / "models"

app = FastAPI(
    title="NegiluAI ML Service",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:8000", "http://localhost:8000",
                   "http://127.0.0.1:5173", "http://localhost:5173"],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

df = pd.read_csv(DATA_PATH)

df["Date"] = pd.to_datetime(
    df["Date"],
    dayfirst=True,
    errors="coerce"
)

df = df.dropna(subset=["Date"]).copy()

horizons = [1, 7, 14, 30]

models = {}
preprocessors = {}

for h in horizons:
    models[h] = joblib.load(MODELS_DIR / f"model_{h}d.pkl")
    preprocessors[h] = joblib.load(MODELS_DIR / f"preprocessor_{h}d.pkl")


class PredictionRequest(BaseModel):
    commodity: str = Field(min_length=2, max_length=100)
    district: str = Field(min_length=2, max_length=100)


class InsightsForecastRequest(BaseModel):
    crop: str
    unit: str
    current_market_price: Optional[float] = None
    weekly_prices: List[Dict[str, Any]]
    weekly_demand: List[Dict[str, Any]]


class PriceOutlookItem(BaseModel):
    period: str
    horizon_days: int
    expected_price: float
    change_percent: Optional[float] = None
    unit: str


class DemandOutlookItem(BaseModel):
    period: str
    horizon_days: int
    expected_volume: float
    change_percent: Optional[float] = None
    unit: str


class ModelInfo(BaseModel):
    name: str
    version: str
    trained: bool


class InsightsForecastResponse(BaseModel):
    status: str  # "available", "baseline", or "insufficient_data"
    model: Optional[ModelInfo] = None
    price_outlook: List[PriceOutlookItem]
    demand_outlook: List[DemandOutlookItem]
    disclaimer: str


@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "NegiluAI ML Service"
    }


@app.get("/model-info")
def model_info():
    return {
        "model_type": "XGBoost",
        "horizons": ["1 day", "7 days", "14 days", "30 days"],
        "status": "trained"
    }


@app.get("/crops")
def list_crops():
    """Return all unique commodities available in the Karnataka mandi dataset."""
    # Get unique commodities with their most recent district
    latest = (
        df.sort_values("Date")
        .groupby("Commodity")
        .last()
        .reset_index()[["Commodity", "District", "Modal Price / Kg"]]
    )
    crops = [
        {
            "commodity": row["Commodity"],
            "district": row["District"],
            "last_price": round(float(row["Modal Price / Kg"]), 2),
        }
        for _, row in latest.iterrows()
    ]
    return {
        "count": len(crops),
        "crops": crops,
    }


@app.get("/crops/predictions")
def all_crop_predictions():
    """
    Return ML price predictions for every commodity in the dataset using
    the most-recent mandi record as the feature vector.
    This powers the Market Insights page — only ML-predicted crops are shown.
    """
    results = []
    all_commodities = df["Commodity"].unique()

    for commodity in all_commodities:
        commodity_data = df[df["Commodity"] == commodity].sort_values("Date")
        if commodity_data.empty:
            continue

        latest = commodity_data.iloc[-1]

        input_data = {
            "District": latest["District"],
            "Commodity": latest["Commodity"],
            "Arrival Quantity": latest["Arrival Quantity"],
            "Year": latest["Year"],
            "Month": latest["Month"],
            "Day": latest["Day"],
            "Day_of_Week": latest["Day_of_Week"],
            "Previous_Price": latest["Previous_Price"],
            "Price_Change": latest["Price_Change"],
            "Price_Change_%": latest["Price_Change_%"],
            "7_Day_Avg_Price": latest["7_Day_Avg_Price"],
            "30_Day_Avg_Price": latest["30_Day_Avg_Price"],
        }
        input_df = pd.DataFrame([input_data])

        forecast = {}
        try:
            for h in horizons:
                transformed = preprocessors[h].transform(input_df)
                prediction = models[h].predict(transformed)[0]
                forecast[h] = round(float(prediction), 2)
        except Exception:
            continue  # skip commodity if model fails

        current_price = round(float(latest["Modal Price / Kg"]), 2)
        tomorrow_price = forecast.get(1, current_price)
        change_percent = round(
            ((tomorrow_price - current_price) / current_price) * 100, 2
        ) if current_price else 0.0

        # Build monthly price trend using APMC historical data + ML forecast
        month_names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        monthly_stats = commodity_data.groupby("Month")["Modal Price / Kg"].mean().to_dict()
        p12 = [monthly_stats.get(m) for m in range(1, 13)]
        s = pd.Series(p12).interpolate(limit_direction="both").fillna(current_price)

        current_month_num = int(latest["Month"]) if "Month" in latest and pd.notna(latest["Month"]) else 11
        next_month_idx = current_month_num % 12

        historical_prices = []
        for i, m_name in enumerate(month_names):
            val = round(float(s.iloc[i]), 2)
            is_forecast = False
            if i == next_month_idx and forecast.get(30) is not None:
                val = round(float(forecast[30]), 2)
                is_forecast = True
            elif i == (current_month_num - 1) and forecast.get(1) is not None:
                val = round(float(forecast[1]), 2)
                is_forecast = True

            historical_prices.append({
                "month": m_name,
                "price": val,
                "is_forecast": is_forecast,
            })

        results.append({
            "commodity": latest["Commodity"],
            "district": latest["District"],
            "last_available_date": latest["Date"].strftime("%Y-%m-%d"),
            "current_price": current_price,
            "unit": "INR per kg",
            "forecast": {
                "tomorrow": forecast.get(1),
                "next_week": forecast.get(7),
                "fortnight": forecast.get(14),
                "next_month": forecast.get(30),
            },
            "expected_price": tomorrow_price,
            "expected_change_percent": change_percent,
            "historical_prices": historical_prices,
        })

    return {
        "count": len(results),
        "model_type": "XGBoost",
        "items": results,
    }


@app.post("/predict/price")
def predict_price(data: PredictionRequest):
    commodity_data = df[
        (df["Commodity"].str.lower() == data.commodity.lower()) &
        (df["District"].str.lower() == data.district.lower())
    ].copy()

    if commodity_data.empty:
        raise HTTPException(
            status_code=404,
            detail="No mandi data found for this commodity and district."
        )

    commodity_data = commodity_data.sort_values("Date")

    latest = commodity_data.iloc[-1]

    input_data = {
        "District": latest["District"],
        "Commodity": latest["Commodity"],
        "Arrival Quantity": latest["Arrival Quantity"],
        "Year": latest["Year"],
        "Month": latest["Month"],
        "Day": latest["Day"],
        "Day_of_Week": latest["Day_of_Week"],
        "Previous_Price": latest["Previous_Price"],
        "Price_Change": latest["Price_Change"],
        "Price_Change_%": latest["Price_Change_%"],
        "7_Day_Avg_Price": latest["7_Day_Avg_Price"],
        "30_Day_Avg_Price": latest["30_Day_Avg_Price"]
    }

    input_df = pd.DataFrame([input_data])

    forecast = {}

    for h in horizons:
        transformed = preprocessors[h].transform(input_df)
        prediction = models[h].predict(transformed)[0]
        forecast[h] = round(float(prediction), 2)

    month_order = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
   ]

    monthly = (
    commodity_data
    .assign(Month_Name=commodity_data["Date"].dt.strftime("%b"))
    .groupby("Month_Name")["Modal Price / Kg"]
    .mean()
    .reindex(month_order)
    .dropna()
    .round(2)
    .to_dict()
    )

    return {
        "commodity": latest["Commodity"],
        "district": latest["District"],
        "last_available_date": latest["Date"].strftime("%Y-%m-%d"),
        "current_price": round(float(latest["Modal Price / Kg"]), 2),
        "unit": "INR per kg",
        "forecast": {
            "tomorrow": forecast[1],
            "next_week": forecast[7],
            "fortnight": forecast[14],
            "next_month": forecast[30]
        },
        "monthly_trend": monthly
    }


@app.post("/insights/forecast", response_model=InsightsForecastResponse)
def forecast_market_insights(request: InsightsForecastRequest):
    """
    ML service endpoint for market insights forecasting.
    Expects payload with crop, unit, current_market_price, weekly_prices, weekly_demand.
    Returns forecast in the format expected by the Django backend.
    """
    # Extract the latest price from weekly_prices if current_market_price not provided
    latest_price = request.current_market_price
    if latest_price is None and request.weekly_prices:
        # Get the most recent non-None price
        for week_data in reversed(request.weekly_prices):
            if week_data.get("price") is not None:
                latest_price = week_data["price"]
                break

    # If we still don't have a price, we can't make a meaningful prediction
    if latest_price is None:
        raise HTTPException(
            status_code=400,
            detail="No market price data available for forecasting"
        )

    # Prepare input data for the models
    # We need to create a feature vector similar to what the models were trained on
    # Since we don't have the full feature engineering pipeline here, we'll use a simplified approach
    # In a production system, we would want to reuse the exact same preprocessing

    # For now, we'll create a basic input with the current price and some defaults
    # This is a simplified version - in reality, we'd need to match the training features exactly
    input_data = {
        # These would normally come from the feature engineering process
        # For demonstration, we're using placeholder values
        "District": "Unknown",  # This would need to come from the request or context
        "Commodity": request.crop,
        "Arrival Quantity": 100,  # Placeholder - ideally from request.context
        "Year": 2024,  # Placeholder
        "Month": 6,    # Placeholder
        "Day": 15,     # Placeholder
        "Day_of_Week": 3,  # Placeholder (0=Monday, 6=Sunday)
        "Previous_Price": latest_price,
        "Price_Change": 0.0,  # Placeholder
        "Price_Change_%": 0.0,  # Placeholder
        "7_Day_Avg_Price": latest_price,  # Placeholder
        "30_Day_Avg_Price": latest_price   # Placeholder
    }

    input_df = pd.DataFrame([input_data])

    # Generate price predictions for each horizon
    price_outlook = []
    baseline_price = latest_price  # Use latest price as baseline for change calculation

    for h in horizons:
        try:
            transformed = preprocessors[h].transform(input_df)
            prediction = models[h].predict(transformed)[0]
            predicted_price = round(float(prediction), 2)

            # Calculate percent change from baseline
            if baseline_price and baseline_price != 0:
                change_percent = round(((predicted_price - baseline_price) / baseline_price) * 100, 2)
            else:
                change_percent = 0.0

            period_label = {1: "tomorrow", 7: "next_week", 14: "fortnight", 30: "next_month"}[h]

            price_outlook.append(PriceOutlookItem(
                period=period_label,
                horizon_days=h,
                expected_price=predicted_price,
                change_percent=change_percent,
                unit="INR per kg"
            ))
        except Exception as e:
            # If prediction fails for a horizon, skip it or use fallback
            continue

    # For demand outlook, we'll provide a simple placeholder based on recent demand trends
    # In a real system, you would have separate demand forecasting models
    demand_outlook = []
    if request.weekly_demand:
        # Calculate average recent demand
        recent_volumes = [week.get("volume", 0) for week in request.weekly_demand if week.get("volume") is not None]
        if recent_volumes:
            avg_demand = sum(recent_volumes) / len(recent_volumes)
            # Simple trend: assume demand stays similar to recent average
            for h in horizons:
                period_label = {1: "tomorrow", 7: "next_week", 14: "fortnight", 30: "next_month"}[h]
                demand_outlook.append(DemandOutlookItem(
                    period=period_label,
                    horizon_days=h,
                    expected_volume=round(avg_demand, 2),
                    change_percent=0.0,  # Assume no change for simplicity
                    unit=request.unit
                ))

    # Determine status based on whether we got predictions
    status = "available" if price_outlook else "insufficient_data"

    return InsightsForecastResponse(
        status=status,
        model=ModelInfo(
            name="XGBoost",
            version="1.0.0",
            trained=True
        ),
        price_outlook=price_outlook,
        demand_outlook=demand_outlook,
        disclaimer="Price forecasts are based on historical mandi data and XGBoost models. Demand forecasts are simplified placeholders."
    )