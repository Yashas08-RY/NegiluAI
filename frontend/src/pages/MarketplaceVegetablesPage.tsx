import React from "react";

export default function MarketplaceVegetablesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Vegetables Marketplace
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Fresh, seasonal vegetables direct from farmers to your table
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            What is the Vegetables Marketplace?
          </h2>
          <p className="text-lg text-charcoal/70 leading-relaxed mb-6">
            NegiluAI's vegetables marketplace brings the farm-fresh goodness of seasonal vegetables
            directly from farmers to consumers. Our platform features a wide variety of vegetables
            grown across India's diverse agro-climatic zones, ensuring year-round availability
            of nutritious produce.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Leafy Greens</h3>
              <p className="text-sm text-charcoal/60">
                Spinach, fenugreek, amaranth, and various local greens that are rich in
                vitamins, minerals, and antioxidants essential for daily nutrition.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Root Vegetables</h3>
              <p className="text-sm text-charcoal/60">
                Carrots, radishes, beets, and tubers that store well and provide
                sustained energy through complex carbohydrates and fiber.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Gourds &amp; Squashes</h3>
              <p className="text-sm text-charcoal/60">
                Bottle gourd, bitter gourd, pumpkin, and various squashes that are
                low in calories and high in nutritional value.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            How the Vegetables Marketplace Works
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  1. Farmer Listing
                </h3>
                <p className="text-sm text-charcoal/60">
                  Farmers list their vegetable harvest with details including variety,
                  harvest date, expected shelf life, and growing practices (organic/conventional).
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  2. Freshness Indicators
                </h3>
                <p className="text-sm text-charcoal/60">
                  Listings include freshness indicators and harvest timing to help
                  buyers select vegetables at their peak quality and nutritional value.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  3. Discovery &amp; Purchase
                </h3>
                <p className="text-sm text-charcoal/60">
                  Buyers browse seasonal vegetables, filter by preferences, and place
                  orders directly with farmers who harvest to order for maximum freshness.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  4. Quick Delivery
                </h3>
                <p className="text-sm text-charcoal/60">
                  Vegetables are harvested close to order time and delivered quickly
                  to preserve freshness, nutritional value, and taste.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal/10 bg-white p-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">
                What Makes Our Vegetables Special
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Seasonal and locally grown</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Harvested to order</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Varietal diversity preserved</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Direct farmer-to-consumer connection</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Reduced food miles and waste</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Market Insights */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Seasonal Availability &amp; Market Dynamics
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Vegetable Seasons
              </h3>
              <p className="text-sm text-charcoal/60">
                Indian vegetable production follows distinct seasons:
                <br />• Summer: Cucurbits, legumes, leafy greens
                <br />• Monsoon: Gourds, okra, leafy vegetables
                <br />• Winter: Peas, carrots, cauliflower, cabbage
                <br />• Year-round: Tomatoes, onions, chilies in suitable regions
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Quality &amp; Freshness
              </h3>
              <p className="text-sm text-charcoal/60">
                Vegetable quality is judged by appearance, texture, freshness,
                and nutritional content. Our platform encourages farmers to
                provide detailed information about harvest timing and storage
                conditions to ensure buyers get the freshest produce possible.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Pricing Factors
              </h3>
              <p className="text-sm text-charcoal/60">
                Vegetable prices fluctuate based on seasonality, weather impacts,
                transportation costs, and demand-supply dynamics. Local seasonal
                vegetables often offer the best value and freshness.
              </p>
            </div>
          </div>

          <p className="text-sm text-charcoal/60 mt-6">
            By choosing seasonal vegetables from our marketplace, you support
            sustainable farming practices while enjoying produce at its peak
            nutritional value and flavor.
          </p>
        </section>

        {/* Call to Action */}
        <div className="text-center py-12">
          <h2 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl mb-6">
            Ready to Explore Fresh Vegetables?
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-6">
            Experience the difference of farm-fresh vegetables, harvested at
            peak ripeness and delivered with care. Whether you're looking for
            everyday staples or specialty varieties, our marketplace connects
            you directly with the farmers who grow them.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
            <button
              onClick={() => onNavigate("/farmer/list-produce")}
              className="flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-600 sm:px-8 sm:py-4"
            >
              List Your Vegetables <span className="ArrowRight size={16}" />
            </button>
            <button
              onClick={() => onNavigate("/")}
              className="flex items-center justify-center gap-2 rounded-full border border-forest/30 bg-forest/8 px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest/15 sm:px-8 sm:py-4"
            >
              Browse Marketplace <span className="ArrowRight size={16}" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}