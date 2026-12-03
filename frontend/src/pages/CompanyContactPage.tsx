import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";

export default function CompanyContactPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    userType: "general"
  });
  const [loading, setLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: null, text: "" });

  const userTypes = [
    { value: "farmer", label: "Farmer" },
    { value: "buyer", label: "Buyer" },
    { value: "partner", label: "Business Partner" },
    { value: "media", label: "Media/Press" },
    { value: "general", label: "General Inquiry" }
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
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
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

      setSubmitMessage({ type: "success", text: "Thank you for your message! Our team will get back to you within 24 hours." });
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        userType: "general"
      });
    } catch (error) {
      setSubmitMessage({ type: "error", text: error instanceof Error ? error.message : "Failed to send message. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cream text-charcoal font-sans flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-charcoal/70">Please log in to access the contact page</p>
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
            Contact Us
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Get in touch with our team for support, partnerships, or general inquiries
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

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Name */}
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-charcoal/70">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
                placeholder="Your full name"
              />
            </div>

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
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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

            {/* User Type */}
            <div>
              <label htmlFor="userType" className="mb-2 block text-sm font-medium text-charcoal/70">
                I am a...
              </label>
              <select
                id="userType"
                name="userType"
                value={formData.userType}
                onChange={handleChange}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
              >
                {userTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="subject" className="mb-2 block text-sm font-medium text-charcoal/70">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
              placeholder="Briefly describe the purpose of your message"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-charcoal/70">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
              placeholder="Please provide details about your inquiry, feedback, or request..."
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
                  <span>Sending message...</span>
                </>
              ) : (
                <>
                  <span className="ArrowRight size={18}" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Contact Information */}
        <div className="mt-12">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            Reach Us Directly
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                General Inquiries
              </h3>
              <p className="text-sm text-charcoal/60">
                For questions about using the platform, feature requests, or general information:
              </p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-leaf/20"></div>
                  <span className="font-medium text-charcoal/60">info@negilu.ai</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-forest/20"></div>
                  <span className="font-medium text-charcoal/60">+91 80XXXXXXX</span>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Farmer Support
              </h3>
              <p className="text-sm text-charcoal/60">
                Dedicated support for farmers using our platform:
              </p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-harvest/20"></div>
                  <span className="font-medium text-charcoal/60">farmer-support@negilu.ai</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-charcoal/20"></div>
                  <span className="font-medium text-charcoal/60">1800-NEGILU-AI (Toll Free)</span>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Media & Press
              </h3>
              <p className="text-sm text-charcoal/60">
                For press inquiries, interview requests, or media partnerships:
              </p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-sand-200/20"></div>
                  <span className="font-medium text-charcoal/60">press@negilu.ai</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-forest/20"></div>
                  <span className="font-medium text-charcoal/60">+91 80XXXXXXX</span>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Business Partnerships
              </h3>
              <p className="text-sm text-charcoal/60">
                For partnership inquiries, business development, or collaboration opportunities:
              </p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-leaf/20"></div>
                  <span className="font-medium text-charcoal/60">partnerships@negilu.ai</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-charcoal/20"></div>
                  <span className="font-medium text-charcoal/60">+91 80XXXXXXX</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Office Location */}
        <div className="mt-12">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            Office Location
          </h2>
          <div className="p-6 rounded-xl border border-charcoal/10 bg-sand-200/30">
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              Headquarters
            </h3>
            <p className="text-sm text-charcoal/60">
              NegiluAI Agritech Private Limited<br/>
              1st Cross Vidyanagar<br/>
              Hassan, Karnataka 573201<br/>
              India
            </p>
            <div className="mt-4">
              <button
                onClick={() => alert("Opening map...")} // In real app, this would open maps
                className="flex items-center justify-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
              >
                <MapPin size={18} /> View on Map
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}