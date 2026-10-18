import React, { useState } from "react";

export default function ResourcesAPIDocsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [endpoints, setEndpoints] = useState<any[]>([]);

  // Sample API endpoints based on existing backend
  const apiEndpoints = [
    {
      method: "GET",
      endpoint: "/products/",
      description: "List all available products with filtering and pagination",
      authentication: "Optional",
      params: [
        { name: "search", type: "string", description: "Search term for product name/description" },
        { name: "category", type: "string", description: "Filter by product category" },
        { name: "ordering", type: "string", description: "Sort results (price, -price, rating, -created_at)" }
      ],
      response: "ProductListResponse",
      statusCodes: [
        { code: 200, description: "Successful response" },
        { code: 401, description: "Authentication required" }
      ]
    },
    {
      method: "GET",
      endpoint: "/products/{id}/",
      description: "Get detailed information about a specific product",
      authentication: "Optional",
      params: [
        { name: "id", type: "number", description: "Product ID", required: true }
      ],
      response: "ApiProduct",
      statusCodes: [
        { code: 200, description: "Successful response" },
        { code: 404, description: "Product not found" }
      ]
    },
    {
      method: "POST",
      endpoint: "/login/",
      description: "Authenticate user and obtain access token",
      authentication: "None",
      params: [
        { name: "username", type: "string", description: "Username or email", required: true },
        { name: "password", type: "string", description: "User password", required: true }
      ],
      response: "AuthResponse",
      statusCodes: [
        { code: 200, description: "Successful authentication" },
        { code: 400, description: "Invalid credentials" }
      ]
    },
    {
      method: "POST",
      endpoint: "/register/",
      description: "Create a new user account",
      authentication: "None",
      params: [
        { name: "username", type: "string", description: "Unique username", required: true },
        { name: "email", type: "string", description: "Email address", required: true },
        { name: "password", type: "string", description: "Password", required: true },
        { name: "role", type: "string", description: "User role (farmer/consumer/admin)", required: true }
      ],
      response: "{ message: string }",
      statusCodes: [
        { code: 201, description: "Account created successfully" },
        { code: 400, description: "Validation errors" }
      ]
    },
    {
      method: "GET",
      endpoint: "/profile/",
      description: "Get current user's profile information",
      authentication: "Required",
      params: [],
      response: "ApiProfile",
      statusCodes: [
        { code: 200, description: "Successful response" },
        { code: 401, description: "Authentication required" }
      ]
    },
    {
      method: "PATCH",
      endpoint: "/profile/",
      description: "Update current user's profile information",
      authentication: "Required",
      params: [
        { name: "first_name", type: "string", description: "First name" },
        { name: "last_name", type: "string", description: "Last name" },
        { name: "email", type: "string", description: "Email address" }
      ],
      response: "ApiProfile",
      statusCodes: [
        { code: 200, description: "Profile updated successfully" },
        { code: 400, description: "Validation errors" },
        { code: 401, description: "Authentication required" }
      ]
    },
    {
      method: "GET",
      endpoint: "/wishlist/",
      description: "Get user's wishlist items",
      authentication: "Required",
      params: [],
      response: "{ results?: ApiWishlistItem[] }",
      statusCodes: [
        { code: 200, description: "Successful response" },
        { code: 401, description: "Authentication required" }
      ]
    },
    {
      method: "POST",
      endpoint: "/wishlist/toggle/",
      description: "Add or remove product from wishlist",
      authentication: "Required",
      params: [
        { name: "product_id", type: "number", description: "Product ID", required: true }
      ],
      response: "{ status: 'added' | 'removed' }",
      statusCodes: [
        { code: 200, description: "Wishlist updated successfully" },
        { code: 400, description: "Invalid product ID" },
        { code: 401, description: "Authentication required" }
      ]
    },
    {
      method: "GET",
      endpoint: "/carts/current/",
      description: "Get current user's shopping cart",
      authentication: "Required",
      params: [],
      response: "ApiCart",
      statusCodes: [
        { code: 200, description: "Successful response" },
        { code: 401, description: "Authentication required" }
      ]
    },
    {
      method: "POST",
      endpoint: "/cart-items/",
      description: "Add item to shopping cart",
      authentication: "Required",
      params: [
        { name: "product", type: "number", description: "Product ID", required: true },
        { name: "quantity", type: "number", description: "Quantity to add", default: 1 }
      ],
      response: "ApiCartItem",
      statusCodes: [
        { code: 201, description: "Item added to cart" },
        { code: 400, description: "Invalid product or quantity" },
        { code: 401, description: "Authentication required" }
      ]
    },
    {
      method: "POST",
      endpoint: "/carts/checkout/",
      description: "Checkout and create order from cart",
      authentication: "Required",
      params: [
        { name: "delivery_address", type: "string", description: "Delivery address", required: true }
      ],
      response: "{ message?: string; order?: ApiOrder }",
      statusCodes: [
        { code: 201, description: "Order created successfully" },
        { code: 400, description: "Invalid delivery address or cart empty" },
        { code: 401, description: "Authentication required" },
        { code: 402, description: "Payment required" }
      ]
    },
    {
      method: "GET",
      endpoint: "/orders/",
      description: "Get user's order history",
      authentication: "Required",
      params: [],
      response: "{ count: number; results: ApiOrder[] }",
      statusCodes: [
        { code: 200, description: "Successful response" },
        { code: 401, description: "Authentication required" }
      ]
    },
    {
      method: "GET",
      endpoint: "/orders/{id}/",
      description: "Get details of a specific order",
      authentication: "Required",
      params: [
        { name: "id", type: "number", description: "Order ID", required: true }
      ],
      response: "ApiOrder",
      statusCodes: [
        { code: 200, description: "Successful response" },
        { code: 404, description: "Order not found" },
        { code: 401, description: "Authentication required" }
      ]
    },
    {
      method: "POST",
      endpoint: "/orders/{id}/create-payment-order/",
      description: "Create Razorpay payment order for an order",
      authentication: "Required",
      params: [
        { name: "id", type: "number", description: "Order ID", required: true }
      ],
      response: "{ razorpay_order_id: string; amount: number; currency: string; key_id: string; is_demo?: boolean }",
      statusCodes: [
        { code: 200, description: "Payment order created" },
        { code: 400, description: "Invalid order or payment required" },
        { code: 401, description: "Authentication required" }
      ]
    },
    {
      method: "POST",
      endpoint: "/orders/{id}/verify-payment/",
      description: "Verify payment for an order",
      authentication: "Required",
      params: [
        { name: "id", type: "number", description: "Order ID", required: true },
        { name: "razorpay_order_id", type: "string", description: "Razorpay payment ID", required: true },
        { name: "razorpay_signature", type: "string", description: "Razorpay signature", required: true }
      ],
      response: "{ message: string; order_id: number; order_status: string; payment_status: string }",
      statusCodes: [
        { code: 200, description: "Payment verified successfully" },
        { code: 400, description: "Invalid payment details" },
        { code: 401, description: "Authentication required" }
      ]
    },
    {
      method: "POST",
      endpoint: "/farmer/orders/{id}/transition/",
      description: "Update status of farmer's order (processing/shipped/delivered)",
      authentication: "Required",
      params: [
        { name: "id", type: "number", description: "Order ID", required: true },
        { name: "status", type: "string", description: "New status", required: true, enum: ["processing", "shipped", "delivered"] },
        { name: "courier_name", type: "string", description: "Courier name (optional)" },
        { name: "tracking_id", type: "string", description: "Tracking ID (optional)" }
      ],
      response: "ApiOrder",
      statusCodes: [
        { code: 200, description: "Order status updated" },
        { code: 400, description: "Invalid status or order ID" },
        { code: 401, description: "Authentication required" },
        { code: 403, description: "Not authorized for this order" }
      ]
    },
    {
      method: "GET",
      endpoint: "/dashboard/farmer/overview/",
      description: "Get overview statistics for farmer dashboard",
      authentication: "Required",
      params: [],
      response: "FarmerOverview",
      statusCodes: [
        { code: 200, description: "Successful response" },
        { code: 401, description: "Authentication required" },
        { code: 403, description: "Farmer role required" }
      ]
    },
    {
      method: "GET",
      endpoint: "/dashboard/farmer/products/",
      description: "Get farmer's products list",
      authentication: "Required",
      params: [
        { name: "search", type: "string", description: "Search term" },
        { name: "page_size", type: "number", description: "Number of results per page" }
      ],
      response: "ApiProduct[] | ProductListResponse",
      statusCodes: [
        { code: 200, description: "Successful response" },
        { code: 401, description: "Authentication required" },
        { code: 403, description: "Farmer role required" }
      ]
    },
    {
      method: "GET",
      endpoint: "/dashboard/farmer/market-insights/",
      description: "Get market insights and pricing data",
      authentication: "Required",
      params: [],
      response: "MarketInsightsData",
      statusCodes: [
        { code: 200, description: "Successful response" },
        { code: 401, description: "Authentication required" },
        { code: 403, description: "Farmer role required" }
      ]
    }
  ];

  useEffect(() => {
    setEndpoints(apiEndpoints);
  }, []);

  const methodStyles = {
    GET: "bg-leaf/20 text-leaf-600",
    POST: "bg-forest/20 text-forest-600",
    PUT: "bg-harvest/20 text-harvest-600",
    PATCH: "bg-sand-200/20 text-charcoal/60",
    DELETE: "bg-red-500/20 text-red-600"
  };

  return (
    <div className="min-h-screen bg-cream text-charcoal font-sans">
      <div className="mx-auto max-w-4xl px-6 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-light leading-tight text-charcoal sm:text-5xl">
            API Documentation
          </h1>
          <p className="mt-2 text-sm text-charcoal/60">
            Comprehensive reference for NegiluAI's REST API endpoints
          </p>
        </div>

        {/* Authentication Info */}
        <div className="mb-6 p-5 rounded-xl border border-charcoal/10 bg-white">
          <h3 className="font-display text-lg font-bold text-charcoal mb-3">
            Authentication
          </h3>
          <p className="text-sm text-charcoal/60">
            Most API endpoints require authentication via Bearer token. Obtain your access token by
            logging in through the <code className="bg-sand-200/20 px-1 rounded">/login/</code> endpoint.
          </p>
          <div className="mt-4 p-3 rounded-lg border border-charcoal/5 bg-sand-200/25">
            <h4 className="font-display text-lg font-bold text-charcoal mb-2">
              Example Authorization Header
            </h4>
            <p className="font-mono text-sm text-charcoal">
              Authorization: Bearer your-access-token-here
            </p>
          </div>
        </div>

        {/* API Endpoints */}
        <div className="mb-8">
          <h3 className="font-display text-lg font-bold text-charcoal mb-3">
            Endpoints
          </h3>
          <div className="space-y-4">
            {endpoints.map((endpoint, index) => (
              <div key={endpoint.endpoint} className="group">
                <div className="p-5 rounded-xl border border-charcoal/10 bg-white hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${methodStyles[endpoint.method as keyof typeof methodStyles]}`}>
                        {endpoint.method}
                      </span>
                      <code className="bg-sand-200/20 px-2 py-0.5 rounded-full text-sm font-mono">
                        {endpoint.endpoint}
                      </code>
                    </div>
                    <div className="flex items-center gap-2">
                      {endpoint.authentication === "Required" && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-red-500/20 text-red-600">
                          Auth Required
                        </span>
                      )}
                      {endpoint.authentication === "Optional" && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-leaf/20 text-leaf-600">
                          Auth Optional
                        </span>
                      )}
                      {endpoint.authentication === "None" && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-charcoal/20 text-charcoal/60">
                          No Auth
                        </span>
                      )}
                    </div>
                  </div>

                  <h4 className="font-display text-lg font-bold text-charcoal mb-3">
                    {endpoint.description}
                  </h4>

                  {endpoint.params && endpoint.params.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-display text-md font-bold text-charcoal mb-2">
                        Parameters
                      </h4>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="border-b border-charcoal/10 text-charcoal/50 font-bold uppercase tracking-wider">
                              <th className="pb-3 pl-2">Name</th>
                              <th className="pb-3">Type</th>
                              <th className="pb-3">Required</th>
                              <th className="pb-3 pl-2">Description</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-charcoal/5">
                            {endpoint.params.map((param) => (
                              <tr key={param.name} className="hover:bg-sand-200/30 transition">
                                <td className="py-3.5 pl-2 font-mono text-charcoal">{param.name}</td>
                                <td className="py-3.5 text-charcoal/70">{param.type}</td>
                                <td className="py-3.5 text-center">{param.required ? "Yes" : "No"}</td>
                                <td className="py-3.5 pl-2 text-charcoal">{param.description}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {endpoint.response && (
                    <div className="mb-4">
                      <h4 className="font-display text-md font-bold text-charcoal mb-2">
                        Response Format
                      </h4>
                      <p className="font-mono text-sm text-charcoal bg-sand-200/10 px-3 py-1 rounded">
                        {endpoint.response}
                      </p>
                    </div>
                  )}

                  {endpoint.statusCodes && endpoint.statusCodes.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-display text-md font-bold text-charcoal mb-2">
                        Response Codes
                      </h4>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="border-b border-charcoal/10 text-charcoal/50 font-bold uppercase tracking-wider">
                              <th className="pb-3 pl-2">Code</th>
                              <th className="pb-3 pl-2">Description</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-charcoal/5">
                            {endpoint.statusCodes.map((code) => (
                              <tr key={code.code} className="hover:bg-sand-200/30 transition">
                                <td className="py-3.5 pl-2 font-mono text-charcoal">{code.code}</td>
                                <td className="py-3.5 pl-2 text-charcoal">{code.description}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Usage Notes */}
        <div className="bg-sand-200/20 p-6 rounded-xl">
          <h3 className="font-display text-lg font-bold text-charcoal mb-3">
            Important Notes
          </h3>
          <div className="space-y-3 text-sm text-charcoal/60">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-leaf/20"></div>
              <span>All timestamps are in ISO 8601 format (UTC)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-forest/20"></div>
              <span>Monetary values are returned as strings to preserve precision</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-harvest/20"></div>
              <span>Pagination follows REST conventions with limit/offset or page/page_size parameters</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-charcoal/20"></div>
              <span>Error responses follow RFC 7807 Problem Details for HTTP APIs when applicable</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}