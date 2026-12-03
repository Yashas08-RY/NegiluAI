import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  LayoutDashboard,
  Plus,
  Package,
  PackageCheck,
  ClipboardList,
  ShoppingBag,
  Sprout,
  IndianRupee,
  User,
  Settings,
  LogOut,
  Bell,
  ChevronRight,
  CheckCircle,
  ArrowRight,
  BarChart3,
  Lightbulb,
  Menu,
  X,
  CreditCard,
  WalletCards,
} from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"
import { api, resultsOf } from "../api"
import { useAuth } from "../auth/AuthContext"
import type { MarketInsightsData } from "../types/marketInsights"

const money = (v: string | number) => "₹" + Number(v).toLocaleString("en-IN")

export default function FarmerDashboardPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { user, logout } = useAuth()
  const [overview, setOverview] = useState<any>(null)
  const [sales, setSales] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [marketInsights, setMarketInsights] = useState<MarketInsightsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [timeFilter, setTimeFilter] = useState("This Month")
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const farmerName = user?.username || "Farmer"

  useEffect(() => {
    const loadData = async () => {
      try {
        const [overviewData, salesData, productsData, insightsData] = await Promise.all([
          api.farmerOverview().catch(() => null),
          api.farmerSales().catch(() => ({ results: [] })),
          api.farmerProducts().catch(() => ({ results: [] })),
          api.farmerMarketInsights().catch(() => null),
        ])
        setOverview(overviewData)
        setSales(resultsOf(salesData))
        setProducts(resultsOf(productsData))
        setMarketInsights(insightsData)
      } catch (error) {
        console.error("Error loading farmer dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const periodSales = sales.filter((sale) => {
    const date = new Date(sale.ordered_at)
    if (Number.isNaN(date.getTime())) return false
    const now = new Date()
    return timeFilter === "This Year"
      ? date.getFullYear() === now.getFullYear()
      : date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth()
  })

  const chartGroups = periodSales.reduce<Map<string, { name: string; revenue: number }>>((groups, sale) => {
    const date = new Date(sale.ordered_at)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${timeFilter === "This Year" ? "00" : String(date.getDate()).padStart(2, "0")}`
    const label = date.toLocaleDateString("en-IN", timeFilter === "This Year"
      ? { month: "short" }
      : { month: "short", day: "numeric" })
    groups.set(key, { name: label, revenue: (groups.get(key)?.revenue ?? 0) + Number(sale.subtotal) })
    return groups
  }, new Map<string, { name: string; revenue: number }>())
  const chartData = Array.from(chartGroups.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, value]) => value)

  const productById = new Map(products.map((product) => [product.id, product]))
  const productSales = new Map<number, { name: string; quantity: number; revenue: number; orderIds: Set<number> }>()
  for (const sale of sales) {
    const entry = productSales.get(sale.product) ?? {
      name: sale.product_name,
      quantity: 0,
      revenue: 0,
      orderIds: new Set<number>(),
    }
    entry.quantity += Number(sale.quantity)
    entry.revenue += Number(sale.subtotal)
    entry.orderIds.add(sale.order_id)
    productSales.set(sale.product, entry)
  }
  const topProducts = Array.from(productSales.entries())
    .sort(([, a], [, b]) => b.revenue - a.revenue)
    .slice(0, 4)
    .map(([productId, product]) => {
      const listing = productById.get(productId)
      return {
        ...product,
        image: listing?.images?.find((image: any) => image.is_primary)?.image || listing?.images?.[0]?.image || "",
        unit: listing?.unit || "",
      }
    })

  const ordersById = new Map<number, {
    id: number
    products: Set<string>
    buyer: string
    itemCount: number
    amount: number
    status: string
  }>()
  for (const sale of sales) {
    const order = ordersById.get(sale.order_id) ?? {
      id: sale.order_id,
      products: new Set<string>(),
      buyer: sale.buyer_username,
      itemCount: 0,
      amount: 0,
      status: sale.order_status,
    }
    order.products.add(sale.product_name)
    order.itemCount += 1
    order.amount += Number(sale.subtotal)
    ordersById.set(sale.order_id, order)
  }
  const recentOrders = Array.from(ordersById.values()).slice(0, 4).map((order) => ({
    ...order,
    product: Array.from(order.products).join(", "),
    amount: money(order.amount),
  }))

  const sidebarNavItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, action: () => setActiveTab("dashboard") },
    { id: "add-product", label: "Add Product", icon: Plus, action: () => onNavigate("/farmer/products") },
    { id: "my-products", label: "My Products", icon: Package, action: () => onNavigate("/farmer/products") },
    { id: "orders", label: "Orders", icon: ShoppingBag, action: () => onNavigate("/farmer/orders") },
    { id: "payments", label: "Payments", icon: CreditCard, action: () => onNavigate("/farmer/payments") },
    { id: "wallet", label: "Wallet", icon: WalletCards, action: () => onNavigate("/farmer/wallet") },
    { id: "market-insights", label: "Market Insights", icon: Lightbulb, action: () => onNavigate("/farmer/market-insights") },
    { id: "crop-recommendation", label: "Crop Recommendation", icon: Sprout, action: () => onNavigate("/farmer/crop-recommendation") },
    { id: "sales-analytics", label: "Sales Analytics", icon: BarChart3, action: () => onNavigate("/farmer/sales-analytics") },
    { id: "profile", label: "Profile", icon: User, action: () => onNavigate("/profile") },
    { id: "settings", label: "Settings", icon: Settings, action: () => onNavigate("/profile") },
  ]

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-forest"></div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#faf8f3] font-sans text-charcoal">
      {/* ---------------------------------------------------------------------- */}
      {/* LEFT SIDEBAR: Brand Logo + Farmer Profile + Navigation Items           */}
      {/* ---------------------------------------------------------------------- */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-charcoal/10 bg-white p-6 transition-transform duration-300 lg:static lg:translate-x-0 ${
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col justify-between h-full">
          <div>
            {/* Top Brand Logo: ನೇಗಿಲುai */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate("/")}>
                
                <span className="font-display text-2xl font-bold tracking-tight text-charcoal">
                  <span className="font-kannada">Farmer Dashboard</span>
                  
                </span>
              </div>
              <button className="lg:hidden text-charcoal/60" onClick={() => setMobileSidebarOpen(false)}>
                <X size={20} />
              </button>
            </div>

            {/* Farmer Badge Card */}
            <div className="mb-6 flex items-center gap-3 rounded-2xl border border-charcoal/10 bg-sand-200/40 p-3">
              <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest-100 text-forest font-bold text-lg">
                <User size={22} className="text-forest-600" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="truncate text-sm font-bold text-charcoal">{farmerName}</h4>
                <div className={`flex items-center gap-1 text-[11px] font-semibold ${user?.farmer_profile?.is_verified ? "text-leaf" : "text-harvest-600"}`}>
                  <span>{user?.farmer_profile?.is_verified ? "Verified farmer" : "Verification pending"}</span>
                  {user?.farmer_profile?.is_verified && <CheckCircle size={12} className="fill-current text-leaf" />}
                </div>
              </div>
            </div>

            {/* Sidebar Navigation Items */}
            <nav className="space-y-1">
              {sidebarNavItems.map((item) => {
                const Icon = item.icon
                const isActive = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    onClick={item.action}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-forest text-cream shadow-md shadow-forest/20"
                        : "text-charcoal/70 hover:bg-sand-200/50 hover:text-forest"
                    }`}
                  >
                    <Icon size={18} className={isActive ? "text-cream" : "text-charcoal/60"} />
                    <span className="truncate">{item.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Sidebar Logout Button */}
          <div className="pt-4 border-t border-charcoal/10">
            <button
              onClick={() => {
                logout()
                onNavigate("/")
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold text-red-600 transition-colors hover:bg-red-50"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-charcoal/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* ---------------------------------------------------------------------- */}
      {/* MAIN DASHBOARD CONTENT AREA                                            */}
      {/* ---------------------------------------------------------------------- */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-charcoal/10 bg-white/80 px-6 py-4 backdrop-blur-md lg:px-8">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-xl text-charcoal/70 hover:bg-sand"
              onClick={() => setMobileSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>
            
          </div>

          <div className="flex items-center gap-4">
            {/* Notification Bell */}
            <button className="relative grid h-10 w-10 place-items-center rounded-full border border-charcoal/15 bg-white text-charcoal/70 transition-colors hover:border-forest hover:text-forest shadow-xs">
              <Bell size={18} />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-harvest" />
            </button>

            {/* Profile Avatar Pill */}
            <div
              onClick={() => onNavigate("/profile")}
              className="flex items-center gap-2.5 cursor-pointer rounded-full border border-charcoal/15 bg-white px-3 py-1.5 shadow-xs hover:border-forest transition-all"
            >
              <div className="grid h-7 w-7 place-items-center rounded-full bg-forest text-cream text-xs font-bold">
                {farmerName.charAt(0).toUpperCase()}
              </div>
              <span className="hidden text-xs font-bold text-charcoal sm:inline">{farmerName}</span>
              <ChevronRight size={14} className="text-charcoal/40" />
            </div>
          </div>
        </header>

        {/* Dashboard Body Container */}
        <div className="p-6 sm:p-8 lg:p-10 space-y-8 max-w-7xl mx-auto">
          {/* Welcome Banner Row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl">
                Welcome back, <span className="font-bold text-forest">{farmerName}</span>!
              </h2>
              <p className="mt-1 text-xs text-charcoal/60 sm:text-sm">
                Here&rsquo;s what&rsquo;s happening with your farm today.
              </p>
            </div>

            <button
              onClick={() => onNavigate("/farmer/products")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold text-cream shadow-md transition-all hover:bg-forest-600 hover:shadow-lg active:scale-95 sm:text-sm"
            >
              <Plus size={18} /> Add New Product
            </button>
          </div>

          {/* 4 Summary Stat Metric Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Card 1: Total Products */}
            <div className="rounded-3xl border border-charcoal/10 bg-white p-5 shadow-xs transition-all hover:shadow-md">
              <div className="flex items-center justify-between mb-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-leaf/15 text-leaf">
                  <Package size={24} strokeWidth={2} />
                </div>
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Total Products</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-charcoal sm:text-3xl">
                {overview?.total_products ?? "—"}
              </h3>
              <p className="mt-1 text-[11px] text-charcoal/50">Listed on marketplace</p>
            </div>

            {/* Card 2: Total Orders */}
            <div className="rounded-3xl border border-charcoal/10 bg-white p-5 shadow-xs transition-all hover:shadow-md">
              <div className="flex items-center justify-between mb-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-500/15 text-blue-600">
                  <ShoppingBag size={24} strokeWidth={2} />
                </div>
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Total Orders</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-charcoal sm:text-3xl">
                {overview?.total_orders ?? "—"}
              </h3>
              <p className="mt-1 text-[11px] text-charcoal/50">Orders received</p>
            </div>

            {/* Card 3: Total Sales */}
            <div className="rounded-3xl border border-charcoal/10 bg-white p-5 shadow-xs transition-all hover:shadow-md">
              <div className="flex items-center justify-between mb-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-harvest/20 text-forest">
                  <BarChart3 size={24} strokeWidth={2} />
                </div>
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Total Sales</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-charcoal sm:text-3xl">
                {overview ? money(overview.total_revenue) : "—"}
              </h3>
              <p className="mt-1 text-[11px] text-charcoal/50">Completed and active paid orders</p>
            </div>

            {/* Card 4: Average Rating */}
            <div className="rounded-3xl border border-charcoal/10 bg-white p-5 shadow-xs transition-all hover:shadow-md">
              <div className="flex items-center justify-between mb-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-purple-500/15 text-purple-600">
                  <PackageCheck size={24} strokeWidth={2} className="text-purple-600" />
                </div>
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-charcoal/50">Items Sold</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-charcoal sm:text-3xl">
                  {overview?.items_sold ?? "—"}
                </h3>
              <p className="mt-1 text-[11px] text-charcoal/50">Across completed and active paid orders</p>
            </div>
          </div>

          {/* Main Middle Row: Sales Overview Chart + Top Selling Products */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Sales Overview Chart (2/3 Col) */}
            <div className="rounded-3xl border border-charcoal/10 bg-white p-6 shadow-xs lg:col-span-2">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-charcoal sm:text-xl">Sales Overview</h3>
                  <p className="text-xs text-charcoal/50">Revenue from your sales in the selected period</p>
                </div>
                <select
                  value={timeFilter}
                  onChange={(e) => setTimeFilter(e.target.value)}
                  className="rounded-xl border border-charcoal/15 bg-sand-200/30 px-3 py-1.5 text-xs font-semibold text-charcoal outline-none focus:border-forest"
                >
                  <option value="This Month">This Month</option>
                  <option value="This Year">This Year</option>
                </select>
              </div>

              {chartData.length > 0 ? <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1e4d3b" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#1e4d3b" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
                    <XAxis dataKey="name" stroke="rgba(0,0,0,0.4)" tick={{ fill: "rgba(0,0,0,0.5)", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis stroke="rgba(0,0,0,0.4)" tick={{ fill: "rgba(0,0,0,0.5)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
                    <Tooltip contentStyle={{ backgroundColor: "#1e4d3b", border: "none", borderRadius: "12px", color: "#ffffff" }} itemStyle={{ color: "#f4c430" }} />
                    <Area type="monotone" dataKey="revenue" stroke="#1e4d3b" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div> : <div className="flex h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-charcoal/15 bg-sand/30 px-6 text-center">
                <BarChart3 className="h-8 w-8 text-forest/45" />
                <p className="mt-3 text-sm font-semibold text-charcoal">No sales in this period yet</p>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-charcoal/55">Once customers place orders for your products, revenue activity will appear here.</p>
              </div>}
            </div>

            {/* Top Selling Products (1/3 Col) */}
            <div className="rounded-3xl border border-charcoal/10 bg-white p-6 shadow-xs">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-charcoal">Products in recent sales</h3>
                <button onClick={() => onNavigate("/farmer/products")} className="text-xs font-bold text-forest hover:underline">
                  View All
                </button>
              </div>

              <div className="space-y-4">
                {topProducts.length > 0 ? topProducts.map((p, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-2xl transition hover:bg-sand-200/30">
                    <div className="flex items-center gap-3">
                      {p.image ? <img src={p.image} alt={p.name} className="h-12 w-12 rounded-xl object-cover border border-charcoal/10" /> : <div className="grid h-12 w-12 place-items-center rounded-xl bg-sand text-forest"><Sprout size={20} /></div>}
                      <div>
                        <h4 className="font-bold text-sm text-charcoal">{p.name}</h4>
                        <p className="text-xs text-charcoal/50">{p.quantity} {p.unit || "units"} · {p.orderIds.size} orders</p>
                      </div>
                    </div>
                    <span className="font-display font-bold text-sm text-forest">{money(p.revenue)}</span>
                  </div>
                )) : <p className="rounded-2xl bg-sand/40 px-4 py-6 text-center text-sm text-charcoal/55">Your product sales will appear here after your first order.</p>}
              </div>
            </div>
          </div>

          {/* Bottom Row: Recent Orders Table + Market Insights */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Recent Orders Table (2/3 Col) */}
            <div className="rounded-3xl border border-charcoal/10 bg-white p-6 shadow-xs lg:col-span-2">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-charcoal">Recent Orders</h3>
                <button onClick={() => onNavigate("/farmer/orders")} className="text-xs font-bold text-forest hover:underline">
                  View All
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-charcoal/10 text-charcoal/50 font-bold uppercase tracking-wider">
                      <th className="pb-3 pl-2">Order ID</th>
                      <th className="pb-3">Product</th>
                      <th className="pb-3">Buyer</th>
                      <th className="pb-3">Items</th>
                      <th className="pb-3">Amount</th>
                      <th className="pb-3 pr-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-charcoal/5">
                    {recentOrders.map((ord, idx) => (
                      <tr key={idx} className="hover:bg-sand-200/30 transition">
                        <td className="py-3.5 pl-2 font-mono font-bold text-charcoal">#{ord.id}</td>
                        <td className="py-3.5 font-bold text-charcoal">{ord.product}</td>
                        <td className="py-3.5 text-charcoal/70">{ord.buyer}</td>
                        <td className="py-3.5 text-charcoal/70">{ord.itemCount} line{ord.itemCount === 1 ? "" : "s"}</td>
                        <td className="py-3.5 font-bold text-forest">{ord.amount}</td>
                        <td className="py-3.5 pr-2 text-right">
                          <span
                            className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ${
                              ord.status.toLowerCase() === "delivered"
                                ? "bg-leaf/15 text-leaf"
                                : ord.status.toLowerCase() === "shipped"
                                ? "bg-blue-500/15 text-blue-600"
                                : ord.status.toLowerCase() === "processing"
                                ? "bg-harvest/25 text-harvest-600"
                                : "bg-forest/15 text-forest"
                            }`}
                          >
                            {ord.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {recentOrders.length === 0 && <tr><td colSpan={6} className="py-10 text-center text-sm text-charcoal/55">Your order activity will appear here.</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Automatic marketplace insights */}
            <div className="rounded-3xl border border-charcoal/10 bg-white p-6 shadow-xs">
              <div className="mb-5 flex items-center justify-between gap-2">
                <h3 className="font-serif text-lg font-bold text-charcoal">Market Insights</h3>
                <span className="rounded-full bg-leaf/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-leaf">Live data</span>
              </div>
              {marketInsights?.crop ? <div className="rounded-2xl border border-charcoal/8 bg-sand/30 p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-charcoal/45">{marketInsights.crop} · {marketInsights.market_location} · per {marketInsights.unit}</p>
                <p className="mt-1 font-display text-3xl font-bold text-forest">{marketInsights.current_price === null ? "Price unavailable" : money(marketInsights.current_price)}</p>
                <div className="mt-3 flex items-center justify-between border-t border-charcoal/10 pt-3 text-xs"><span className="text-charcoal/55">Expected price</span><span className="font-semibold text-charcoal/70">{marketInsights.expected_price !== null ? `${money(marketInsights.expected_price)} / ${marketInsights.unit} · ${marketInsights.forecast_status === "available" && marketInsights.forecast_method?.trained ? "model" : "baseline"}` : marketInsights.forecast_status === "unavailable" ? "Forecast service unavailable" : "Insufficient history"}</span></div>
                <div className="mt-3 flex items-center justify-between text-xs"><span className="text-charcoal/55">30-day market demand</span><span className="font-semibold text-forest">{marketInsights.demand_observed ? `${marketInsights.demand_observed.current_volume} ${marketInsights.demand_observed.unit}${marketInsights.demand_observed.change_percent === null ? "" : ` · ${marketInsights.demand_observed.change_percent > 0 ? "+" : ""}${marketInsights.demand_observed.change_percent}%`}` : "No recent sales data"}</span></div>
                <p className="mt-3 text-[10px] leading-relaxed text-charcoal/45">Listing and paid-order data; not official mandi pricing.</p>
              </div> : <p className="rounded-2xl bg-sand/30 p-4 text-sm text-charcoal/55">{marketInsights ? "Add an approved product listing to see market prices." : "Market insights are unavailable right now."}</p>}
              <button onClick={() => onNavigate("/farmer/market-insights")} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline">View all insights <ChevronRight size={16} /></button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 border-t border-charcoal/10 bg-white py-6 text-center text-xs text-charcoal/50">
          &copy; {new Date().getFullYear()} <span className="font-kannada font-bold text-charcoal">ನೇಗಿಲು</span><span className="font-bold text-forest-500">ai</span>. All rights reserved.
        </footer>
      </main>
    </div>
  )
}
