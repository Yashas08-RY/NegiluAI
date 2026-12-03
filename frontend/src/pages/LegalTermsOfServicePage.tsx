import React from "react";
import { useAuth } from "../auth/AuthContext";

export default function LegalTermsOfServicePage({ onNavigate }: { onNavigate: (path: string) => void }) {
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
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Last updated: October 8, 2026
          </p>
          <p className="mt-2 text-xs text-charcoal/50">
            <strong>Important:</strong> This is a template for demonstration purposes.
            Actual terms should be reviewed by legal counsel before production use.
          </p>
        </div>

        {/* Terms Content */}
        <div className="space-y-6">
          {/* Acceptance of Terms */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              1. Acceptance of Terms
            </h3>
            <p className="text-sm text-charcoal/60">
              By accessing or using the NegiluAI website, mobile application, or any related services
              ("Service"), you agree to be bound by these Terms of Service ("Terms"), whether or not
              you have registered for an account.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              If you do not agree to all of these Terms, you are prohibited from using the Service.
              Please discontinue use immediately.
            </p>
          </div>

          {/* User Eligibility */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              2. User Eligibility
            </h3>
            <p className="text-sm text-charcoal/60">
              To use the Service, you must be at least 18 years old or have reached the age of majority
              in your jurisdiction. You represent and warrant that you have the legal authority to
              agree to these Terms.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              Farmers must provide valid documentation proving their agricultural activity or land
              rights as required by local regulations.
            </p>
          </div>

          {/* Account Responsibilities */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              3. Account Responsibilities
            </h3>
            <p className="text-sm text-charcoal/60">
              You are responsible for maintaining the confidentiality of your account credentials and
              for all activities that occur under your account. You agree to notify us immediately
              of any unauthorized use of your account.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              You must provide accurate, current, and complete information during registration and
              update such information as needed to keep it accurate.
            </p>
          </div>

          {/* Marketplace Usage */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              4. Marketplace Usage
            </h3>
            <p className="text-sm text-charcoal/60">
              The NegiluAI marketplace is designed to facilitate direct connections between farmers
              and buyers. You may use the Service to list agricultural produce for sale, browse
              available products, and initiate purchase transactions.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              You agree not to use the Service for any illegal or unauthorized purpose, including
              but not limited to selling prohibited goods, engaging in fraudulent activities, or
              violating any applicable laws or regulations.
            </p>
          </div>

          {/* Seller Responsibilities */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              5. Seller Responsibilities
            </h3>
            <p className="text-sm text-charcoal/60">
              If you list products for sale on NegiluAI, you represent and warrant that:</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
              <li>You have the legal right to sell the products you list</li>
              <li>The products are accurately described in terms of quality, quantity, and origin</li>
              <li>The products comply with all applicable food safety and agricultural regulations</li>
              <li>You will not list counterfeit, stolen, or illegally obtained products</li>
            </ul>
            <p className="mt-2 text-sm text-charcoal/60">
              You are responsible for fulfilling orders in a timely manner and maintaining
              communication with buyers throughout the transaction process.
            </p>
          </div>

          {/* Buyer Responsibilities */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              6. Buyer Responsibilities
            </h3>
            <p className="text-sm text-charcoal/60">
              As a buyer on NegiluAI, you agree to:</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
              <li>Provide accurate delivery and contact information</li>
              <li>Make timely payments for purchases</li>
              <li>Inspect received products and promptly report any issues</li>
              <li>Not engage in fraudulent purchase activities or abuse of refund policies</li>
            </ul>
            <p className="mt-2 text-sm text-charcoal/60">
              You acknowledge that agricultural products are subject to natural variation and
              that perfect uniformity cannot be guaranteed.
            </p>
          </div>

          {/* Orders */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              7. Orders
            </h3>
            <p className="text-sm text-charcoal/60">
              All orders placed through the Service are subject to availability and acceptance
              by the seller. We act as a facilitator and do not guarantee product availability
              or pricing.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              Orders become binding upon seller acceptance and payment confirmation.
              Changes or cancellations may be subject to seller approval and applicable fees.
            </p>
          </div>

          {/* Payments */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              8. Payments
            </h3>
            <p className="text-sm text-charcoal/60">
              All payments are processed through secure, third-party payment gateways.
              You authorize us to charge your selected payment method for all transactions
              including applicable taxes and fees.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              We do not store your payment details on our servers. Payment information
              is handled directly by our PCI-DSS compliant payment partners.
            </p>
          </div>

          {/* Prohibited Activities */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              9. Prohibited Activities
            </h3>
            <p className="text-sm text-charcoal/60">
              You agree not to engage in any of the following prohibited activities:</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
              <li>Providing false, inaccurate, or misleading information</li>
              <li>Impersonating any person or entity</li>
              <li>Engaging in any unlawful, misleading, malicious, or discriminatory activity</li>
              <li>Interfering with or disrupting the Service or servers</li>
              <li>Attempting to gain unauthorized user to NegiluAI systems</li>
              <li>Violating any applicable laws or regulations</li>
            </ul>
          </div>

          {/* Intellectual Property */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              10. Intellectual Property
            </h3>
            <p className="text-sm text-charcoal/60">
              The NegiluAI Service, including all associated software, designs, text, images,
              videos, and sounds, and the selection and arrangement thereof, are the exclusive
              property of NegiluAI Agritech Private Limited and its licensors.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              You agree not to modify, adapt, translate, or create derivative works based on
              the Service without our express written consent.
            </p>
          </div>

          {/* Limitation of Liability */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              11. Limitation of Liability
            </h3>
            <p className="text-sm text-charcoal/60">
              TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL
              NEGILUAI, ITS AFFILIATES, OR THEIR RESPECTIVE OFFICERS, DIRECTORS,
              EMPLOYEES, OR AGENTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL,
              CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES,
              WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF USE, DATA,
              GOOD-WILL, OR OTHER INTANGIBLE ASSETS.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              OUR MAXIMUM AGGREGATE LIABILITY ARISING OUT OF OR RELATING TO THESE
              TERMS OR THE SERVICE SHALL NOT EXCEED THE AMOUNT PAID BY YOU, IF ANY,
              FOR USING THE SERVICE DURING THE SIX (6) MONTHS PRIOR TO THE EVENT
              GIVING RISE TO THE LIABILITY.
            </p>
          </div>

          {/* Termination */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              12. Termination
            </h3>
            <p className="text-sm text-charcoal/60">
              We may terminate or suspend your account and access to the Service immediately,
              without prior notice or liability, for any reason whatsoever, including without
              limitation if you breach these Terms.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              Upon termination, your right to use the Service will immediately cease. If you
              have an outstanding balance with us, you remain liable for any unpaid amounts.
            </p>
          </div>

          {/* Changes to Terms */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              13. Changes to Terms
            </h3>
            <p className="text-sm text-charcoal/60">
              We reserve the right, at our sole discretion, to modify or replace these Terms
              at any time. If a revision is material, we will provide at least 30 days' notice
              prior to any new terms taking effect. What constitutes a material change will be
              determined at our sole discretion.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              By continuing to access or use the Service after any revisions become effective,
              you agree to be bound by the revised terms. If you do not agree to the new
              terms, please discontinue using the Service.
            </p>
          </div>

          {/* Contact Information */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              14. Contact Information
            </h3>
            <p className="text-sm text-charcoal/60">
              If you have any questions about these Terms, please contact us at:
            </p>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-leaf/20"></div>
                <span className="font-medium text-charcoal/60">legal@negilu.ai</span>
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
            CONSTITUTE LEGAL ADVICE. ACTUAL TERMS OF SERVICE SHOULD BE DRAFTED AND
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