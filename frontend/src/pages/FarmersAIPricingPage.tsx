import React from "react";

export default function FarmersAIPricingPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            AI Price Recommendation
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Smart pricing guidance for your harvest
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            What is AI Price Recommendation?
          </h2>
          <p className="text-lg text-charcoal/70 leading-relaxed mb-6">
            NegiluAI's AI price recommendation system uses historical market data, supply-demand
            patterns, and market intelligence to provide farmers with data-driven pricing guidance
            for their produce. These recommendations help you make informed decisions about
            pricing your harvest, though final pricing decisions remain in your hands.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Data-Driven Insights</h3>
              <p className="text-sm text-charcoal/60">
                Our analyzes patterns from past transactions, seasonal trends,
                and market conditions to suggest price ranges that reflect
                current market realities.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Market Intelligence</h3>
              <p className="text-sm text-charcoal/60">
                The system considers factors like regional availability,
                quality parameters, buyer demand, and price trends
                to generate contextual pricing guidance.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Farmer Empowerment</h3>
              <p className="text-sm text-charcoal/60">
                Access to market information helps you negotiate confidently,
                plan your farming activities better, and reduce
                information asymmetry in agricultural markets.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            How AI Price Recommendation Works
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  1. Data Collection &amp; Processing
                </h3>
                <p className="text-sm text-charcoal/60">
                  The system gathers historical transaction data from our platform,
                  market reports, seasonal patterns, and regional trade information
                  to build a comprehensive view of agricultural market dynamics.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  2. Pattern Recognition &amp; Analysis
                </h3>
                <p className="text-sm text-charcoal/60">
                  Machine learning models identify patterns in pricing data,
                  considering factors like crop variety, quality parameters,
                  seasonal timing, and regional differences to understand
                  what influences market prices.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  3. Contextual Price Guidance
                </h3>
                <p className="text-sm text-charcoal/60">
                  Based on your specific crop details (variety, quality,
                  quantity, location), the system generates price range
                  suggestions that reflect current market conditions
                  and comparable transactions.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  4. Transparent Communication
                </h3>
                <p className="text-sm text-charcoal/60">
                  Recommendations come with clear explanations of the
                  factors considered, data sources used, and limitations
                  so you can understand and apply the guidance appropriately.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal/10 bg-white p-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">
                The AI Price Recommendation Process
              </h3>
              <div className="space-y-3 text-sm text-charcoal/60">
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">→</span>
                  <span className="ml-3">You provide crop details (variety, quality, quantity, location)</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">→</span>
                  <span className="ml-3">System analyzes historical data and market patterns</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">→</span>
                  <span className="ml-3">AI model generates price range suggestion</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">→</span>
                  <span className="ml-3">You receive guidance with explanatory factors</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">→</span>
                  <span className="ml-3">You make final pricing decision based on guidance</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Important Notes */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Important Notes About AI Price Recommendations
          </h2>
          <div className="p-6 rounded-xl border border-charcoal/10 bg-sand-200/30">
            <p className="text-sm text-charcoal/60">
              <strong>Guidance, Not Guarantee:</strong> AI price recommendations are
              intended to provide market insights and pricing guidance. They do not
              guarantee actual sale prices, as final prices depend on negotiation,
              specific buyer requirements, quality assessment, and real-time
              market conditions at the time of transaction.
            </p>
            <p className="mt-4 text-sm text-charcoal/60">
              <strong>Farmer Discretion:</strong> You retain complete authority
              over your pricing decisions. Use the recommendations as one
              input among many factors including your production costs,
              quality assessment, urgency, and direct buyer feedback.
            </p>
            <p className="mt-4 text-sm text-charcoal/60">
              <strong>Continuous Improvement:</strong> Our AI models are
              regularly updated with new transaction data and market
              information to improve accuracy and relevance over time.
            </p>
          </div>
        </section>

        {/* What Factors Are Considered */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Factors Considered in Price Recommendations
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Crop-Specific Factors
              </h3>
              <p className="text-sm text-charcoal/60">
                Variety and cultivar differences, quality parameters
                (moisture, purity, size, etc.), grading standards,
                and any specialty characteristics (organic, heirloom, etc.).
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Market &amp; Timing Factors
              </h3>
              <p className="text-sm text-charcoal/60">
                Current supply-demand dynamics, seasonal availability,
                regional production variations, timing within
                harvest window, and competing crop availability.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Quality &amp; Presentation Factors
              </h3>
              <p className="text-sm text-charcoal/60">
                Packaging and preparation considerations, storage
                conditions and shelf life, transportation factors
                and distance to market, and lot uniformity and consistency.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Economic Factors
              </h3>
              <p className="text-sm text-charcoal/60">
                Input cost trends, inflation considerations,
                alternative crop pricing, and processing
                or value-added market demand.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Buyer-Specific Factors
              </h3>
              <p className="text-sm text-charcoal/60">
                End-user requirements (retail vs. processing),
                order size and consistency needs,
                quality specification compliance, and
                payment terms and reliability factors.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                External Factors
              </h3>
              <p className="text-sm text-charcoal/60">
                Weather forecasts affecting supply, government
                policies or trade regulations, currency
                fluctuations impacting export potential, and
                major events influencing demand patterns.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <div className="text-center py-12">
          <h2 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl mb-6">
            Get Price Guidance for Your Harvest
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-6">
            Whether you're planning your next crop cycle or have
            harvest ready to sell, our AI price recommendation
            system can provide valuable market insights to
            inform your pricing decisions.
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
              Explore Marketplace <span className="ArrowRight size={16}" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}