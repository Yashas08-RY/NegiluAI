import { motion } from "motion/react"
import {
  Sprout,
  ClipboardList,
  IndianRupee,
  PackageCheck,
  Users,
  ShoppingBag,
  Package,
  Clock,
  Activity,
  Heart,
  Truck,
  CreditCard,
  BarChart3,
  CheckCircle,
  type LucideIcon,
} from "lucide-react"

// Color scheme variants matching NegiluAI dashboard theme
export type StatColorScheme = "green" | "blue" | "yellow" | "purple" | "red"

const COLOR_SCHEME_MAP: Record<StatColorScheme, { bg: string; text: string }> = {
  green: { bg: "bg-leaf/15", text: "text-leaf" },
  blue: { bg: "bg-blue-500/15", text: "text-blue-600" },
  yellow: { bg: "bg-harvest/20", text: "text-forest" },
  purple: { bg: "bg-purple-500/15", text: "text-purple-600" },
  red: { bg: "bg-clay/20", text: "text-clay" },
}

// Preset reusable icon mappings for dashboard sections
export const DASHBOARD_ICONS: Record<string, LucideIcon> = {
  "total-products": Sprout,
  products: Sprout,
  "total-orders": ClipboardList,
  orders: ClipboardList,
  "total-sales": IndianRupee,
  sales: IndianRupee,
  revenue: IndianRupee,
  "items-sold": PackageCheck,
  users: Users,
  farmers: Sprout,
  consumers: ShoppingBag,
  shopping: ShoppingBag,
  package: Package,
  time: Clock,
  activity: Activity,
  wishlist: Heart,
  delivery: Truck,
  payment: CreditCard,
  analytics: BarChart3,
  completed: CheckCircle,
}

export interface DashboardStatIconProps {
  icon: LucideIcon | string
  colorScheme?: StatColorScheme
  iconBgClass?: string
  iconColorClass?: string
  size?: number
  strokeWidth?: number
  className?: string
  containerClassName?: string
}

/**
 * Reusable icon container for dashboard statistic cards and sections.
 * Guarantees 24-26px size, strokeWidth 2, outline Lucide icons, and matching colored backgrounds.
 */
export function DashboardStatIcon({
  icon,
  colorScheme,
  iconBgClass,
  iconColorClass,
  size = 24,
  strokeWidth = 2,
  className = "",
  containerClassName = "",
}: DashboardStatIconProps) {
  let IconComponent: LucideIcon = Sprout

  if (typeof icon === "string") {
    const key = icon.toLowerCase().trim()
    IconComponent = DASHBOARD_ICONS[key] || Sprout
  } else if (icon) {
    IconComponent = icon
  }

  let bgClass = "bg-leaf/15"
  let textClass = "text-leaf"

  if (colorScheme && COLOR_SCHEME_MAP[colorScheme]) {
    bgClass = COLOR_SCHEME_MAP[colorScheme].bg
    textClass = COLOR_SCHEME_MAP[colorScheme].text
  } else {
    if (iconBgClass) bgClass = iconBgClass
    if (iconColorClass) textClass = iconColorClass
  }

  return (
    <div
      className={`grid h-12 w-12 place-items-center rounded-2xl ${bgClass} ${textClass} ${containerClassName}`}
    >
      <IconComponent size={size} strokeWidth={strokeWidth} className={className} />
    </div>
  )
}

export interface StatProps {
  icon: LucideIcon | string
  label: string
  value: string | number
  note?: string
  trend?: { value: number; label?: string }
  delay?: number
  colorScheme?: StatColorScheme
  iconBgClass?: string
  iconColorClass?: string
}

/**
 * Reusable Dashboard Statistic Card Component.
 */
export default function Stat({
  icon,
  label,
  value,
  note,
  trend,
  delay = 0,
  colorScheme,
  iconBgClass,
  iconColorClass,
}: StatProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="rounded-3xl border border-charcoal/10 bg-white p-5 shadow-xs transition-all hover:shadow-md"
    >
      <div className="mb-3 flex items-center justify-between">
        <DashboardStatIcon
          icon={icon}
          colorScheme={colorScheme}
          iconBgClass={iconBgClass}
          iconColorClass={iconColorClass}
        />
      </div>
      <p className="text-xs font-bold uppercase tracking-wider text-charcoal/50">{label}</p>
      <h3 className="mt-1 font-display text-2xl font-bold text-charcoal sm:text-3xl">{value}</h3>
      <div className="mt-1 flex items-center gap-2">
        {trend && (
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
              trend.value >= 0 ? "bg-forest/10 text-forest" : "bg-clay/10 text-clay"
            }`}
          >
            {trend.value >= 0 ? "+" : ""}
            {trend.value}%
          </span>
        )}
        {note && <p className="text-[11px] text-charcoal/50">{note}</p>}
      </div>
    </motion.article>
  )
}
