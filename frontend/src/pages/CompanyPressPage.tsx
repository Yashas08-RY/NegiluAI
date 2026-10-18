import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";

export default function CompanyPressPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { isAuthenticated } = useAuth();
  const [pressReleases, setPressReleases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [assets, setAssets] = useState<any[]>([]);

  // Sample press release data
  const samplePressReleases = [
    {
      id: 1,
      title: "NegiluAI Secures Strategic Partnership with Karnataka State Agricultural Department",
      date: "2026-09-15",
      summary: "Partnership aims to extend platform benefits to 50,000+ farmers across Karnataka through integrated market access and digital literacy programs.",
      category: "Partnership",
      image: "https://images.unsplash.com/photo-1522199710521-757697bee209?w=800&h=400&fit=crop"
    },
    {
      id: 2,
      title: "New AI Model Improves Price Prediction Accuracy by 22%",
      date: "2026-09-01",
      summary: "Enhanced machine learning algorithms now provide more accurate price forecasts for major crops including rice, wheat, and vegetables.",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop"
    },
    {
      id: 3,
      title: "NegiluAI Crossing 100,000 Registered Farmer Milestone",
      date: "2026-08-20",
      summary: "Platform reaches significant adoption milestone with farmers from 12 states actively using the marketplace for selling produce.",
      category: "Milestone",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=400&fit=crop"
    },
    {
      id: 4,
      title: "Series A Funding Round Closed at $15 Million",
      date: "2026-08-05",
      summary: "Funding will accelerate product development, expand logistics network, and support expansion into new agricultural markets across South India.",
      category: "Funding",
      image: "https://images.unsplash.com/photo-1556761116-5d3870c8f2ee?w=800&h=400&fit=crop"
    },
    {
      id: 5,
      title: "NegiluAI Launches Mobile App for Farmers",
      date: "2026-07-15",
      summary: "Dedicated farmer mobile application now available on Android, featuring offline capabilities and voice commands in regional languages.",
      category: "Product Launch",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=400&fit=crop"
    }
  ];

  // Sample media assets
  const sampleAssets = [
    {
      id: 1,
      name: "NegiluAI Logo - Primary",
      type: "Logo",
      format: "PNG, SVG",
      size: "24 KB",
      preview: "https://images.unsplash.com/photo-1522199710521-757697bee209?w=200&h=200&fit=crop"
    },
    {
      id: 2,
      name: "NegiluAI Logo - Secondary",
      type: "Logo",
      format: "PNG, SVG",
      size: "18 KB",
      preview: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&h=200&fit=crop"
    },
    {
      id: 3,
      name: "Founder Portrait",
      type: "Photograph",
      format: "JPG",
      size: "450 KB",
      preview: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&facepad=2"
    },
    {
      id: 4,
      name: "Platform Screenshot - Marketplace",
      type: "Screenshot",
      format: "PNG",
      size: "1.2 MB",
      preview: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&h=200&fit=crop"
    }
  ];

  useEffect(() => {
    setPressReleases(samplePressReleases);
    setAssets(sampleAssets);
    setLoading(false);
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cream text-charcoal font-sans flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-charcoal/70">Please log in to access press information</p>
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
            Press & Media
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            News, announcements, and media resources about NegiluAI
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-forest mx-auto mb-4"></div>
              <p className="text-sm text-charcoal/60">Loading press resources...</p>
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-sm text-charcoal/70">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
            >
              Retry <span className="ArrowRight size={14}" />
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Press Releases */}
            <div className="mb-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Press Releases
              </h3>
              {pressReleases.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-sm text-charcoal/60">
                    No press releases available at this time.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {pressReleases.map((release) => (
                    <div key={release.id} className="p-5 rounded-xl border border-charcoal/10 bg-white hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-leaf/10 text-leaf">
                            {release.category}
                          </span>
                        </div>
                        <span className="text-sm text-charcoal/60">
                          {new Date(release.date).toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      <h4 className="font-display text-lg font-bold text-charcoal mb-2">
                        {release.title}
                      </h4>
                      <p className="text-sm text-charcoal/60 line-clamp-3">
                        {release.summary}
                      </p>
                      <div className="mt-4">
                        <button
                          onClick={() => alert("Opening full press release...")} // In real app, this would open the full release
                          className="w-full flex items-center justify-center gap-2 rounded-full border border-charcoal/15 bg-white px-3 py-1.5 text-sm font-medium text-charcoal transition-colors hover:border-forest hover:text-forest"
                        >
                          Read Full Release <ArrowRight size={14} />
                        </button>
                      </div>
                      {release.image && (
                        <div className="mt-4">
                          <div className="aspect-[3/2] w-full rounded-xl overflow-hidden border border-charcoal/10 bg-sand-200/30">
                            <img
                              src={release.image}
                              alt={release.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Media Assets */}
            <div className="mb-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Media Resources
              </h3>
              <p className="text-sm text-charcoal/60">
                Official logos, images, and screenshots for media use. Please attribute NegiluAI when using these assets.
              </p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {assets.map((asset) => (
                  <div key={asset.id} className="p-4 rounded-lg border border-charcoal/10 bg-white hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-leaf/10 text-leaf">
                          {asset.type}
                        </span>
                      </div>
                      <span className="text-xs text-charcoal/60">
                        {asset.format} • {asset.size}
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-charcoal mb-2">
                      {asset.name}
                    </h4>
                    <div className="aspect-[1/1] w-full rounded-xl overflow-hidden border border-charcoal/5 bg-sand-200/20">
                      <img
                        src={asset.preview}
                        alt={asset.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-2">
                      <button
                        onClick={() => alert("Downloading asset...")} // In real app, this would download the asset
                        className="w-full flex items-center justify-center gap-2 rounded-full border border-charcoal/15 bg-white px-3 py-1.5 text-sm font-medium text-charcoal transition-colors hover:border-forest hover:text-forest"
                      >
                        Download <ArrowDown size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div className="mb-8">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Media Contact
              </h3>
              <p className="text-sm text-charcoal/60">
                For press inquiries, interview requests, or media partnerships, please contact:
              </p>
              <div className="mt-4 p-4 rounded-lg border border-charcoal/10 bg-sand-200/20">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-leaf/20"></div>
                    <span className="font-medium text-charcoal/60">press@negilu.ai</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-forest/20"></div>
                    <span className="font-medium text-charcoal/60">+91 80XXXXXXX</span>
                  </div>
                </div>
                <p className="mt-2 text-xs text-charcoal/50">
                  Available Monday-Friday, 9:00 AM - 6:00 PM IST
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}