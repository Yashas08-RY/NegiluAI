import React from "react";

export default function MarketplaceBulkOrdersPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Bulk Orders Marketplace
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Large-scale agricultural trade made simple and transparent
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            What is the Bulk Orders Marketplace?
          </h2>
          <p className="text-lg text-charcoal/70 leading-relaxed mb-6">
            NegiluAI's bulk orders marketplace facilitates large-volume agricultural
            transactions between farmers and institutional buyers, food processors,
            retailers, and exporters. Our platform streamlines the entire process
            from discovery to delivery for quantities ranging from hundreds
            to thousands of kilograms or tonnes.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Who Uses Bulk Orders?</h3>
              <p className="text-sm text-charcoal/60">
                Food processors needing consistent grain supplies, institutional buyers
                for mid-day meals programs, exporters seeking quality produce,
                and large retailers building their supply chains.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Benefits for Farmers</h3>
              <p className="text-sm text-charcoal/60">
                Access to larger markets, better price realization through
                direct negotiation, reduced marketing efforts, and
                opportunities for contract farming and long-term partnerships.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Benefits for Buyers</h3>
              <p className="text-sm text-charcoal/60">
                Reliable supply chains, quality assurance from verified farmers,
                competitive pricing through direct sourcing, and
                traceability from farm to facility.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            How the Bulk Orders Marketplace Works
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  1. Listing &amp; Discovery
                </h3>
                <p className="text-sm text-charcoal/60">
                  Farmers list their available produce with detailed specifications
                  including variety, quantity, quality parameters, location,
                  and expected availability timelines. Buyers search and filter
                  listings based on their specific requirements.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  2. Negotiation &amp; Agreement
                </h3>
                <p className="text-sm text-charcoal/60">
                  Buyers and farmers connect through our platform to discuss
                  quantities, prices, quality standards, delivery terms,
                  and payment conditions. Both parties can review and
                  agree to terms before proceeding.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  3. Quality Assurance &amp; Processing
                </h3>
                <p className="text-sm text-charcoal/60">
                  Upon agreement, farmers prepare the produce according to
                  agreed specifications. Quality checks may be conducted
                  at the farm or designated points to ensure compliance
                  with requirements before dispatch.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  4. Logistics &amp; Delivery
                </h3>
                <p className="text-sm text-charcoal/60">
                  Produce is transported using appropriate logistics partners
                  with tracking available throughout the journey.
                  Payment terms are fulfilled as per the agreement,
                  often including partial advances and balance on delivery.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal/10 bg-white p-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">
                What Makes Bulk Orders Work Well
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Transparent price discovery</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Quality specifications and standards</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Reliable logistics and tracking</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Secure payment mechanisms</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Documentation and compliance support</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Market Insights */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Bulk Order Dynamics &amp; Best Practices
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Planning Your Bulk Transaction
              </h3>
              <p className="text-sm text-charcoal/60">
                Successful bulk transactions benefit from:
                <br />• Clear quality specifications and standards
                <br />• Realistic timelines for harvest and delivery
                <br />• Transportation and logistics planning
                <br />• Payment terms that work for both parties
                <br />• Contingency planning for weather or quality issues
                Our platform facilitates discussions around these aspects
                to help both buyers and farmers prepare adequately.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Quality &amp; Consistency Factors
              </h3>
              <p className="text-sm text-charcoal/60">
                For bulk buyers, consistency in quality and supply
                is crucial. Our platform enables farmers to provide
                detailed information about their farming practices,
                seed varieties, and quality control measures to
                help buyers assess reliability and suitability.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Market Timing &amp; Pricing
              </h3>
              <p className="text-sm text-charcoal/60">
                Bulk order prices reflect regional production costs,
                quality differentials, transportation logistics,
                and market demand-supply conditions. Seasonal
                availability and crop reports influence pricing
                dynamics, with advance contracting often
                providing price certainty for both parties.
              </p>
            </div>
          </div>

          <p className="text-sm text-charcoal/60 mt-6">
            Whether you're a farmer looking to sell larger quantities
            of your harvest or a buyer seeking reliable sources
            for your business needs, our bulk orders marketplace
            provides a structured, transparent platform for
            meaningful agricultural trade.
          </p>
        </section>

        {/* Call to Action */}
        <div className="text-center py-12">
          <h2 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl mb-6">
            Ready to Explore Bulk Orders?
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-6">
            Discover how our bulk orders platform can help you
            scale your agricultural trade, whether you're selling
            harvests in large volumes or sourcing quality produce
            for your processing, retail, or export operations.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
            <button
              onClick={() => onNavigate("/farmer/list-produce")}
              className="flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-600 sm:px-8 sm:py-4"
            >
              List Your Produce <span className="ArrowRight size={16}" />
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