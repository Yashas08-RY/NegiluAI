import React, { useState } from "react";

export default function ResourcesCropCalendarPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [seasonFilter, setSeasonFilter] = useState("all");
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);
  const [cropsData, setCropsData] = useState<any[]>([]);

  // Sample crop calendar data
  const allCropsData = [
    {
      id: 1,
      name: "Rice",
      category: "Grains",
      seasons: ["Kharif"],
      sowing: "June - July",
      growing: "July - November",
      harvesting: "November - December",
      description: "Staple food crop requiring standing water cultivation",
      waterNeed: "High",
      soilType: "Clay loam",
      sunlight: "Full sun"
    },
    {
      id: 2,
      name: "Wheat",
      category: "Grains",
      seasons: ["Rabi"],
      sowing: "October - November",
      growing: "November - March",
      harvesting: "March - April",
      description: "Important cereal crop for northern and central India",
      waterNeed: "Medium",
      soilType: "Well-drained loam",
      sunlight: "Full sun"
    },
    {
      id: 3,
      name: "Maize",
      category: "Grains",
      seasons: ["Kharif", "Rabi"],
      sowing: "June - July (Kharif), October - November (Rabi)",
      growing: "July - October (Kharif), November - February (Rabi)",
      harvesting: "October - November (Kharif), February - March (Rabi)",
      description: "Versatile crop used for food, feed, and industrial purposes",
      waterNeed: "Medium",
      soilType: "Well-drained fertile",
      sunlight: "Full sun"
    },
    {
      id: 4,
      name: "Tomato",
      category: "Vegetables",
      seasons: ["Kharif", "Rabi", "Zaid"],
      sowing: "June - July (Kharif), October - November (Rabi), January - February (Zaid)",
      growing: "July - October (Kharif), November - February (Rabi), February - May (Zaid)",
      harvesting: "October - January (Kharif), February - May (Rabi), May - June (Zaid)",
      description: "Popular vegetable crop grown throughout India",
      waterNeed: "Medium",
      soilType: "Sandy loam",
      sunlight: "Full sun"
    },
    {
      id: 5,
      name: "Onion",
      category: "Vegetables",
      seasons: ["Kharif", "Rabi"],
      sowing: "July - August (Kharif), October - November (Rabi)",
      growing: "August - November (Kharif), November - April (Rabi)",
      harvesting: "November - January (Kharif), April - June (Rabi)",
      description: "Essential vegetable and condiment crop",
      waterNeed: "Low-Medium",
      soilType: "Sandy loam",
      sunlight: "Full sun"
    },
    {
      id: 6,
      name: "Potato",
      category: "Vegetables",
      seasons: ["Rabi"],
      sowing: "October - November",
      growing: "November - February",
      harvesting: "February - April",
      description: "Important vegetable and food security crop",
      waterNeed: "Medium",
      soilType: "Well-drained loose",
      sunlight: "Full sun"
    },
    {
      id: 7,
      name: "Mango",
      category: "Fruits",
      seasons: ["Perennial"],
      sowing: "July - August",
      growing: "Year-round",
      harvesting: "March - June",
      description: "King of fruits in India, major export commodity",
      waterNeed: "Medium",
      soilType: "Well-drained deep",
      sunlight: "Full sun"
    },
    {
      id: 8,
      name: "Banana",
      category: "Fruits",
      seasons: ["Perennial"],
      sowing: "Throughout the year",
      growing: "Year-round",
      harvesting: "Throughout the year",
      description: "Important fruit crop with continuous harvest",
      waterNeed: "High",
      soilType: "Rich well-drained",
      sunlight: "Partial to full sun"
    },
    {
      id: 9,
      name: "Toor Dal (Pigeon Pea)",
      category: "Pulses",
      seasons: ["Kharif"],
      sowing: "June - July",
      growing: "July - December",
      harvesting: "December - February",
      description: "Important pulse crop for protein security",
      waterNeed: "Low-Medium",
      soilType: "Well-drained loam",
      sunlight: "Full sun"
    },
    {
      id: 10,
      name: "Moong Dal (Green Gram)",
      category: "Pulses",
      seasons: ["Kharif", "Rabi", "Zaid"],
      sowing: "June - July (Kharif), October - November (Rabi), February - March (Zaid)",
      growing: "July - October (Kharif), November - February (Rabi), March - May (Zaid)",
      harvesting: "October - November (Kharif), February - March (Rabi), May - June (Zaid)",
      description: "Short duration pulse crop suitable for multiple seasons",
      waterNeed: "Low",
      soilType: "Sandy loam",
      sunlight: "Full sun"
    },
    {
      id: 11,
      name: "Chilli",
      category: "Spices",
      seasons: ["Kharif", "Rabi"],
      sowing: "June - July (Kharif), October - November (Rabi)",
      growing: "July - October (Kharif), November - February (Rabi)",
      harvesting: "October - January (Kharif), February - April (Rabi)",
      description: "Important spice and vegetable crop",
      waterNeed: "Medium",
      soilType: "Well-drained loam",
      sunlight: "Full sun"
    },
    {
      id: 12,
      name: "Turmeric",
      category: "Spices",
      seasons: ["Perennial"],
      sowing: "May - June",
      growing: "Year-round",
      harvesting: "January - March",
      description: "Important spice with medicinal properties",
      waterNeed: "Medium-High",
      soilType: "Well-drained rich",
      sunlight: "Partial shade"
    }
  ];

  // Filter crops based on season
  const filteredCrops = seasonFilter === "all"
    ? allCropsData
    : allCropsData.filter(crop => crop.seasons.includes(seasonFilter as any));

  useEffect(() => {
    setCropsData(filteredCrops);
  }, [filteredCrops, seasonFilter]);

  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Crop Calendar
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Seasonal planning guide for major agricultural crops in India
          </p>
        </div>

        {/* Season Filter */}
        <div className="mb-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label htmlFor="seasonFilter" className="text-sm font-medium text-charcoal/70">
              Growing Season
            </label>
            <select
              id="seasonFilter"
              value={seasonFilter}
              onChange={(e) => setSeasonFilter(e.target.value)}
              className="rounded-full border border-charcoal/15 bg-cream py-2 pl-4 pr-4 text-sm font-medium text-charcoal outline-none transition-colors focus:border-forest"
            >
              <option value="all">All Seasons</option>
              <option value="Kharif">Kharif (Monsoon)</option>
              <option value="Rabi">Rabi (Winter)</option>
              <option value="Zaid">Zaid (Summer)</option>
            </select>
          </div>
        </div>

        {/* Calendar Legend */}
        <div className="mb-6 p-5 rounded-xl border border-charcoal/10 bg-white">
          <h3 className="font-display text-lg font-bold text-charcoal mb-3">
            How to Read the Calendar
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full bg-leaf/20"></div>
              <div>
                <p className="font-medium text-charcoal/60 mb-1">Sowing Period</p>
                <p className="text-xs text-charcoal/50">When to plant seeds or transplant seedlings</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full bg-forest/20"></div>
              <div>
                <p className="font-medium text-charcoal/60 mb-1">Growing Period</p>
                <p className="text-xs text-charcoal/50">Crop development and maturation phase</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-4 w-4 rounded-full bg-harvest/20"></div>
              <div>
                <p className="font-medium text-charcoal/60 mb-1">Harvesting Period</p>
                <p className="text-xs text-charcoal/50">When crop is ready for collection and sale</p>
              </div>
            </div>
          </div>
        </div>

        {/* Crops Grid */}
        <div className="mb-8">
          <h3 className="font-display text-lg font-bold text-charcoal mb-3">
            Crops by Season
          </h3>
          {cropsData.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm text-charcoal/60">
                No crops found for the selected season. Try changing the season filter.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cropsData.map((crop) => (
                <div key={crop.id} className="group hover:scale-[1.02] transition-transform">
                  <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-leaf/20 flex items-center justify-center">
                          <span className="Sprout size={20}" />
                        </div>
                        <div>
                          <h4 className="font-display text-lg font-bold text-charcoal">
                            {crop.name}
                          </h4>
                          <p className="mt-1 text-xs text-charcoal/60">
                            {crop.category}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {crop.seasons.map((season) => (
                          <span key={season} className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            season === "Kharif" ? "bg-leaf/20 text-leaf" :
                            season === "Rabi" ? "bg-forest/20 text-forest" :
                            season === "Zaid" ? "bg-harvest/20 text-harvest" :
                            season === "Perennial" ? "bg-charcoal/20 text-charcoal" :
                            "bg-sand-200/20 text-charcoal"
                          }`}>
                            {season}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-charcoal/60">Sowing:</span>
                        <span className="font-mono text-sm text-charcoal">{crop.sowing}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-charcoal/60">Growing:</span>
                        <span className="font-mono text-sm text-charcoal">{crop.growing}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-charcoal/60">Harvesting:</span>
                        <span className="font-mono text-sm text-charcoal">{crop.harvesting}</span>
                      </div>
                    </div>

                    <div className="mt-4 p-3 rounded-lg border border-charcoal/5 bg-sand-200/25">
                      <h4 className="font-display text-lg font-bold text-charcoal mb-2">
                        About This Crop
                      </h4>
                      <p className="text-sm text-charcoal/60">
                        {crop.description}
                      </p>
                      <div className="mt-3 space-y-2 text-sm text-charcoal/60">
                        <div className="flex items-center gap-3">
                          <span className="h-3 w-3 rounded-full bg-leaf/20"></span>
                          <span>Water Need: {crop.waterNeed}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="h-3 w-3 rounded-full bg-forest/20"></span>
                          <span>Soil Type: {crop.soilType}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="h-3 w-3 rounded-full bg-harvest/20"></span>
                          <span>Sunlight: {crop.sunlight}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Seasonal Planning Tips */}
        <div className="space-y-4">
          <h3 className="font-display text-lg font-bold text-charcoal mb-3">
            Seasonal Planning Tips
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Kharif Season (Monsoon)
              </h4>
              <p className="text-sm text-charcoal/60">
                Major crops: Rice, Maize, Cotton, Soybean, Groundnut.
                Relies on monsoon rains. Sowing begins with onset of rains.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Rabi Season (Winter)
              </h4>
              <p className="text-sm text-charcoal/60">
                Major crops: Wheat, Barley, Mustard, Peas, Gram.
                Requires irrigation. Sowing after monsoon retreat.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Zaid Season (Summer)
              </h4>
              <p className="text-sm text-charcoal/60">
                Minor crops: Watermelon, Cucumber, Fodder.
                Grown on irrigated lands during summer months.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}