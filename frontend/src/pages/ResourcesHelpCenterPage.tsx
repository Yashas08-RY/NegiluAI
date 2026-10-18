import React, { useState } from "react";

export default function ResourcesHelpCenterPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedArticle, setSelectedArticle] = useState<any>(null);

  // Sample FAQ data organized by category
  const faqData = {
    all: [
      {
        id: 1,
        question: "How do I create an account on NegiluAI?",
        answer: "To create an account, click on 'Sign up' and choose your role (Farmer, Consumer, or Partner). You'll need to provide basic information like your name, contact details, and create a password. Verification may be required for certain roles.",
        category: "Getting Started"
      },
      {
        id: 2,
        question: "What documents are required for farmer verification?",
        answer: "Farmers need to provide proof of land ownership or lease agreement, identity proof (Aadhaar card), and bank account details for payment settlements. Additional documents like crop cultivation certificates may be required for specific schemes.",
        category: "Account"
      },
      {
        id: 3,
        question: "How does the AI pricing recommendation work?",
        answer: "Our AI analyzes historical mandi prices, current market trends, demand-supply dynamics, weather patterns, and crop-specific factors to provide data-driven price recommendations. The system continuously learns from new transaction data.",
        category: "AI Pricing"
      }
    ],
    "Getting Started": [
      {
        id: 1,
        question: "How do I create an account on NegiluAI?",
        answer: "To create an account, click on 'Sign up' and choose your role (Farmer, Consumer, or Partner). You'll need to provide basic information like your name, contact details, and create a password. Verification may be required for certain roles.",
        category: "Getting Started"
      },
      {
        id: 2,
        question: "How long does account verification take?",
        answer: "Account verification typically takes 24-48 hours for farmers and 2-4 hours for consumers. You'll receive an SMS and email notification once your account is verified and active.",
        category: "Getting Started"
      },
      {
        id: 3,
        question: "Can I use NegiluAI without a smartphone?",
        answer: "Yes, NegiluAI is accessible via any web browser on desktop or mobile devices. While we have a mobile app for enhanced farmer experience, all core functions are available through our website.",
        category: "Getting Started"
      }
    ],
    "Buying Produce": [
      {
        id: 1,
        question: "How do I make a purchase on NegiluAI?",
        answer: "Browse the marketplace, select products, add them to your cart, and proceed to checkout. You'll need to provide delivery details and make payment through secure gateways like UPI, credit/debit cards, or net banking.",
        category: "Buying Produce"
      },
      {
        id: 2,
        question: "What is the minimum order value?",
        answer: "There is no minimum order value on NegiluAI. You can purchase any quantity available from our verified farmers, from a few kilograms to bulk quantities.",
        category: "Buying Produce"
      },
      {
        id: 3,
        question: "How are prices determined on the platform?",
        answer: "Prices are set by individual farmers based on their production costs, quality, and market conditions. Our AI pricing tool provides recommendations to help farmers price competitively.",
        category: "Buying Produce"
      }
    ],
    "Selling Produce": [
      {
        id: 1,
        question: "How do I list my produce for sale?",
        answer: "Log in to your farmer account, click 'List Produce', fill in details about your crop (type, quantity, quality, price), upload photos, and publish your listing. Our AI assistant can help with pricing recommendations.",
        category: "Selling Produce"
      },
      {
        id: 2,
        question: "What commission does NegiluAI charge?",
        answer: "NegiluAI charges zero commission on all transactions. We believe in direct farmer-to-buyer connections without intermediaries taking away from farmer earnings.",
        category: "Selling Produce"
      },
      {
        id: 3,
        question: "How do I receive payment for my sales?",
        answer: "Payments are settled instantly to your bank account via Razorpay once the buyer confirms receipt of the produce or after the agreed delivery verification period.",
        category: "Selling Produce"
      }
    ],
    "Orders": [
      {
        id: 1,
        question: "How do I track my order?",
        answer: "You can track your order from the 'My Orders' section in your account. Each order shows real-time status updates: confirmed, processing, shipped, out for delivery, and delivered.",
        category: "Orders"
      },
      {
        id: 2,
        question: "Can I cancel an order after placing it?",
        answer: "Orders can be cancelled before the farmer confirms and processes them. Once an order is marked as 'processing' or shipped, cancellation may not be possible unless there are issues with the produce quality.",
        category: "Orders"
      },
      {
        id: 3,
        question: "What if I receive damaged or incorrect produce?",
        answer: "You can raise a dispute through our support system within 24 hours of delivery. Our team will investigate and facilitate refunds or replacements as per our quality guarantee policy.",
        category: "Orders"
      }
    ],
    "Payments": [
      {
        id: 1,
        question: "What payment methods are accepted?",
        answer: "We accept all major payment methods: UPI, credit/debit cards (Visa, Mastercard, RuPay), net banking, and digital wallets. All transactions are processed through secure, PCI-DSS compliant gateways.",
        category: "Payments"
      },
      {
        id: 2,
        question: "Are there any transaction fees?",
        answer: "NegiluAI does not charge any transaction fees. Standard payment gateway charges may apply as per the respective provider's terms, which are clearly displayed before payment.",
        category: "Payments"
      },
      {
        id: 3,
        question: "How secure are payments on NegiluAI?",
        answer: "All payments are encrypted and processed through RBI-approved payment gateways. We do not store your payment details on our servers, ensuring maximum security for your financial information.",
        category: "Payments"
      }
    ],
    "Account": [
      {
        id: 1,
        question: "How do I update my profile information?",
        answer: "Go to your profile section in the account dashboard where you can update personal details, contact information, bank account details (for farmers), and notification preferences.",
        category: "Account"
      },
      {
        id: 2,
        question: "How secure is my personal data?",
        answer: "We use industry-standard encryption and security practices to protect your personal data. Your information is stored securely and never shared with third parties without your explicit consent.",
        category: "Account"
      },
      {
        id: 3,
        question: "Can I delete my account?",
        answer: "Yes, you can request account deletion through our support team. Please note that this action is irreversible and will remove all your transaction history and stored data.",
        category: "Account"
      }
    ]
  };

  const filteredFaqs = activeCategory === "all"
    ? faqData.all
    : faqData[activeCategory] || [];

  const searchFilteredFaqs = filteredFaqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-3xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Help Center
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Find answers to common questions about using NegiluAI
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for help topics..."
              className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-charcoal/40 focus:border-forest"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center text-charcoal/40 hover:bg-charcoal/5 hover:text-charcoal"
              >
                <span className="X size={18}" />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-6 flex border-b border-charcoal/10">
          <button
            onClick={() => setActiveCategory("all")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              activeCategory === "all"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            All Topics
          </button>
          <button
            onClick={() => setActiveCategory("Getting Started")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              activeCategory === "Getting Started"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            Getting Started
          </button>
          <button
            onClick={() => setActiveCategory("Buying Produce")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              activeCategory === "Buying Produce"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            Buying Produce
          </button>
          <button
            onClick={() => setActiveCategory("Selling Produce")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              activeCategory === "Selling Produce"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            Selling Produce
          </button>
          <button
            onClick={() => setActiveCategory("Orders")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              activeCategory === "Orders"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setActiveCategory("Payments")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              activeCategory === "Payments"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            Payments
          </button>
          <button
            onClick={() => setActiveCategory("Account")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              activeCategory === "Account"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            Account
          </button>
        </div>

        {/* Selected Article View */}
        {selectedArticle && (
          <div className="mb-6 p-5 rounded-xl border border-charcoal/10 bg-white">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setSelectedArticle(null)}
                className="text-sm font-medium text-charcoal/60 hover:text-forest"
              >
                <ArrowLeft size={16} /> Back to Topics
              </button>
              <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider bg-leaf/10 text-leaf">
                {selectedArticle.category}
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              {selectedArticle.question}
            </h3>
            <p className="text-sm text-charcoal/60 leading-relaxed">
              {selectedArticle.answer}
            </p>
          </div>
        )}

        {!selectedArticle && (
          <div className="space-y-4">
            {searchFilteredFaqs.length === 0 && searchQuery !== "" ? (
              <div className="text-center py-8">
                <p className="text-sm text-charcoal/60">
                  No help articles found matching your search. Try different keywords or clear the search.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {searchFilteredFaqs.map((faq) => (
                  <div key={faq.id} className="p-4 rounded-lg border border-charcoal/10 bg-white hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-display text-lg font-bold text-charcoal hover:text-forest">
                        {faq.question}
                      </h4>
                      <button
                        onClick={() => setSelectedArticle(faq)}
                        className="text-sm font-medium text-charcoal/60 hover:text-forest"
                      >
                        <ArrowRight size={14} /> View Answer
                      </button>
                    </div>
                    <p className="text-sm text-charcoal/60">
                      {faq.answer.substring(0, 100)}{faq.answer.length > 100 ? "..." : ""}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}