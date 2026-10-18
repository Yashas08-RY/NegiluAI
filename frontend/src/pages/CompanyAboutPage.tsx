import React from "react";

export default function CompanyAboutPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-3xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            About NegiluAI
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Transforming Indian agriculture through technology and direct market access
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="mb-8">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            Our Mission & Vision
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Mission
              </h3>
              <p className="text-sm text-charcoal/60">
                To empower Indian farmers by providing direct market access, fair prices,
                and transparent transactions through technology-driven solutions that
                eliminate exploitative intermediaries.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Vision
              </h3>
              <p className="text-sm text-charcoal/60">
                A prosperous agricultural ecosystem where every farmer receives fair
                compensation for their produce, consumers get access to fresh, quality
                food, and technology bridges the gap between farm and table.
              </p>
            </div>
          </div>
        </div>

        {/* The Problem */}
        <div className="mb-8">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            The Agricultural Challenge in India
          </h2>
          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Exploitative Middlemen
              </h3>
              <p className="text-sm text-charcoal/60">
                Traditional agricultural supply chains involve multiple intermediaries
                who take significant margins, leaving farmers with only 30-40% of the
                final consumer price.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Information Asymmetry
              </h3>
              <p className="text-sm text-charcoal/60">
                Farmers lack access to real-time market prices, demand forecasts, and
                buyer information, making it difficult to make informed decisions about
                what to grow and when to sell.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Post-Harvest Losses
              </h3>
              <p className="text-sm text-charcoal/60">
                Inadequate storage and transportation infrastructure leads to significant
                quality degradation and losses, particularly for perishable produce.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Limited Market Access
              </h3>
              <p className="text-sm text-charcoal/60">
                Small and marginal farmers often struggle to reach beyond local markets,
                restricting their bargaining power and income potential.
              </p>
            </div>
          </div>
        </div>

        {/* Our Solution */}
        <div className="mb-8">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            How NegiluAI Works
          </h2>
          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <div className="flex items-center justify-between mb-3">
                <div className="h-6 w-6 rounded-full bg-leaf/20 flex items-center justify-center">
                  <span className="Plus size={16}" />
                </div>
                <h3 className="font-display text-lg font-bold text-charcoal">
                  Direct Marketplace
                </h3>
              </div>
              <p className="text-sm text-charcoal/60">
                Our platform connects farmers directly with buyers, eliminating
                intermediaries and ensuring farmers receive 85-95% of the final price.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <div className="flex items-center justify-between mb-3">
                <div className="h-6 w-6 rounded-full bg-forest/20 flex items-center justify-center">
                  <span className="Lightbulb size={16}" />
                </div>
                <h3 className="font-display text-lg font-bold text-charcoal">
                  AI-Powered Insights
                </h3>
              </div>
              <p className="text-sm text-charcoal/60">
                Advanced machine learning models provide price recommendations,
                demand forecasts, and crop suggestions based on market data and
                agro-climatic conditions.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <div className="flex items-center justify-between mb-3">
                <div className="h-6 w-6 rounded-full bg-harvest/20 flex items-center justify-center">
                  <span className="WalletCards size={16}" />
                </div>
                <h3 className="font-display text-lg font-bold text-charcoal">
                  Secure Transactions
                </h3>
              </div>
              <p className="text-sm text-charcoal/60">
                Instant payments through Razorpay ensure farmers get paid immediately
                upon delivery confirmation, reducing financial uncertainty.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <div className="flex items-center justify-between mb-3">
                <div className="h-6 w-6 rounded-full bg-sand-200/20 flex items-center justify-center">
                  <span className="Truck size={16}" />
                </div>
                <h3 className="font-display text-lg font-bold text-charcoal">
                  Logistics Support
                </h3>
              </div>
              <p className="text-sm text-charcoal/60">
                Partnerships with logistics providers ensure efficient, temperature-controlled
                transportation of produce from farm to doorstep.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-8">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            Benefits for Our Community
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Benefits for Farmers */}
            <div className="p-5 rounded-xl border border-charcoal/10 bg-leaf/10">
              <h3 className="font-display text-lg font-bold text-leaf-800 mb-3">
                For Farmers
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-leaf/20"></span>
                  <span className="font-medium text-charcoal/60">Up to 3x Better Income</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-leaf/20"></span>
                  <span className="font-medium text-charcoal/60">Zero Commission Fees</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-leaf/20"></span>
                  <span className="font-medium text-charcoal/60">Instant Payments</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-leaf/20"></span>
                  <span className="font-medium text-charcoal/60">AI Price Guidance</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-leaf/20"></span>
                  <span className="font-medium text-charcoal/60">National Market Access</span>
                </div>
              </div>
            </div>

            {/* Benefits for Buyers */}
            <div className="p-5 rounded-xl border border-charcoal/10 bg-forest/10">
              <h3 className="font-display text-lg font-bold text-forest-800 mb-3">
                For Buyers
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-forest/20"></span>
                  <span className="font-medium text-charcoal/60">Fresh, Quality Produce</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-forest/20"></span>
                  <span className="font-medium text-charcoal/60">Transparent Pricing</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-forest/20"></span>
                  <span className="font-medium text-charcoal/60">Direct Farm Source</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-forest/20"></span>
                  <span className="font-medium text-charcoal/60">Convenient Online Ordering</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-forest/20"></span>
                  <span className="font-medium text-charcoal/60">Traceable Supply Chain</span>
                </div>
              </div>
            </div>

            {/* Benefits for Partners */}
            <div className="p-5 rounded-xl border border-charcoal/10 bg-harvest/10">
              <h3 className="font-display text-lg font-bold text-harvest-800 mb-3">
                For Partners
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-harvest/20"></span>
                  <span className="font-medium text-charcoal/60">Growing Agricultural Network</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-harvest/20"></span>
                  <span className="font-medium text-charcoal/60">Technology Integration</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-harvest/20"></span>
                  <span className="font-medium text-charcoal/60">Data & Insights Access</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-harvest/20"></span>
                  <span className="font-medium text-charcoal/60">Social Impact Opportunities</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mb-8">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            Our Technology Approach
          </h2>
          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Mobile-First Design
              </h3>
              <p className="text-sm text-charcoal/60">
                Our platform is built with a mobile-first approach, ensuring accessibility
                for farmers who primarily use smartphones to access the internet.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Offline Capabilities
              </h3>
              <p className="text-sm text-charcoal/60">
                Core functions work with limited connectivity, with data syncing when
                back online to ensure no missed opportunities due to poor network coverage.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Multilingual Support
              </h3>
              <p className="text-sm text-charcoal/60">
                Interface available in multiple Indian languages including Kannada, Hindi,
                Tamil, Telugu, and English to serve diverse farming communities.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Data Privacy & Security
              </h3>
              <p className="text-sm text-charcoal/60">
                We implement bank-level security measures to protect user data and
                transactions, with regular audits and compliance with data protection standards.
              </p>
            </div>
          </div>
        </div>

        {/* Impact Metrics */}
        <div className="mb-8">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            Our Commitment to Impact
          </h2>
          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Farmer Empowerment
              </h3>
              <p className="text-sm text-charcoal/60">
                We measure success by the increase in farmer income and reduction in
                post-harvest losses, aiming to improve livelihoods across agricultural communities.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Sustainable Practices
              </h3>
              <p className="text-sm text-charcoal/60">
                We promote environmentally friendly farming practices and support
                initiatives that reduce the ecological footprint of agriculture.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Women in Agriculture
              </h3>
              <p className="text-sm text-charcoal/60">
                Special focus on empowering women farmers through targeted programs,
                easier access to resources, and community building initiatives.
              </p>
            </div>
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Rural Development
              </h3>
              <p className="text-sm text-charcoal/60">
                By improving farm profitability, we contribute to reduced rural-urban
                migration and stronger local economies in farming communities.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12">
          <div className="p-6 rounded-xl border border-charcoal/10 bg-sand-200/30">
            <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
              Join Our Mission
            </h2>
            <p className="mb-4 text-sm text-charcoal/60">
              Whether you're a farmer looking to expand your market access, a consumer
              seeking fresh produce, or a partner wanting to support agricultural
              innovation, there's a place for you in the NegiluAI community.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => onNavigate("/")}
                className="w-full flex items-center justify-center gap-3 rounded-full bg-forest px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
              >
                <ArrowLeft size={18} /> Explore the Marketplace
              </button>
              <button
                onClick={() => onNavigate("/resources/blog")}
                className="w-full flex items-center justify-center gap-3 rounded-full border border-charcoal/15 bg-white px-5 py-3 text-sm font-semibold text-charcoal transition-colors hover:border-forest hover:text-forest"
              >
                <BookOpen size={18} /> Read Our Blog
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}