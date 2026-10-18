import { useEffect, useMemo, useState, type ReactNode } from "react"
import { ArrowLeft, BarChart3, IndianRupee, Package, ShoppingBag, Sprout } from "lucide-react"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { api, resultsOf, type FarmerSaleItem } from "../api"

const money = (value: number) => `₹${value.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`

export default function FarmerSalesAnalyticsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [sales, setSales] = useState<FarmerSaleItem[]>([])
  const [period, setPeriod] = useState<"month" | "year">("month")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.farmerSales().then(data => setSales(resultsOf(data))).finally(() => setLoading(false))
  }, [])

  const periodSales = useMemo(() => {
    const now = new Date()
    return sales.filter(sale => {
      const date = new Date(sale.ordered_at)
      if (Number.isNaN(date.getTime()) || date.getFullYear() !== now.getFullYear()) return false
      return period === "year" || date.getMonth() === now.getMonth()
    })
  }, [sales, period])
  const totalRevenue = periodSales.reduce((sum, sale) => sum + Number(sale.subtotal), 0)
  const unitsSold = periodSales.reduce((sum, sale) => sum + Number(sale.quantity), 0)
  const orderCount = new Set(periodSales.map(sale => sale.order_id)).size
  const chartData = useMemo(() => {
    const entries = new Map<string, { label: string; revenue: number }>()
    periodSales.forEach(sale => {
      const date = new Date(sale.ordered_at)
      const key = period === "year" ? `${date.getFullYear()}-${date.getMonth()}` : date.toISOString().slice(0, 10)
      const label = date.toLocaleDateString("en-IN", period === "year" ? { month: "short" } : { month: "short", day: "numeric" })
      entries.set(key, { label, revenue: (entries.get(key)?.revenue ?? 0) + Number(sale.subtotal) })
    })
    return [...entries.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([, row]) => row)
  }, [period, periodSales])
  const topCrops = useMemo(() => {
    const entries = new Map<string, { name: string; revenue: number; quantity: number }>()
    periodSales.forEach(sale => {
      const value = entries.get(sale.product_name) ?? { name: sale.product_name, revenue: 0, quantity: 0 }
      value.revenue += Number(sale.subtotal); value.quantity += Number(sale.quantity); entries.set(sale.product_name, value)
    })
    return [...entries.values()].sort((a, b) => b.revenue - a.revenue).slice(0, 5)
  }, [periodSales])

  return <main className="min-h-screen bg-[#faf8f3] px-4 py-8 text-charcoal sm:px-6 lg:px-8"><div className="mx-auto max-w-6xl">
    <button onClick={() => onNavigate("/farmer/dashboard")} className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline"><ArrowLeft size={17}/>Farmer dashboard</button>
    <header className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-forest/60">Farmer workspace</p><h1 className="mt-1 font-serif text-3xl text-forest sm:text-4xl">Sales analytics</h1><p className="mt-2 text-sm text-charcoal/60">Track paid sales, revenue, and the crops customers buy most.</p></div><div className="flex rounded-xl border border-charcoal/10 bg-white p-1"><button onClick={() => setPeriod("month")} className={`rounded-lg px-3 py-2 text-xs font-bold ${period === "month" ? "bg-forest text-white" : "text-charcoal/55"}`}>This month</button><button onClick={() => setPeriod("year")} className={`rounded-lg px-3 py-2 text-xs font-bold ${period === "year" ? "bg-forest text-white" : "text-charcoal/55"}`}>This year</button></div></header>
    {loading ? <div className="grid min-h-64 place-items-center"><span className="h-7 w-7 animate-spin rounded-full border-2 border-forest/20 border-t-forest"/></div> : <><section className="mt-7 grid gap-4 sm:grid-cols-3"><Metric icon={<IndianRupee/>} label="Revenue" value={money(totalRevenue)} note="Paid orders in selected period"/><Metric icon={<ShoppingBag/>} label="Orders" value={String(orderCount)} note="Completed customer orders"/><Metric icon={<Package/>} label="Units sold" value={String(unitsSold)} note="Total items delivered"/></section>
    <section className="mt-6 grid gap-6 lg:grid-cols-[1.55fr_.85fr]"><article className="rounded-3xl border border-charcoal/10 bg-white p-5 shadow-sm sm:p-6"><div className="flex items-start gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-forest/10 text-forest"><BarChart3 size={20}/></span><div><h2 className="font-serif text-xl font-bold text-forest">Revenue trend</h2><p className="text-xs text-charcoal/55">Paid sales over the selected period</p></div></div>{chartData.length ? <div className="mt-5 h-64"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="sales-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2b7a45" stopOpacity={.3}/><stop offset="100%" stopColor="#2b7a45" stopOpacity={0}/></linearGradient></defs><CartesianGrid vertical={false} stroke="rgba(28,28,24,.08)"/><XAxis dataKey="label" fontSize={11} tickLine={false} axisLine={false}/><YAxis tickFormatter={value => `₹${Math.round(value / 1000)}k`} fontSize={11} tickLine={false} axisLine={false}/><Tooltip formatter={(value: number) => money(value)}/><Area dataKey="revenue" type="monotone" stroke="#1e5631" strokeWidth={3} fill="url(#sales-area)"/></AreaChart></ResponsiveContainer></div> : <Empty message="No paid sales in this period yet."/>}</article>
    <article className="rounded-3xl border border-charcoal/10 bg-white p-5 shadow-sm sm:p-6"><div className="flex items-start gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-harvest/20 text-forest"><Sprout size={20}/></span><div><h2 className="font-serif text-xl font-bold text-forest">Top-selling crops</h2><p className="text-xs text-charcoal/55">Ranked by paid revenue</p></div></div><div className="mt-5 divide-y divide-charcoal/8">{topCrops.length ? topCrops.map((crop, index) => <div key={crop.name} className="flex items-center gap-3 py-3"><span className="grid h-7 w-7 place-items-center rounded-full bg-sand text-xs font-bold text-forest">{index + 1}</span><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-charcoal">{crop.name}</p><p className="text-xs text-charcoal/50">{crop.quantity} units sold</p></div><b className="text-sm text-forest">{money(crop.revenue)}</b></div>) : <Empty message="Your top crops will appear after paid orders."/>}</div></article></section></>}</div></main>
}

function Metric({ icon, label, value, note }: { icon: ReactNode; label: string; value: string; note: string }) { return <article className="rounded-3xl border border-charcoal/10 bg-white p-5 shadow-sm"><span className="grid h-10 w-10 place-items-center rounded-xl bg-forest/10 text-forest">{icon}</span><p className="mt-4 text-xs font-bold uppercase tracking-wider text-charcoal/50">{label}</p><p className="mt-1 font-display text-3xl font-bold text-forest">{value}</p><p className="mt-1 text-xs text-charcoal/50">{note}</p></article> }
function Empty({ message }: { message: string }) { return <div className="grid min-h-36 place-items-center rounded-2xl bg-[#faf8f3] px-5 text-center text-sm text-charcoal/55">{message}</div> }
