import React from "react";

export default function FarmersAppPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            The Farmer App
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Your digital farming companion for marketplace success
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            What is the Farmer App?
          </h2>
          <p className="text-lg text-charcoal/70 leading-relaxed mb-6">
            The NegiluAI Farmer App is a mobile application designed to put powerful
            farming and marketplace tools directly in your hands. Whether you're in
            the field, at the market, or managing your farm operations, the app helps
            you list produce, access market information, manage transactions, and
            stay connected with buyers - all from your smartphone.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">For Field Work</h3>
              <p className="text-sm text-charcoal/60">
                List your harvest directly from the field, update quantities
                as you harvest, and share real-time information about your
                produce with interested buyers.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">For Market Access</h3>
              <p className="text-sm text-charcoal/60">
                Browse current market prices, see what buyers are looking for,
                and negotiate sales directly through the app without needing
                to visit physical markets or rely on agents.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">For Farm Management</h3>
              <p className="text-sm text-charcoal/60">
                Track your sales, manage payment records, and gain insights
                into your farming business to make better decisions about
                future planting and investments.
              </p>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Key Features of the Farmer App
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Produce Listing &amp; Management
              </h3>
              <p className="text-sm text-charcoal/60">
                Easily list your harvest with photos, descriptions, and
                pricing information. Update availability in real-time as
                you sell, and manage multiple crops from one interface.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Market &amp; Price Information
              </h3>
              <p className="text-sm text-charcoal/60">
                Access current market trends, price information for your
                crops, and insights about demand patterns to inform your
                pricing and selling decisions.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Order Management
              </h3>
              <p className="text-sm text-charcoal/60">
                Receive notifications for new orders, manage order
                fulfillment, and communicate with buyers directly through
                the app for smooth transactions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Payment Tracking
              </h3>
              <p className="text-sm text-charcoal/60">
                See payment status for all your transactions, receive
                instant notifications when payments are settled, and
                maintain clear records for your farm accounting.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Buyer Connections
              </h3>
              <p className="text-sm text-charcoal/60">
                Build relationships with repeat buyers, manage
                customer information, and create a network of trusted
                purchasers who value your farming efforts.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Farm Resources
              </h3>
              <p className="text-sm text-charcoal/60">
                Access farming tips, weather information, and
                agricultural resources relevant to your region and
                crops to support better farm management.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            How the Farmer App Works
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  1. Simple Setup
                </h3>
                <p className="text-sm text-charcoal/60">
                  Download the app, create your farmer profile in minutes,
                  and start listing your harvest right away. The app
                  guides you through each step with clear instructions.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  2. Listing Your Produce
                </h3>
                <p className="text-sm text-charcoal/60">
                  Add photos of your harvest, describe variety and quantity,
                  set your pricing expectations, and share any special
                  details about your farming practices or produce quality.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  3. Connecting with Buyers
                </h3>
                <p className="text-sm text-charcoal/60">
                  When buyers show interest, you receive notifications and
                  can chat through the app to answer questions, provide
                  additional details, and negotiate terms that work for
                  both parties.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  4. Managing Transactions
                </h3>
                <p className="text-sm text-charcoal/60">
                  From order confirmation to delivery coordination and
                  payment tracking, the app helps you manage the complete
                  transaction cycle with transparency and ease.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal/10 bg-white p-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">
                What You Can Do With the Farmer App
              </h3>
              <div className="space-y-3 text-sm text-charcoal/60">
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">✓</span>
                  <span className="ml-3">List harvests from field or farm</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">✓</span>
                  <span className="ml-3">Update availability in real-time</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">✓</span>
                  <span className="ml-3">Receive buyer inquiries and notifications</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">✓</span>
                  <span className="ml-3">Negotiate sales and manage orders</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">✓</span>
                  <span className="ml-3">Track payments and transaction history</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">✓</span>
                  <span className="ml-3">Access market insights and price information</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">✓</span>
                  <span className="ml-3">Build relationships with repeat buyers</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Benefits of Using the Farmer App
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Time &amp; Effort Savings
              </h3>
              <p className="text-sm text-charcoal/60">
                Eliminate travel to distant markets, reduce time spent
                finding buyers, and manage your farming business more
                efficiently from wherever you are working.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Better Price Realization
              </h3>
              <p className="text-sm text-charcoal/60">
                Direct access to buyers and market information helps
                you negotiate fair prices and reduce dependence on
                intermediaries who take a cut of your earnings.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Reduced Post-Harvest Losses
              </h3>
              <p className="text-sm text-charcoal/60">
                Faster buyer connections mean your produce spends less
                time in storage and reaches consumers while fresh,
                reducing waste and spoilage losses.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Improved Farm Planning
              </h3>
              <p className="text-sm text-charcoal/60">
                Sales data and market insights help you make better
                decisions about what to plant, when to harvest, and
                how much to grow for optimal returns.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Enhanced Buyer Trust
              </h3>
              <p className="text-sm text-charcoal/60">
                Transparent communication, quality information sharing,
                and reliable transaction processing build trust with
                buyers and encourage repeat business.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Access to Support &amp; Resources
              </h3>
              <p className="text-sm text-charcoal/60">
                Get help when you need it, access farming resources,
                and stay informed about updates and improvements
                to the platform that serve your farming needs.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <div className="text-center py-12">
          <h2 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl mb-6">
            Start Using the Farmer App Today
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-6">
            Whether you're tech-savvy or new to mobile apps, our Farmer App
            is designed to be simple, practical, and valuable for farmers
            of all experience levels. Take control of your market access
            and farm business with this powerful digital tool.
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