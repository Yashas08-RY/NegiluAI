import React from "react";
import { useAuth } from "../auth/AuthContext";

export default function LegalTrustCenterPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cream text-charcoal font-sans flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-charcoal/70">Please log in to access legal information</p>
          <button
            onClick={() => onNavigate("/login")}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
          >
            Log in <span className="ArrowRight size={14}" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-3xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Trust & Safety Center
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Our commitment to security, privacy, and building a trustworthy marketplace
          </p>
        </div>

        {/* Security Overview */}
        <div className="mb-8">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            Our Security Approach
          </h2>
          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Platform Security
              </h3>
              <p className="text-sm text-charcoal/60">
                We implement industry-standard security practices including regular penetration testing,
                vulnerability assessments, and continuous monitoring to protect our platform and
                user data from unauthorized access and threats.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Security Measures
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>End-to-end encryption for sensitive data</li>
                  <li>Regular security audits and penetration testing</li>
                  <li>Multi-factor authentication for administrative access</li>
                  <li>Secure coding practices and code reviews</li>
                  <li>Intrusion detection and prevention systems</li>
                </ul>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Account Security
              </h3>
              <p className="text-sm text-charcoal/60">
                We provide tools and best practices to help users secure their accounts
                and protect against unauthorized access.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Account Protection Features
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Strong password requirements</li>
                  <li>Login attempt limiting and account lockout</li>
                  <li>Session management and automatic logout</li>
                  <li>Account recovery options with verified identity</li>
                  <li>Security notifications for account changes</li>
                </ul>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Payment Security
              </h3>
              <p className="text-sm text-charcoal/60">
                All financial transactions are processed through PCI-DSS compliant payment
                gateways, ensuring the highest level of security for your financial information.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Payment Protections
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Tokenization of payment details</li>
                  <li>No storage of card information on our servers</li>
                  <li>Fraud detection and prevention systems</li>
                  <li>Secure payment gateway integrations</li>
                  <li>Transaction monitoring for suspicious activity</li>
                </ul>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Data Protection
              </h3>
              <p className="text-sm text-charcoal/60">
                We are committed to protecting your personal information and maintaining
                your privacy in accordance with applicable data protection principles.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Data Privacy Practices
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Data minimization - we collect only what we need</li>
                  <li>Purpose limitation - we use data only for specified purposes</li>
                  <li>Storage limitation - we retain data only as long as necessary</li>
                  <li>Transparency about our data practices</li>
                  <li>User rights to access, correct, and delete personal information</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Responsible AI */}
        <div className="mb-8">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            Responsible AI Practices
          </h2>
          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Ethical AI Development
              </h3>
              <p className="text-sm text-charcoal/60">
                Our AI systems are developed and deployed with careful consideration of
                fairness, transparency, and accountability to ensure they serve our users
                equitably and responsibly.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  AI Governance Principles
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Transparency about when and how AI is used</li>
                  <li>Regular auditing for bias and fairness</li>
                  <li>Human oversight for critical decisions</li>
                  <li>Privacy-preserving techniques in model training</li>
                  <li>Clear communication of AI limitations and uncertainties</li>
                </ul>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                AI Price Recommendations
              </h3>
              <p className="text-sm text-charcoal/60">
                Our AI-powered price recommendations are designed to assist farmers in
                making informed pricing decisions, not to guarantee specific outcomes.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Important Disclaimers
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Recommendations are based on historical data and market trends</li>
                  <li>Actual market prices may vary due to local conditions and negotiation</li>
                  <li>Users retain full control over their pricing decisions</li>
                  <li>We continuously improve our models based on feedback and results</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Safety */}
        <div className="mb-8">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            Transaction Safety & Protection
          </h2>
          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Buyer Protections
              </h3>
              <p className="text-sm text-charcoal/60">
                We have measures in place to protect buyers and ensure they receive
                the quality and quantity of produce they expect.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Buyer Safety Measures
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Verified farmer identities and farm details</li>
                  <li>Rating and review system for transparency</li>
                  <li>Dispute resolution process for order issues</li>
                  <li>Refund eligibility for significantly not as described items</li>
                  <li>Escrow-like payment hold until delivery confirmation</li>
                </ul>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Farmer Protections
              </h3>
              <p className="text-sm text-charcoal/60">
                We safeguard farmers' interests and ensure fair treatment in all transactions.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Farmer Safety Measures
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Zero commission policy - farmers keep 85-95% of sale price</li>
                  <li>Instant payment settlement upon delivery confirmation</li>
                  <li>Protection against fraudulent buyers and payments</li>
                  <li>Clear terms of service governing all transactions</li>
                  <li>Support for resolving disagreements professionally</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Reporting & Support */}
        <div className="mb-8">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            Reporting Concerns & Getting Help
          </h2>
          <div className="space-y-4">
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Reporting Suspicious Activity
              </h3>
              <p className="text-sm text-charcoal/60">
                Help us maintain a safe marketplace by reporting any suspicious or
                concerning activity you encounter.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  How to Report
                </h4>
                <ol className="list-decimal pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Use the 'Report' button on any suspicious listing or user profile</li>
                  <li>Contact our support team directly through the help center</li>
                  <li>Provide specific details including user IDs, timestamps, and evidence</li>
                  <li>Our team will investigate and take appropriate action</li>
                </ol>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Support Resources
              </h3>
              <p className="text-sm text-charcoal/60">
                We're here to help you have the best possible experience on our platform.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Available Support Channels
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-leaf/20"></div>
                    <span className="font-medium text-charcoal/60">Help Center & FAQ</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-forest/20"></div>
                    <span className="font-medium text-charcoal/60">Email Support</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-harvest/20"></div>
                    <span className="font-medium text-charcoal/60">In-App Chat Support</span>
                  </div>
                </div>
                <p className="mt-2 text-xs text-charcoal/50">
                  Available Monday-Friday, 9:00 AM - 6:00 PM IST
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Commitment Statement */}
        <div className="mb-8 p-6 rounded-xl border border-charcoal/10 bg-sand-200/30">
          <h3 className="font-display text-lg font-bold text-charcoal mb-3">
            Our Trust & Safety Commitment
          </h3>
          <p className="mb-4 text-sm text-charcoal/60">
            At NegiluAI, trust is the foundation of everything we do. We are committed to
            maintaining the highest standards of security, privacy, and ethical conduct
            to ensure that our platform remains a safe and reliable place for farmers
            to sell their produce and for buyers to access quality agricultural products.
          </p>
          <p className="text-sm text-charcoal/60">
            We continuously review and improve our practices to address emerging challenges
            and ensure that we live up to the trust placed in us by our farming community,
            buyers, and partners across India.
          </p>
        </div>
      </div>
    </div>
  );
}