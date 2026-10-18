import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";

export default function CompanyPartnershipsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    organizationName: "",
    contactPerson: "",
    email: "",
    phone: "",
    partnershipType: "",
    description: ""
  });
  const [loading, setLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: null, text: "" });

  const partnershipTypes = [
    { value: "farmer-organization", label: "Farmer Organizations & Cooperatives" },
    { value: "agribusiness", label: "Agribusinesses & Food Processors" },
    { value: "retail", label: "Retailers & Restaurant Chains" },
    { value: "logistics", label: "Logistics & Supply Chain Partners" },
    { value: "technology", label: "Technology & Innovation Partners" },
    { value: "financial", label: "Financial & Payment Partners" },
    { value: "institutional", label: "Institutional Buyers & Government" }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.organizationName || !formData.contactPerson || !formData.email || !formData.partnershipType) {
      setSubmitMessage({ type: "error", text: "Please fill in all required fields" });
      return;
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitMessage({ type: "error", text: "Please enter a valid email address" });
      return;
    }

    setLoading(true);
    setSubmitMessage({ type: null, text: "" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      setSubmitMessage({ type: "success", text: "Thank you for your partnership inquiry! Our team will review your proposal and get back to you within 3-5 business days." });
      setFormData({
        organizationName: "",
        contactPerson: "",
        email: "",
        phone: "",
        partnershipType: "",
        description: ""
      });
    } catch (error) {
      setSubmitMessage({ type: "error", text: error instanceof Error ? error.message : "Failed to submit partnership inquiry. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cream text-charcoal font-sans flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-charcoal/70">Please log in to access partnership information</p>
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
            Partnership Opportunities
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Join us in building a more equitable and efficient agricultural ecosystem for India
          </p>
        </div>

        {/* Submit Message */}
        {submitMessage.text && (
          <div className={`mb-6 p-4 rounded-lg ${submitMessage.type === "success" ? "bg-leaf/10 border-leaf/20" : "bg-harvest/10 border-harvest/20"}`}>
            <p className={`${submitMessage.type === "success" ? "text-leaf-800" : "text-harvest-800"} font-medium text-sm`}>
              {submitMessage.text}
            </p>
          </div>
        )}

        {/* Partnership Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Organization Name */}
            <div>
              <label htmlFor="organizationName" className="mb-2 block text-sm font-medium text-charcoal/70">
                Organization Name
              </label>
              <input
                id="organizationName"
                name="organizationName"
                type="text"
                value={formData.organizationName}
                onChange={handleChange}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
                placeholder="Full legal name of your organization"
              />
            </div>

            {/* Contact Person */}
            <div>
              <label htmlFor="contactPerson" className="mb-2 block text-sm font-medium text-charcoal/70">
                Contact Person
              </label>
              <input
                id="contactPerson"
                name="contactPerson"
                type="text"
                value={formData.contactPerson}
                onChange={handleChange}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
                placeholder="Primary contact for partnership discussions"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-charcoal/70">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
                placeholder="professional@email.com"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium text-charcoal/70">
                Phone Number (Optional)
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
                placeholder="+91 XXXXXXXXXX"
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="partnershipType" className="mb-2 block text-sm font-medium text-charcoal/70">
              Partnership Type
            </label>
            <select
              id="partnershipType"
              name="partnershipType"
              value={formData.partnershipType}
              onChange={handleChange}
              className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
            >
              <option value="">Select partnership type</option>
              {partnershipTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label htmlFor="description" className="mb-2 block text-sm font-medium text-charcoal/70">
              Partnership Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
              className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
              placeholder="Describe your organization, goals for partnership, and how you envision collaborating with NegiluAI..."
            />
          </div>

          {/* Submit Button */}
          <div className="mt-6">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin border-b-2 border-cream"></span>
                  <span>Submitting partnership inquiry...</span>
                </>
              ) : (
                <>
                  <span className="ArrowRight size={18}" />
                  <span>Submit Partnership Inquiry</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Partnership Types Information */}
        <div className="mt-12">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            How We Partner
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Farmer Organizations */}
            <div className="p-5 rounded-xl border border-charcoal/10 bg-leaf/10">
              <h3 className="font-display text-lg font-bold text-leaf-800 mb-3">
                Farmer Organizations & Cooperatives
              </h3>
              <p className="text-sm text-charcoal/60">
                Collaborate with farmer collectives to extend platform benefits to thousands of smallholder farmers through training, technology access, and market linkage programs.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Collaboration Opportunities
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Joint farmer education and digital literacy programs</li>
                  <li>Aggregated produce listing and marketing support</li>
                  <li>Shared logistics and warehousing infrastructure</li>
                  <li>Collective bargaining for better input prices</li>
                </ul>
              </div>
            </div>

            {/* Agribusinesses */}
            <div className="p-5 rounded-xl border border-charcoal/10 bg-forest/10">
              <h3 className="font-display text-lg font-bold text-forest-800 mb-3">
                Agribusinesses & Food Processors
              </h3>
              <p className="text-sm text-charcoal/60">
                Partner with food processing companies to create sustainable supply chains that ensure fair prices for farmers and quality standards for consumers.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Collaboration Opportunities
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Direct farm-to-factory supply agreements</li>
                  <li>Quality control and grading partnerships</li>
                  <li>Value-added processing opportunities for farmers</li>
                  <li>Co-branded product development and marketing</li>
                </ul>
              </div>
            </div>

            {/* Retail Partners */}
            <div className="p-5 rounded-xl border border-charcoal/10 bg-harvest/10">
              <h3 className="font-display text-lg font-bold text-harvest-800 mb-3">
                Retailers & Restaurant Chains
              </h3>
              <p className="text-sm text-charcoal/60">
                Work with retail and hospitality businesses to create transparent, traceable supply chains that connect consumers directly with the farms that grow their food.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Collaboration Opportunities
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Direct sourcing programs for fresh produce</li>
                  <li>Private label partnerships for exclusive products</li>
                  <li>Farm-to-table storytelling and marketing collaborations</li>
                  <li>Sustainability reporting and impact measurement</li>
                </ul>
              </div>
            </div>

            {/* Logistics Partners */}
            <div className="p-5 rounded-xl border border-charcoal/10 bg-sand-200/20">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Logistics & Supply Chain Partners
              </h3>
              <p className="text-sm text-charcoal/60">
                Collaborate with logistics providers to build efficient, temperature-controlled supply chains that minimize post-harvest losses and ensure timely delivery.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Collaboration Opportunities
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Last-mile delivery partnerships for farm-fresh produce</li>
                  <li>Cold chain infrastructure development and sharing</li>
                  <li>Route optimization and consolidation initiatives</li>
                  <li>Real-time tracking and visibility solutions</li>
                </ul>
              </div>
            </div>

            {/* Technology Partners */}
            <div className="p-5 rounded-xl border border-charcoal/10 bg-blue-500/10">
              <h3 className="font-display text-lg font-bold text-blue-800 mb-3">
                Technology & Innovation Partners
              </h3>
              <p className="text-sm text-charcoal/60">
                Work with technology companies to enhance our platform capabilities through AI/ML innovations, IoT integrations, and digital agriculture solutions.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Collaboration Opportunities
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>AI model development for price forecasting and crop recommendations</li>
                  <li>IoT sensor integration for farm monitoring and data collection</li>
                  <li>Blockchain solutions for supply chain transparency and traceability</li>
                  <li>Mobile application enhancements and feature development</li>
                </ul>
              </div>
            </div>

            {/* Financial Partners */}
            <div className="p-5 rounded-xl border border-charcoal/10 bg-purple-500/10">
              <h3 className="font-display text-lg font-bold text-purple-800 mb-3">
                Financial & Payment Partners
              </h3>
              <p className="text-sm text-charcoal/60">
                Partner with financial institutions and payment providers to expand access to credit, insurance, and financial services for farmers in our network.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Collaboration Opportunities
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Crop financing and working capital loans for farmers</li>
                  <li>Agricultural insurance products and risk mitigation</li>
                  <li>Digital payment solutions and financial inclusion programs</li>
                  <li>Financial literacy and business training initiatives</li>
                </ul>
              </div>
            </div>

            {/* Institutional Partners */}
            <div className="p-5 rounded-xl border border-charcoal/10 bg-red-500/10">
              <h3 className="font-display text-lg font-bold text-red-800 mb-3">
                Institutional Buyers & Government
              </h3>
              <p className="text-sm text-charcoal/60">
                Engage with government agencies, educational institutions, and large buyers to create scale, influence policy, and develop sustainable agricultural programs.
              </p>
              <div className="mt-3">
                <h4 className="font-display text-md font-bold text-charcoal mb-2">
                  Collaboration Opportunities
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                  <li>Government procurement programs for nutritious meals</li>
                  <li>Research collaborations on agricultural innovation and sustainability</li>
                  <li>Policy advocacy and regulatory support initiatives</li>
                  <li>Capacity building and extension service partnerships</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12">
          <div className="p-6 rounded-xl border border-charcoal/10 bg-sand-200/30">
            <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
              Ready to Partner With Us?
            </h2>
            <p className="mb-4 text-sm text-charcoal/60">
              Whether you represent a farmer cooperative, agribusiness, retail chain, or technology company, we welcome partnership discussions that align with our mission to empower farmers and transform agriculture.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => onNavigate("/")}
                className="w-full flex items-center justify-center gap-3 rounded-full bg-forest px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
              >
                <ArrowLeft size={18} /> Explore Marketplace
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