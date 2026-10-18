import React from "react";

export default function MarketplacePulsesPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Pulses Marketplace
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Protein-rich legumes that nourish India and the world
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            What is the Pulses Marketplace?
          </h2>
          <p className="text-lg text-charcoal/70 leading-relaxed mb-6">
            NegiluAI's pulses marketplace features India's diverse legume varieties that are
            essential for nutritional security and sustainable farming. From dal staples to
            specialty legumes, our platform connects farmers growing pulses with consumers,
            retailers, and food processors seeking quality protein sources.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Dal Varieties</h3>
              <p className="text-sm text-charcoal/60">
                Toor (pigeon pea), moong (green gram), urad (black gram), masoor (red lentil),
                and chana (chickpea) - the everyday dals that form the protein foundation
                of Indian meals.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Specialty Legumes</h3>
              <p className="text-sm text-charcoal/60">
                Rajma (kidney beans), lobia (black-eyed peas), matar (peas), and various
                regional legumes that offer nutritional diversity and culinary versatility.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Sprouting &amp; Specialty Pulses</h3>
              <p className="text-sm text-charcoal/60">
                Pulses suitable for sprouting, milling into flour, or specialty processing
                that command premium prices in health food and gourmet markets.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            How the Pulses Marketplace Works
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  1. Farmer Listing
                </h3>
                <p className="text-sm text-charcoal/60">
                  Farmers list their pulse harvest with details including variety,
                  moisture content, purity levels, and whether the produce is suitable
                  for dal, sprouting, or specialty processing.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  2. Quality &amp; Grading Information
                </h3>
                <p className="text-sm text-charcoal/60">
                  Listings include details about pulse quality, grading standards,
                  and storage conditions to help buyers make informed decisions
                  about their culinary and processing needs.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  3. Discovery &amp; Purchase
                </h3>
                <p className="text-sm text-charcoal/60">
                  Buyers browse available pulses, compare varieties and prices,
                  and place orders directly with farmers for their home consumption,
                  milling, or processing requirements.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  4. Storage &amp; Delivery
                </h3>
                <p className="text-sm text-charcoal/60">
                  Pulses are stored in dry conditions to maintain quality and
                  shipped with appropriate packaging to prevent moisture damage
                  and preserve nutritional value.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal/10 bg-white p-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">
                The Nutritional &amp; Agricultural Value of Pulses
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">High-quality plant protein</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Dietary fiber and essential minerals</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Nitrogen-fixing benefits for soil health</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Water-efficient crops for sustainable farming</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Long shelf life when stored properly</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Market Insights */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Pulse Seasons &amp; Market Dynamics
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Growing Seasons
              </h3>
              <p className="text-sm text-charcoal/60">
                Pulses are grown in both Kharif and Rabi seasons:
                <br />• Kharif: Moong, urad, and some varieties of arhar/toor
                <br />• Rabi: Chana, masoor, peas, and most dal varieties
                <br />• Summer/Special: Certain legumes grown in irrigated conditions
                <br />This dual-season availability ensures relatively consistent
                market supply throughout the year.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Quality Parameters
              </h3>
              <p className="text-sm text-charcoal/60">
                Pulse quality is determined by factors including size uniformity,
                moisture content, purity (free from stones and debris), and
                absence of weevil damage. Our platform encourages transparency
                about these quality aspects.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Market &amp; Pricing Factors
              </h3>
              <p className="text-sm text-charcoal/60">
                Pulse prices reflect production costs, regional availability,
                demand from consumers and food processors, and quality
                differentials. Bulk purchases often provide better value
                for both farmers and institutional buyers.
              </p>
            </div>
          </div>

          <p className="text-sm text-charcoal/60 mt-6">
            Choosing pulses from our marketplace supports sustainable
            agriculture while providing access to nutritious, versatile
            ingredients that form the foundation of healthy diets
            across India and beyond.
          </p>
        </section>

        {/* Call to Action */}
        <div className="text-center py-12">
          <h2 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl mb-6">
            Ready to Explore Quality Pulses?
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-6">
            Whether you're a household cook, a food processor, or a retailer
            seeking quality legumes, our marketplace provides direct access
            to farmers growing the protein-rich crops that nourish communities.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
            <button
              onClick={() => onNavigate("/farmer/list-produce")}
              className="flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-600 sm:px-8 sm:py-4"
            >
              List Your Pulses <span className="ArrowRight size={16}" />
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