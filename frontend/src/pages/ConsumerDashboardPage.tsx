import { useEffect, useState } from "react"
import { Heart, LayoutDashboard, Loader2, Menu, Package, ReceiptText, ShoppingBag, Store, User, X, ChevronRight, IndianRupee, CreditCard, WalletCards } from "lucide-react"
import { api, resultsOf, type ApiOrder, type ApiProduct, type ApiWishlistItem } from "../api"
import { useAuth } from "../auth/AuthContext"

interface ConsumerDashboardPageProps { onNavigate: (path: string) => void }
const money = (value: string | number) => `₹${Number(value).toLocaleString("en-IN")}`

export default function ConsumerDashboardPage({ onNavigate }: ConsumerDashboardPageProps) {
  const { user } = useAuth()
  const [orders, setOrders] = useState<ApiOrder[]>([])
  const [wishlist, setWishlist] = useState<ApiWishlistItem[]>([])
  const [freshListings, setFreshListings] = useState<ApiProduct[]>([])
  const [cartCount, setCartCount] = useState(0)
  const [overviewSpent, setOverviewSpent] = useState<string | number | null>(null)
  const [orderCount, setOrderCount] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  useEffect(() => {
    const loadDashboard = async () => {
      setIsLoading(true)
      const [ordersData, wishlistData, productsData, cartData, overviewData] = await Promise.allSettled([
        api.orders(), api.wishlist(), api.listProducts(new URLSearchParams({ ordering: "-created_at" })), api.cart(), api.consumerOverview(),
      ])
      if (ordersData.status === "fulfilled") { setOrders(resultsOf(ordersData.value)); setOrderCount(ordersData.value.count) }
      if (wishlistData.status === "fulfilled") setWishlist(resultsOf(wishlistData.value))
      if (productsData.status === "fulfilled") setFreshListings(resultsOf(productsData.value).slice(0, 4))
      if (cartData.status === "fulfilled") setCartCount(cartData.value.items.length)
      if (overviewData.status === "fulfilled") { setOverviewSpent(overviewData.value.total_spent); setOrderCount(overviewData.value.total_orders); if (cartData.status !== "fulfilled") setCartCount(overviewData.value.cart_count) }
      setIsLoading(false)
    }
    loadDashboard().catch(() => setIsLoading(false))
  }, [])

  const consumerName = user?.username || "Consumer"
  const sideNav = [
    { label: "Dashboard", icon: LayoutDashboard, action: () => onNavigate("/consumer/dashboard"), active: true },
    { label: "Marketplace", icon: Store, action: () => onNavigate("/products") },
    { label: "My Orders", icon: ReceiptText, action: () => onNavigate("/orders") },
    { label: "Payments", icon: CreditCard, action: () => onNavigate("/consumer/payments") },
    { label: "Wallet", icon: WalletCards, action: () => onNavigate("/consumer/wallet") },
    { label: "Wishlist", icon: Heart, action: () => onNavigate("/wishlist") },
    { label: "Cart", icon: ShoppingBag, action: () => onNavigate("/cart") },
    { label: "Profile", icon: User, action: () => onNavigate("/profile") },
  ]

  if (isLoading) return <div className="flex min-h-screen items-center justify-center bg-[#faf8f3]"><Loader2 className="h-10 w-10 animate-spin text-forest" /></div>

  return <div className="flex min-h-screen bg-[#faf8f3] text-charcoal">
    <aside className={`fixed inset-y-0 left-0 z-40 w-72 transform border-r border-charcoal/10 bg-white p-6 transition-transform duration-300 lg:static lg:translate-x-0 ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex h-full flex-col justify-between"><div>
        <div className="mb-8 flex items-center justify-between"><h1 className="font-display text-2xl font-bold text-charcoal">Consumer Dashboard</h1><button onClick={() => setMobileSidebarOpen(false)} className="rounded-lg p-2 text-charcoal/60 hover:bg-sand lg:hidden" aria-label="Close menu"><X size={20} /></button></div>
        <div className="mb-7 flex items-center gap-3 rounded-2xl border border-charcoal/10 bg-sand-200/40 p-3.5"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest text-cream"><User size={21} /></span><span className="min-w-0"><span className="block truncate text-sm font-bold text-charcoal">{consumerName}</span><span className="mt-0.5 block text-[11px] font-semibold text-forest">Consumer account</span></span></div>
        <nav className="space-y-1" aria-label="Consumer dashboard navigation">{sideNav.map((item) => { const Icon = item.icon; return <button key={item.label} onClick={item.action} className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-semibold transition ${item.active ? "bg-forest text-cream shadow-md shadow-forest/20" : "text-charcoal/70 hover:bg-sand-200/50 hover:text-forest"}`}><Icon size={18} className={item.active ? "text-cream" : "text-charcoal/60"} />{item.label}</button> })}</nav>
      </div><p className="border-t border-charcoal/10 pt-4 text-xs leading-5 text-charcoal/50">Directly sourced produce from verified farmer listings.</p></div>
    </aside>
    {mobileSidebarOpen && <button aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-charcoal/45 lg:hidden" onClick={() => setMobileSidebarOpen(false)} />}
    <main className="min-w-0 flex-1">
      <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-charcoal/10 bg-white/85 px-5 backdrop-blur-md sm:px-8"><button onClick={() => setMobileSidebarOpen(true)} className="rounded-xl p-2 text-charcoal/70 hover:bg-sand lg:hidden" aria-label="Open navigation"><Menu size={22} /></button><span className="hidden text-sm font-semibold text-charcoal/55 lg:block">Consumer workspace</span><button onClick={() => onNavigate("/profile")} className="flex items-center gap-2.5 rounded-full border border-charcoal/15 bg-white px-3 py-1.5 text-left shadow-sm transition hover:border-forest"><span className="grid h-7 w-7 place-items-center rounded-full bg-forest text-xs font-bold text-cream">{consumerName.charAt(0).toUpperCase()}</span><span className="hidden text-xs font-bold text-charcoal sm:block">{consumerName}</span><ChevronRight size={14} className="text-charcoal/40" /></button></header>
      <div className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8 lg:p-10">
        <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="font-serif text-3xl text-charcoal sm:text-4xl">Welcome back, <span className="font-bold text-forest">{consumerName}</span></h2><p className="mt-2 text-sm text-charcoal/60">Manage your orders, saved products, and cart in one place.</p></div><button onClick={() => onNavigate("/products")} className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream shadow-md transition hover:bg-forest-600"><Store size={18} /> Browse Marketplace</button></section>
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><SummaryCard label="Total Orders" value={orderCount ?? "—"} detail="Orders placed" icon={ReceiptText} tone="bg-harvest/20 text-forest" onClick={() => onNavigate("/orders")} /><SummaryCard label="Total Spent" value={overviewSpent === null ? "—" : money(overviewSpent)} detail="Completed marketplace purchases" icon={IndianRupee} tone="bg-leaf/15 text-forest" /><SummaryCard label="Wishlist Items" value={wishlist.length} detail="Saved for later" icon={Heart} tone="bg-clay/15 text-clay" onClick={() => onNavigate("/wishlist")} /><SummaryCard label="Active Cart Items" value={cartCount} detail="Ready for checkout" icon={ShoppingBag} tone="bg-forest/10 text-forest" onClick={() => onNavigate("/cart")} /></section>
        <section className="grid gap-7 xl:grid-cols-3"><div className="space-y-7 xl:col-span-2"><PanelHeading title="Recent Orders" action="View all" onClick={() => onNavigate("/orders")} /><div className="overflow-hidden rounded-3xl border border-charcoal/10 bg-white shadow-sm">{orders.length ? <div className="divide-y divide-charcoal/10">{orders.slice(0, 5).map((order) => <button key={order.id} onClick={() => onNavigate("/orders")} className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-sand-200/30"><span><span className="block font-mono text-xs font-semibold text-charcoal/50">#{order.id} · {new Date(order.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span><span className="mt-2 block text-sm font-semibold text-charcoal">{order.items.length} {order.items.length === 1 ? "item" : "items"} · {money(order.total_amount)}</span></span><OrderStatus status={order.status} /></button>)}</div> : <EmptyState icon={ReceiptText} title="No orders yet" detail="Your marketplace orders will appear here." action="Browse marketplace" onClick={() => onNavigate("/products")} />}</div><PanelHeading title="Recently added" /><div className="grid gap-4 sm:grid-cols-2">{freshListings.length ? freshListings.map((product) => <button key={product.id} onClick={() => onNavigate(`/products/${product.id}`)} className="flex gap-4 rounded-2xl border border-charcoal/10 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-sand">{product.images[0]?.image ? <img src={product.images[0].image} alt="" className="h-full w-full object-cover" /> : <Package className="h-6 w-6 text-charcoal/30" />}</span><span className="min-w-0 self-center"><span className="block truncate text-sm font-bold text-charcoal">{product.name}</span><span className="mt-1 block truncate text-xs text-charcoal/55">{product.farmer.username}</span><span className="mt-2 block text-sm font-semibold text-forest">{money(product.price)} <span className="font-normal text-charcoal/50">/ {product.unit}</span></span></span></button>) : <p className="rounded-2xl border border-dashed border-charcoal/15 bg-white px-5 py-8 text-center text-sm text-charcoal/55 sm:col-span-2">New approved listings will appear here.</p>}</div></div>
          <div className="space-y-7"><PanelHeading title="Wishlist" action="View all" onClick={() => onNavigate("/wishlist")} /><div className="rounded-3xl border border-charcoal/10 bg-white shadow-sm">{wishlist.length ? <div className="p-6"><Heart className="h-7 w-7 text-clay" /><p className="mt-4 text-lg font-semibold text-charcoal">{wishlist.length} saved {wishlist.length === 1 ? "item" : "items"}</p><button onClick={() => onNavigate("/wishlist")} className="mt-3 text-sm font-semibold text-forest hover:underline">Review wishlist</button></div> : <EmptyState icon={Heart} title="Your wishlist is empty" detail="Save products to find them quickly later." />}</div></div>
        </section>
      </div>
    </main>
  </div>
}

function SummaryCard({ label, value, detail, icon: Icon, tone, onClick }: { label: string; value: string | number; detail: string; icon: typeof Package; tone: string; onClick?: () => void }) { const content = <><span className={`grid h-12 w-12 place-items-center rounded-2xl ${tone}`}><Icon size={23} /></span><p className="mt-5 text-xs font-bold uppercase tracking-wider text-charcoal/50">{label}</p><p className="mt-2 font-display text-3xl font-bold text-charcoal">{value}</p><p className="mt-2 text-xs text-charcoal/50">{detail}</p></>; return onClick ? <button onClick={onClick} className="rounded-3xl border border-charcoal/10 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">{content}</button> : <div className="rounded-3xl border border-charcoal/10 bg-white p-5 shadow-sm">{content}</div> }
function PanelHeading({ title, action, onClick }: { title: string; action?: string; onClick?: () => void }) { return <div className="flex items-center justify-between"><h3 className="font-serif text-2xl text-charcoal">{title}</h3>{action && <button onClick={onClick} className="inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline">{action} <ChevronRight size={16} /></button>}</div> }
function EmptyState({ icon: Icon, title, detail, action, onClick }: { icon: typeof Package; title: string; detail: string; action?: string; onClick?: () => void }) { return <div className="px-6 py-12 text-center"><Icon className="mx-auto h-9 w-9 text-charcoal/20" /><p className="mt-4 font-semibold text-charcoal">{title}</p><p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-charcoal/55">{detail}</p>{action && <button onClick={onClick} className="mt-5 text-sm font-semibold text-forest hover:underline">{action}</button>}</div> }
function OrderStatus({ status }: { status: ApiOrder["status"] }) { const tone = status === "delivered" ? "bg-leaf/15 text-forest" : status === "cancelled" ? "bg-clay/15 text-clay" : "bg-harvest/20 text-harvest-700"; return <span className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${tone}`}>{status}</span> }
