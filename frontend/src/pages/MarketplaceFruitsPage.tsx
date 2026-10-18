import React from "react";

export default function MarketplaceFruitsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Fruits Marketplace
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Nature's sweetness, harvested at peak ripeness
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            What is the Fruits Marketplace?
          </h2>
          <p className="text-lg text-charcoal/70 leading-relaxed mb-6">
            NegiluAI's fruits marketplace showcases India's rich fruit diversity, from tropical
            mangoes and bananas to temperate apples and pears. Farmers list their fruit harvests
            with details about variety, ripeness, and expected harvest timing, enabling buyers
            to access fresh, seasonal fruits directly from the source.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Tropical Fruits</h3>
              <p className="text-sm text-charcoal/60">
                Mangoes, bananas, papayas, guavas, and pineapples that thrive in India's warm
                climate and offer vitamins, minerals, and natural sweetness.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Citrus &amp; Specialty Fruits</h3>
              <p className="text-sm text-charcoal/60">
                Oranges, lemons, sweet lime, pomegranates, and exotic varieties like
                dragon fruit and passion fruit that add zest and nutrition to diets.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Temperate &amp; Seasonal Fruits</h3>
              <p className="text-sm text-charcoal/60">
                Apples, pears, peaches, plums, and grapes that grow in cooler regions,
                offering seasonal variety and health-promoting antioxidants.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            How the Fruits Marketplace Works
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  1. Farmer Listing
                </h3>
                <p className="text-sm text-charcoal/60">
                  Farmers list their fruit harvest with details including variety,
                  expected harvest date, ripeness indicators, and farming practices.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  2. Ripeness &amp; Quality Assessment
                </h3>
                <p className="text-sm text-charcoal/60">
                  Listings include information about fruit maturity, expected shelf life,
                  and quality characteristics to help buyers select fruits at their
                  optimal eating stage.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  3. Discovery &amp; Purchase
                </h3>
                <p className="text-sm text-charcoal/60">
                  Buyers browse available fruits, learn about varieties and seasons,
                  and place orders with farmers who harvest to order for peak freshness.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  4. Careful Handling &amp; Delivery
                </h3>
                <p className="text-sm text-charcoal/60">
                  Fruits are handled with care to prevent bruising and damage,
                  with specialized packaging and faster delivery options for
                  delicate varieties.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal/10 bg-white p-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">
                Enjoying Fruits at Their Best
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Seasonal and locally sourced</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Varietal information provided</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Harvest timing transparency</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Direct from farm to consumer</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Reduced handling for better quality</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Market Insights */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Fruit Seasons &amp; Market Availability
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Fruit Seasons in India
              </h3>
              <p className="text-sm text-charcoal/60">
                Indian fruit production follows rich seasonal patterns:
                <br />• Summer: Mangoes, jackfruit, watermelon, muskmelon
                <br />• Monsoon: Jamun, pear, some plum varieties
                <br />• Autumn: Apples, pears, pomegranates, citrus fruits
                <br />• Winter: Oranges, guava, strawberries in suitable regions
                <br />• Year-round: Bananas, papayas, coconut in tropical areas
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Quality Indicators
              </h3>
              <p className="text-sm text-charcoal/60">
                Fruit quality is assessed by appearance, aroma, firmness,
                sugar content, and freedom from defects. Our platform
                encourages farmers to share details about variety
                characteristics and expected eating quality.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Market Dynamics
              </h3>
              <p className="text-sm text-charcoal/60">
                Fruit prices reflect seasonal availability, regional production,
                quality factors, and demand-supply conditions. Direct
                marketplace access often provides better value by
                reducing intermediaries in the supply chain.
              </p>
            </div>
          </div>

          <p className="text-sm text-charcoal/60 mt-6">
            Choosing seasonal fruits from local farmers not only ensures
            better taste and nutrition but also supports sustainable
            agriculture and reduces the environmental impact of
            long-distance food transport.
          </p>
        </section>

        {/* Call to Action */}
        <div className="text-center py-12">
          <h2 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl mb-6">
            Ready to Explore Fresh Fruits?
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-6">
            Taste the difference of naturally ripened fruits, harvested
            at peak freshness and delivered with care. Whether you're
            looking for everyday favorites or seasonal specialties,
            our marketplace connects you directly with fruit growers
            across India.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
            <button
              onClick={() => onNavigate("/farmer/list-produce")}
              className="flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-600 sm:px-8 sm:py-4"
            >
              List Your Fruits <span className="ArrowRight size={16}" />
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