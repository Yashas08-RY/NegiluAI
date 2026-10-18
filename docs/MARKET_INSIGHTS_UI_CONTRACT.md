# Farmer Market Insights

`GET /api/dashboard/farmer/market-insights/` is available to authenticated farmer accounts. The browser sends no crop or market inputs; the endpoint derives its context from the signed-in farmer's approved products and paid marketplace orders.

`GET /api/dashboard/farmer/market-insights/crops/` supplies the live crop catalogue across the marketplace. It includes currently approved offers and crops with completed, paid marketplace sales history, even when no offer is currently active. It does not use the signed-in farmer's own listings as the crop universe.

## Data and interpretation

- `current_price` is the median of approved, available marketplace listings for the selected crop and unit. It is not an official mandi price.
- `market_comparisons` groups matching marketplace offers by their product location.
- `historical_prices` uses paid order-item sale prices from all marketplace sellers for the selected crop and unit, with monthly observation counts.
- `demand_observed` compares paid marketplace volume in the latest 30 days with the previous 30 days. `demand_outlook` contains model-service forecasts when enough weekly data exists.
- `crop_recommendations` ranks paid marketplace sales from the farmer's region when matching location data exists, otherwise from the marketplace. These are demand signals, not soil-based agronomic recommendations.
- `forecast_status` is `baseline` when the untrained trend baseline has enough history, `available` when a trained/validated model returns a forecast, `insufficient_data` when history is not enough, and `unavailable` when the service cannot be reached. Every forecast includes its model metadata and disclosure.
- Missing source data is represented with nulls and empty arrays, never fabricated values.

The response includes `display_mode: "live"`, `updated_at`, `price_source`, `price_observation_count`, `forecast_method`, and `forecast_disclaimer`. Forecast input sent from Django to FastAPI contains twelve weekly buckets derived from actual paid order items: weighted mean transaction price and sold quantity. The service returns tomorrow/7/14/30-day price outlook and tomorrow/7-day demand outlook only when at least six weekly observations exist for the relevant series. It does not return confidence because the baseline is not calibrated. Results are recomputed from current records rather than stored in a duplicate prediction table.

The sample fixture in `frontend/src/mocks/marketInsights.ts` is available only through the explicit `?preview=1` design-preview URL and is not a runtime fallback.

## ML handoff

The data/ML team can replace the transparent baseline inside `POST /insights/forecast` with its validated model while preserving the current request/response shape. A trained model should add its model/version, training timestamp, forecast horizon, source coverage, confidence only when calibrated, and a concise disclaimer. Soil-aware crop suitability requires soil, seasonal, and weather inputs that the current database does not hold; the UI intentionally labels crop results as marketplace demand signals.
