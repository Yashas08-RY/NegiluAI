import React from "react";
import { api, toCrop, CATEGORIES, inr } from "../api";
import { useAuth } from "../auth/AuthContext";
import { Heart, ShoppingBag, Plus, X, MapPin, TrendingUp, TrendingDown, Loader2 } from "lucide-react";
import { money } from "../pages/FarmerDashboardPage";
import { EmptyState, LoadingSpinner } from "./ui";

// Shared marketplace component logic
export const useMarketplaceData = (
  query: string,
  category: string,
  sort: string,
  isAuthenticated: boolean,
  role: string | null
) => {
  const [crops, setCrops] = React.useState<any[]>([]);
  const [total, setTotal] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!isAuthenticated || role !== "consumer") return;

    const loadProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (query.trim()) params.set("search", query.trim());
        if (category !== "All") params.set("category", category);
        if (sort === "price-asc") params.set("ordering", "price");
        if (sort === "price-desc") params.set("ordering", "-price");
        if (sort === "relevance") params.set("ordering", "-created_at");

        const response = await api.listProducts(params);
        const convertedCrops = response.results.map(toCrop);
        setCrops(convertedCrops);
        setTotal(response.count);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load marketplace listings.");
        setCrops([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [query, category, sort, isAuthenticated, role]);

  return { crops, total, loading, error };
};

const CropCard = ({
  crop,
  index,
  wished,
  onWish,
  inCart,
  onAdd,
  onNavigate
}: {
  crop: any;
  index: number;
  wished: boolean;
  onWish: () => void;
  inCart: number;
  onAdd: () => void;
  onNavigate: (path: string) => void;
}) => {
  const up = crop.trend >= 0;
  return (
    <React.motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand cursor-pointer" onClick={() => onNavigate(`/products/${crop.id}`)}>
        <img src={crop.image} alt={crop.name + " — " + crop.variety} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        {crop.organic && (<span className="absolute left-3 top-3 rounded-full bg-cream/85 px-2.5 py-1 text-[11px] font-semibold text-forest backdrop-blur">Organic</span>)}
        <button onClick={(e) => { e.stopPropagation(); onWish() }} aria-label="Toggle wishlist" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-cream/80 backdrop-blur transition-colors hover:bg-cream">
          <Heart className={"h-[18px] w-[18px] transition-colors " + (wished ? "fill-clay text-clay" : "text-charcoal/60")} />
        </button>
        <button onClick={(e) => { e.stopPropagation(); onAdd() }} className={"absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold backdrop-blur transition-all duration-300 " + (inCart > 0 ? "bg-forest text-cream opacity-100" : "bg-cream/90 text-forest opacity-0 group-hover:opacity-100")}>
          {inCart > 0 ? (<><ShoppingBag className="h-4 w-4" /> In cart · {inCart}</>) : (<><Plus className="h-4 w-4" /> Add to cart</>)}
        </button>
      </div>
      <div className="mt-3.5 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-[17px] font-bold leading-tight text-charcoal cursor-pointer hover:text-forest transition-colors" onClick={() => onNavigate(`/products/${crop.id}`)}>{crop.name}</h3>
        <div className="shrink-0 font-mono text-base font-semibold text-forest">{inr(crop.price)}<span className="text-xs font-normal text-charcoal/45">/{crop.unit}</span></div>
      </div>
      <div className="mt-1 flex items-center justify-between gap-3 text-xs text-charcoal/50">
        <span className="flex items-center gap-1 truncate"><MapPin className="h-3 w-3 shrink-0" />{crop.farmer} · {crop.location}</span>
        {crop.trend !== 0 && <span className={"flex shrink-0 items-center gap-0.5 font-medium " + (up ? "text-forest-500" : "text-clay")}>{up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}{up ? "+" : ""}{crop.trend}%</span>}
      </div>
    </React.motion.div>
  );
};

const MarketplaceEmpty = ({ onClear }: { onClear: () => void }) => {
  return (
    <EmptyState>
      <h3 className="font-display text-xl font-bold text-charcoal">No harvest matches that search</h3>
      <p className="mt-1 max-w-sm text-sm text-charcoal/60">
        Try a different crop or region, or clear your filters to see more available farmer listings.
      </p>
      <button onClick={onClear} className="mt-5 rounded-full bg-forest px-5 py-2 text-sm font-semibold text-cream transition-colors hover:bg-forest-600">
        Clear filters
      </button>
    </EmptyState>
  );
};

export { CropCard, MarketplaceEmpty };