// ============================================================
// PayPilot AI - Application Constants
// ============================================================

export const APP_NAME = "PayPilot AI";

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

// ------------------------------------------------------------
// API endpoints
// ------------------------------------------------------------

export const API_ENDPOINTS = {
  health: "/api/health",

  products: "/api/products",

  productSearch: "/api/discovery/search",

  intent: "/api/intent",

  payments: "/api/payments",

  paymentStatus: "/api/payments/status",

  orders: "/api/orders",

  orderDetails: "/api/orders",

  agent: "/api/agent",

  risk: "/api/risk",

  transactions: "/api/transactions",

  refunds: "/api/refunds",
};

// ------------------------------------------------------------
// Local storage keys
// ------------------------------------------------------------

export const STORAGE_KEYS = {
  cart: "paypilot_cart",
  user: "paypilot_user",
  token: "paypilot_token",
  orders: "paypilot_orders",
  payment: "paypilot_payment",
  consent: "paypilot_consent",
};

// ------------------------------------------------------------
// Application pages
// ------------------------------------------------------------

export const PAGES = {
  overview: "overview",
  products: "products",
  cart: "cart",
  risk: "risk",
  payments: "payments",
  history: "history",
  agents: "agents",
};

// ------------------------------------------------------------
// Payment methods
// ------------------------------------------------------------

export const PAYMENT_METHODS = [
  {
    id: "upi",
    name: "UPI",
    description: "Pay instantly using UPI",
    icon: "₹",
  },
  {
    id: "card",
    name: "Credit / Debit Card",
    description: "Secure card payment",
    icon: "▣",
  },
  {
    id: "netbanking",
    name: "Net Banking",
    description: "Pay directly from your bank",
    icon: "⌂",
  },
  {
    id: "wallet",
    name: "Wallet",
    description: "Use your digital wallet",
    icon: "◈",
  },
];

// ------------------------------------------------------------
// Payment statuses
// ------------------------------------------------------------

export const PAYMENT_STATUS = {
  IDLE: "idle",
  PROCESSING: "processing",
  SUCCESS: "success",
  FAILED: "failed",
  CANCELLED: "cancelled",
  REFUNDED: "refunded",
};

// ------------------------------------------------------------
// Order statuses
// ------------------------------------------------------------

export const ORDER_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
};

// ------------------------------------------------------------
// Risk levels
// ------------------------------------------------------------

export const RISK_LEVELS = {
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  HIGH: "HIGH",
  CRITICAL: "CRITICAL",
};

// ------------------------------------------------------------
// Agent types
// ------------------------------------------------------------

export const AGENT_TYPES = {
  SHOPPING: "Shopping Agent",
  PAYMENT: "Payment Agent",
  RISK: "Risk Agent",
  FRAUD: "Fraud Detection Agent",
  RECOVERY: "Payment Recovery Agent",
  REFUND: "Refund Agent",
  ORCHESTRATOR: "Payment Orchestrator",
};

// ------------------------------------------------------------
// Currency
// ------------------------------------------------------------

export const CURRENCY = {
  code: "INR",
  symbol: "₹",
  locale: "en-IN",
};

// ------------------------------------------------------------
// Default user
// ------------------------------------------------------------

export const DEFAULT_USER = {
  id: "demo-user",
  name: "PayPilot User",
  email: "user@paypilot.ai",
};

// ------------------------------------------------------------
// Events used across the application
// ------------------------------------------------------------

export const EVENTS = {
  CART_UPDATED: "paypilot-cart-updated",
  PAYMENT_UPDATED: "paypilot-payment-updated",
  ORDER_UPDATED: "paypilot-order-updated",
  AGENT_UPDATED: "paypilot-agent-updated",
};

// ------------------------------------------------------------
// Application configuration
// ------------------------------------------------------------

export const APP_CONFIG = {
  requestTimeout: 15000,
  backendCheckInterval: 15000,
  maxCartQuantity: 99,
  maxChatMessages: 100,
};