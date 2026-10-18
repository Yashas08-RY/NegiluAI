import React from "react";

export default function FarmerListProducePage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            List Your Produce
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Simple steps to showcase your harvest to buyers across India
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            What Does It Mean to List Your Produce?
          </h2>
          <p className="text-lg text-charcoal/70 leading-relaxed mb-6">
            Listing your produce on NegiluAI means creating an online showcase for your harvest
            that's visible to buyers across India. It's your digital farm stand where you
            share details about what you're growing, quantities available, and your expectations
            - all designed to help you connect directly with those who value your farming efforts.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">For Farmers</h3>
              <p className="text-sm text-charcoal/60">
                Gain visibility beyond local markets, negotiate better prices through
                direct buyer connections, reduce dependence on intermediaries,
                and build your reputation as a quality producer.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">For Buyers</h3>
              <p className="text-sm text-charcoal/60">
                Access verified farm sources, learn about growing practices,
                source seasonal produce with confidence, and support
                sustainable agriculture through direct farmer relationships.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">For the Community</h3>
              <p className="text-sm text-charcoal/60">
                Reduce food miles through local-regional connections,
                preserve agricultural diversity by supporting varied cropping,
                and strengthen rural economies through fair value exchange.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            How to List Your Produce
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  1. Create Your Farmer Profile
                </h3>
                <p className="text-sm text-charcoal/60">
                  Share information about your farm, location, growing practices,
                  and any certifications or specialties that make your produce unique.
                  This builds trust with potential buyers.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  2. Add Your Harvest Details
                </h3>
                <p className="text-sm text-charcoal/60">
                  For each crop you want to list, provide details including:
                  variety, quantity available, expected harvest date,
                  pricing expectations, and quality characteristics.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  3. Share Quality Information
                </h3>
                <p className="text-sm text-charcoal/60">
                  Help buyers understand what makes your produce special by
                  sharing details about farming methods, soil health,
                  water management, and any special varieties or techniques.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  4. Connect with Interested Buyers
                </h3>
                <p className="text-sm text-charcoal/60">
                  When buyers show interest, you can communicate through
                  our platform to answer questions, negotiate terms,
                  and arrange transactions that work for both parties.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal/10 bg-white p-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">
                What Information Helps Buyers Decide
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Clear variety and quality descriptions</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Honest quantity and availability details</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Transparency about farming practices</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Location and logistics considerations</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Pricing expectations and flexibility</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Benefits of Listing Your Produce Online
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Better Price Realization
              </h3>
              <p className="text-sm text-charcoal/60">
                Direct connections with buyers often lead to better prices
                compared to traditional market channels, as you can
                negotiate based on quality, variety, and timing advantages.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Reduced Dependence on Middlemen
              </h3>
              <p className="text-sm text-charcoal/60">
                By selling directly or through shorter supply chains,
                you retain more of the value created by your farming
                efforts and reduce losses to commission agents and traders.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Market Intelligence Access
              </h3>
              <p className="text-sm text-charcoal/60">
                Through buyer interactions and platform insights,
                you gain visibility into demand patterns, price trends,
                and preferences that can inform your future planting
                decisions and farm management.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Improved Farm Reputation
              </h3>
              <p className="text-sm text-charcoal/60">
                Consistent quality and transparent communication
                build your reputation as a reliable supplier,
                leading to repeat buyers and word-of-mouth referrals.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Access to Wider Markets
              </h3>
              <p className="text-sm text-charcoal/60">
                Our platform connects you with buyers beyond your
                immediate locality - including processors, retailers,
                and institutional buyers who seek specific varieties
                or quality standards.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Reduced Marketing Effort
              </h3>
              <p className="text-sm text-charcoal/60">
                Instead of traveling to distant markets or relying
                on agents to find buyers, your produce is visible
                24/7 to interested parties across our network.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <div className="text-center py-12">
          <h2 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl mb-6">
            Ready to List Your Harvest?
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-6">
            Take the first step toward direct market access and
            better returns for your farming efforts. Whether you
            have a small surplus or a large harvest to sell,
            our platform makes it easy to connect with buyers
            who value what you grow.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-6">
            <button
              onClick={() => onNavigate("/farmer/register")}
              className="flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-600 sm:px-8 sm:py-4"
            >
              Create Farmer Account <span className="ArrowRight size={16}" />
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