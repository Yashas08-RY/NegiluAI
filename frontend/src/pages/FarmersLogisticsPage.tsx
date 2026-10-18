import React from "react";

export default function FarmersLogisticsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Logistics & Delivery Support
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Concepts for getting your harvest from farm to buyer
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            What Logistics Support Means on NegiluAI
          </h2>
          <p className="text-lg text-charcoal/70 leading-relaxed mb-6">
            NegiluAI provides conceptual guidance and facilitation for logistics
            and delivery arrangements to help farmers get their produce to buyers
            efficiently and safely. While we don't operate a physical fleet, our
            platform helps connect farmers with logistics resources and provides
            information to streamline the delivery process.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">For Farmers</h3>
              <p className="text-sm text-charcoal/60">
                Access to logistics information and resources helps you plan
                deliveries better, reduce post-harvest losses, and expand
                your market reach beyond local areas.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">For Buyers</h3>
              <p className="text-sm text-charcoal/60">
                Reliable delivery options ensure buyers receive produce
                in good condition, building trust in the platform and
                encouraging repeat transactions.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">For the Supply Chain</h3>
              <p className="text-sm text-charcoal/60">
                Efficient logistics reduce food waste, maintain quality
                during transit, and create more sustainable agricultural
                value chains that benefit everyone involved.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            How Logistics Support Works
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  1. Planning &amp; Preparation
                </h3>
                <p className="text-sm text-charcoal/60">
                  After a sale is agreed, farmers consider factors like
                  produce type, quantity, distance, and timing to plan
                  appropriate logistics arrangements. Our platform provides
                  guidance on what to consider for different scenarios.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  2. Connection to Resources
                </h3>
                <p className="text-sm text-charcoal/60">
                  Through our network, farmers can access information about
                  local transporters, logistics partners, and delivery
                  services suitable for different types of agricultural
                  produce and distances.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  3. Quality Preservation During Transit
                </h3>
                <p className="text-sm text-charcoal/60">
                  Different produce types require specific handling to
                  maintain quality during transport. We provide information
                  about packaging, temperature considerations, and
                  loading practices that help preserve freshness and
                  prevent damage.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  4. Tracking &amp; Confirmation
                </h3>
                <p className="text-sm text-charcoal/60">
                  Concepts for tracking shipments and confirming delivery
                  help both farmers and buyers stay informed about the
                  status of produce in transit, reducing uncertainty and
                  building trust in the transaction process.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal/10 bg-white p-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">
                The Logistics Concept Flow
              </h3>
              <div className="space-y-3 text-sm text-charcoal/60">
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">→</span>
                  <span className="ml-3">Sale agreement reached between farmer and buyer</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">→</span>
                  <span className="ml-3">Logistics planning based on produce and distance</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">→</span>
                  <span className="ml-3">Connection to appropriate transport resources</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">→</span>
                  <span className="ml-3">Quality-preserving preparation for transit</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">→</span>
                  <span className="ml-3">Dispatch with tracking and communication</span>
                </div>
                <div className="flex items-start">
                  <span className="flex-shrink-0 text-forest">→</span>
                  <span className="ml-3">Delivery confirmation and transaction completion</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Logistics Considerations */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Key Logistics Considerations for Agricultural Produce
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Produce-Specific Requirements
              </h3>
              <p className="text-sm text-charcoal/60">
                Different crops have different needs:
                <br />• Grains &amp; pulses: Dry, ventilated containers to prevent moisture
                <br />• Vegetables: Temperature control, humidity management, gentle handling
                <br />• Fruits: Cushioning, temperature control, ethylene management for some varieties
                <br />• Spices: Dry conditions, protection from contamination, appropriate packaging
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Distance &amp; Transportation Options
              </h3>
              <p className="text-sm text-charcoal/60">
                Considerations based on distance:
                <br />• Local: Small vehicles, motorcycles, or agricultural transport
                <br />• Regional: Trucks, tempo travelers, or rail for larger quantities
                <br />• Long-distance: Rail transport, containerized shipping, or logistics partners
                <br />• Perishables: Refrigerated or insulated transport options as needed
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Documentation &amp; Compliance
              </h3>
              <p className="text-sm text-charcoal/60">
                Important aspects include:
                <br />• Basic invoice or delivery challan for the transaction
                <br />• Quality specifications agreed upon
                <br />• Any required permits for inter-state movement (if applicable)
                <br />• Vehicle overloading compliance and safety regulations
                <br />• Farmer and buyer contact information for coordination
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Cost Factors
              </h3>
              <p className="text-sm text-charcoal/60">
                Logistics costs depend on:
                <br />• Distance and route characteristics
                <br />• Type and quantity of produce
                <br />• Transportation mode selected
                <br />• Loading/unloading requirements
                <br />• Fuel costs and seasonal variations
                <br />• Whether you arrange transport or use hired services
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Quality Preservation Tips
              </h3>
              <p className="text-sm text-charcoal/60">
                Practical tips include:
                <br />• Harvest during cooler parts of the day when possible
                <br />• Sort and grade before packing to remove damaged items
                <br />• Use appropriate containers that allow ventilation when needed
                <br />• Protect from direct sunlight and rain during transit
                <br />• Clear communication about expected delivery times
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Risk Management
              </h3>
              <p className="text-sm text-charcoal/60">
                Consider:
                <br />• Weather conditions and forecasts for travel dates
                <br />• Vehicle suitability and condition for the load
                <br />• Buffer time in schedules for unexpected delays
                <br />• Communication protocols between farmer, transporter, and buyer
                <br />• Contingency planning for quality issues that may arise in transit
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <div className="text-center py-12">
          <h2 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl mb-6">
            Learn More About Agricultural Logistics
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-6">
            Effective logistics planning helps ensure your harvest reaches
            buyers in good condition while minimizing losses and costs.
            Whether you're new to direct sales or looking to improve
            your delivery process, understanding these concepts can
            help you build better buyer relationships.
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