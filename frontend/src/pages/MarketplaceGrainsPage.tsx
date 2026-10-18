import React from "react";

export default function MarketplaceGrainsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Grains Marketplace
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Discover the world of Indian grains - from staple foods to nutritional powerhouses
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            What is the Grains Marketplace?
          </h2>
          <p className="text-lg text-charcoal/70 leading-relaxed mb-6">
            NegiluAI's grains marketplace connects farmers growing quality grains with buyers seeking
            reliable sources. Our platform features a diverse range of grains including rice, wheat,
            maize, millets, and other cereals that form the foundation of India's food security.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Staple Grains</h3>
              <p className="text-sm text-charcoal/60">
                Rice, wheat, and maize - the three pillars of Indian agriculture that feed millions
                daily through our verified farmer network.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Millets &amp; Coarse Grains</h3>
              <p className="text-sm text-charcoal/60">
                Nutrient-rich options like ragi, jowar, bajra, and small millets that offer
                gluten-free alternatives and support sustainable farming.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Specialty Varieties</h3>
              <p className="text-sm text-charcoal/60">
                Aromatic basmati, fragrant sona masuri, and heritage grain varieties that carry
                regional identities and unique nutritional profiles.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            How the Grains Marketplace Works
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  1. Farmer Listing
                </h3>
                <p className="text-sm text-charcoal/60">
                  Farmers list their grain harvest with details including variety, quantity,
                  moisture content, purity levels, and expected harvest dates.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  2. Quality Verification
                </h3>
                <p className="text-sm text-charcoal/60">
                  Each listing undergoes basic quality checks to ensure transparency,
                  helping buyers make informed decisions about their purchases.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  3. Discovery &amp; Purchase
                </h3>
                <p className="text-sm text-charcoal/60">
                  Buyers browse available grains, compare varieties and prices, and place
                  orders directly with farmers through our secure platform.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  4. Fulfilment &amp; Delivery
                </h3>
                <p className="text-sm text-charcoal/60">
                  Farmers prepare and ship their grains, with logistics support available
                  for larger orders to ensure timely delivery.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal/10 bg-white p-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">
                Quality Parameters You Can Expect
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Variety-specific characteristics</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Moisture content levels</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Purity and grading standards</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Origin and farm details</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Packaging and storage info</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Market Insights */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Market Dynamics &amp; Availability
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Seasonal Availability
              </h3>
              <p className="text-sm text-charcoal/60">
                Different grains follow specific sowing and harvesting cycles.
                Kharif grains (rice, maize, millets) arrive post-monsoon, while
                Rabi grains (wheat, barley, gram) are available after winter harvest.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Quality Factors
              </h3>
              <p className="text-sm text-charcoal/60">
                Grain quality depends on factors including seed variety, farming
                practices, weather conditions during growth, and post-harvest
                handling. Our platform encourages transparency about these aspects.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Pricing Influences
              </h3>
              <p className="text-sm text-charcoal/60">
                Prices reflect regional production costs, transportation logistics,
                market demand, and quality differentials. Bulk purchases often
                offer better value for both farmers and buyers.
              </p>
            </div>
          </div>

          <p className="text-sm text-charcoal/60 mt-6">
            The grains marketplace operates on principles of fair trade, where
            farmers receive competitive prices for their produce and buyers
            access quality grains at transparent rates.
          </p>
        </section>

        {/* Call to Action */}
        <div className="text-center py-12">
          <h2 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl mb-6">
            Ready to Explore Grains?
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-6">
            Whether you're a farmer looking to sell your harvest or a buyer
            seeking quality grains, our marketplace provides a direct connection
            that benefits everyone in the value chain.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
            <button
              onClick={() => onNavigate("/farmer/list-produce")}
              className="flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-600 sm:px-8 sm:py-4"
            >
              List Your Grains <span className="ArrowRight size={16}" />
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