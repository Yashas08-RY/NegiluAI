/** Display contract for marketplace-wide ML Market Insights. */
export type MarketInsightsData = {
  display_mode: "sample" | "live"
  market_location: string
  crop: string | null
  unit: string | null
  current_price: number | null
  expected_price: number | null
  expected_change_percent: number | null
  price_source: "approved_marketplace_listings"
  price_observation_count: number
  updated_at: string
  forecast_status: "unavailable" | "insufficient_data" | "baseline" | "available"
  forecast_method: { name: string; version: string; trained: boolean } | null
  forecast_disclaimer: string
  market_comparisons: { market: string; price: number }[]
  price_outlook: { period: string; change_percent: number | null; expected_price?: number | null; unit?: string }[]
  demand_observed: { current_volume: number; previous_volume: number; unit: string; change_percent: number | null } | null
  demand_outlook: { period: string; demand_label: string; observed_volume?: number; expected_volume?: number; unit: string; change_percent: number | null }[]
  historical_prices: { month: string; price: number; observations?: number }[]
  crop_recommendations: { crop: string; category: string; demand_label: string; signal: string }[]
}
