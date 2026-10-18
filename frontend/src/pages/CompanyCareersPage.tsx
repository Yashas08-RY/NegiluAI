import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";

export default function CompanyCareersPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { isAuthenticated } = useAuth();
  const [openPositions, setOpenPositions] = useState<any[]>([]);
  const [selectedPosition, setSelectedPosition] = useState<any>(null);
  const [locations, setLocations] = useState<string[]>([]);
  const [departments, setDepartments] = useState<string[]>([]);

  // Sample job data
  const samplePositions = [
    {
      id: 1,
      title: "Senior Full Stack Engineer",
      department: "Engineering",
      location: "Bangalore, Karnataka",
      type: "Full-time",
      experience: "Mid-Senior level",
      description: "We're looking for a skilled full-stack engineer to help build and scale our agricultural marketplace platform. You'll work on both frontend and backend systems, implementing new features and improving performance.",
      requirements: [
        "3+ years of experience with React and Node.js",
        "Strong understanding of RESTful APIs and database design",
        "Experience with AWS or cloud platforms",
        "Knowledge of agricultural technology is a plus"
      ],
      responsibilities: [
        "Develop new features for web and mobile applications",
        "Optimize application performance and scalability",
        "Collaborate with product and design teams",
        "Participate in code reviews and technical discussions"
      ]
    },
    {
      id: 2,
      title: "Agricultural Data Scientist",
      department: "Agriculture/Operations",
      location: "Hyderabad, Telangana (Remote options available)",
      type: "Full-time",
      experience: "Mid level",
      description: "Join our data science team to develop machine learning models for price prediction, crop recommendations, and market trend analysis. You'll work with agricultural data to build intelligent solutions for farmers.",
      requirements: [
        "Master's degree in Agriculture, Data Science, or related field",
        "Experience with machine learning frameworks (TensorFlow, PyTorch, scikit-learn)",
        "Knowledge of Indian agricultural markets and crops",
        "Proficiency in Python and SQL"
      ],
      responsibilities: [
        "Develop ML models for price forecasting and demand prediction",
        "Analyze agricultural market data and trends",
        "Build crop recommendation systems",
        "Collaborate with farming experts to validate models"
      ]
    },
    {
      id: 3,
      title: "Product Manager - Marketplace",
      department: "Product",
      location: "Bangalore, Karnataka",
      type: "Full-time",
      experience: "Mid level",
      description: "Lead product strategy for our core marketplace features, working closely with farmers, buyers, and technical teams to build solutions that create real impact in the agricultural value chain.",
      requirements: [
        "2+ years of product management experience",
        "Experience with B2B or marketplace platforms",
        "Strong analytical and communication skills",
        "Understanding of agricultural supply chains is preferred"
      ],
      responsibilities: [
        "Define product vision and roadmap for marketplace features",
        "Conduct user research with farmers and buyers",
        "Work with engineering team to prioritize and build features",
        "Analyze metrics and iterate based on user feedback"
      ]
    },
    {
      id: 4,
      title: "UX/UI Designer",
      department: "Design",
      location: "Remote (India-based)",
      type: "Full-time",
      experience: "Mid level",
      description: "Create intuitive and accessible user experiences for our web and mobile platforms, focusing on the needs of farmers and agricultural stakeholders with varying levels of digital literacy.",
      requirements: [
        "Portfolio showcasing UX/UI design work",
        "Experience designing for mobile and web applications",
        "Understanding of accessibility principles (WCAG)",
        "Experience with design systems and component libraries"
      ],
      responsibilities: [
        "Design user interfaces for web and mobile applications",
        "Create wireframes, prototypes, and design specifications",
        "Conduct usability testing with target users",
        "Maintain and evolve our design system"
      ]
    },
    {
      id: 5,
      title: "Customer Support Associate",
      department: "Operations",
      location: "Hassan, Karnataka",
      type: "Full-time",
      experience: "Entry level",
      description: "Provide excellent support to our farmers and buyers, helping them navigate the platform, resolve issues, and get the most out of NegiluAI's services.",
      requirements: [
        "Excellent communication skills in Kannada and English",
        "Basic understanding of agricultural processes",
        "Experience in customer service or support roles",
        "Ability to work in a fast-paced environment"
      ],
      responsibilities: [
        "Respond to user inquiries via chat, email, and phone",
        "Help users troubleshoot platform issues",
        "Guide farmers through the listing and selling process",
        "Escalate complex issues to appropriate teams"
      ]
    }
  ];

  useEffect(() => {
    setOpenPositions(samplePositions);

    // Extract unique locations and departments
    const uniqueLocations = [...new Set(samplePositions.map(pos => pos.location))];
    const uniqueDepartments = [...new Set(samplePositions.map(pos => pos.department))];

    setLocations(uniqueLocations);
    setDepartments(uniqueDepartments);
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cream text-charcoal font-sans flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-charcoal/70">Please log in to access careers information</p>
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

  const filteredPositions = openPositions.filter(position =>
    position.title.toLowerCase().includes("") || // No search filter for now
    position.department.toLowerCase().includes("") ||
    position.location.toLowerCase().includes("")
  );

  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-3xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            Careers at NegiluAI
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Join our mission to transform Indian agriculture through technology
          </p>
        </div>

        {/* Hero Section */}
        <div className="mb-8 p-6 rounded-xl border border-charcoal/10 bg-sand-200/30">
          <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
            Why Work With Us?
          </h2>
          <p className="mb-4 text-sm text-charcoal/60">
            At NegiluAI, we're building more than just a company - we're creating a movement to empower farmers, transform agriculture, and build sustainable food systems for India's future.
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="p-4 rounded-lg border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Meaningful Impact
              </h3>
              <p className="text-sm text-charcoal/60">
                Every line of code you write helps farmers earn fair prices for their hard work and connects consumers with fresh, quality produce.
              </p>
            </div>
            <div className="p-4 rounded-lg border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Growth & Learning
              </h3>
              <p className="text-sm text-charcoal/60">
                We invest in our team's growth through challenging projects, learning opportunities, and mentorship from experienced professionals in technology and agriculture.
              </p>
            </div>
            <div className="p-4 rounded-lg border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Innovative Environment
              </h3>
              <p className="text-sm text-charcoal/60">
                Work with cutting-edge technology including AI/ML, mobile platforms, and cloud infrastructure to solve real-world agricultural challenges.
              </p>
            </div>
            <div className="p-4 rounded-lg border border-charcoal/10 bg-white">
              <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                Flexible Work Culture
              </h3>
              <p className="text-sm text-charcoal/60">
                We offer flexible working arrangements and focus on outcomes rather than hours, respecting that great work happens in different ways for different people.
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="departmentFilter" className="mb-2 block text-sm font-medium text-charcoal/70">
                Department
              </label>
              <select
                id="departmentFilter"
                value="all"
                onChange={(e) => {
                  // In a real implementation, this would filter positions
                  alert(`Filtering by department: ${e.target.value}`);
                }}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
              >
                <option value="all">All Departments</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="locationFilter" className="mb-2 block text-sm font-medium text-charcoal/70">
                Location
              </label>
              <select
                id="locationFilter"
                value="all"
                onChange={(e) => {
                  // In a real implementation, this would filter positions
                  alert(`Filtering by location: ${e.target.value}`);
                }}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
              >
                <option value="all">All Locations</option>
                {locations.map(loc => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="typeFilter" className="mb-2 block text-sm font-medium text-charcoal/70">
                Job Type
              </label>
              <select
                id="typeFilter"
                value="all"
                onChange={(e) => {
                  // In a real implementation, this would filter positions
                  alert(`Filtering by type: ${e.target.value}`);
                }}
                className="w-full rounded-full border border-charcoal/15 bg-cream py-3 pl-4 pr-4 text-sm outline-none transition-colors focus:border-forest"
              >
                <option value="all">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
          </div>
        </div>

        {/* Selected Position Detail */}
        {selectedPosition && (
          <div className="mb-6 p-5 rounded-xl border border-charcoal/10 bg-white">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setSelectedPosition(null)}
                className="text-sm font-medium text-charcoal/60 hover:text-forest"
              >
                <ArrowLeft size={16} /> Back to Positions
              </button>
              <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider bg-leaf/10 text-leaf">
                {selectedPosition.department}
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-charcoal mb-3">
              {selectedPosition.title}
            </h3>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center text-sm text-charcoal/60">
              <span>{selectedPosition.department}</span>
              <span>• {selectedPosition.location}</span>
              <span>• {selectedPosition.type}</span>
              <span>• {selectedPosition.experience}</span>
            </div>
            <p className="mt-4 text-sm text-charcoal/60 leading-relaxed">
              {selectedPosition.description}
            </p>
            <div className="mt-4">
              <h4 className="font-display text-md font-bold text-charcoal mb-3">
                Requirements
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                {selectedPosition.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>
            <div className="mt-4">
              <h4 className="font-display text-md font-bold text-charcoal mb-3">
                Responsibilities
              </h4>
              <ul className="list-disc pl-5 space-y-2 text-sm text-charcoal/60">
                {selectedPosition.responsibilities.map((resp, index) => (
                  <li key={index}>{resp}</li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <button
                onClick={() => alert("Application submitted!")} // In real app, this would submit application
                className="w-full flex items-center justify-center gap-3 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
              >
                Apply Now <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {!selectedPosition && (
          <div className="space-y-4">
            {filteredPositions.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-charcoal/60">
                  No positions match your current filters. Try adjusting your search criteria.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredPositions.map((position) => (
                  <div key={position.id} className="p-5 rounded-xl border border-charcoal/10 bg-white hover:shadow-md transition-shadow group">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-6 w-6 rounded-full bg-leaf/20 flex items-center justify-center">
                          <span className="Briefcase size={20}" />
                        </div>
                        <div>
                          <h4 className="font-display text-lg font-bold text-charcoal">
                            {position.title}
                          </h4>
                          <p className="mt-1 text-xs text-charcoal/60">
                            {position.department} • {position.location}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-forest/20 text-forest-600">
                          {position.type}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-harvest/20 text-harvest-600">
                          {position.experience}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-charcoal/60 mb-3 line-clamp-3">
                      {position.description}
                    </p>
                    <div className="mt-3">
                      <button
                        onClick={() => setSelectedPosition(position)}
                        className="w-full flex items-center justify-center gap-2 rounded-full border border-charcoal/15 bg-white px-3 py-1.5 text-sm font-medium text-charcoal transition-colors hover:border-forest hover:text-forest"
                      >
                        Learn More <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Call to Action for General Applications */}
        <div className="mt-12">
          <div className="p-6 rounded-xl border border-charcoal/10 bg-sand-200/30">
            <h2 className="font-serif text-2xl font-normal text-charcoal sm:text-3xl mb-4">
              Don't See the Perfect Role?
            </h2>
            <p className="mb-4 text-sm text-charcoal/60">
              We're always looking for talented individuals who share our passion for agricultural innovation.
              If you don't see a position that matches your skills exactly, we encourage you to reach out anyway.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => onNavigate("/resources/blog")}
                className="w-full flex items-center justify-center gap-3 rounded-full border border-charcoal/15 bg-white px-5 py-3 text-sm font-semibold text-charcoal transition-colors hover:border-forest hover:text-forest"
              >
                <FileText size={18} /> Read Our Blog
              </button>
              <button
                onClick={() => onNavigate("/")}
                className="w-full flex items-center justify-center gap-3 rounded-full bg-forest px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-600"
              >
                <ShoppingBag size={18} /> Explore Marketplace
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}