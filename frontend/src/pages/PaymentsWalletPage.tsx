import { useEffect, useMemo, useState } from "react"
import { ArrowLeft, CreditCard, IndianRupee, Landmark, Loader2, WalletCards } from "lucide-react"
import { api, resultsOf, type ApiOrder, type FarmerSaleItem } from "../api"

type Props = { role: "farmer" | "consumer"; view: "payments" | "wallet"; onNavigate: (path: string) => void }
type Activity = { id: number; title: string; date?: string; amount: number; status: string }

const money = (value: number) => `₹${value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export default function PaymentsWalletPage({ role, view, onNavigate }: Props) {
  const [activities, setActivities] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        if (role === "consumer") {
          const orders = await api.orders()
          setActivities(resultsOf(orders).map((order: ApiOrder) => ({
            id: order.id,
            title: `Order #${order.id}`,
            date: order.created_at,
            amount: Number(order.total_amount),
            status: order.status,
          })))
        } else {
          const sales = await api.farmerSales()
          const grouped = new Map<number, Activity>()
          for (const sale of resultsOf(sales) as FarmerSaleItem[]) {
            const current = grouped.get(sale.order_id)
            grouped.set(sale.order_id, {
              id: sale.order_id,
              title: `Order #${sale.order_id} · ${sale.buyer_username}`,
              date: sale.ordered_at,
              amount: (current?.amount ?? 0) + Number(sale.subtotal),
              status: sale.order_status,
            })
          }
          setActivities(Array.from(grouped.values()))
        }
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [role])

  const settledTotal = useMemo(() => activities
    .filter((item) => ["confirmed", "processing", "shipped", "delivered"].includes(item.status))
    .reduce((total, item) => total + item.amount, 0), [activities])
  const title = view === "payments" ? "Payments" : "Wallet"
  const roleLabel = role === "farmer" ? "sales" : "purchases"

  return <main className="min-h-screen bg-cream px-5 py-10 sm:px-8 lg:px-12">
    <div className="mx-auto max-w-5xl">
      <button onClick={() => onNavigate(role === "farmer" ? "/farmer/dashboard" : "/consumer/dashboard")} className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline"><ArrowLeft size={16} /> Back to dashboard</button>
      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-forest">{role === "farmer" ? "Farmer workspace" : "Consumer workspace"}</p><h1 className="mt-2 font-serif text-4xl text-charcoal">{title}</h1><p className="mt-2 text-sm text-charcoal/60">Review your marketplace {roleLabel} in one place.</p></div>
        <div className="flex rounded-full border border-charcoal/10 bg-white p-1 text-sm font-semibold"><button onClick={() => onNavigate(role === "farmer" ? "/farmer/payments" : "/consumer/payments")} className={`rounded-full px-4 py-2 ${view === "payments" ? "bg-forest text-cream" : "text-charcoal/65"}`}>Payments</button><button onClick={() => onNavigate(role === "farmer" ? "/farmer/wallet" : "/consumer/wallet")} className={`rounded-full px-4 py-2 ${view === "wallet" ? "bg-forest text-cream" : "text-charcoal/65"}`}>Wallet</button></div>
      </div>
      {loading ? <div className="flex justify-center py-24"><Loader2 className="h-9 w-9 animate-spin text-forest" /></div> : view === "wallet" ? <section className="mt-8 rounded-3xl border border-charcoal/10 bg-white p-7 shadow-sm"><div className="flex items-start gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest/10 text-forest"><WalletCards size={25} /></span><div><h2 className="text-xl font-bold text-charcoal">Wallet activity</h2><p className="mt-1 text-sm leading-6 text-charcoal/60">No funds are stored in the app wallet. Payments are processed through Razorpay; this view summarizes completed marketplace activity.</p></div></div><div className="mt-7 rounded-2xl bg-sand-200/45 p-6"><p className="text-xs font-bold uppercase tracking-wider text-charcoal/50">{role === "farmer" ? "Settled sales activity" : "Completed purchase activity"}</p><p className="mt-2 font-display text-4xl font-bold text-charcoal">{money(settledTotal)}</p><p className="mt-2 text-sm text-charcoal/55">{activities.length} recorded transaction{activities.length === 1 ? "" : "s"}</p></div></section> : <section className="mt-8 overflow-hidden rounded-3xl border border-charcoal/10 bg-white shadow-sm"><div className="flex items-center gap-3 border-b border-charcoal/10 p-6"><CreditCard className="text-forest" /><div><h2 className="font-bold text-charcoal">Transaction history</h2><p className="text-sm text-charcoal/55">Your recent marketplace payments and their order status.</p></div></div>{activities.length ? <div className="divide-y divide-charcoal/10">{activities.map((item) => <div key={item.id} className="flex items-center justify-between gap-4 p-5"><div><p className="font-semibold text-charcoal">{item.title}</p><p className="mt-1 text-xs text-charcoal/55">{item.date ? new Date(item.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : ""}</p></div><div className="text-right"><p className="inline-flex items-center gap-1 font-bold text-charcoal"><IndianRupee size={15} />{Number(item.amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p><p className="mt-1 text-xs font-semibold capitalize text-forest">{item.status}</p></div></div>)}</div> : <div className="p-12 text-center"><Landmark className="mx-auto h-10 w-10 text-charcoal/20" /><p className="mt-4 font-semibold text-charcoal">No payments yet</p><p className="mt-1 text-sm text-charcoal/55">Transactions will appear here once an order is placed.</p></div>}</section>}
    </div>
  </main>
}
