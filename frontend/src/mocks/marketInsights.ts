import type { MarketInsightsData } from "../types/marketInsights"

/**
 * Reference values for the ML/data team and UI review only.
 * Only shown when the farmer explicitly opens ?preview=1; never a live fallback.
 */
export const MARKET_INSIGHTS_PREVIEW: MarketInsightsData = {
  display_mode: "sample",
  price_source: "approved_marketplace_listings",
  price_observation_count: 5,
  updated_at: "2026-09-30T00:00:00Z",
  forecast_status: "baseline",
  forecast_method: { name: "sample_preview", version: "reference", trained: false },
  forecast_disclaimer: "Illustrative values for layout review only.",
  market_location: "Mysuru",
  crop: "Ragi",
  unit: "quintal",
  current_price: 10_000,
  expected_price: 10_094,
  expected_change_percent: 0.9,
  market_comparisons: [
    { market: "Bangarpet", price: 7_000 },
    { market: "Bengaluru", price: 10_000 },
    { market: "Binny Mill", price: 12_000 },
  ],
  price_outlook: [
    { period: "Tomorrow", change_percent: 0.9 },
    { period: "Next week", change_percent: -1.2 },
    { period: "Fortnight", change_percent: -10.6 },
    { period: "Next month", change_percent: -13.2 },
  ],
  demand_outlook: [
    { period: "Tomorrow", demand_label: "Strong", expected_volume: 4.2, unit: "quintals", change_percent: 8.2 },
    { period: "Next week", demand_label: "Steady", expected_volume: 26, unit: "quintals", change_percent: 3.4 },
  ],
  demand_observed: { current_volume: 42, previous_volume: 39, unit: "quintals", change_percent: 7.7 },
  historical_prices: [
    { month: "Jan", price: 7_700 }, { month: "Feb", price: 8_100 },
    { month: "Mar", price: 8_600 }, { month: "Apr", price: 9_200 },
    { month: "May", price: 10_200 }, { month: "Jun", price: 9_800 },
    { month: "Jul", price: 10_100 }, { month: "Aug", price: 9_700 },
    { month: "Sep", price: 11_200 }, { month: "Oct", price: 10_800 },
    { month: "Nov", price: 12_000 }, { month: "Dec", price: 10_000 },
  ],
  crop_recommendations: [
    { crop: "Tomato", category: "Vegetable", demand_label: "High local demand", signal: "Frequent recent orders in the sample market" },
    { crop: "Ragi", category: "Grain", demand_label: "Steady demand", signal: "Consistent order activity in the sample market" },
    { crop: "Onion", category: "Vegetable", demand_label: "Demand rising", signal: "Recent sales activity is increasing in the sample" },
  ],
}
