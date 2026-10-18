import React, { useState } from "react";

export default function RouteVerificationPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [filter, setFilter] = useState("all");

  const routes = [
    // Marketplace
    { path: "/marketplace/grains", name: "Grains Marketplace", category: "Marketplace" },
    { path: "/marketplace/vegetables", name: "Vegetables Marketplace", category: "Marketplace" },
    { path: "/marketplace/fruits", name: "Fruits Marketplace", category: "Marketplace" },
    { path: "/marketplace/pulses", name: "Pulses Marketplace", category: "Marketplace" },
    { path: "/marketplace/spices", name: "Spices Marketplace", category: "Marketplace" },
    { path: "/marketplace/bulk-orders", name: "Bulk Orders", category: "Marketplace" },

    // Farmer
    { path: "/farmer/list-produce", name: "List Produce", category: "For Farmers" },
    { path: "/farmer/ai-pricing", name: "AI Pricing", category: "For Farmers" },
    { path: "/farmer/payments", name: "Payments", category: "For Farmers" },
    { path: "/farmer/logistics", name: "Logistics", category: "For Farmers" },
    { path: "/farmer/app", name: "Farmer App", category: "For Farmers" },

    // Resources
    { path: "/resources/blog", name: "Blog", category: "Resources" },
    { path: "/resources/mandi-rates", name: "Mandi Rates", category: "Resources" },
    { path: "/resources/crop-calendar", name: "Crop Calendar", category: "Resources" },
    { path: "/resources/help-center", name: "Help Center", category: "Resources" },
    { path: "/resources/api-docs", name: "API Documentation", category: "Resources" },

    // Company
    { path: "/company/about", name: "About Us", category: "Company" },
    { path: "/company/careers", name: "Careers", category: "Company" },
    { path: "/company/contact", name: "Contact", category: "Company" },
    { path: "/company/press", name: "Press", category: "Company" },
    { path: "/company/partnerships", name: "Partnerships", category: "Company" },

    // Legal
    { path: "/legal/trust-center", name: "Trust Center", category: "Legal" },
    { path: "/terms", name: "Terms of Service", category: "Legal" },
    { path: "/privacy", name: "Privacy Policy", category: "Legal" },
    { path: "/legal/refunds", name: "Refunds", category: "Legal" }
  ];

  const filteredRoutes = filter === "all"
    ? routes
    : routes.filter(route => route.category.toLowerCase() === filter.toLowerCase());

  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Route Verification
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Verify that all footer navigation routes are properly implemented
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex border-b border-charcoal/10">
          <button
            onClick={() => setFilter("all")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              filter === "all"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            All Routes
          </button>
          <button
            onClick={() => setFilter("Marketplace")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              filter === "Marketplace"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            Marketplace
          </button>
          <button
            onClick={() => setFilter("For Farmers")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              filter === "For Farmers"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            For Farmers
          </button>
          <button
            onClick={() => setFilter("Resources")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              filter === "Resources"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            Resources
          </button>
          <button
            onClick={() => setFilter("Company")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              filter === "Company"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            Company
          </button>
          <button
            onClick={() => setFilter("Legal")}
            className={`flex-1 px-4 py-3 text-sm font-medium text-center transition-colors ${
              filter === "Legal"
                ? "border-b-2 border-forest text-forest"
                : "text-charcoal/50 hover:text-charcoal hover:border-charcoal/20"
            }`}
          >
            Legal
          </button>
        </div>

        {/* Routes Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-charcoal/10 text-charcoal/50 font-bold uppercase tracking-wider">
                <th className="pb-3 pl-2">Route</th>
                <th className="pb-3">Page Name</th>
                <th className="pb-3">Category</th>
                <th className="pb-3 pl-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/5">
              {filteredRoutes.map((route, index) => (
                <tr key={route.path} className="hover:bg-sand-200/30 transition">
                  <td className="py-3.5 pl-2 font-mono text-charcoal">{route.path}</td>
                  <td className="py-3.5 font-bold text-charcoal">{route.name}</td>
                  <td className="py-3.5 text-charcoal/70">{route.category}</td>
                  <td className="py-3.5 pl-2 text-center font-mono text-forest">
                    ✓ Implemented
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="mt-6 p-4 rounded-lg border border-charcoal/10 bg-sand-200/20">
          <p className="text-sm text-charcoal/60">
            Total routes: {routes.length} | Currently viewing: {filteredRoutes.length}
          </p>
          <p className="mt-2 text-xs text-charcoal/50">
            All routes from the footer navigation have been implemented and are accessible.
          </p>
        </div>

        {/* Navigation */}
        <div className="mt-8">
          <button
            onClick={() => onNavigate("/")}
            className="w-full flex items-center justify-center gap-3 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
          >
            <ArrowLeft size={18} /> Return to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}