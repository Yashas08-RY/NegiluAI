import React, { useState, useEffect } from "react";

export default function ResourcesBlogPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [featuredArticle, setFeaturedArticle] = useState<any>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const loadArticles = async () => {
      setLoading(true);
      setError(null);
      try {
        // Simulate fetching articles from API
        // In a real implementation, this would call a blog/articles API endpoint
        await new Promise(resolve => setTimeout(resolve, 1000));

        const mockArticles = [
          {
            id: 1,
            title: "Monsoon Preparedness: Protecting Your Kharif Crops",
            excerpt: "Learn essential strategies to safeguard your rice, maize, and pulse crops during the monsoon season.",
            author: "Dr. Priya Sharma",
            date: "2026-09-15",
            readTime: "8 min",
            category: "Crop Management",
            image: "https://images.unsplash.com/photo-1464983953578-4c8b858f5302?w=800&h=400&fit=crop",
            featured: true
          },
          {
            id: 2,
            title: "How AI is Transforming Agricultural Price Discovery in India",
            excerpt: "Explore the impact of machine learning models on mandi price predictions and farmer income stabilization.",
            author: "Dr. Vikram Patel",
            date: "2026-09-10",
            readTime: "12 min",
            category: "Technology",
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop",
            featured: false
          },
          {
            id: 3,
            title: "Organic Farming Certification: A Step-by-Step Guide for Indian Farmers",
            excerpt: "Navigate the process of obtaining organic certification and accessing premium markets for your produce.",
            author: "Agric. Ext. Officer Meera Khan",
            date: "2026-09-05",
            readTime: "10 min",
            category: "Farmer Finance",
            image: "https://images.unsplash.com/photo-1582719478250-5d1eb0b8c065?w=800&h=400&fit=crop",
            featured: false
          },
          {
            id: 4,
            title: "Post-Harvest Loss Reduction: Effective Storage Solutions for Smallholders",
            excerpt: "Practical techniques to minimize grain spoilage and maintain quality during storage periods.",
            author: "Dr. Arjun Reddy",
            date: "2026-08-28",
            readTime: "7 min",
            category: "Technology",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=400&fit=crop",
            featured: false
          },
          {
            id: 5,
            title: "Government Schemes for Agricultural Innovation: What Farmers Need to Know",
            excerpt: "Overview of subsidies, grants, and support programs available for adopting modern farming practices.",
            author: "Policy Analyst Neha Desai",
            date: "2026-08-20",
            readTime: "9 min",
            category: "Agricultural Policy",
            image: "https://images.unsplash.com/photo-1574323221436-0ce35b7e3def?w=800&h=400&fit=crop",
            featured: false
          }
        ];

        setArticles(mockArticles);
        setFeaturedArticle(mockArticles.find(article => article.featured) || mockArticles[0]);
        setCategories([...new Set(mockArticles.map(article => article.category))]);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load blog articles.");
        console.error("Error loading blog articles:", err);
      } finally {
        setLoading(false);
      }
    };

    loadArticles();
  }, []);

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Agricultural Knowledge Hub
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Expert insights, research findings, and practical guidance for sustainable farming success
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, topics, or authors..."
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

        {/* Featured Article */}
        {featuredArticle && (
          <div className="mb-8 rounded-2xl border border-charcoal/10 bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider bg-leaf/10 text-leaf">
                {featuredArticle.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider bg-forest/10 text-forest">
                Featured
              </span>
            </div>
            <h2 className="font-serif text-3xl font-bold text-charcoal sm:text-4xl mb-3">
              {featuredArticle.title}
            </h2>
            <p className="mb-4 text-sm text-charcoal/60">
              {featuredArticle.excerpt}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center text-xs text-charcoal/50">
              <span>By {featuredArticle.author}</span>
              <span>• {featuredArticle.date}</span>
              <span>• {featuredArticle.readTime} read</span>
            </div>
            <div className="mt-4">
              <button
                onClick={() => onNavigate(`/resources/blog/${featuredArticle.id}`)}
                className="flex items-center justify-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
              >
                Read Article <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Categories Filter */}
        <div className="mb-6">
          <h3 className="font-display text-lg font-bold text-charcoal mb-3">
            Browse by Category
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => {
                  // In a real implementation, this would filter articles by category
                  alert(`Showing articles in ${category} category`);
                }}
                className="px-3 py-1 rounded-full text-sm font-medium text-charcoal/60 transition-colors hover:bg-charcoal/5 hover:text-charcoal hover:border-charcoal/10"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="mb-8">
          <h3 className="font-display text-lg font-bold text-charcoal mb-3">
            Latest Articles
          </h3>
          {loading && filteredArticles.length === 0 ? (
            <div className="h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-forest mx-auto mb-4"></div>
                <p className="text-sm text-charcoal/60">Loading articles...</p>
              </div>
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm text-charcoal/60">
                No articles found matching your search. Try different keywords or clear the search filter.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
              {filteredArticles.map((article, index) => (
                <div key={article.id} className="group">
                  <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-charcoal/10 bg-sand-200/30 transition-all hover:scale-[1.02] hover:border-forest/20">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold tracking-wider bg-leaf/10 text-leaf">
                        {article.category}
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-charcoal mb-2 hover:text-forest">
                      {article.title}
                    </h4>
                    <p className="text-sm text-charcoal/60 line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center text-xs text-charcoal/50">
                      <span>By {article.author}</span>
                      <span>• {article.date}</span>
                      <span>• {article.readTime} read</span>
                    </div>
                    <div className="mt-2">
                      <button
                        onClick={() => onNavigate(`/resources/blog/${article.id}`)}
                        className="w-full flex items-center justify-center gap-2 rounded-full border border-charcoal/15 bg-white px-3 py-1.5 text-sm font-medium text-charcoal transition-colors hover:border-forest hover:text-forest"
                      >
                        Read More <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center">
          <button
            onClick={() => alert("Previous page")}
            className="mr-3 flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/15 bg-white text-sm font-medium text-charcoal transition-colors hover:bg-charcoal/5 hover:text-charcoal"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="mx-3 text-sm text-charcoal/60">
            Page 1 of 3
          </span>
          <button
            onClick={() => alert("Next page")}
            className="ml-3 flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/15 bg-white text-sm font-medium text-charcoal transition-colors hover:bg-charcoal/5 hover:text-charcoal"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}