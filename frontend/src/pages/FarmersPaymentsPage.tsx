import React from "react";

export default function FarmersPaymentsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Digital Payments for Farmers
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Secure, instant transactions for your harvest sales
          </p>
        </div>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            What Are Digital Payments on NegiluAI?
          </h2>
          <p className="text-lg text-charcoal/70 leading-relaxed mb-6">
            NegiluAI's payment system enables secure, instant transactions for your harvest
            sales. When you sell produce through our platform, payments are processed
            digitally and settled directly to your bank account, eliminating the delays
            and uncertainties of traditional payment methods.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Instant Settlement</h3>
              <p className="text-sm text-charcoal/60">
                Payments are processed and settled to your bank account quickly
                after delivery confirmation, reducing waiting times from
                days or weeks to hours.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Secure Transactions</h3>
              <p className="text-sm text-charcoal/60">
                All payments are processed through secure, PCI-DSS compliant
                gateways that protect your financial information and
                ensure transaction safety.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">Transparent Records</h3>
              <p className="text-sm text-charcoal/60">
                Every transaction generates a clear record with details
                about the sale, payment amount, fees (if any), and
                settlement timestamp for your accounting needs.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            How Digital Payments Work
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  1. Sale Agreement
                </h3>
                <p className="text-sm text-charcoal/60">
                  Once you and a buyer agree on a sale through our platform,
                  the transaction details including price, quantity,
                  and delivery terms are recorded.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  2. Delivery &amp; Verification
                </h3>
                <p className="text-sm text-charcoal/60">
                  You deliver the produce as agreed. Buyers confirm
                  receipt and quality, triggering the payment process.
                  For bulk orders, quality checks may occur at delivery.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  3. Payment Processing
                </h3>
                <p className="text-sm text-charcoal/60">
                  The payment is initiated through our secure payment
                  gateway, which processes the transaction and
                  transfers funds to your bank account.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
                <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                  4. Settlement &amp; Notification
                </h3>
                <p className="text-sm text-charcoal/60">
                  Funds are settled to your bank account, and you
                  receive notification of the successful transaction
                  with all relevant details for your records.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal/10 bg-white p-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">
                Payment Security Features
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">PCI-DSS compliant processing</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Encryption of financial data</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Fraud detection and prevention</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Secure bank account linkage</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 text-forest">●</span>
                  <span className="text-sm text-charcoal/60">Transaction monitoring for safety</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Benefits */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Benefits of Digital Payments
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Improved Cash Flow
              </h3>
              <p className="text-sm text-charcoal/60">
                Faster payment settlement means you can reinvest in
                your farm operations sooner, manage expenses better,
                and reduce reliance on informal credit systems.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Reduced Payment Risks
              </h3>
              <p className="text-sm text-charcoal/60">
                Digital payments eliminate risks associated with
                cash handling, bounced checks, or payment defaults
                that can occur in traditional market transactions.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Better Record Keeping
              </h3>
              <p className="text-sm text-charcoal/60">
                Automatic transaction records simplify your
                accounting, tax preparation, and financial planning
                while providing proof of income for loans or grants.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Convenience &amp; Accessibility
              </h3>
              <p className="text-sm text-charcoal/60">
                Receive payments regardless of your location or
                bank branch accessibility, with mobile banking
                and digital wallet options available.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Trust &amp; Transparency
              </h3>
              <p className="text-sm text-charcoal/60">
                Clear payment terms and instant settlement build
                trust with buyers and provide you with
                predictable income timing for better farm management.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                Lower Transaction Costs
              </h3>
              <p className="text-sm text-charcoal/60">
                Digital payments often have lower transaction costs
                compared to traditional methods like demand drafts
                or long-distance cash transactions.
              </p>
            </div>
          </div>
        </section>

        {/* What You Need to Know */}
        <section className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-4">
            Important Information About Payments
          </h2>
          <div className="p-6 rounded-xl border border-charcoal/10 bg-sand-200/30">
            <p className="text-sm text-charcoal/60">
              <strong>Bank Account Required:</strong> To receive payments,
              you need an active bank account linked to your farmer profile.
              We support major banks across India for seamless transfers.
            </p>
            <p className="mt-4 text-sm text-charcoal/60">
              <strong>Transaction Notifications:</strong> You'll receive
              SMS and/or app notifications for every payment transaction,
              keeping you informed about your farm income in real-time.
            </p>
            <p className="mt-4 text-sm text-charcoal/60">
              <strong>Payment Disputes:</strong> In the rare case of
              payment issues, our support team helps mediate and resolve
              concerns according to our transaction protection policies.
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <div className="text-center py-12">
          <h2 className="font-serif text-2xl font-bold text-charcoal sm:text-3xl mb-6">
            Start Receiving Digital Payments
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto mb-6">
            Experience the convenience and security of instant payments
            for your harvest sales. Whether you're selling small quantities
            or large harvests, our payment system ensures you get paid
            quickly and securely for your farming efforts.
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