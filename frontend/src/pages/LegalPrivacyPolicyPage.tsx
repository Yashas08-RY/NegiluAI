import React from "react";
import { useAuth } from "../auth/AuthContext";

export default function LegalPrivacyPolicyPage({ onNavigate }: { onNavigate: (path: string) => void }) {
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
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Last updated: October 8, 2026
          </p>
          <p className="mt-2 text-xs text-charcoal/50">
            <strong>Important:</strong> This is a template for demonstration purposes.
            Actual privacy policy should be reviewed by legal counsel before production use.
          </p>
        </div>

        {/* Privacy Policy Content */}
        <div className="space-y-6">
          {/* Introduction */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              1. Introduction
            </h3>
            <p className="text-sm text-charcoal/60">
              NegiluAI Agritech Private Limited ("we," "our," or "us") is committed to protecting
              your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard
              your information when you use our mobile application, website, and any related services
              (collectively, the "Service").
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              By accessing or using the Service, you acknowledge that you have read, understood, and
              agree to our data practices as described in this Privacy Policy.
            </p>
          </div>

          {/* Information Collected */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              2. Information We Collect
            </h3>
            <p className="text-sm text-charcoal/60">
              We collect various types of information to provide and improve our Service:
            </p>
            <div className="mt-3">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Account Information
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                <li>Full name, email address, phone number, and password</li>
                <li>Profile information including profile picture and bio</li>
                <li>For farmers: farm details, land information, and cultivation data</li>
                <li>Payment information (processed securely by third-party gateways)</li>
              </ul>
            </div>
            <div className="mt-3">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Service Usage Information
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                <li>Transaction history and order details</li>
                <li>Product listings and browsing activity</li>
                <li>Search queries and filtering preferences</li>
                <li>Communication with other users through the platform</li>
                <li>Device information, IP address, and technical usage data</li>
              </ul>
            </div>
            <div className="mt-3">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Location Information
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                <li>General location (city, state) for service improvement</li>
                <li>Precise location only with explicit consent for location-based features</li>
                <li>Farm location for agricultural services and verification</li>
              </ul>
            </div>
          </div>

          {/* How We Use Information */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              3. How We Use Your Information
            </h3>
            <p className="text-sm text-charcoal/60">
              We use the information we collect for various purposes to provide, maintain, and
              improve our Service:
            </p>
            <div className="mt-3">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Service Provision & Improvement
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                <li>To operate and maintain our platform</li>
                <li>To personalize your experience and show relevant content</li>
                <li>To process transactions and manage your account</li>
                <li>To develop new features and improve existing functionality</li>
                <li>To provide customer support and respond to inquiries</li>
              </ul>
            </div>
            <div className="mt-3">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Safety & Security
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                <li>To verify user identities and prevent fraud</li>
                <li>To monitor for suspicious activity and protect platform integrity</li>
                <li>To comply with legal obligations and regulatory requirements</li>
                <li>To enforce our Terms of Service and Community Guidelines</li>
              </ul>
            </div>
            <div className="mt-3">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Communications
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                <li>To send you important notices about your account and transactions</li>
                <li>To provide service updates, feature announcements, and newsletters</li>
                <li>To send promotional offers and marketing communications (with consent)</li>
                <li>To request feedback and conduct user satisfaction surveys</li>
              </ul>
            </div>
          </div>

          {/* Data Sharing */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              4. Sharing Your Information
            </h3>
            <p className="text-sm text-charcoal/60">
              We may share your information in the following circumstances:
            </p>
            <div className="mt-3">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Service Providers
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                <li>Payment processors for transaction handling</li>
                <li>Cloud hosting providers for infrastructure and storage</li>
                <li>Analytics services for usage insights and improvement</li>
                <li>Communication tools for customer support and notifications</li>
                <li>Agricultural data services for market insights and recommendations</li>
              </ul>
            </div>
            <div className="mt-3">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Legal & Safety Reasons
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                <li>To comply with valid legal requests (court orders, subpoenas)</li>
                <li>To protect against imminent harm to persons or property</li>
                <li>To enforce our Terms of Service and protect user rights</li>
                <li>In connection with or during negotiation of any merger or sale</li>
              </ul>
            </div>
            <div className="mt-3">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Business Transfers
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                <li>In connection with a corporate transaction such as merger or sale</li>
                <li>To evaluate or conduct a merger, divestiture, or restructuring</li>
                <li>To facilitate the transfer of business assets</li>
              </ul>
            </div>
          </div>

          {/* Data Retention */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              5. Data Retention
            </h3>
            <p className="text-sm text-charcoal/60">
              We retain your personal information only as long as necessary to fulfill the purposes
              outlined in this Privacy Policy, unless a longer retention period is required or
              permitted by law.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              We may retain certain information to comply with legal obligations, resolve disputes,
              or enforce our agreements.
            </p>
          </div>

          {/* User Rights */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              6. Your Rights and Choices
            </h3>
            <p className="text-sm text-charcoal/60">
              Depending on your jurisdiction, you may have certain rights regarding your personal
              information:
            </p>
            <div className="mt-3">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Access and Control
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                <li>Right to access the personal information we hold about you</li>
                <li>Right to request correction of inaccurate or incomplete information</li>
                <li>Right to request deletion of your personal information</li>
                <li>Right to restrict or object to certain uses of your information</li>
                <li>Right to data portability where applicable</li>
              </ul>
            </div>
            <div className="mt-3">
              <h4 className="font-display text-md font-bold text-charcoal mb-2">
                Marketing Communications
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                <li>Right to opt-out of marketing emails and promotional communications</li>
                <li>Ability to manage communication preferences in your account settings</li>
                <li>Withdrawal of consent for data processing where legally valid</li>
              </ul>
            </div>
          </div>

          {/* Security */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              7. Data Security
            </h3>
            <p className="text-sm text-charcoal/60">
              We implement reasonable security measures to protect your personal information from
              unauthorized access, disclosure, alteration, or destruction.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              These measures include encryption, secure server environments, access controls,
              and regular security assessments.
            </p>
          </div>

          {/* Children's Privacy */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              8. Children's Privacy
            </h3>
            <p className="text-sm text-charcoal/60">
              Our Service is not directed to children under the age of 13. We do not knowingly
              collect personal information from children under 13. If you believe we have
              inadvertently collected such information, please contact us immediately.
            </p>
          </div>

          {/* International Transfers */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              9. International Data Transfers
            </h3>
            <p className="text-sm text-charcoal/60">
              Depending on your location, your data may be transferred to, stored at, and processed
              in the United States or other countries where our service providers are located.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              By using our Service, you consent to such transfers.
            </p>
          </div>

          {/* Changes to Policy */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              10. Changes to This Privacy Policy
            </h3>
            <p className="text-sm text-charcoal/60">
              We reserve the right to modify this Privacy Policy at any time. If we make material
              changes, we will notify you by updating the date at the top of this policy and, in
              some cases, by providing you with additional notice.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              Your continued use of the Service after any changes constitutes your acceptance of
              the updated Privacy Policy.
            </p>
          </div>

          {/* Contact Information */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              11. Contact Information
            </h3>
            <p className="text-sm text-charcoal/60">
              If you have any questions about this Privacy Policy or our data practices, please
              contact us at:
            </p>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-leaf/20"></div>
                <span className="font-medium text-charcoal/60">privacy@negilu.ai</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-forest/20"></div>
                <span className="font-medium text-charcoal/60">+91 80XXXXXXX</span>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-6 rounded-xl border border-charcoal/10 bg-sand-200/30">
          <h4 className="font-display text-md font-bold text-charcoal mb-2">
            LEGAL DISCLAIMER
          </h4>
          <p className="mb-4 text-xs text-charcoal/50">
            THIS DOCUMENT IS PROVIDED FOR DEMONSTRATION PURPOSES ONLY AND DOES NOT
            CONSTITUTE LEGAL ADVICE. ACTUAL PRIVACY POLICY SHOULD BE DRAFTED AND
            REVIEWED BY QUALIFIED LEGAL COUNSEL TO ENSURE COMPLIANCE WITH ALL
            APPLICABLE LAWS, REGULATIONS, AND INDUSTRY STANDARDS SPECIFIC TO YOUR
            JURISDICTION AND BUSINESS MODEL.
          </p>
          <p className="text-xs text-charcoal/50">
            USE OF THIS TEMPLATE WITHOUT PROPER LEGAL REVIEW MAY RESULT IN LEGAL
            RISKS AND LIABILITIES. NEGILUAI ASSUMES NO RESPONSIBILITY FOR ANY
            CONSEQUENCES ARISING FROM THE USE OF THIS DOCUMENT IN A PRODUCTION
            ENVIRONMENT WITHOUT APPROPRIATE LEGAL VALIDATION.
          </p>
        </div>
      </div>
    </div>
  );
}