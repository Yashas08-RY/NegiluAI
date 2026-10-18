import React from "react";

export default function MarketplaceSpicesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Spices Marketplace
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            The essence of flavor, sourced directly from spice farms
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            What is the Spices Marketplace?
          </h2>
          <p className="text-lg text-charcoal/70 leading-relaxed mb-6">
            NegiluAI's spices marketplace brings the aromatic richness of Indian spices
            directly from farmers to kitchens, food processors, and businesses.
            Our platform features a wide variety of spices known for their flavor,
            color, aroma, and therapeutic properties, grown using traditional
            and sustainable farming practices.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Core Kitchen Spices</h3>
              <p className="text-sm text-charcoal/60">
                Turmeric, coriander, cumin, chili peppers, and mustard seeds -
                the foundational spices that form the base of countless Indian dishes.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Aromatic &amp; Premium Spices</h3>
              <p className="text-sm text-charcoal/60">
                Cardamom, cinnamon, cloves, black pepper, and fenugreek that add
                depth, complexity, and premium value to culinary creations.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Herbs &amp; Specialty Spices</h3>
              <p className="text-sm text-charcoal/60">
                Saffron, asafoetida (hing), curry leaves, and various regional
                specialty spices that offer unique flavors and medicinal properties.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            How the Spices Marketplace Works
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  1. Farmer Listing
                </h3>
                <p className="text-sm text-charcoal/60">
                  Farmers list their spice harvest with details including variety,
                  moisture content, essential oil content (where applicable),
                  and farming practices (organic/conventional, irrigated/rain-fed).
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  2. Quality &amp; Purity Assessment
                </h3>
                <p className="text-sm text-charcoal/60">
                  Listings include information about spice purity, adulteration
                  testing, moisture levels, and quality characteristics to help
                  buyers select spices that meet their culinary or processing needs.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  3. Discovery &amp; Purchase
                </h3>
                <p className="text-sm text-charcoal/60">
                  Buyers browse available spices, learn about varieties and quality
                  parameters, and place orders directly with farmers who process
                  and package spices to order for maximum freshness and potency.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  4. Processing &amp; Packaging
                </h3>
                <p className="text-sm text-charcoal/60">
                  Spices are cleaned, processed, and packaged appropriately
                  to preserve their aroma, flavor, and therapeutic properties,
                  with options for whole spices, ground powders, or blended mixes.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal/10 bg-white p-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">
                What Makes Our Spices Special
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Direct from spice farms</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Minimal processing for maximum potency</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Transparency about origin and practices</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Traditional knowledge combined with quality standards</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Sustainable and ethical sourcing practices</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Market Insights */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Spice Seasons, Quality &amp; Market Dynamics
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Growing &amp; Harvesting Patterns
              </h3>
              <p className="text-sm text-charcoal/60">
                Different spices have specific growing cycles:
                <br />• Tropical spices (pepper, cardamom): Year-round in suitable climates
                <br />• Seed spices (coriander, cumin, fennel): Rabi season crops
                <br />• Chili peppers: Kharif and late Kharif/Rabi transition
                <br />• Turmeric &amp; ginger: 8-10 month cycle, harvested when leaves yellow
                <br />• Tree spices (cinnamon, cloves): Perennial harvesting
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Quality Parameters
              </h3>
              <p className="text-sm text-charcoal/60">
                Spice quality is judged by factors including:
                <br />• Essential oil content (for aroma and flavor)
                <br />• Purity and absence of adulteration
                <br />• Moisture content (for shelf life)
                <br />• Size, color, and appearance characteristics
                <br />• Harvesting and processing methods
                Our platform encourages farmers to share details about
                these quality aspects.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Market &amp; Pricing Factors
              </h3>
              <p className="text-sm text-charcoal/60">
                Spice prices reflect production costs, quality factors,
                regional availability, demand from culinary and industrial
                users, and global market trends. Direct marketplace access
                often provides better value by ensuring quality and
                reducing supply chain intermediaries.
              </p>
            </div>
          </div>

          <p className="text-sm text-charcoal/60 mt-6">
            Choosing spices from our marketplace means getting fresher,
            more aromatic products while supporting sustainable spice
            farming and preserving traditional agricultural knowledge
            about these valuable crops.
          </p>
        </section>

        {/* Call to Action */}
        <div className="text-center py-12">
          <h2 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl mb-6">
            Ready to Explore Aromatic Spices?
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-6">
            Elevate your cooking with freshly sourced spices, or find
            quality ingredients for your food processing needs.
            Our marketplace connects you directly with farmers who
            grow the spices that add flavor, color, and wellness
            to life across India and beyond.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
            <button
              onClick={() => onNavigate("/farmer/list-produce")}
              className="flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-600 sm:px-8 sm:py-4"
            >
              List Your Spices <span className="ArrowRight size={16}" />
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