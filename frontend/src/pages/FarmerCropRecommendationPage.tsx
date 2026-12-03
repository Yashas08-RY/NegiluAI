import React, { useEffect, useState } from "react"
import { motion } from "motion/react"
import {
  Sprout,
  Calendar,
  MapPin,
  ChevronRight,
  RefreshCw,
  Loader2,
  CheckCircle2,
  ArrowLeft,
  Sun,
  CloudRain,
  Snowflake,
  ShieldCheck,
  Compass,
} from "lucide-react"
import { api, type CropRecommendationData } from "../api"

interface FarmerCropRecommendationPageProps {
  onNavigate: (path: string) => void
}

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  "Food Grains & Millets": { bg: "bg-harvest/15", text: "text-amber-800", border: "border-harvest/30" },
  "Pulses": { bg: "bg-emerald-50", text: "text-emerald-800", border: "border-emerald-200" },
  "Oilseeds & Cash Crops": { bg: "bg-orange-50", text: "text-orange-800", border: "border-orange-200" },
  "Vegetables, Spices & Fruits": { bg: "bg-leaf/15", text: "text-forest", border: "border-leaf/25" },
  "Plantation & Perennial": { bg: "bg-forest/10", text: "text-forest", border: "border-forest/20" },
  "Other Crops": { bg: "bg-sand", text: "text-charcoal", border: "border-charcoal/15" },
}

const seasonIcons: Record<string, React.ReactNode> = {
  Rabi: <Snowflake className="w-4 h-4 text-sky-600" />,
  Kharif: <CloudRain className="w-4 h-4 text-emerald-600" />,
  Summer: <Sun className="w-4 h-4 text-amber-500" />,
  "Whole Year": <Compass className="w-4 h-4 text-forest" />
}

export default function FarmerCropRecommendationPage({ onNavigate }: FarmerCropRecommendationPageProps) {
  const [data, setData] = useState<CropRecommendationData | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedDistrict, setSelectedDistrict] = useState("Kolar")
  const [selectedSeason, setSelectedSeason] = useState<string>("")
  const [activeCalendarTab, setActiveCalendarTab] = useState<string>("Rabi")

  const loadRecommendations = async (district: string, season?: string) => {
    try {
      setLoading(true)
      const res = await api.farmerCropRecommendations({
        district: district || undefined,
        season: season || undefined
      })
      setData(res)
      if (res.active_season?.season_code) {
        setActiveCalendarTab(res.active_season.season_code)
      }
    } catch (err) {
      console.error("Failed to load crop recommendations", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRecommendations(selectedDistrict, selectedSeason)
  }, [selectedDistrict, selectedSeason])

  const seasonsList = [
    { code: "", label: "Current (Auto-Detect)" },
    { code: "Rabi", label: "Winter (Rabi)" },
    { code: "Kharif", label: "Monsoon (Kharif)" },
    { code: "Summer", label: "Summer (Zaid)" },
    { code: "Whole Year", label: "Whole Year" }
  ]

  return (
    <main className="min-h-screen bg-[#faf8f3] px-4 py-8 text-charcoal sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        
        {/* Breadcrumb Back Button */}
        <div>
          <button
            onClick={() => onNavigate("/farmer/dashboard")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline"
          >
            <ArrowLeft size={17} />
            Farmer dashboard
          </button>
        </div>

        {/* Page Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="p-1.5 rounded-lg bg-forest/10 text-forest">
                <Sprout className="w-5 h-5" />
              </span>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-forest/70">
                Farmer workspace · Agronomic intelligence
              </p>
            </div>
            <h1 className="font-serif text-3xl md:text-4xl text-forest">
              Seasonal Crop Recommendation
            </h1>
            <p className="mt-2 text-sm text-charcoal/65 max-w-2xl">
              Historical yield intelligence and seasonal crop calendar tailored for South Indian agro-climates across Karnataka districts.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto bg-white border border-charcoal/10 rounded-full px-4 py-2 shadow-xs text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-charcoal/70">Yield Analysis Model Active</span>
          </div>
        </header>

        {/* Filters Card: District Selector & Season Pills */}
        <div className="rounded-3xl border border-charcoal/10 bg-white p-5 md:p-6 shadow-xs">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            
            {/* District Selector */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-charcoal/70">
                <MapPin className="w-4 h-4 text-forest" />
                <span>District:</span>
              </div>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-charcoal/15 bg-cream/30 text-charcoal text-xs font-medium focus:outline-none focus:ring-2 focus:ring-forest/20 min-w-[200px]"
              >
                {data?.available_districts?.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                )) || (
                  <option value="Kolar">Kolar</option>
                )}
              </select>
            </div>

            {/* Season Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-charcoal/70 mr-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-forest" />
                <span>Season:</span>
              </span>
              {seasonsList.map((s) => {
                const isSelected = selectedSeason === s.code
                return (
                  <button
                    key={s.code}
                    onClick={() => setSelectedSeason(s.code)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-forest text-cream shadow-xs"
                        : "bg-sand-200/50 text-charcoal/70 hover:bg-sand-200 hover:text-forest"
                    }`}
                  >
                    {s.label}
                  </button>
                )
              })}
            </div>

            {/* Refresh button */}
            <button
              onClick={() => loadRecommendations(selectedDistrict, selectedSeason)}
              disabled={loading}
              className="p-2 rounded-xl border border-charcoal/15 text-charcoal/60 hover:text-forest hover:bg-forest/5 transition-colors self-end lg:self-auto disabled:opacity-50"
              title="Refresh recommendations"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-forest" : ""}`} />
            </button>
          </div>
        </div>

        {/* Content Section */}
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-9 h-9 animate-spin text-forest" />
            <p className="text-sm text-charcoal/60 font-medium">
              Evaluating crop yield and historical district reliability...
            </p>
          </div>
        ) : data ? (
          <div className="space-y-8">
            
            {/* Active Season Banner & Crop Cards */}
            <div className="rounded-3xl border border-forest/15 bg-gradient-to-br from-forest/5 via-cream to-white p-6 md:p-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-charcoal/8">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-forest text-cream">
                      {seasonIcons[data.active_season.season_code] || <Compass className="w-3.5 h-3.5" />}
                      <span>Current Target Season</span>
                    </span>
                    <span className="text-xs font-semibold text-charcoal/50">
                      {data.location}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl text-forest mt-2">
                    {data.active_season.season_name}
                  </h2>
                  <p className="text-xs text-charcoal/60 mt-1">
                    Ranked by historical yield reliability, regional agro-climatic adaptability, and seasonal stability.
                  </p>
                </div>
              </div>

              {/* Crop Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
                {data.active_season.crops.map((cropItem, idx) => {
                  const catStyle = categoryColors[cropItem.category] || categoryColors["Other Crops"]
                  return (
                    <motion.div
                      key={cropItem.crop}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.07 }}
                      className="rounded-2xl border border-charcoal/10 bg-white p-5 hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        {/* Header: Rank + Category */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="w-7 h-7 rounded-full bg-forest/10 text-forest font-bold text-xs flex items-center justify-center">
                            #{idx + 1}
                          </span>
                          <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}>
                            {cropItem.category}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl font-bold text-charcoal">
                          {cropItem.crop}
                        </h3>
                        <p className="text-xs text-charcoal/50 mt-0.5">
                          Recommended for {data.selected_district} soil & climate
                        </p>

                        {/* Metric Blocks */}
                        <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-charcoal/8">
                          <div className="bg-[#faf8f3] p-2.5 rounded-xl border border-charcoal/5">
                            <p className="text-[10px] font-medium text-charcoal/55 uppercase tracking-wider">
                              Expected Yield
                            </p>
                            <p className="text-base font-bold text-forest mt-0.5">
                              {cropItem.expected_yield_tonnes_per_ha} <span className="text-xs font-normal text-charcoal/60">T/Ha</span>
                            </p>
                          </div>
                          <div className="bg-[#faf8f3] p-2.5 rounded-xl border border-charcoal/5">
                            <p className="text-[10px] font-medium text-charcoal/55 uppercase tracking-wider">
                              Reliability
                            </p>
                            <p className="text-base font-bold text-charcoal mt-0.5">
                              {cropItem.historical_popularity_count} <span className="text-xs font-normal text-charcoal/50">seasons</span>
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Card Action Footer */}
                      <div className="mt-5 pt-3 border-t border-charcoal/8 flex items-center justify-between">
                        <span className="text-[11px] text-charcoal/50 flex items-center gap-1 font-medium">
                          <ShieldCheck className="w-3.5 h-3.5 text-forest" />
                          <span>High Feasibility</span>
                        </span>
                        <button
                          onClick={() => onNavigate("/farmer/products")}
                          className="text-xs font-bold text-forest hover:text-forest-600 transition flex items-center gap-1"
                        >
                          <span>List Harvest</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Complete Year-Round Seasonal Crop Calendar */}
            <div className="rounded-3xl border border-charcoal/10 bg-white p-6 md:p-8 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-charcoal/10">
                <div>
                  <h3 className="font-serif text-2xl text-forest">
                    Year-Round Seasonal Crop Calendar
                  </h3>
                  <p className="text-xs text-charcoal/60 mt-0.5">
                    Plan crop rotation across all 4 agrarian seasons in Karnataka
                  </p>
                </div>

                {/* Season Tabs */}
                <div className="flex flex-wrap items-center gap-2">
                  {Object.keys(data.all_seasons_calendar).map((sCode) => {
                    const isActive = activeCalendarTab === sCode
                    return (
                      <button
                        key={sCode}
                        onClick={() => setActiveCalendarTab(sCode)}
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          isActive
                            ? "bg-forest text-cream shadow-xs"
                            : "bg-cream text-charcoal/70 hover:bg-sand-200/60"
                        }`}
                      >
                        {seasonIcons[sCode] || <Calendar className="w-3.5 h-3.5" />}
                        <span>{sCode}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Calendar Tab Content */}
              <div className="mt-6">
                {data.all_seasons_calendar[activeCalendarTab] ? (
                  <div>
                    <div className="mb-4">
                      <span className="text-sm font-bold text-forest">
                        {data.all_seasons_calendar[activeCalendarTab].display_name}
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-charcoal/10 text-[11px] font-semibold text-charcoal/60 uppercase tracking-wider">
                            <th className="py-3 px-4">#</th>
                            <th className="py-3 px-4">Crop Name</th>
                            <th className="py-3 px-4">Agronomic Category</th>
                            <th className="py-3 px-4">Expected Yield</th>
                            <th className="py-3 px-4">Historical Records</th>
                            <th className="py-3 px-4 text-right">Market Discovery</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-charcoal/8 text-sm">
                          {data.all_seasons_calendar[activeCalendarTab].recommended_crops.map((c, i) => {
                            const catStyle = categoryColors[c.category] || categoryColors["Other Crops"]
                            return (
                              <tr key={c.crop} className="hover:bg-cream/20 transition-colors">
                                <td className="py-3.5 px-4 font-mono font-bold text-forest text-xs">
                                  #{i + 1}
                                </td>
                                <td className="py-3.5 px-4 font-semibold text-charcoal">
                                  {c.crop}
                                </td>
                                <td className="py-3.5 px-4">
                                  <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}>
                                    {c.category}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 font-display font-semibold text-forest">
                                  {c.expected_yield_tonnes_per_ha} <span className="text-xs font-normal text-charcoal/60">T/Ha</span>
                                </td>
                                <td className="py-3.5 px-4 text-xs text-charcoal/60">
                                  {c.historical_popularity_count} seasons recorded
                                </td>
                                <td className="py-3.5 px-4 text-right">
                                  <button
                                    onClick={() => onNavigate("/farmer/market-insights")}
                                    className="text-xs font-semibold text-forest hover:underline"
                                  >
                                    View Mandi Prices →
                                  </button>
                                </td>
                              </tr>
                            )
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-charcoal/50">No calendar data for this season.</p>
                )}
              </div>
            </div>

          </div>
        ) : (
          <div className="rounded-3xl border border-charcoal/10 bg-white p-12 text-center text-charcoal/50">
            <Sprout className="w-10 h-10 mx-auto text-charcoal/30 mb-2" />
            <p className="text-sm font-medium">Unable to load recommendation data.</p>
          </div>
        )}

      </div>
    </main>
  )
}
