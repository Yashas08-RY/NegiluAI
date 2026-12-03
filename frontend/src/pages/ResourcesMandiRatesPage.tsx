import React, { useState, useEffect } from "react";

export default function ResourcesMandiRatesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [mandiData, setMandiData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    crop: "",
    state: "",
    district: "",
    market: "",
    date: ""
  });
  const [crops, setCrops] = useState<string[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [markets, setMarkets] = useState<string[]>([]);

  // Load filter options
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        // In a real implementation, this would fetch from reference data APIs
        // For now, we'll use mock data
        setCrops([
          "Rice", "Wheat", "Maize", "Ragi", "Jowar", "Bajra",
          "Tomato", "Onion", "Potato", "Carrot", "Cabbage", "Beans",
          "Mango", "Banana", "Orange", "Pomegranate", "Papaya", "Guava",
          "Toor Dal", "Moong", "Urad", "Chana", "Masoor",
          "Chilli", "Turmeric", "Coriander", "Cumin", "Black pepper", "Cardamom"
        ]);

        setStates([
          "Karnataka", "Tamil Nadu", "Andhra Pradesh", "Maharashtra",
          "Kerala", "Gujarat", "Punjab", "Haryana", "Uttar Pradesh",
          "Madhya Pradesh", "West Bengal", "Odisha", "Bihar", "Telangana"
        ]);

        setMarkets([
          "Bangalore", "Mysore", "Hubli", "Belgaum", "Mangalore",
          "Chennai", "Coimbatore", "Madurai", "Salem", "Tiruchirappalli",
          "Hyderabad", "Warangal", "Karimnagar", "Nizamabad", "Khammam",
          "Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad",
          "Delhi", "Chandigarh", "Ludhiana", "Amritsar", "Jalandhar"
        ]);
      } catch (err) {
        console.error("Error loading filter options:", err);
      }
    };

    loadFilterOptions();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const fetchMandiData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate fetching mandi data from API
      // In a real implementation, this would call a mandi rates API endpoint
      await new Promise(resolve => setTimeout(resolve, 1500));

      const mockMandiData = [
        {
          id: 1,
          crop: "Rice",
          variety: "Common",
          state: "Karnataka",
          district: "Bangalore Rural",
          market: "Bangalore",
          date: "2026-10-08",
          min_price: 38,
          max_price: 42,
          modal_price: 40,
          unit: "quintal",
          arrival: 1250
        },
        {
          id: 2,
          crop: "Tomato",
          variety: "Hybrid",
          state: "Karnataka",
          district: "Kolar",
          market: "Kolar",
          date: "2026-10-08",
          min_price: 18,
          max_price: 22,
          modal_price: 20,
          unit: "quintal",
          arrival: 890
        },
        {
          id: 3,
          crop: "Onion",
          variety: "Local",
          state: "Maharashtra",
          district: "Nashik",
          market: "Lasalgaon",
          date: "2026-10-08",
          min_price: 1200,
          max_price: 1350,
          modal_price: 1280,
          unit: "quintal",
          arrival: 2100
        },
        {
          id: 4,
          crop: "Potato",
          variety: "Table",
          state: "West Bengal",
          district: "Hooghly",
          market: "Kolkata",
          date: "2026-10-08",
          min_price: 800,
          max_price: 950,
          modal_price: 880,
          unit: "quintal",
          arrival: 1750
        },
        {
          id: 5,
          crop: "Wheat",
          variety: "Lokwan",
          state: "Punjab",
          district: "Ludhiana",
          market: "Ludhiana",
          date: "2026-10-08",
          min_price: 2200,
          max_price: 2400,
          modal_price: 2300,
          unit: "quintal",
          arrival: 3200
        }
      ];

      // Apply filters
      let filteredData = mockMandiData;

      if (filters.crop) {
        filteredData = filteredData.filter(item => item.crop === filters.crop);
      }
      if (filters.state) {
        filteredData = filteredData.filter(item => item.state === filters.state);
      }
      if (filters.district) {
        filteredData = filteredData.filter(item => item.district === filters.district);
      }
      if (filters.market) {
        filteredData = filteredData.filter(item => item.market === filters.market);
      }
      if (filters.date) {
        filteredData = filteredData.filter(item => item.date === filters.date);
      }

      setMandiData(filteredData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load mandi rates data.");
      console.error("Error loading mandi rates:", err);
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchMandiData();
  }, [filters]);

  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Mandi Rates
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Live wholesale market prices from agricultural markets across India
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="crop" className="mb-2 block text-sm font-medium text-charcoal/70">
                Crop
              </label>
              <select
                id="crop"
                name="crop"
                value={filters.crop}
                onChange={handleChange}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
              >
                <option value="">All Crops</option>
                {crops.map(crop => (
                  <option key={crop} value={crop}>
                    {crop}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="state" className="mb-2 block text-sm font-medium text-charcoal/70">
                State
              </label>
              <select
                id="state"
                name="state"
                value={filters.state}
                onChange={handleChange}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
              >
                <option value="">All States</option>
                {states.map(state => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="district" className="mb-2 block text-sm font-medium text-charcoal/70">
                District
              </label>
              <select
                id="district"
                name="district"
                value={filters.district}
                onChange={handleChange}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
              >
                <option value="">All Districts</option>
                {markets.map(market => (
                  <option key={market} value={market}>
                    {market}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="date" className="mb-2 block text-sm font-medium text-charcoal/70">
                Date
              </label>
              <input
                id="date"
                name="date"
                type="date"
                value={filters.date}
                onChange={handleChange}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              onClick={fetchMandiData}
              className="flex items-center justify-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
            >
              Apply Filters <ArrowRight size={14} />
            </button>
            <button
              onClick={() => {
                setFilters({ crop: "", state: "", district: "", market: "", date: "" });
                fetchMandiData();
              }}
              className="ml-3 flex items-center justify-center gap-2 rounded-full border border-charcoal/15 bg-white px-4 py-2 text-sm font-semibold text-charcoal transition-colors hover:border-forest hover:text-forest"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && mandiData.length === 0 ? (
          <div className="h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-forest mx-auto mb-4"></div>
              <p className="text-sm text-charcoal/60">Loading mandi rates...</p>
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-sm text-charcoal/70">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
            >
              Retry <span className="ArrowRight size={14}" />
            </button>
          </div>
        ) : mandiData.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sm text-charcoal/60">
              No mandi rates found matching your selected filters.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Market Legend */}
            <div className="mb-4 p-4 rounded-lg border border-charcoal/10 bg-sand-200/20">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Price Terminology
              </h4>
              <div className="space-y-2 text-sm text-charcoal/60">
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-leaf/20"></span>
                  <span>Minimum Price: Lowest price quoted in the market</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-forest/20"></span>
                  <span>Maximum Price: Highest price quoted in the market</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-harvest/20"></span>
                  <span>Modal Price: Most frequently occurring price</span>
                </div>
              </div>
            </div>

            {/* Mandi Rates Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-charcoal/10 text-charcoal/50 font-bold uppercase tracking-wider">
                    <th className="pb-3 pl-2">#</th>
                    <th className="pb-3">Crop</th>
                    <th className="pb-3">Variety</th>
                    <th className="pb-3">Market</th>
                    <th className="pb-3">Date</th>
                    <th className="pb-3">Min Price</th>
                    <th className="pb-3">Max Price</th>
                    <th className="pb-3">Modal Price</th>
                    <th className="pb-3">Unit</th>
                    <th className="pb-3 pl-2">Arrival (qtls)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/5">
                  {mandiData.map((item, index) => (
                    <tr key={item.id} className="hover:bg-sand-200/30 transition">
                      <td className="py-3.5 pl-2 font-mono font-bold text-charcoal">{index + 1}</td>
                      <td className="py-3.5 font-bold text-charcoal">{item.crop}</td>
                      <td className="py-3.5 text-charcoal/70">{item.variety}</td>
                      <td className="py-3.5 font-bold text-charcoal">{item.market}</td>
                      <td className="py-3.5 text-charcoal/70">{item.date}</td>
                      <td className="py-3.5 font-bold text-charcoal">₹{item.min_price}</td>
                      <td className="py-3.5 font-bold text-charcoal">₹{item.max_price}</td>
                      <td className="py-3.5 font-bold text-charcoal">₹{item.modal_price}</td>
                      <td className="py-3.5 text-charcoal/70">{item.unit}</td>
                      <td className="py-3.5 pl-2 text-right font-mono text-charcoal">{item.arrival?.toLocaleString() ?? "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary Info */}
            <div className="mt-4">
              <p className="text-sm text-charcoal/60">
                Showing {mandiData.length} market price{mandiData.length !== 1 ? "s" : ""} for selected filters.
              </p>
              <p className="mt-1 text-xs text-charcoal/50">
                Prices are quoted per quintal (100 kg) unless otherwise specified. Data sourced from approved agricultural market committees.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}