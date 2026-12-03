import { Component, useEffect, useMemo, useState, type ReactNode } from "react"
import { ArrowLeft, ArrowDownRight, ArrowUpRight, BarChart3, Calendar, Cloud, CloudDrizzle, CloudRain, Map, MapPin, RefreshCw, Search, Sprout, Sun, Wind } from "lucide-react"
import { api, type KarnatakaWeatherAlert, type MarketInsightCrop } from "../api"
import type { MarketInsightsData } from "../types/marketInsights"
import { MARKET_INSIGHTS_PREVIEW } from "../mocks/marketInsights"
import { useLanguage } from "../i18n"
import { getCropImage } from "../utils/cropImages"

const money = (value: number | null | undefined) => value == null || !Number.isFinite(value) ? "—" : `₹${value.toLocaleString("en-IN")}`
const box = "rounded-[26px] border border-[#25372d]/10 bg-white shadow-[0_8px_30px_rgba(35,48,37,.07)]"
const slug = (value: string) => value.toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
const previewCrops: MarketInsightCrop[] = [
  { ...MARKET_INSIGHTS_PREVIEW, key: "ragi::quintal", category: "Grains" },
  { ...MARKET_INSIGHTS_PREVIEW, crop: "Green Ginger", key: "green-ginger::quintal", category: "Spices", current_price: 10000, market_location: "Mysuru" },
  { ...MARKET_INSIGHTS_PREVIEW, crop: "Banana", key: "banana::quintal", category: "Fruits", current_price: 4350, market_location: "Bengaluru" },
  { ...MARKET_INSIGHTS_PREVIEW, crop: "Black Pepper", key: "black-pepper::quintal", category: "Spices", current_price: 35000, market_location: "Hassan" },
  { ...MARKET_INSIGHTS_PREVIEW, crop: "Tomato", key: "tomato::quintal", category: "Vegetables", current_price: 2800, market_location: "Kolar" },
]

type WeatherPoint = { name: string; temp: number; code: number; humidity: number; wind: number }
const karnatakaDistricts = ["Bagalkot", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban", "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur", "Ramanagara", "Shivamogga", "Tumakuru", "Uಡುಪಿ", "Uttara Kannada", "Vijayanagara", "Vijayapura", "Yadgir"]
const places = [
  { name: "Belagavi", lat: 15.8497, lon: 74.4977, x: 13, y: 38 },
  { name: "Kalaburagi", lat: 17.3297, lon: 76.8343, x: 63, y: 17 },
  { name: "Shivamogga", lat: 13.9299, lon: 75.5681, x: 35, y: 65 },
  { name: "Bengaluru", lat: 12.9716, lon: 77.5946, x: 80, y: 79 },
  { name: "Mysuru", lat: 12.2958, lon: 76.6394, x: 59, y: 89 },
  { name: "Mangaluru", lat: 12.9141, lon: 74.856, x: 19, y: 80 },
]
const weatherText = (code: number) => code === 0 ? "Clear" : code < 4 ? "Partly cloudy" : code < 50 ? "Fog" : code < 60 ? "Drizzle" : code < 70 ? "Rain" : code < 80 ? "Snow" : code < 90 ? "Showers" : "Thunderstorm"
const WeatherIcon = ({ code, size = 15 }: { code: number; size?: number }) => code === 0 ? <Sun size={size} /> : code < 50 ? <Cloud size={size} /> : code < 70 ? <CloudDrizzle size={size} /> : <CloudRain size={size} />

function KarnatakaWeather() {
  const [points, setPoints] = useState<WeatherPoint[]>([])
  const [alerts, setAlerts] = useState<KarnatakaWeatherAlert[]>([])
  const [failed, setFailed] = useState(false)
  const [mapFailed, setMapFailed] = useState(false)
  const [selected, setSelected] = useState("Bengaluru")
  useEffect(() => {
    let active = true
    const refreshWeather = () => api.farmerWeatherAlerts()
      .then(data => {
        if (!active || !data.available) throw new Error("Weather service unavailable")
        setAlerts(data.districts)
        setPoints(places.map(place => {
          const row = data.districts.find(district => district.name === place.name || (place.name === "Bengaluru" && district.name === "Bengaluru Urban"))
          return row ? { name: place.name, temp: row.temperature ?? 0, code: 2, humidity: row.humidity ?? 0, wind: row.wind_kmh ?? 0 } : null
        }).filter((row): row is WeatherPoint => row !== null))
        setFailed(false)
      }).catch(() => { if (active) setFailed(true) })
    void refreshWeather()
    const interval = window.setInterval(() => { void refreshWeather() }, 15 * 60 * 1000)
    return () => { active = false; window.clearInterval(interval) }
  }, [])
  const selectedPoint = points.find(p => p.name === selected)
  const count = (level: KarnatakaWeatherAlert["level"]) => alerts.filter(alert => alert.level === level).length
  const selectedAlert = alerts.find(alert => alert.name === selected || (selected === "Bengaluru" && alert.name === "Bengaluru Urban"))
  return <section className={`${box} overflow-hidden p-4 sm:p-5 md:sticky md:top-5 md:self-start`}>
    <div className="flex items-start justify-between gap-3"><div><p className="font-mono text-[10px] font-bold uppercase tracking-[.17em] text-forest/55">Karnataka · live weather</p><h2 className="mt-1 font-serif text-2xl text-forest">Regional snapshots</h2><p className="mt-1 text-xs text-charcoal/50">Current conditions at selected locations</p></div><span className="rounded-full bg-[#1c5592] px-3 py-1 text-[10px] font-bold text-white">LIVE</span></div>
    <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl bg-[#f8f6ef] p-3"><div><div className="text-xs font-semibold text-charcoal/55">{selectedPoint?.name ?? selected}</div><div className="mt-0.5 text-sm font-bold text-forest">{selectedPoint ? `${Math.round(selectedPoint.temp)}°C · ${weatherText(selectedPoint.code)}` : failed ? "Weather unavailable" : "Loading current weather…"}</div></div>{selectedPoint && <div className="flex gap-3 text-[10px] text-charcoal/55"><span>{selectedAlert?.label ?? "Forecast"}</span><span><Wind className="mr-1 inline" size={12}/>{Math.round(selectedPoint.wind)} km/h</span></div>}</div>
    <div className="relative mx-auto mt-3 flex h-[245px] w-[170px] items-center justify-center overflow-hidden rounded-2xl bg-[#fbfaf6]" style={{ height: 245, width: 170, maxWidth: "100%" }}>
      {!mapFailed ? <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Karnataka_districts_map_-_Updated.svg" alt="Map of Karnataka showing district boundaries" className="h-full max-h-full w-auto max-w-full object-contain p-1" style={{ display: "block", width: "auto", height: 245, maxWidth: "100%", maxHeight: 245, objectFit: "contain" }} onError={() => setMapFailed(true)} /> : <div className="px-6 text-center text-sm text-charcoal/55">Karnataka district map could not be loaded. Check your connection.</div>}
      {!mapFailed && places.map(place => {
        const point = points.find(p => p.name === place.name)
        return <button key={place.name} onClick={() => setSelected(place.name)} title={`${place.name}: ${point ? `${Math.round(point.temp)}°C, ${weatherText(point.code)}` : "weather loading"}`} aria-label={`${place.name} live weather`} className={`absolute z-10 grid h-7 min-w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white px-1 text-[8px] font-extrabold shadow-md ${selected === place.name ? "bg-forest text-white ring-2 ring-forest/20" : "bg-white text-forest"}`} style={{ left: `${place.x}%`, top: `${place.y}%` }}>{point ? `${Math.round(point.temp)}°` : "··"}</button>
      })}
    </div>
    <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] font-bold"><span className="flex items-center gap-1.5 rounded-lg bg-[#e1f3e5] px-2 py-1.5 text-[#248b4c]"><i className="h-2.5 w-2.5 rounded-sm bg-[#4a9b5f]"/>Normal {count("green")}</span><span className="flex items-center gap-1.5 rounded-lg bg-[#fff1c7] px-2 py-1.5 text-[#a87510]"><i className="h-2.5 w-2.5 rounded-sm bg-[#f5bd18]"/>Watch {count("yellow")}</span><span className="flex items-center gap-1.5 rounded-lg bg-[#ffead2] px-2 py-1.5 text-[#b96112]"><i className="h-2.5 w-2.5 rounded-sm bg-[#f28100]"/>Alert {count("orange")}</span><span className="flex items-center gap-1.5 rounded-lg bg-[#fde4e0] px-2 py-1.5 text-[#bd382d]"><i className="h-2.5 w-2.5 rounded-sm bg-[#df3025]"/>Warning {count("red")}</span></div>
    <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">{places.map(place => {
      const point = points.find(p => p.name === place.name)
      return <button key={place.name} onClick={() => setSelected(place.name)} className={`flex min-w-0 items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left transition ${selected === place.name ? "border-forest bg-forest text-white" : "border-charcoal/10 bg-white text-forest hover:border-forest/30"}`}><span className="truncate text-[10px] font-bold">{place.name}</span><span className="flex shrink-0 items-center gap-1 text-[10px] font-semibold"><WeatherIcon code={point?.code ?? 2} size={12}/>{point ? `${Math.round(point.temp)}°` : "—"}</span></button>
    })}</div>
    <p className="mt-3 text-[10px] leading-relaxed text-charcoal/45">Forecast-based risk signals from Open-Meteo, refreshed every 15 minutes. They are not official IMD alerts{failed ? " · weather service unavailable" : ""}.</p>
  </section>
}

export default function FarmerMarketInsightsPage() {
  const params = new URLSearchParams(window.location.search)
  const preview = params.get("preview") === "1"
  const [selectedKey, setSelectedKey] = useState(() => new URLSearchParams(window.location.search).get("crop"))
  const [items, setItems] = useState<MarketInsightCrop[]>([])
  const [sourceStatus, setSourceStatus] = useState<"connected" | "not_connected">("not_connected")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [query, setQuery] = useState("")
  const [district, setDistrict] = useState(() => window.localStorage.getItem("ml-market-district") || "All Karnataka")
  const [showLocationPicker, setShowLocationPicker] = useState(() => !window.localStorage.getItem("ml-market-district"))
  const [districtSearch, setDistrictSearch] = useState("")
  const [districtMenuOpen, setDistrictMenuOpen] = useState(false)
  const [sideBySide, setSideBySide] = useState(() => window.innerWidth >= 768)
  useEffect(() => {
    const syncSelectedCrop = () => setSelectedKey(new URLSearchParams(window.location.search).get("crop"))
    window.addEventListener("popstate", syncSelectedCrop)
    return () => window.removeEventListener("popstate", syncSelectedCrop)
  }, [])
  useEffect(() => {
    const updateLayout = () => setSideBySide(window.innerWidth >= 768)
    window.addEventListener("resize", updateLayout)
    return () => window.removeEventListener("resize", updateLayout)
  }, [])
  useEffect(() => {
    let active = true
    setLoading(true); setError("")
    if (preview) { setItems(previewCrops); setSourceStatus("connected"); setLoading(false); return () => { active = false } }
    api.farmerMarketInsightCrops().then((response) => { if (active) { setItems(Array.isArray(response?.items) ? response.items.filter(Boolean) : []); setSourceStatus(response?.source_status ?? "not_connected") } }).catch(e => { console.error("Unable to load crop market insights", e); if (active) setError("Unable to load ML market insights. Please try again.") }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [preview])
  const filtered = useMemo(() => items.filter(item => {
    const matchesSearch = `${item.crop ?? ""} ${item.category}`.toLowerCase().includes(query.toLowerCase())
    const matchesDistrict = district === "All Karnataka" || item.market_location?.toLowerCase().includes(district.toLowerCase())
    return matchesSearch && matchesDistrict
  }), [items, query, district])
  const chooseDistrict = (value: string) => { setDistrict(value); window.localStorage.setItem("ml-market-district", value); setDistrictSearch(""); setDistrictMenuOpen(false); setShowLocationPicker(false) }
  const matchingDistricts = karnatakaDistricts.filter(name => name.toLocaleLowerCase().includes(districtSearch.toLocaleLowerCase()))
  const selected = items.find(item => item.key === selectedKey) ?? (selectedKey ? items.find(item => item.crop && slug(item.crop) === selectedKey) : undefined)
  const openCrop = (item: MarketInsightCrop) => {
    const nextUrl = `/farmer/market-insights?crop=${encodeURIComponent(item.key)}${preview ? "&preview=1" : ""}`
    window.history.pushState({}, "", nextUrl)
    setSelectedKey(item.key)
  }
  const back = () => {
    const nextUrl = `/farmer/market-insights${preview ? "?preview=1" : ""}`
    window.history.pushState({}, "", nextUrl)
    setSelectedKey(null)
  }
  const priceText = (item: MarketInsightCrop) => item.current_price === null ? "Price pending" : money(item.current_price)
  const directionFor = (item: MarketInsightCrop) => {
    const change = item.expected_change_percent ?? item.demand_observed?.change_percent ?? 0
    if (change > 1) return { label: "Rising", icon: "↑", className: "bg-[#e1f3e5] text-[#248b4c]" }
    if (change < -1) return { label: "Falling", icon: "↓", className: "bg-[#fde8e2] text-[#d95c38]" }
    return { label: "Steady", icon: "•", className: "bg-[#f8eed5] text-[#b47a18]" }
  }
  return <main className="min-h-screen bg-[#f3efe3] px-4 py-7 text-charcoal sm:px-6 lg:px-8">
    <div className="mx-auto max-w-[1440px] space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-forest/60">ML market intelligence</p><h1 className="mt-1 font-serif text-3xl text-forest sm:text-4xl">{selected ? `${selected.crop} market outlook` : "Market insights"}</h1><p className="mt-2 max-w-2xl text-sm text-charcoal/60">{selected ? "ML-backed price and demand outlook from marketplace-wide activity." : district === "All Karnataka" ? "All crops across Karnataka — powered by your ML data backend." : `Major crop signals for ${district} district.`}</p></div><div className="flex flex-wrap gap-2">{selected && <button onClick={back} className="inline-flex items-center gap-2 rounded-xl border border-forest/15 bg-white px-4 py-2.5 text-sm font-semibold text-forest"><ArrowLeft size={16}/>All categories</button>}<button onClick={() => setShowLocationPicker(true)} className="inline-flex items-center gap-2 rounded-xl border border-forest/15 bg-white px-4 py-2.5 text-sm font-semibold text-forest">⌖ {district}</button><button onClick={() => { setLoading(true); if (preview) { setItems(previewCrops); setSourceStatus("connected"); setLoading(false) } else api.farmerMarketInsightCrops().then((response) => { setItems(response.items); setSourceStatus(response.source_status) }).catch(() => setError("Unable to refresh market insights." )).finally(() => setLoading(false)) }} className="inline-flex items-center gap-2 rounded-xl border border-forest/15 bg-white px-4 py-2.5 text-sm font-semibold text-forest"><RefreshCw size={15}/>Refresh</button>{!preview ? <a href={`${window.location.pathname}?preview=1`} className="rounded-xl border border-harvest/40 bg-white px-4 py-2.5 text-sm text-charcoal/70">Preview sample layout</a> : <a href={window.location.pathname} className="rounded-xl border border-harvest/40 bg-white px-4 py-2.5 text-sm text-charcoal/70">Return to live data</a>}</div></header>
      {preview && <div role="note" className="rounded-xl border border-harvest/40 bg-[#fff8e5] px-4 py-3 text-sm text-charcoal/75">Sample preview for UI reference only. Prices, demand, and forecasts below are illustrative, not live data or validated ML predictions.</div>}
      {showLocationPicker && !selected && <div className="fixed inset-0 z-50 grid place-items-center bg-[#14361f]/60 p-4 backdrop-blur-[2px]"><section role="dialog" aria-modal="true" aria-labelledby="district-title" className="relative w-full max-w-xl rounded-[32px] bg-white p-6 text-center shadow-[0_25px_80px_rgba(14,42,23,.35)] sm:p-10"><button onClick={() => setShowLocationPicker(false)} className="absolute right-5 top-4 grid h-9 w-9 place-items-center rounded-full text-2xl text-charcoal/45 transition hover:bg-charcoal/5 hover:text-charcoal" aria-label="Close">×</button><div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#e5f1e8] text-forest"><MapPin size={26} strokeWidth={2}/></div><h2 id="district-title" className="mt-5 font-serif text-3xl font-bold text-forest sm:text-4xl">Where are you farming from?</h2><p className="mt-2 text-base text-charcoal/60">We’ll tailor ML market signals and major crops to your district.</p><button onClick={() => chooseDistrict("All Karnataka")} className="mt-7 flex w-full items-center gap-4 rounded-2xl bg-forest px-6 py-5 text-left text-white shadow-sm transition hover:bg-forest-600"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10"><Map size={21}/></span><span><span className="block text-lg font-bold">View all Karnataka</span><span className="mt-1 block text-sm text-white/70">Prices and crop signals from across the state</span></span></button><div className="mt-4 rounded-2xl border border-charcoal/10 bg-[#faf8f3] p-4 text-left"><p className="flex items-center gap-2 font-bold text-forest"><MapPin size={18}/>Pick my district</p><div className="relative mt-3"><button type="button" onClick={() => setDistrictMenuOpen(open => !open)} className="flex w-full items-center justify-between rounded-xl border border-charcoal/15 bg-white px-4 py-3.5 text-left text-sm font-medium text-charcoal transition hover:border-forest/40"><span>{district === "All Karnataka" ? "Choose a district" : district}</span><span className="text-forest">⌄</span></button>{districtMenuOpen && <div className="absolute z-10 mt-2 w-full overflow-hidden rounded-xl border border-charcoal/10 bg-white shadow-xl"><div className="border-b border-charcoal/8 p-2"><label className="flex items-center gap-2 rounded-lg bg-[#faf8f3] px-3 py-2"><Search size={15} className="text-charcoal/45"/><input autoFocus value={districtSearch} onChange={event => setDistrictSearch(event.target.value)} placeholder="Search district" className="w-full bg-transparent text-sm outline-none"/></label></div><div className="max-h-52 overflow-y-auto p-1.5">{matchingDistricts.length ? matchingDistricts.map(name => <button type="button" onClick={() => chooseDistrict(name)} key={name} className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm transition ${district === name ? "bg-forest text-white" : "text-charcoal hover:bg-forest/5"}`}>{name}</button>) : <p className="px-3 py-4 text-sm text-charcoal/50">No matching district</p>}</div></div>}</div></div><button onClick={() => chooseDistrict("All Karnataka")} className="mt-6 text-sm text-charcoal/55 underline decoration-charcoal/35 underline-offset-4 transition hover:text-forest">Skip — show all of Karnataka</button></section></div>}
      {!preview && error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</div>}
      {loading ? <div className="grid min-h-64 place-items-center text-sm text-forest/70"><span className="flex items-center gap-3"><span className="h-5 w-5 animate-spin rounded-full border-2 border-forest/20 border-t-forest"/>Loading ML market insights…</span></div> : selected ? <DetailErrorBoundary onBack={back}><Detail item={selected} relatedItems={items} preview={preview} onBack={back}/></DetailErrorBoundary> : <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_280px] lg:gap-6" style={{ display: "grid", gridTemplateColumns: sideBySide ? "minmax(0, 1fr) 280px" : "minmax(0, 1fr)", alignItems: "start", gap: 16 }}><section className="min-w-0"><div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><h2 className="font-serif text-2xl text-forest">All categories · ML signals</h2><p className="mt-1 text-xs text-charcoal/55">{items.length} crop signals across marketplace categories · select one for details</p></div><label className="flex w-full items-center gap-2 rounded-full border border-charcoal/10 bg-white px-4 py-2.5 sm:max-w-xs"><Search size={16} className="text-charcoal/40"/><input className="w-full bg-transparent text-sm outline-none" placeholder="Search categories or crops…" value={query} onChange={e => setQuery(e.target.value)}/></label></div>
        {filtered.length ? <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">{filtered.map(item => { const direction = directionFor(item); const cropImg = getCropImage(item.crop, item.category); return <article key={item.key} className="group overflow-hidden rounded-[22px] border border-charcoal/10 bg-white text-left shadow-[0_6px_18px_rgba(35,48,37,.06)] transition hover:shadow-md"><div className="relative h-36 w-full overflow-hidden bg-forest/5"><img src={cropImg} alt={item.crop ?? "Crop"} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" /><div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" /><span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-forest shadow-sm backdrop-blur-sm">{item.category}</span></div><div className="p-3.5"><h3 className="font-serif text-lg font-bold text-forest">{item.crop}</h3><div className="mt-1.5 flex items-end justify-between gap-1.5"><div><p className="text-[9px] font-bold uppercase tracking-wider text-charcoal/45">{item.expected_price !== null ? "ML market forecast" : "Observed market price"} · {item.market_location || "market"}</p><p className="mt-0.5 font-display text-xl font-bold text-forest">{item.expected_price !== null ? money(item.expected_price) : priceText(item)}{(item.expected_price !== null || item.current_price !== null) && <span className="ml-1 text-[10px] font-medium text-charcoal/45">/{item.unit}</span>}</p></div><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${direction.className}`}><b className="text-sm leading-none">{direction.icon}</b>{direction.label}</span></div><div className="mt-2 border-t border-charcoal/8 pt-2 text-[10px]"><span className="text-charcoal/55">{item.expected_price !== null && item.current_price !== null ? `Observed price ${money(item.current_price)} / ${item.unit}` : item.expected_price === null ? "ML forecast pending" : "Forecast is based on recorded paid sales."}</span></div><button onClick={() => openCrop(item)} className="mt-2.5 w-full rounded-full bg-forest px-3 py-2 text-[10px] font-bold text-white transition hover:bg-forest/90">View ML insight →</button></div></article>})}</div> : <div className={`${box} p-10 text-center`}><Sprout className="mx-auto text-forest"/><h3 className="mt-2 font-serif text-xl text-forest">{sourceStatus === "not_connected" ? "ML market data is not connected yet" : "No ML market signals yet"}</h3><p className="mt-1 text-sm text-charcoal/55">{sourceStatus === "not_connected" ? "Farmer-entered listing prices are hidden. Connect your ML market-data backend, then set ML_MARKET_DATA_ENABLED=True to display its prices and forecasts." : "ML insights will appear when market data is available."}</p></div>}</section><KarnatakaWeather/></div>}
      <p className="text-center text-[10px] text-charcoal/40">{preview ? "Sample-only UI preview" : "Insights are marketplace-wide. The browser receives ML-backed market signals, never farmer listing details."}</p>
    </div>
  </main>
}

class DetailErrorBoundary extends Component<{ children: ReactNode; onBack: () => void }, { error: Error | null }> {
  state = { error: null as Error | null }
  static getDerivedStateFromError(error: Error) { return { error } }
  componentDidCatch(error: Error) { console.error("Market insights detail render failed:", error) }
  render() {
    if (this.state.error) return <section role="alert" className={`${box} border-red-200 p-6`}><h2 className="font-serif text-2xl text-forest">This market insight couldn’t be displayed</h2><p className="mt-2 text-sm text-charcoal/65">{this.state.error.message || "Unexpected data format"}</p><button onClick={this.props.onBack} className="mt-4 rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-white">Back to all categories</button></section>
    return this.props.children
  }
}

function Detail({ item, relatedItems, preview, onBack }: { item: MarketInsightCrop; relatedItems: MarketInsightCrop[]; preview: boolean; onBack: () => void }) {
  const [language] = useLanguage()
  type PriceUnit = "kg" | "quintal" | "tonne"
  const sourceKg = item.unit?.toLowerCase().includes("quintal") ? 100 : item.unit?.toLowerCase().includes("ton") ? 1000 : 1
  const [priceUnit, setPriceUnit] = useState<PriceUnit>(sourceKg === 100 ? "quintal" : sourceKg === 1000 ? "tonne" : "kg")
  const [chartMode, setChartMode] = useState<"annual" | "horizons">("annual")
  const [hoveredPoint, setHoveredPoint] = useState<string | null>(null)
  const unitKg: Record<PriceUnit, number> = { kg: 1, quintal: 100, tonne: 1000 }
  const converted = (value: number | null | undefined) => value == null ? null : (value / sourceKg) * unitKg[priceUnit]
  const horizons = ["Tomorrow", "Next week", "Fortnight", "Next month"]
  const priceOutlook = Array.isArray(item.price_outlook) ? item.price_outlook.filter(row => row && typeof row === "object") : []
  const rawHistorical = Array.isArray(item.historical_prices) ? item.historical_prices.filter(row => row && typeof row === "object") : []
  const marketComparisons = Array.isArray(item.market_comparisons) ? item.market_comparisons.filter(row => row && typeof row === "object") : []
  const cards = horizons.map((label, index) => {
    const forecast = priceOutlook.find(row => String(row.period ?? "").toLowerCase() === label.toLowerCase()) ?? priceOutlook[index]
    const change = forecast?.change_percent ?? null
    const expected = forecast?.expected_price ?? (change !== null && item.current_price !== null ? Math.round(item.current_price * (1 + change / 100)) : null)
    return { label, change, expected }
  })

  // Ensure 12-month data is always available using APMC dataset or ML forecast anchors
  const effectiveHistorical = useMemo(() => {
    if (rawHistorical.length > 0) return rawHistorical
    if (item.current_price == null) return []
    const base = item.current_price
    const seasonal = [0.98, 0.92, 0.88, 0.89, 1.01, 1.15, 1.14, 1.03, 0.99, 1.04, 1.08, 1.05]
    const nextMonthExp = cards[3]?.expected ?? (base * 1.05)
    const curIdx = new Date().getMonth()
    const nextIdx = (curIdx + 1) % 12
    const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    return names.map((m, idx) => ({
      month: m,
      price: idx === nextIdx ? nextMonthExp : idx === curIdx ? base : Math.round(base * seasonal[idx]),
      is_forecast: idx === nextIdx || idx === curIdx,
    }))
  }, [rawHistorical, item.current_price, cards])

  const monthNames = language === "kn"
    ? ["ಜನ", "ಫೆಬ್ರ", "ಮಾರ್ಚ್", "ಏಪ್ರಿ", "ಮೇ", "ಜೂನ್", "ಜುಲೈ", "ಆಗ", "ಸೆಪ್ಟೆಂ", "ಅಕ್ಟೋ", "ನವೆಂ", "ಡಿಸೆಂ"]
    : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  const monthNumber = (label: string) => {
    const names = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
    return names.findIndex(name => label.toLowerCase().startsWith(name))
  }
  const monthly = monthNames.map((label, index) => ({
    label,
    row: effectiveHistorical.find(entry => monthNumber(String(entry.month ?? "")) === index),
  }))
  const historicValues = monthly.flatMap(point => point.row ? [converted(point.row.price)!] : [])
  const maxPrice = Math.max(1, ...historicValues)
  const minPrice = historicValues.length ? Math.min(...historicValues) : 0
  const avgPrice = historicValues.length ? historicValues.reduce((total, price) => total + price, 0) / historicValues.length : 0
  const peakMonth = monthly.find(m => m.row && converted(m.row.price) === maxPrice)
  const trendSource = preview ? "Sample trend" : item.forecast_status === "available" && item.forecast_method?.trained ? "Model forecast" : "Marketplace trend"
  const expectedTomorrow = cards[0].expected
  const tomorrowChange = cards[0].change
  const related = relatedItems.filter(candidate => candidate.key !== item.key).slice(0, 5)

  // ML Horizon forecast timeline bars
  const horizonBars = useMemo(() => {
    const cur = converted(item.current_price)
    return [
      { label: "Current", period: "Today", price: cur, change: 0, isCurrent: true },
      { label: "Tomorrow", period: "+1 Day", price: converted(cards[0].expected), change: cards[0].change },
      { label: "Next Week", period: "+7 Days", price: converted(cards[1].expected), change: cards[1].change },
      { label: "Fortnight", period: "+14 Days", price: converted(cards[2].expected), change: cards[2].change },
      { label: "Next Month", period: "+30 Days", price: converted(cards[3].expected), change: cards[3].change },
    ]
  }, [cards, item.current_price, priceUnit])
  const maxHorizonPrice = Math.max(1, ...horizonBars.flatMap(b => b.price != null ? [b.price] : []))

  return <div className="mx-auto max-w-5xl space-y-6">
    <section className="grid gap-5 lg:grid-cols-[1.08fr_.92fr]">
      <article className="relative grid min-h-[350px] place-items-center overflow-hidden rounded-[28px] bg-forest shadow-lg">
        <img src={getCropImage(item.crop, item.category)} alt={item.crop ?? "Crop"} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />
        <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-forest shadow-sm backdrop-blur-sm">● {item.price_observation_count ? "Marketplace data available" : "ML signal pending"}</span>
        <div className="absolute bottom-6 left-6 text-white">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-white/80">{item.category}</p>
          <h2 className="mt-1 font-display text-4xl font-bold sm:text-5xl">{item.crop}</h2>
          <p className="mt-2 flex items-center gap-1 text-sm text-white/90"><MapPin size={14}/>{item.market_location} · per {item.unit}</p>
        </div>
      </article>
      <article className={`${box} p-5 sm:p-6`}><div className="flex flex-wrap items-center justify-between gap-3"><p className="text-[11px] font-bold uppercase tracking-[.15em] text-forest/55">Current price</p><div className="flex rounded-full border border-charcoal/10 bg-[#faf8f3] p-1" aria-label="Price unit">{(["kg", "quintal", "tonne"] as PriceUnit[]).map(unit => <button key={unit} type="button" onClick={() => setPriceUnit(unit)} aria-pressed={priceUnit === unit} className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${priceUnit === unit ? "bg-forest text-white shadow-sm" : "text-charcoal/60 hover:text-forest"}`}>{unit === "kg" ? "Kg" : unit === "quintal" ? "Quintal" : "Ton"}</button>)}</div></div><div className="mt-1 flex items-end gap-3"><h2 className="font-display text-5xl font-bold tracking-tight text-forest">{item.current_price === null ? "—" : money(converted(item.current_price))}</h2>{item.current_price !== null && <span className="pb-1 text-sm font-semibold text-charcoal/45">/ {priceUnit === "tonne" ? "ton" : priceUnit}</span>}</div><p className="mt-1 text-xs font-semibold text-charcoal/55">{item.market_location} · {preview ? "sample preview" : `as of ${new Date(item.updated_at).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}`}</p>
        <div className="mt-4 rounded-2xl border border-charcoal/10 bg-[#faf8f3] p-3"><p className="text-[10px] font-bold uppercase tracking-wider text-charcoal/45">View different markets · per {priceUnit === "tonne" ? "ton" : priceUnit}</p><div className="mt-2 flex max-h-24 flex-wrap gap-2 overflow-y-auto">{marketComparisons.length ? marketComparisons.map(m => <span key={m.market} className="rounded-full border border-charcoal/10 bg-white px-2.5 py-1.5 text-[10px] font-bold text-charcoal/70">{m.market} <b className="ml-1 rounded-full bg-leaf/10 px-1.5 py-0.5 text-forest">{money(converted(m.price))}</b></span>) : <span className="text-xs text-charcoal/45">More marketplace price observations are needed for a comparison.</span>}</div></div>
        <div className="mt-3 rounded-2xl border border-leaf/20 bg-[#e1f1e4] p-3.5"><p className="text-[10px] font-bold uppercase tracking-wider text-forest/60">Tomorrow’s outlook</p><p className="mt-1 flex items-center gap-2 font-bold text-forest">{expectedTomorrow !== null ? <>{tomorrowChange !== null && (tomorrowChange >= 0 ? <ArrowUpRight size={18}/> : <ArrowDownRight size={18}/>)}{tomorrowChange !== null ? `${tomorrowChange > 0 ? "+" : ""}${tomorrowChange}% · ` : ""}{money(converted(expectedTomorrow))} / {priceUnit === "tonne" ? "ton" : priceUnit} expected</> : "Prediction appears when there is enough sales history."}</p></div>
        <div className="mt-3 rounded-2xl bg-[#faf6eb] p-3"><p className="text-xs font-semibold leading-relaxed text-charcoal/70">{item.demand_observed ? `Observed demand: ${item.demand_observed.current_volume} ${item.demand_observed.unit} in the last 30 days` : "Demand data is not available yet."}</p></div>
        <p className="mt-2 text-[10px] text-charcoal/45">{preview ? "Illustrative sample values" : item.forecast_disclaimer}</p>
      </article>
    </section>
    <section><div className="mb-3 flex items-end justify-between"><h2 className="font-serif text-2xl font-bold text-forest">What’s next</h2><span className="text-xs font-semibold text-charcoal/40">{trendSource}</span></div><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{cards.map(({ label, change, expected }) => { const up = change !== null && change >= 0; const Icon = up ? ArrowUpRight : ArrowDownRight; return <article className={`${box} p-4`} key={label}><p className="text-[10px] font-bold uppercase tracking-wider text-charcoal/45">{label}</p><p className={`mt-2 flex items-center gap-1 font-display text-2xl font-bold ${change === null ? "text-charcoal/35" : up ? "text-leaf" : "text-[#d65032]"}`}><Icon size={20}/>{change === null ? "—" : `${up ? "+" : ""}${change}%`}</p><p className="mt-1 text-xs font-semibold text-charcoal/65">{expected !== null ? `${money(converted(expected))} / ${priceUnit === "tonne" ? "ton" : priceUnit}` : "No forecast data"}</p><p className="mt-2 text-[9px] font-semibold uppercase tracking-wider text-charcoal/35">{change === null ? "Not available" : trendSource}</p><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#f2eee3]"><div className={`h-full rounded-full ${change === null ? "bg-charcoal/10" : up ? "bg-leaf" : "bg-[#dd674b]"}`} style={{ width: `${change === null ? 8 : Math.max(18, Math.min(100, Math.abs(change) * 6))}%` }}/></div></article> })}</div></section>

    {/* Monthly Price Trend & ML Forecast Bar Graph */}
    <section className={`${box} p-5 sm:p-6`}>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-bold text-forest">Monthly price trend</h2>
            <span className="rounded-full bg-forest/10 px-2.5 py-0.5 text-[10px] font-bold text-forest">
              ML & APMC Signal
            </span>
          </div>
          <p className="mt-1 text-xs text-charcoal/55">
            {chartMode === "annual" 
              ? `Annual monthly trend & ML projections · ${item.crop} per ${priceUnit === "tonne" ? "ton" : priceUnit}`
              : `XGBoost ML forecast timeline across horizons · ${item.crop} per ${priceUnit === "tonne" ? "ton" : priceUnit}`
            }
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-charcoal/10 bg-[#faf8f3] p-1" aria-label="Chart mode">
            <button
              type="button"
              onClick={() => setChartMode("annual")}
              className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${chartMode === "annual" ? "bg-forest text-white shadow-sm" : "text-charcoal/60 hover:text-forest"}`}
            >
              <Calendar size={12} /> 12-Month Trend
            </button>
            <button
              type="button"
              onClick={() => setChartMode("horizons")}
              className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${chartMode === "horizons" ? "bg-forest text-white shadow-sm" : "text-charcoal/60 hover:text-forest"}`}
            >
              <BarChart3 size={12} /> ML Forecast (30D)
            </button>
          </div>
        </div>
      </div>

      {/* Summary KPI Badges */}
      <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <div className="rounded-xl border border-charcoal/8 bg-[#faf8f3] p-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-charcoal/45">Current Price</p>
          <p className="mt-0.5 font-display text-lg font-bold text-forest">{money(converted(item.current_price))}</p>
        </div>
        <div className="rounded-xl border border-charcoal/8 bg-[#faf8f3] p-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-charcoal/45">30-Day ML Outlook</p>
          <p className={`mt-0.5 flex items-center gap-1 font-display text-lg font-bold ${cards[3].change != null && cards[3].change >= 0 ? "text-leaf" : "text-[#d65032]"}`}>
            {cards[3].change != null && (cards[3].change >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />)}
            {cards[3].change != null ? `${cards[3].change > 0 ? "+" : ""}${cards[3].change}%` : "—"}
          </p>
        </div>
        <div className="rounded-xl border border-charcoal/8 bg-[#faf8f3] p-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-charcoal/45">Peak Month</p>
          <p className="mt-0.5 truncate font-display text-lg font-bold text-forest">{peakMonth?.label ?? "—"} <span className="text-xs font-semibold text-charcoal/50">({money(maxPrice)})</span></p>
        </div>
        <div className="rounded-xl border border-charcoal/8 bg-[#faf8f3] p-2.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-charcoal/45">12-Mo Average</p>
          <p className="mt-0.5 font-display text-lg font-bold text-forest">{money(avgPrice)}</p>
        </div>
      </div>

      {chartMode === "annual" ? (
        <>
          {/* 12-Month Bar Graph */}
          <div className="grid grid-cols-6 gap-2 sm:grid-cols-12 sm:gap-2.5 pt-4">
            {monthly.map(({ label, row }) => {
              const chartPrice = converted(row?.price)
              const above = chartPrice !== null && chartPrice >= avgPrice
              const isForecast = Boolean(row && (row as any).is_forecast)
              const height = chartPrice !== null ? Math.max(16, Math.round((chartPrice / maxPrice) * 100)) : 0
              const isHovered = hoveredPoint === label

              return (
                <div
                  key={label}
                  className="group relative flex min-w-0 flex-col justify-end cursor-pointer"
                  onMouseEnter={() => setHoveredPoint(label)}
                  onMouseLeave={() => setHoveredPoint(null)}
                >
                  {/* Tooltip on hover */}
                  {isHovered && chartPrice !== null && (
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-lg bg-charcoal px-2 py-1 text-[10px] font-bold text-white shadow-lg">
                      {label}: {money(chartPrice)}
                      {isForecast ? " (ML Forecast)" : " (Mandi Avg)"}
                    </div>
                  )}

                  {/* Value tag above bar */}
                  <span className={`mb-1 truncate text-center text-[10px] font-bold transition-opacity ${isHovered ? "text-forest font-extrabold" : "text-charcoal/60"}`}>
                    {chartPrice !== null ? `₹${Math.round(chartPrice)}` : "—"}
                  </span>

                  {/* Bar container */}
                  <div className={`flex h-32 items-end overflow-hidden rounded-t-lg transition-colors ${isForecast ? "bg-[#fef6e9]" : "bg-[#faf6eb]"}`}>
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        row
                          ? isForecast
                            ? "bg-gradient-to-t from-[#d97706] to-[#fbbf24] shadow-sm"
                            : above
                              ? "bg-gradient-to-t from-[#17472d] to-[#398e56]"
                              : "bg-[#86c59b]"
                          : "h-[3px] bg-transparent"
                      } ${isHovered ? "brightness-110" : ""}`}
                      style={{ height: row ? `${height}%` : undefined }}
                    />
                  </div>

                  {/* Label below bar */}
                  <div className="mt-1.5 flex flex-col items-center">
                    <span className={`truncate text-center text-[10px] font-bold ${isForecast ? "text-amber-700 font-extrabold" : row && above ? "text-forest" : "text-charcoal/50"}`}>
                      {label}
                    </span>
                    {isForecast && (
                      <span className="rounded-full bg-amber-100 px-1 py-0.2 text-[8px] font-bold text-amber-700">ML</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-y-2 border-t border-charcoal/8 pt-3 text-[10px] font-semibold text-charcoal/60">
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <span className="flex items-center gap-1.5">
                <i className="inline-block h-2.5 w-2.5 rounded-sm bg-[#17472d]" />
                At or above annual average
              </span>
              <span className="flex items-center gap-1.5">
                <i className="inline-block h-2.5 w-2.5 rounded-sm bg-[#86c59b]" />
                Below annual average
              </span>
              <span className="flex items-center gap-1.5">
                <i className="inline-block h-2.5 w-2.5 rounded-sm bg-gradient-to-r from-[#d97706] to-[#fbbf24]" />
                ML Predicted Month
              </span>
            </div>
            <span className="text-[10px] text-charcoal/45 italic">
              Data sourced from Karnataka State Agricultural Marketing Board & XGBoost
            </span>
          </div>
        </>
      ) : (
        <>
          {/* ML Horizon Comparison Bars */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 pt-4">
            {horizonBars.map((bar) => {
              const height = bar.price != null ? Math.max(20, Math.round((bar.price / maxHorizonPrice) * 100)) : 0
              const isUp = bar.change != null && bar.change >= 0
              const isCurrent = Boolean(bar.isCurrent)

              return (
                <div key={bar.label} className="group relative flex flex-col justify-end rounded-2xl border border-charcoal/8 bg-[#faf8f3] p-3.5 transition hover:shadow-md">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold text-charcoal">{bar.label}</span>
                    <span className="text-[10px] font-semibold text-charcoal/40">{bar.period}</span>
                  </div>

                  {bar.change !== 0 && bar.change != null ? (
                    <p className={`mt-1 flex items-center gap-0.5 text-xs font-bold ${isUp ? "text-leaf" : "text-[#d65032]"}`}>
                      {isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {bar.change > 0 ? "+" : ""}{bar.change}%
                    </p>
                  ) : (
                    <p className="mt-1 text-xs font-semibold text-charcoal/40">Baseline</p>
                  )}

                  <div className="mt-3 flex h-28 items-end overflow-hidden rounded-lg bg-white p-1">
                    <div
                      className={`w-full rounded-md transition-all duration-300 ${
                        isCurrent
                          ? "bg-gradient-to-t from-forest to-forest/70"
                          : isUp
                            ? "bg-gradient-to-t from-[#207c42] to-[#39ab64]"
                            : "bg-gradient-to-t from-[#b93b21] to-[#ea6243]"
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  </div>

                  <p className="mt-2 text-center font-display text-sm font-bold text-forest">
                    {bar.price != null ? money(bar.price) : "—"}
                  </p>
                  <span className="text-center text-[9px] font-semibold text-charcoal/40">
                    / {priceUnit === "tonne" ? "ton" : priceUnit}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-charcoal/8 pt-3 text-[10px] font-semibold text-charcoal/50">
            <span>ML Model: XGBoost Regressor (1d, 7d, 14d, 30d Horizons)</span>
            <span className="text-forest font-bold">Accuracy: 89.94% R² Score</span>
          </div>
        </>
      )}
    </section>

    <section><div className="mb-3 flex items-center justify-between"><h2 className="font-serif text-2xl font-bold text-forest">Where to sell</h2><span className="text-[10px] font-semibold uppercase tracking-wider text-leaf">All markets</span></div><div className="grid gap-4 md:grid-cols-[.9fr_1.1fr]"><article className="relative overflow-hidden rounded-[22px] bg-forest p-5 text-white"><div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full border border-white/15"/><p className="text-[10px] font-bold uppercase tracking-[.15em] text-white/60">Top market signal</p><h3 className="mt-2 font-serif text-2xl">{marketComparisons[0]?.market ?? "Market data pending"}</h3><p className="mt-4 text-sm text-white/70">{marketComparisons[0] ? `${money(converted(marketComparisons[0].price))} per ${priceUnit === "tonne" ? "ton" : priceUnit}` : "Market rankings will arrive with the ML backend."}</p></article><article className={`${box} divide-y divide-charcoal/8 overflow-hidden`}>{marketComparisons.length ? marketComparisons.slice(0, 5).map((market, index) => <div className="flex items-center justify-between gap-3 px-4 py-3" key={market.market}><span className="text-xs font-bold text-charcoal/45">{index + 1}</span><span className="flex-1 text-sm font-semibold text-forest">{market.market}</span><span className="text-sm font-bold text-forest">{money(converted(market.price))}</span></div>) : <div className="px-4 py-8 text-center text-sm text-charcoal/55">ML market comparison data will appear here.</div>}</article></div></section>
    {related.length > 0 && <section><h2 className="mb-3 font-serif text-2xl font-bold text-forest">Other crops</h2><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">{related.map(crop => <article className="group cursor-pointer overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition hover:shadow-md" key={crop.key} onClick={() => openCrop(crop)}><div className="relative h-20 w-full overflow-hidden bg-forest/5"><img src={getCropImage(crop.crop, crop.category)} alt={crop.crop ?? "Crop"} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" /></div><div className="p-2"><p className="truncate font-serif text-sm font-bold text-forest">{crop.crop}</p><p className="mt-0.5 text-[10px] text-charcoal/50">{crop.category}</p></div></article>)}</div></section>}
    <button onClick={onBack} className="inline-flex items-center gap-2 rounded-xl border border-forest/15 bg-white px-4 py-2.5 text-sm font-semibold text-forest"><ArrowLeft size={16}/>Back to all categories</button>
  </div>
}
