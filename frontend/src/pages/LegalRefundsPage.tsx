import React from "react";
import { useAuth } from "../auth/AuthContext";

export default function LegalRefundsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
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
            Refund Policy
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Last updated: October 8, 2026
          </p>
          <p className="mt-2 text-xs text-charcoal/50">
            <strong>Important:</strong> This is a template for demonstration purposes.
            Actual refund policy should be reviewed by legal counsel before production use.
          </p>
        </div>

        {/* Refund Policy Content */}
        <div className="space-y-6">
          {/* Introduction */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              1. Introduction
            </h3>
            <p className="text-sm text-charcoal/60">
              NegiluAI is committed to ensuring satisfaction for both farmers and buyers
              using our platform. This Refund Policy outlines the circumstances under which
              refunds may be issued and the process for requesting them.
            </p>
            <p className="mt-2 text-sm text-charcoal/60">
              We recognize that agricultural products are subject to natural variability and
              that occasional issues may arise despite our best efforts to ensure quality.
            </p>
          </div>

          {/* Eligible Refund Situations */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              2. Eligible Refund Situations
            </h3>
            <p className="text-sm text-charcoal/60">
              Refunds may be considered in the following situations:</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
              <li>Significantly Not As Described (SNAD)</li>
              <li>Damaged or defective produce upon receipt</li>
              <li>Incorrect quantity delivered</li>
              <li>Products that arrive spoiled or inedible due to transit issues</li>
              <li>Order cancellation before seller acceptance</li>
              <li>Payment processing errors or duplicate charges</li>
              <li>Fraudulent or unauthorized transactions</li>
            </ul>
          </div>

          {/* Non-Refundable Situations */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              3. Non-Refundable Situations
            </h3>
            <p className="text-sm text-charcoal/60">
              Refunds will not be provided for:</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
              <li>Change of mind or buyer's remorse</li>
              <li>Minor variations in size, color, or quality that are typical for agricultural products</li>
              <li>Products consumed or used before reporting an issue</li>
              <li>Issues reported after the specified reporting window</li>
              <li>Where buyer failed to follow provided storage or preparation instructions</li>
              <li>Natural ripening or maturation that occurs after delivery</li>
              <li>Issues resulting from force majeure events (natural disasters, etc.)</li>
            </ul>
          </div>

          {/* Refund Request Process */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              4. Refund Request Process
            </h3>
            <p className="text-sm text-charcoal/60">
              To request a refund, please follow these steps:</p>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-charcoal/60">
              <li>Contact our support team within 24 hours of receiving the order</li>
              <li>Provide your order number and detailed description of the issue</li>
              <li>Include clear photographs showing the problem when applicable</li>
              <li>Our team will review the case and may request additional information</li>
              <li>If approved, refunds will be processed to the original payment method</li>
              <li>Refunds typically appear in your account within 3-5 business days</li>
            </ol>
          </div>

          {/* Review Process */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              5. Review Process
            </h3>
            <p className="text-sm text-charcoal/60">
              Our team evaluates refund requests based on:</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
              <li>Evidence provided (photos, descriptions, documentation)</li>
              <li>Timeliness of the report (within 24 hours of delivery)</li>
              <li>History of similar reports for the specific seller or product</li>
              <li>Whether the issue falls within our quality guarantee parameters</li>
              <li>The cooperation and responsiveness of both parties during investigation</li>
            </ul>
            <p className="mt-2 text-sm text-charcoal/60">
              We strive to make fair and reasonable decisions that protect the interests
              of both farmers and buyers while maintaining the integrity of our marketplace.
            </p>
          </div>

          {/* Refund Timelines */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              6. Refund Timelines
            </h3>
            <p className="text-sm text-charcoal/60">
              Once a refund is approved:</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
              <li>Processing time: 1-2 business days for our team to initiate the refund</li>
              <li>Bank processing time: 1-3 business days for the refund to appear in your account</li>
              <li>Total timeline: Typically 3-5 business days from approval to availability</li>
              <li>Notifications: You will receive email confirmation when the refund is initiated</li>
            </ul>
            <p className="mt-2 text-sm text-charcoal/60">
              Refunds are issued in the original currency and payment method used for the transaction.
            </p>
          </div>

          {/* Special Considerations for Agricultural Products */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              7. Special Considerations for Agricultural Products
            </h3>
            <p className="text-sm text-charcoal/60">
              Due to the perishable nature of agricultural produce, we apply special considerations:</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
              <li>Time sensitivity: Reports must be made within 24 hours of delivery for perishable items</li>
              <li>Storage conditions: We consider whether proper storage was maintained after receipt</li>
              <li>Seasonal factors: We acknowledge that quality expectations vary by season and region</li>
              <li>Grading standards: We refer to established agricultural grading guidelines for assessment</li>
              <li>Market conditions: We consider prevailing market prices and availability when appropriate</li>
            </ul>
          </div>

          {/* Exceptions and Good Faith Gestures */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              8. Exceptions and Good Faith Gestures
            </h3>
            <p className="text-sm text-charcoal/60">
              In certain situations, we may offer:</p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
              <li>Partial refunds for issues affecting only portion of the order</li>
              <li>Store credit or coupon for future purchases</li>
              <li>Replacement shipment when feasible and agreed upon by both parties</li>
              <li>Goodwill gestures for first-time reporters or valued long-term users</li>
              <li>Resolution through mediation when standard policies don't fully address the situation</li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              9. Contact Information
            </h3>
            <p className="text-sm text-charcoal/60">
              For questions about our Refund Policy or to initiate a refund request, please contact:
            </p>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-leaf/20"></div>
                <span className="font-medium text-charcoal/60">support@negilu.ai</span>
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
            CONSTITUTE LEGAL ADVICE. ACTUAL REFUND POLICY SHOULD BE DRAFTED AND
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
