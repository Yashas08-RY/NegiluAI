import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Package, 
  Search, 
  Calendar, 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  X, 
  Loader2,
  CheckCircle2,
  PackageCheck,
  Truck,
  Copy,
  Check,
  Clock,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { api, type ApiOrder } from '../api';


interface ConsumerOrdersPageProps {
  onNavigate: (path: string) => void;
}

const money = (v: string | number) => '₹' + Number(v).toLocaleString('en-IN');
const statuses = ['All', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

function getEstimatedDeliveryDate(createdAt: string): string {
  const d = new Date(createdAt);
  d.setDate(d.getDate() + 3);
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

function formatDateTime(isoString?: string | null): string {
  if (!isoString) return '';
  const d = new Date(isoString);
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

type OrderStage = {
  key: 'confirmed' | 'processing' | 'shipped' | 'delivered';
  label: string;
  sublabel: string;
  icon: React.ReactNode;
};

const STAGES: OrderStage[] = [
  {
    key: 'confirmed',
    label: 'Order Confirmed',
    sublabel: 'Payment verified via Razorpay',
    icon: <CheckCircle2 className="w-5 h-5" />,
  },
  {
    key: 'processing',
    label: 'Harvested & Packed',
    sublabel: 'Fresh farm produce verified',
    icon: <PackageCheck className="w-5 h-5" />,
  },
  {
    key: 'shipped',
    label: 'Shipped & In Transit',
    sublabel: 'Dispatched with logistics partner',
    icon: <Truck className="w-5 h-5" />,
  },
  {
    key: 'delivered',
    label: 'Delivered',
    sublabel: 'Produce handed over safely',
    icon: <Check className="w-5 h-5" />,
  },
];

const STAGE_INDEX: Record<string, number> = {
  pending: 0,
  confirmed: 0,
  processing: 1,
  shipped: 2,
  delivered: 3,
};

function OrderTracker({
  order,
}: {
  order: ApiOrder;
}) {
  const [copied, setCopied] = useState(false);
  const currentStageIndex = STAGE_INDEX[order.status] ?? 0;
  const isCancelled = order.status === 'cancelled';
  const trackingNumber = order.tracking_id || `NGL${order.id.toString().padStart(4, '0')}KA${((order.id * 837) % 9000 + 1000)}`;
  const courierPartner = order.courier_name || 'Negilu Rural Logistics';
  const estimatedDelivery = getEstimatedDeliveryDate(order.created_at);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(trackingNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isCancelled) {
    return (
      <div className="bg-clay/10 border border-clay/20 rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-3 text-clay">
          <AlertCircle className="w-6 h-6 shrink-0" />
          <div>
            <h4 className="font-semibold text-base">Order Cancelled</h4>
            <p className="text-sm text-charcoal/70 mt-0.5">
              This order was cancelled. Reserved produce stock has been returned to the marketplace catalogue.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Calculate progress percentage for horizontal bar
  const progressPercent = Math.min(100, Math.round((currentStageIndex / (STAGES.length - 1)) * 100));

  return (
    <div className="bg-white rounded-2xl border border-charcoal/10 p-5 md:p-7 mb-6 shadow-sm">
      {/* Top Status Header (Flipkart style) */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-5 border-b border-charcoal/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-forest animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-forest font-mono">
              Live Shipment Tracking
            </span>
          </div>
          <h3 className="text-lg md:text-xl font-serif font-bold text-charcoal mt-1">
            {order.status === 'delivered' ? (
              <span className="text-forest flex items-center gap-1.5">
                <CheckCircle2 className="w-5 h-5 text-forest" /> Delivered on {formatDateTime(order.delivered_at || order.updated_at)}
              </span>
            ) : (
              <span>Estimated Delivery by <strong className="text-forest">{estimatedDelivery}</strong></span>
            )}
          </h3>
        </div>

        {/* Courier & Tracking Quick Pill */}
        <div className="flex items-center gap-2 bg-[#f4f1e8] px-3.5 py-1.5 rounded-xl border border-charcoal/10 text-xs">
          <Truck className="w-4 h-4 text-forest" />
          <span className="font-medium text-charcoal">{courierPartner}</span>
          <span className="text-charcoal/30">|</span>
          <span className="font-mono text-charcoal/70">{trackingNumber}</span>
          <button
            onClick={handleCopy}
            className="ml-1 text-forest hover:text-forest-600 transition flex items-center gap-1 font-semibold"
            title="Copy Tracking ID"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-forest" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Progress Timeline (Desktop Horizontal, Mobile Vertical) */}
      <div className="my-8">
        {/* Desktop Pipeline (md+) */}
        <div className="hidden md:block">
          <div className="relative flex items-center justify-between">
            {/* Background connecting track */}
            <div className="absolute left-6 right-6 top-5 h-1 bg-charcoal/10 -translate-y-1/2 z-0" />
            {/* Filled active progress bar */}
            <div 
              className="absolute left-6 top-5 h-1 bg-forest -translate-y-1/2 z-0 transition-all duration-700 ease-out" 
              style={{ width: `calc(${progressPercent}% * 0.88)` }}
            />

            {STAGES.map((stage, idx) => {
              const isCompleted = idx <= currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              let dateStr = '';
              if (stage.key === 'confirmed') dateStr = formatDateTime(order.created_at);
              else if (stage.key === 'shipped' && order.shipped_at) dateStr = formatDateTime(order.shipped_at);
              else if (stage.key === 'delivered' && order.delivered_at) dateStr = formatDateTime(order.delivered_at);

              return (
                <div key={stage.key} className="relative z-10 flex flex-col items-center text-center max-w-[170px]">
                  {/* Step Icon Badge */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isCurrent
                        ? 'bg-forest text-white ring-4 ring-forest/20 shadow-md scale-110'
                        : isCompleted
                        ? 'bg-forest text-white shadow-sm'
                        : 'bg-white border-2 border-charcoal/20 text-charcoal/40'
                    }`}
                  >
                    {isCompleted ? <Check className="w-5 h-5 stroke-[2.5]" /> : stage.icon}
                  </div>

                  {/* Step Label */}
                  <p className={`mt-3 text-xs font-bold leading-tight ${isCompleted ? 'text-charcoal' : 'text-charcoal/40'}`}>
                    {stage.label}
                  </p>
                  
                  {/* Step Subtext */}
                  <p className="mt-1 text-[11px] text-charcoal/50 leading-tight">
                    {stage.sublabel}
                  </p>

                  {/* Step Date/Time Stamp */}
                  {dateStr && (
                    <span className="mt-1 font-mono text-[10px] font-semibold text-forest bg-forest/5 px-2 py-0.5 rounded-md">
                      {dateStr}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Stepper (below md) */}
        <div className="md:hidden space-y-6 relative pl-3">
          {/* Vertical connecting line */}
          <div className="absolute left-[26px] top-4 bottom-4 w-0.5 bg-charcoal/15 z-0" />

          {STAGES.map((stage, idx) => {
            const isCompleted = idx <= currentStageIndex;
            const isCurrent = idx === currentStageIndex;
            let dateStr = '';
            if (stage.key === 'confirmed') dateStr = formatDateTime(order.created_at);
            else if (stage.key === 'shipped' && order.shipped_at) dateStr = formatDateTime(order.shipped_at);
            else if (stage.key === 'delivered' && order.delivered_at) dateStr = formatDateTime(order.delivered_at);

            return (
              <div key={stage.key} className="relative z-10 flex items-start gap-4">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    isCurrent
                      ? 'bg-forest text-white ring-4 ring-forest/20 shadow-md'
                      : isCompleted
                      ? 'bg-forest text-white'
                      : 'bg-white border-2 border-charcoal/25 text-charcoal/30'
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : stage.icon}
                </div>
                <div className="flex-1 pt-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-sm font-bold ${isCompleted ? 'text-charcoal' : 'text-charcoal/40'}`}>
                      {stage.label}
                    </p>
                    {dateStr && (
                      <span className="font-mono text-[10px] font-semibold text-forest bg-forest/5 px-2 py-0.5 rounded">
                        {dateStr}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-charcoal/55 mt-0.5">{stage.sublabel}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function ConsumerOrdersPage({ onNavigate }: ConsumerOrdersPageProps) {
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setIsLoading(true);
      try {
        const data = await api.orders();
        setOrders(data?.results || []);
      } catch (error) {
        console.error("Failed to fetch orders", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const result = await api.cancelOrder(orderId);
      setOrders((current) => current.map((order) => order.id === orderId ? { ...order, status: result.order_status as ApiOrder["status"] } : order));
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Unable to cancel this order.');
    }
  };

  const filteredOrders = activeTab === 'All' 
    ? orders 
    : orders.filter(o => o.status.toLowerCase() === activeTab.toLowerCase());

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-forest" />
      </div>
    );
  }

  const getStatusColor = (status: string) => {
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

  return (
    <div className="min-h-screen bg-cream p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h1 className="font-serif text-4xl text-forest mb-2">My Orders</h1>
            <p className="text-charcoal/60 text-lg">Track, inspect produce shipments, and view order history.</p>
          </div>
          <span className="text-xs font-bold text-forest bg-forest/10 px-3.5 py-1.5 rounded-full">
            {orders.length} Total Orders
          </span>
        </div>

        {/* Filters */}
        <div className="flex overflow-x-auto pb-2 scrollbar-hide gap-2">
          {statuses.map(status => (
            <button
              key={status}
              onClick={() => setActiveTab(status)}
              className={`px-4 py-2 rounded-full text-sm font-medium capitalize whitespace-nowrap transition-colors
                ${activeTab === status 
                  ? 'bg-forest text-cream' 
                  : 'bg-white text-charcoal border border-charcoal/10 hover:bg-sand/50'}`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredOrders.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="bg-white rounded-3xl border border-charcoal/10 p-12 text-center"
              >
                <Package className="w-12 h-12 text-charcoal/20 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-charcoal mb-2">No {activeTab !== 'All' ? activeTab : ''} orders found</h3>
                <p className="text-charcoal/60 mb-6">You don't have any orders matching this status.</p>
                <button 
                  onClick={() => onNavigate('/products')}
                  className="px-6 py-3 rounded-full bg-forest text-cream font-medium hover:bg-forest-600 transition-colors"
                >
                  Start Shopping
                </button>
              </motion.div>
            ) : (
              filteredOrders.map((order, i) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-3xl border border-charcoal/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Order Header / Preview Row */}
                  <div 
                    className="p-6 cursor-pointer flex flex-col md:flex-row gap-4 justify-between items-start md:items-center"
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                  >
                    <div className="flex-1 w-full">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className="font-mono font-medium text-charcoal bg-sand px-3 py-1 rounded-md text-sm">
                          #{order.id.toString()}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                        
                        {/* Quick Shipment Pill */}
                        {order.status !== 'cancelled' && (
                          <span className="text-xs text-charcoal/50 flex items-center gap-1 font-medium">
                            <Truck className="w-3.5 h-3.5 text-forest" />
                            {order.status === 'delivered' ? 'Delivered' : `Arriving by ${getEstimatedDeliveryDate(order.created_at)}`}
                          </span>
                        )}

                        {order.status === 'pending' && (
                          <button 
                            onClick={(e) => handleCancelOrder(order.id, e)}
                            className="text-xs font-medium text-clay hover:underline ml-auto md:ml-0"
                          >
                            Cancel Order
                          </button>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4 text-charcoal/60 text-sm">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(order.created_at).toLocaleDateString('en-IN', {
                            day: 'numeric', month: 'long', year: 'numeric',
                            hour: '2-digit', minute: '2-digit'
                          })}
                        </span>
                        <span>•</span>
                        <span>{order.items.length} item{order.items.length === 1 ? '' : 's'}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full md:w-auto gap-6 md:border-l md:border-charcoal/10 md:pl-6">
                      <div className="text-left md:text-right">
                        <p className="text-sm text-charcoal/60 font-medium mb-1">Order Total</p>
                        <p className="text-2xl font-display font-semibold text-forest">
                          {money(order.total_amount)}
                        </p>
                      </div>
                      <div className="text-charcoal/40">
                        {expandedOrder === order.id ? <ChevronUp /> : <ChevronDown />}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Content with Flipkart-style Tracker */}
                  <AnimatePresence>
                    {expandedOrder === order.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-charcoal/10 bg-cream/30"
                      >
                        <div className="p-5 md:p-8 space-y-6">
                          
                          {/* 1. Flipkart-style Order Tracker Component */}
                          <OrderTracker order={order} />

                          {/* 2. Items List and Delivery Address Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            
                            {/* Items List */}
                            <div className="md:col-span-2 space-y-3">
                              <h4 className="font-semibold text-charcoal text-xs uppercase tracking-wider">
                                Order Items ({order.items.length})
                              </h4>
                              <div className="space-y-3">
                                {order.items.map(item => (
                                  <div key={item.id} className="flex justify-between items-center bg-white p-4 rounded-2xl border border-charcoal/8 shadow-xs">
                                    <div className="flex items-center gap-3">
                                      <div className="w-12 h-12 rounded-xl bg-forest/5 flex items-center justify-center text-forest">
                                        <Package className="w-6 h-6" />
                                      </div>
                                      <div>
                                        <p className="font-bold text-charcoal">{item.product_name}</p>
                                        <p className="text-xs text-charcoal/60">
                                          Quantity: <strong className="text-charcoal">{item.quantity}</strong> × {money(item.unit_price)}
                                        </p>
                                      </div>
                                    </div>
                                    <p className="font-bold text-forest text-base">
                                      {money(Number(item.quantity) * Number(item.unit_price))}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Delivery & Protection Details */}
                            <div className="space-y-4">
                              <div>
                                <h4 className="font-semibold text-charcoal text-xs uppercase tracking-wider mb-3">
                                  Delivery Address
                                </h4>
                                <div className="bg-white p-4 rounded-2xl border border-charcoal/8 space-y-2 shadow-xs">
                                  <div className="flex items-start gap-2.5 text-charcoal/80 text-sm">
                                    <MapPin className="w-4 h-4 mt-0.5 text-forest shrink-0" />
                                    <p className="whitespace-pre-wrap text-xs leading-relaxed">{order.delivery_address || 'No address provided'}</p>
                                  </div>
                                </div>
                              </div>

                              {/* Guarantee Pill */}
                              <div className="bg-white p-4 rounded-2xl border border-charcoal/8 text-xs text-charcoal/70 flex items-start gap-2.5">
                                <ShieldCheck className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                                <p className="leading-relaxed">
                                  Direct-from-farm produce with freshness guarantee and secure escrow settlement.
                                </p>
                              </div>
                              
                              <button 
                                onClick={() => onNavigate(`/support?order=${order.id}`)}
                                className="w-full py-2.5 px-4 rounded-full border border-charcoal/20 text-charcoal text-xs font-semibold hover:bg-forest hover:text-white hover:border-forest transition-colors shadow-xs"
                              >
                                Need Help with Order?
                              </button>
                            </div>

                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
