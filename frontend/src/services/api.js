const API_BASE_URL = "http://localhost:8080/api";

async function request(endpoint, options = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        },
        ...options
    });

    const contentType = response.headers.get("content-type");

    const data = contentType?.includes("application/json")
        ? await response.json()
        : await response.text();

    if (!response.ok) {
        const message =
            typeof data === "object" && data?.message
                ? data.message
                : `Request failed with status ${response.status}`;

        throw new Error(message);
    }

    return data;
}

export const api = {

    // Health
    health: () =>
        request("/health"),

    // Products
    getProducts: () =>
        request("/products"),

    getProduct: (productId) =>
        request(`/products/${productId}`),

    // Product discovery
    searchProducts: (filters = {}) => {

        const params = new URLSearchParams();

        if (filters.category) {
            params.append("category", filters.category);
        }

        if (filters.brand) {
            params.append("brand", filters.brand);
        }

        if (filters.minPrice !== undefined && filters.minPrice !== "") {
            params.append("minPrice", filters.minPrice);
        }

        if (filters.maxPrice !== undefined && filters.maxPrice !== "") {
            params.append("maxPrice", filters.maxPrice);
        }

        if (
            filters.minimumRating !== undefined &&
            filters.minimumRating !== ""
        ) {
            params.append("minimumRating", filters.minimumRating);
        }

        const query = params.toString();

        return request(
            `/discovery/search${query ? `?${query}` : ""}`
        );
    },

    // Cart
    getCart: () =>
        request("/cart"),

    addToCart: (productId, quantity = 1) =>
        request(
            `/cart/add?productId=${productId}&quantity=${quantity}`,
            {
                method: "POST"
            }
        ),

    clearCart: () =>
        request("/cart/clear", {
            method: "DELETE"
        }),

    // Checkout
    reviewCheckout: () =>
        request("/checkout/review"),

    // Risk
    assessRisk: (amount) =>
        request(`/risk/assess?amount=${amount}`),

    // Payment
    processPayment: (paymentMethod) =>
        request("/payment/process", {
            method: "POST",
            body: JSON.stringify({
                userConsent: true,
                paymentMethod
            })
        }),

    // Payment history
    getPaymentHistory: () =>
        request("/payment-history"),

    clearPaymentHistory: () =>
        request("/payment-history/clear", {
            method: "DELETE"
        }),

    // Payment recovery
    recoverPayment: (paymentStatus, paymentMethod) =>
        request(
            `/payment-recovery/recover?paymentStatus=${encodeURIComponent(
                paymentStatus
            )}&paymentMethod=${encodeURIComponent(
                paymentMethod
            )}`,
            {
                method: "POST"
            }
        ),

    // AI payment intelligence
    analyzePayment: (
        amount,
        paymentMethod,
        paymentStatus
    ) =>
        request(
            `/intelligence/analyze?amount=${amount}` +
            `&paymentMethod=${encodeURIComponent(paymentMethod || "")}` +
            `&paymentStatus=${encodeURIComponent(paymentStatus || "")}`
        ),

    // Agent logs
    getAgentLogs: () =>
        request("/logs"),

    clearAgentLogs: () =>
        request("/logs/clear", {
            method: "DELETE"
        }),

    // Dashboard
    getDashboardSummary: () =>
        request("/dashboard/summary")
};

export default api;