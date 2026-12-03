import React from "react";
import { motion } from "motion/react";
import { 
  Shield, Users, ShoppingBag, Package, IndianRupee, Clock, CheckCircle, 
  ChevronRight, Activity, Sprout, ClipboardList, Truck, CheckCircle2, 
  PackageCheck, RotateCcw, Loader2, Sparkles, Search, ArrowRight, RefreshCw,
  ExternalLink
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from "recharts";

import { api, type ApiOrder } from "../api";

export default function AdminDashboardPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [stats, setStats] = React.useState<any>(null);
  const [orders, setOrders] = React.useState<ApiOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = React.useState(true);
  const [updatingOrderId, setUpdatingOrderId] = React.useState<number | null>(null);
  const [orderSearch, setOrderSearch] = React.useState("");
  const [orderFilter, setOrderFilter] = React.useState("all");

  const loadOrders = React.useCallback(async () => {
    try {
      setLoadingOrders(true);
      const res = await api.orders();
      setOrders(res?.results || []);
    } catch (err) {
      console.error("Failed to load orders for admin", err);
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  React.useEffect(() => {
    api.adminOverview().then(data => setStats(data)).catch(() => {});
    loadOrders();
  }, [loadOrders]);

  const handleAdvance = async (orderId: number, targetStatus?: string) => {
    try {
      setUpdatingOrderId(orderId);
      const updated = await api.advanceOrderStatus(orderId, targetStatus);
      setOrders(prev => prev.map(o => o.id === orderId ? updated : o));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to update order status");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered': return 'bg-forest/10 text-forest border-forest/20';
      case 'cancelled': return 'bg-clay/15 text-clay border-clay/25';
      case 'shipped': return 'bg-forest/5 text-forest border-forest/15';
      case 'processing': return 'bg-harvest/15 text-charcoal border-harvest/30';
      case 'confirmed': return 'bg-leaf/10 text-forest border-leaf/20';
      case 'pending': return 'bg-sand text-charcoal/70 border-charcoal/15';
      default: return 'bg-sand text-charcoal/60 border-charcoal/10';
    }
  };

  const getNextAction = (order: ApiOrder) => {
    switch (order.status) {
      case 'pending':
        return { label: 'Confirm Order', target: 'confirmed', icon: CheckCircle2 };
      case 'confirmed':
        return { label: 'Mark Packed & Ready', target: 'processing', icon: PackageCheck };
      case 'processing':
        return { label: 'Dispatch & Ship', target: 'shipped', icon: Truck };
      case 'shipped':
        return { label: 'Mark Delivered', target: 'delivered', icon: CheckCircle2 };
      case 'delivered':
        return { label: 'Reset (Demo)', target: 'confirmed', icon: RotateCcw };
      default:
        return null;
    }
  };
  
  // The backend currently exposes a revenue total, not a monthly time series.
  const revenueData: { month: string; revenue: number }[] = [];

  const userDistribution = [
    { name: 'Farmers', value: stats?.total_farmers ?? 0, color: '#2b7a45' }, // forest-500
    { name: 'Consumers', value: stats?.total_consumers ?? 0, color: '#e8b930' }, // harvest
  ];

  const recentActivity: { id: number; text: string; time: string; type: string }[] = [];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-cream px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Shield className="h-8 w-8 text-forest" />
              <h1 className="font-serif text-3xl md:text-4xl text-forest">Admin Dashboard</h1>
            </div>
            <p className="text-charcoal/60">System Overview & Management</p>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium bg-white px-4 py-2 rounded-full border border-charcoal/10 shadow-sm">
            <Shield className="h-4 w-4 text-forest" />
            Admin workspace
          </div>
        </div>

        <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-8">
          
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.div variants={itemVariants} className="rounded-2xl border border-charcoal/10 bg-white p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-charcoal/60">Total Users</p>
                  <p className="font-display text-3xl font-bold text-forest mt-1">{stats?.total_users ?? 0}</p>
                </div>
                <div className="rounded-full bg-forest/10 p-2 text-forest"><Users className="h-5 w-5" /></div>
              </div>
              <div className="mt-4 text-sm text-charcoal/50">Registered accounts</div>
            </motion.div>

            <motion.div variants={itemVariants} className="rounded-2xl border border-charcoal/10 bg-white p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-charcoal/60">Total Farmers</p>
                  <p className="font-display text-3xl font-bold text-forest mt-1">{stats?.total_farmers ?? 0}</p>
                </div>
                <div className="rounded-full bg-leaf/20 p-2 text-leaf"><Sprout className="h-5 w-5" /></div>
              </div>
              <div className="mt-4 text-sm text-charcoal/50">Farmer accounts</div>
            </motion.div>

            <motion.div variants={itemVariants} className="rounded-2xl border border-charcoal/10 bg-white p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-charcoal/60">Total Consumers</p>
                  <p className="font-display text-3xl font-bold text-forest mt-1">{stats?.total_consumers ?? 0}</p>
                </div>
                <div className="rounded-full bg-harvest/20 p-2 text-harvest"><ShoppingBag className="h-5 w-5" /></div>
              </div>
              <div className="mt-4 text-sm text-charcoal/50">Consumer accounts</div>
            </motion.div>

            <motion.div variants={itemVariants} className="rounded-2xl border border-charcoal/10 bg-white p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-charcoal/60">Total Products</p>
                  <p className="font-display text-3xl font-bold text-forest mt-1">{stats?.total_products ?? 0}</p>
                </div>
                <div className="rounded-full bg-clay/20 p-2 text-clay"><Sprout className="h-6 w-6" strokeWidth={2} /></div>
              </div>
              <div className="mt-4 flex items-center text-sm text-leaf">
                <span>Active listings</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="rounded-2xl border border-charcoal/10 bg-white p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-charcoal/60">Total Orders</p>
                  <p className="font-display text-3xl font-bold text-forest mt-1">{stats?.total_orders ?? 0}</p>
                </div>
                <div className="rounded-full bg-forest/10 p-2 text-forest"><ClipboardList className="h-6 w-6" strokeWidth={2} /></div>
              </div>
              <div className="mt-4 flex items-center text-sm text-leaf">
                <span>Orders recorded</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="rounded-2xl border border-charcoal/10 bg-white p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-charcoal/60">Total Revenue</p>
                  <p className="font-display text-3xl font-bold text-forest mt-1">{stats?.total_revenue != null ? `₹${Number(stats.total_revenue).toLocaleString('en-IN')}` : "—"}</p>
                </div>
                <div className="rounded-full bg-forest/10 p-2 text-forest"><IndianRupee className="h-5 w-5" /></div>
              </div>
              <div className="mt-4 text-sm text-charcoal/50">Reported platform revenue</div>
            </motion.div>

            <motion.div variants={itemVariants} className="rounded-2xl border border-charcoal/10 bg-white p-5 border-l-4 border-l-harvest">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-charcoal/60">Pending Verifications</p>
                  <p className="font-display text-3xl font-bold text-forest mt-1">{stats?.pending_verifications ?? 0}</p>
                </div>
                <div className="rounded-full bg-harvest/20 p-2 text-harvest"><Clock className="h-5 w-5" /></div>
              </div>
              <div className="mt-4 flex items-center text-sm text-harvest">
                <span>Requires attention</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="rounded-2xl border border-charcoal/10 bg-white p-5 border-l-4 border-l-clay">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-charcoal/60">Pending Approvals</p>
                  <p className="font-display text-3xl font-bold text-forest mt-1">{stats?.pending_approvals ?? 0}</p>
                </div>
                <div className="rounded-full bg-clay/20 p-2 text-clay"><Activity className="h-5 w-5" /></div>
              </div>
              <div className="mt-4 flex items-center text-sm text-clay">
                <span>Action needed</span>
              </div>
            </motion.div>
          </div>

          {/* Charts and Data */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Revenue Chart */}
            <motion.div variants={itemVariants} className="lg:col-span-2 rounded-3xl border border-charcoal/10 bg-white p-6">
              <h3 className="font-serif text-xl text-forest mb-6">Revenue Growth</h3>
              <div className="h-72 w-full">
                {revenueData.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-sand-100/60 px-6 text-center">
                    <IndianRupee className="mb-3 h-8 w-8 text-forest/40" />
                    <p className="font-medium text-forest">Revenue history isn’t available yet</p>
                    <p className="mt-1 max-w-sm text-sm text-charcoal/55">The current overview provides a total only. A trend chart can appear when the analytics endpoint supplies time-series data.</p>
                  </div>
                ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#14361f" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#14361f" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8e0cf" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#1c1c18' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#1c1c18' }} tickFormatter={(val) => `₹${val/1000}k`} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#14361f" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
                )}
              </div>
            </motion.div>

            {/* User Distribution */}
            <motion.div variants={itemVariants} className="rounded-3xl border border-charcoal/10 bg-white p-6 flex flex-col">
              <h3 className="font-serif text-xl text-forest mb-6">User Distribution</h3>
              <div className="flex-1 flex flex-col justify-center items-center relative">
                <div className="h-48 w-48">
                  {(stats?.total_farmers ?? 0) + (stats?.total_consumers ?? 0) > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={userDistribution}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {userDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  ) : <div className="flex h-full items-center justify-center rounded-full border-8 border-sand-200 text-sm text-charcoal/50">No user data</div>}
                </div>
                <div className="mt-6 w-full space-y-3">
                  {userDistribution.map(item => (
                    <div key={item.name} className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="text-sm text-charcoal/80">{item.name}</span>
                      </div>
                      <span className="font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Quick Actions */}
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-4">
              <h3 className="font-serif text-xl text-forest mb-2">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button onClick={() => onNavigate('/admin/users')} className="group flex flex-col items-start p-5 rounded-2xl border border-charcoal/10 bg-white hover:shadow-md transition-all hover:-translate-y-1 text-left">
                  <div className="rounded-full bg-forest/10 p-3 text-forest mb-4 group-hover:bg-forest group-hover:text-cream transition-colors"><Users className="h-6 w-6" /></div>
                  <h4 className="font-medium text-forest mb-1">Manage Users</h4>
                  <p className="text-xs text-charcoal/60 mb-4">View and edit user roles & status</p>
                  <div className="mt-auto flex items-center text-sm font-medium text-forest group-hover:translate-x-1 transition-transform">Go to Users <ChevronRight className="h-4 w-4 ml-1" /></div>
                </button>

                <button onClick={() => onNavigate('/admin/products')} className="group flex flex-col items-start p-5 rounded-2xl border border-charcoal/10 bg-white hover:shadow-md transition-all hover:-translate-y-1 text-left">
                  <div className="rounded-full bg-forest/10 p-3 text-forest mb-4 group-hover:bg-forest group-hover:text-cream transition-colors"><Package className="h-6 w-6" /></div>
                  <h4 className="font-medium text-forest mb-1">Product Approvals</h4>
                  <p className="text-xs text-charcoal/60 mb-4">Review pending listings</p>
                  <div className="mt-auto flex items-center text-sm font-medium text-forest group-hover:translate-x-1 transition-transform">Review Products <ChevronRight className="h-4 w-4 ml-1" /></div>
                </button>

                <button onClick={() => onNavigate('/admin/users')} className="group flex flex-col items-start p-5 rounded-2xl border border-charcoal/10 bg-white hover:shadow-md transition-all hover:-translate-y-1 text-left">
                  <div className="rounded-full bg-forest/10 p-3 text-forest mb-4 group-hover:bg-forest group-hover:text-cream transition-colors"><Activity className="h-6 w-6" /></div>
                  <h4 className="font-medium text-forest mb-1">Review Verifications</h4>
                  <p className="text-xs text-charcoal/60 mb-4">Check pending farmer accounts</p>
                  <div className="mt-auto flex items-center text-sm font-medium text-forest group-hover:translate-x-1 transition-transform">Open Users <ChevronRight className="h-4 w-4 ml-1" /></div>
                </button>
              </div>
            </motion.div>

            {/* Activity Feed */}
            <motion.div variants={itemVariants} className="rounded-3xl border border-charcoal/10 bg-white p-6">
              <h3 className="font-serif text-xl text-forest mb-6">Recent Activity</h3>
              {recentActivity.length ? <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-charcoal/10 before:to-transparent">
                {recentActivity.map((activity, index) => (
                  <div key={activity.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-white bg-sand-200 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10"></div>
                    <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] p-3 rounded-xl border border-charcoal/10 bg-white shadow-sm">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-forest/70 uppercase">{activity.type}</span>
                        <time className="text-xs text-charcoal/50">{activity.time}</time>
                      </div>
                      <div className="text-sm text-charcoal/80">{activity.text}</div>
                    </div>
                  </div>
                ))}
              </div> : <p className="rounded-2xl bg-sand-100/60 p-4 text-sm leading-relaxed text-charcoal/60">Activity history isn’t available from the current admin overview.</p>}
            </motion.div>
            
          </div>

          {/* Order Management & Tracking Simulator Section */}
          <motion.div variants={itemVariants} className="rounded-3xl border border-charcoal/10 bg-white p-6 md:p-8 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-charcoal/10">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="p-2 rounded-xl bg-forest/10 text-forest">
                    <Truck className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-2xl text-forest">Order Fulfillment & Tracking Simulator</h3>
                  <span className="ml-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-forest/10 text-forest">
                    {orders.length} Orders
                  </span>
                </div>
                <p className="text-sm text-charcoal/60">
                  Control order progression and simulate live Flipkart-style tracking updates (Packed → Shipped → Delivered)
                </p>
              </div>

              {/* Controls: Search, Filter, Refresh */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Search className="w-4 h-4 text-charcoal/40 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search order #, courier..."
                    className="pl-9 pr-3 py-1.5 text-xs rounded-xl border border-charcoal/15 bg-cream/30 focus:outline-none focus:ring-2 focus:ring-forest/20 text-charcoal"
                  />
                </div>

                <select
                  value={orderFilter}
                  onChange={(e) => setOrderFilter(e.target.value)}
                  className="px-3 py-1.5 text-xs rounded-xl border border-charcoal/15 bg-white text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/20"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="processing">Processing (Packed)</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <button
                  onClick={loadOrders}
                  disabled={loadingOrders}
                  className="p-2 rounded-xl border border-charcoal/15 text-charcoal/70 hover:bg-forest/5 hover:text-forest transition-colors disabled:opacity-50"
                  title="Refresh orders"
                >
                  <RefreshCw className={`w-4 h-4 ${loadingOrders ? 'animate-spin text-forest' : ''}`} />
                </button>
              </div>
            </div>

            {/* Orders Table / Cards */}
            <div className="mt-6">
              {loadingOrders ? (
                <div className="py-12 flex flex-col items-center justify-center text-charcoal/50 gap-2">
                  <Loader2 className="w-8 h-8 animate-spin text-forest" />
                  <p className="text-sm">Loading orders catalogue...</p>
                </div>
              ) : orders.length === 0 ? (
                <div className="py-12 text-center text-charcoal/50 bg-cream/20 rounded-2xl border border-dashed border-charcoal/15">
                  <Package className="w-8 h-8 mx-auto text-charcoal/30 mb-2" />
                  <p className="text-sm font-medium">No orders found in the system.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-charcoal/10 text-xs font-semibold text-charcoal/60 uppercase tracking-wider">
                        <th className="py-3 px-4">Order ID & Date</th>
                        <th className="py-3 px-4">Items Summary</th>
                        <th className="py-3 px-4">Total</th>
                        <th className="py-3 px-4">Courier & Tracking</th>
                        <th className="py-3 px-4">Current Status</th>
                        <th className="py-3 px-4 text-right">Simulator Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-charcoal/8 text-sm">
                      {orders
                        .filter((o) => {
                          if (orderFilter !== "all" && o.status.toLowerCase() !== orderFilter.toLowerCase()) return false;
                          if (orderSearch.trim()) {
                            const q = orderSearch.toLowerCase();
                            const matchId = `ngl-${o.id}`.includes(q) || `${o.id}`.includes(q);
                            const matchCourier = o.courier_name?.toLowerCase().includes(q) || false;
                            const matchTracking = o.tracking_id?.toLowerCase().includes(q) || false;
                            return matchId || matchCourier || matchTracking;
                          }
                          return true;
                        })
                        .map((order) => {
                          const action = getNextAction(order);
                          const isUpdating = updatingOrderId === order.id;

                          return (
                            <tr key={order.id} className="hover:bg-cream/20 transition-colors">
                              {/* Order ID & Date */}
                              <td className="py-3.5 px-4 font-medium text-charcoal">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-mono font-bold text-forest">#{order.id.toString().padStart(4, '0')}</span>
                                </div>
                                <div className="text-xs text-charcoal/50 mt-0.5">
                                  {new Date(order.created_at).toLocaleDateString('en-IN', {
                                    day: 'numeric',
                                    month: 'short',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })}
                                </div>
                              </td>

                              {/* Items */}
                              <td className="py-3.5 px-4 text-charcoal/80 text-xs">
                                <p className="font-medium text-charcoal">
                                  {order.items?.length || 0} produce item{(order.items?.length || 0) > 1 ? 's' : ''}
                                </p>
                                <p className="text-charcoal/50 truncate max-w-[200px]">
                                  {order.items?.map((it) => `${it.product_name} (${it.quantity})`).join(', ') || 'No item details'}
                                </p>
                              </td>

                              {/* Total Amount */}
                              <td className="py-3.5 px-4 font-semibold text-charcoal font-display">
                                ₹{Number(order.total_amount).toLocaleString('en-IN')}
                              </td>

                              {/* Courier & Tracking */}
                              <td className="py-3.5 px-4 text-xs">
                                {order.tracking_id ? (
                                  <div>
                                    <div className="font-mono text-forest font-semibold">{order.tracking_id}</div>
                                    <div className="text-charcoal/50 text-[11px]">{order.courier_name || 'Negilu Logistics'}</div>
                                  </div>
                                ) : (
                                  <span className="text-charcoal/40 italic">Awaiting dispatch</span>
                                )}
                              </td>

                              {/* Status Badge */}
                              <td className="py-3.5 px-4">
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold capitalize border ${getStatusBadge(order.status)}`}>
                                  {order.status}
                                </span>
                              </td>

                              {/* Simulator Action Button */}
                              <td className="py-3.5 px-4 text-right">
                                {action ? (
                                  <button
                                    onClick={() => handleAdvance(order.id, action.target)}
                                    disabled={isUpdating}
                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-xs transition-all disabled:opacity-50 ${
                                      order.status === 'delivered'
                                        ? 'bg-cream text-charcoal/80 border border-charcoal/20 hover:bg-sand/40'
                                        : 'bg-forest text-cream hover:bg-forest/90'
                                    }`}
                                  >
                                    {isUpdating ? (
                                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                    ) : (
                                      <action.icon className="w-3.5 h-3.5" />
                                    )}
                                    <span>{action.label}</span>
                                    {order.status !== 'delivered' && <ArrowRight className="w-3 h-3 ml-0.5" />}
                                  </button>
                                ) : (
                                  <span className="text-xs text-charcoal/40">No action</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
