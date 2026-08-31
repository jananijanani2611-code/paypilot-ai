import React, { useEffect, useState } from "react";

import Dashboard from "./components/Dashboard";
import ProductStore from "./components/ProductStore";
import Cart from "./components/Cart";
import Payment from "./pages/Payment";

// ---------------------------------------------------------
// BACKEND
// ---------------------------------------------------------

const API_BASE_URL = "http://localhost:8080";

// ---------------------------------------------------------
// APP
// ---------------------------------------------------------

function App() {
  const [currentPage, setCurrentPage] = useState("overview");

  const [cart, setCart] = useState([]);

  const [backendOnline, setBackendOnline] = useState(false);

  // -------------------------------------------------------
  // ALLOWED PAGES
  // -------------------------------------------------------

  const allowedPages = [
    "overview",
    "products",
    "cart",
    "risk",
    "payments",
    "history",
    "agents",
  ];

  // -------------------------------------------------------
  // LOAD PAGE FROM URL HASH
  // -------------------------------------------------------

  useEffect(() => {
    const loadPageFromHash = () => {
      const hash = window.location.hash
        .replace("#", "")
        .toLowerCase()
        .trim();

      if (!hash) {
        setCurrentPage("overview");
        return;
      }

      if (allowedPages.includes(hash)) {
        setCurrentPage(hash);
      } else {
        setCurrentPage("overview");
      }
    };

    loadPageFromHash();

    window.addEventListener(
      "hashchange",
      loadPageFromHash
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        loadPageFromHash
      );
    };
  }, []);

  // -------------------------------------------------------
  // LOAD CART
  // -------------------------------------------------------

  useEffect(() => {
    loadCart();

    const handleCartUpdate = () => {
      loadCart();
    };

    window.addEventListener(
      "paypilot-cart-updated",
      handleCartUpdate
    );

    window.addEventListener(
      "storage",
      handleCartUpdate
    );

    return () => {
      window.removeEventListener(
        "paypilot-cart-updated",
        handleCartUpdate
      );

      window.removeEventListener(
        "storage",
        handleCartUpdate
      );
    };
  }, []);

  // -------------------------------------------------------
  // READ CART FROM LOCAL STORAGE
  // -------------------------------------------------------

  const loadCart = () => {
    try {
      const savedCart =
        localStorage.getItem("paypilot_cart");

      if (!savedCart) {
        setCart([]);
        return;
      }

      const parsedCart =
        JSON.parse(savedCart);

      if (Array.isArray(parsedCart)) {
        setCart(parsedCart);
      } else {
        setCart([]);
      }
    } catch (error) {
      console.error(
        "PayPilot cart loading error:",
        error
      );

      setCart([]);
    }
  };

  // -------------------------------------------------------
  // BACKEND HEALTH CHECK
  // -------------------------------------------------------

  useEffect(() => {
    checkBackend();

    const interval = setInterval(
      checkBackend,
      15000
    );

    return () => {
      clearInterval(interval);
    };
  }, []);

  const checkBackend = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/health`
      );

      if (response.ok) {
        setBackendOnline(true);
      } else {
        setBackendOnline(false);
      }
    } catch (error) {
      setBackendOnline(false);
    }
  };

  // -------------------------------------------------------
  // NAVIGATION
  // -------------------------------------------------------

  const navigate = (page) => {
    const cleanPage = String(page || "")
      .replace("#", "")
      .toLowerCase()
      .trim();

    if (!allowedPages.includes(cleanPage)) {
      return;
    }

    setCurrentPage(cleanPage);

    window.location.hash = cleanPage;

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    // Close mobile sidebar after navigation
    const sidebar =
      document.querySelector(".sidebar");

    if (sidebar) {
      sidebar.classList.remove(
        "mobile-open"
      );
    }
  };

  // -------------------------------------------------------
  // GET PRODUCT PRICE
  // -------------------------------------------------------

  const getPrice = (product) => {
    const price =
      product?.price ??
      product?.productPrice ??
      product?.amount ??
      product?.cost ??
      0;

    const number = Number(price);

    return Number.isFinite(number)
      ? number
      : 0;
  };

  // -------------------------------------------------------
  // CART COUNT
  // -------------------------------------------------------

  const cartCount = cart.reduce(
    (total, item) => {
      const quantity =
        Number(item?.quantity || 1);

      return total + quantity;
    },
    0
  );

  // -------------------------------------------------------
  // CART TOTAL
  // -------------------------------------------------------

  const cartTotal = cart.reduce(
    (total, item) => {
      const price = getPrice(item);

      const quantity =
        Number(item?.quantity || 1);

      return total + price * quantity;
    },
    0
  );

  // -------------------------------------------------------
  // SHARED PROPS
  // -------------------------------------------------------

  const commonProps = {
    onNavigate: navigate,
  };

  // -------------------------------------------------------
  // RENDER PAGE
  // -------------------------------------------------------

  const renderPage = () => {
    switch (currentPage) {
      // ---------------------------------------------------
      // PRODUCT STORE
      // ---------------------------------------------------

      case "products":
        return (
          <ProductStore
            {...commonProps}
          />
        );

      // ---------------------------------------------------
      // CART
      // ---------------------------------------------------

      case "cart":
        return (
          <Cart
            {...commonProps}
          />
        );

      // ---------------------------------------------------
      // RISK
      // ---------------------------------------------------

      case "risk":
        return (
          <Dashboard
            {...commonProps}
            initialSection="risk"
          />
        );

      // ---------------------------------------------------
      // PAYMENTS
      // ---------------------------------------------------

      case "payments":
  return (
    <Payment
      {...commonProps}
    />
  );

      // ---------------------------------------------------
      // HISTORY
      // ---------------------------------------------------

      case "history":
        return (
          <Dashboard
            {...commonProps}
            initialSection="history"
          />
        );

      // ---------------------------------------------------
      // AI AGENTS
      // ---------------------------------------------------

      case "agents":
        return (
          <Dashboard
            {...commonProps}
            initialSection="agents"
          />
        );

      // ---------------------------------------------------
      // OVERVIEW
      // ---------------------------------------------------
    
      case "overview":
      default:
        return (
          <Dashboard
            {...commonProps}
          />
        );
    }
  };

  // -------------------------------------------------------
  // SIDEBAR NAVIGATION
  // -------------------------------------------------------

  const navigationItems = [
    {
      id: "overview",
      icon: "⌂",
      label: "Overview",
    },

    {
      id: "products",
      icon: "▣",
      label: "Product Store",
    },

    {
      id: "cart",
      icon: "🛒",
      label: "Cart",
      count: cartCount,
    },

    {
      id: "risk",
      icon: "♡",
      label: "Risk Analysis",
    },

    {
      id: "payments",
      icon: "₹",
      label: "Payments",
    },

    {
      id: "history",
      icon: "↻",
      label: "History",
    },

    {
      id: "agents",
      icon: "◇",
      label: "AI Agents",
    },
  ];

  // -------------------------------------------------------
  // APPLICATION UI
  // -------------------------------------------------------

  return (
    <div className="paypilot-app">

      {/* ===================================================
          SIDEBAR
      =================================================== */}

      <aside className="sidebar">

        {/* BRAND */}

        <div className="brand-section">

          <div className="brand-logo">
            P
          </div>

          <div>
            <h1>
              PayPilot
            </h1>

            <p>
              AI Payment Orchestration
            </p>
          </div>

        </div>

        {/* NAVIGATION */}

        <nav className="navigation">

          {navigationItems.map((item) => {

            const active =
              currentPage === item.id;

            return (
              <button
                key={item.id}
                type="button"
                className={
                  active
                    ? "nav-item active"
                    : "nav-item"
                }
                onClick={() =>
                  navigate(item.id)
                }
              >

                <span className="nav-icon">
                  {item.icon}
                </span>

                <span className="nav-label">
                  {item.label}
                </span>

                {item.count > 0 && (
                  <span className="nav-count">
                    {item.count}
                  </span>
                )}

              </button>
            );
          })}

        </nav>

        {/* SIDEBAR FOOTER */}

        <div className="sidebar-footer">

          <div className="backend-status">

            <span
              className={
                backendOnline
                  ? "status-dot online"
                  : "status-dot offline"
              }
            />

            <div>

              <strong>
                Backend
              </strong>

              <span>
                {backendOnline
                  ? "Connected to Spring Boot"
                  : "Backend Offline"}
              </span>

            </div>

          </div>

        </div>

      </aside>

      {/* ===================================================
          MAIN CONTENT
      =================================================== */}

      <main className="main-content">

        {/* TOP BAR */}

        <header className="topbar">

          <div className="topbar-left">

            {/* MOBILE MENU */}

            <button
              type="button"
              className="mobile-menu"
              aria-label="Open navigation"
              onClick={() => {

                const sidebar =
                  document.querySelector(
                    ".sidebar"
                  );

                sidebar?.classList.toggle(
                  "mobile-open"
                );
              }}
            >
              ☰
            </button>

            <div>

              <span className="topbar-label">
                PAYPILOT AI
              </span>

              <span className="topbar-page">
                {getPageTitle(
                  currentPage
                )}
              </span>

            </div>

          </div>

          {/* TOP RIGHT */}

          <div className="topbar-right">

            {/* CART */}

            <button
              type="button"
              className="cart-top-button"
              onClick={() =>
                navigate("cart")
              }
            >

              <span>
                🛒
              </span>

              <span>
                Cart
              </span>

              {cartCount > 0 && (
                <strong>
                  {cartCount}
                </strong>
              )}

            </button>

            {/* SECURE */}

            <div className="secure-indicator">

              <span>
                ●
              </span>

              Secure

            </div>

          </div>

        </header>

        {/* =================================================
            PAGE CONTENT
        ================================================= */}

        <section className="page-content">

          {renderPage()}

        </section>

      </main>

      {/* ===================================================
          GLOBAL STYLES
      =================================================== */}

      <style>{`

        * {
          box-sizing: border-box;
        }

        html,
        body,
        #root {
          margin: 0;
          padding: 0;
          width: 100%;
          min-height: 100%;
          font-family:
            Inter,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            Arial,
            sans-serif;
          background: #f5f7fb;
        }

        body {
          color: #10213f;
        }

        button,
        input,
        select,
        textarea {
          font: inherit;
        }

        button {
          cursor: pointer;
        }

        /* =================================================
           APP
        ================================================= */

        .paypilot-app {
          display: flex;
          min-height: 100vh;
          width: 100%;
          background: #f5f7fb;
        }

        /* =================================================
           SIDEBAR
        ================================================= */

        .sidebar {
          position: fixed;
          left: 0;
          top: 0;
          bottom: 0;
          width: 285px;

          background: #0d172a;
          color: white;

          display: flex;
          flex-direction: column;

          z-index: 1000;

          border-right:
            1px solid
            rgba(255,255,255,0.05);
        }

        /* =================================================
           BRAND
        ================================================= */

        .brand-section {
          display: flex;
          align-items: center;

          gap: 14px;

          padding:
            28px
            24px
            30px;
        }

        .brand-logo {
          width: 54px;
          height: 54px;

          border-radius: 14px;

          background: #2563eb;

          display: flex;
          align-items: center;
          justify-content: center;

          color: white;

          font-size: 28px;
          font-weight: 900;

          flex-shrink: 0;
        }

        .brand-section h1 {
          margin: 0;

          color: white;

          font-size: 24px;
          line-height: 1.1;

          font-weight: 850;
        }

        .brand-section p {
          margin: 5px 0 0;

          color: #9eabc0;

          font-size: 12px;

          white-space: nowrap;
        }

        /* =================================================
           NAVIGATION
        ================================================= */

        .navigation {
          padding: 4px 16px;

          display: flex;
          flex-direction: column;

          gap: 5px;
        }

        .nav-item {
          width: 100%;
          min-height: 48px;

          border: 0;

          background: transparent;

          color: #aebbd0;

          display: flex;
          align-items: center;

          gap: 13px;

          padding: 0 17px;

          border-radius: 10px;

          text-align: left;

          transition:
            background 0.18s ease,
            color 0.18s ease,
            transform 0.18s ease;
        }

        .nav-item:hover {
          background:
            rgba(255,255,255,0.06);

          color: white;
        }

        .nav-item.active {
          background: #2865e8;

          color: white;

          box-shadow:
            0 8px 20px
            rgba(37,99,235,0.22);
        }

        .nav-icon {
          width: 20px;

          text-align: center;

          font-size: 17px;

          flex-shrink: 0;
        }

        .nav-label {
          flex: 1;

          font-size: 14px;

          font-weight: 600;
        }

        .nav-count {
          min-width: 21px;
          height: 21px;

          padding: 0 6px;

          border-radius: 20px;

          background: white;

          color: #2563eb;

          display: flex;
          align-items: center;
          justify-content: center;

          font-size: 11px;

          font-weight: 800;
        }

        /* =================================================
           SIDEBAR FOOTER
        ================================================= */

        .sidebar-footer {
          margin-top: auto;

          padding:
            22px
            20px
            25px;
        }

        .backend-status {
          border-top:
            1px solid
            rgba(255,255,255,0.12);

          padding-top: 20px;

          display: flex;
          align-items: flex-start;

          gap: 11px;
        }

        .status-dot {
          width: 10px;
          height: 10px;

          border-radius: 50%;

          margin-top: 4px;

          flex-shrink: 0;
        }

        .status-dot.online {
          background: #22c55e;

          box-shadow:
            0 0 0 4px
            rgba(34,197,94,0.12);
        }

        .status-dot.offline {
          background: #ef4444;

          box-shadow:
            0 0 0 4px
            rgba(239,68,68,0.12);
        }

        .backend-status div {
          display: flex;

          flex-direction: column;

          gap: 4px;
        }

        .backend-status strong {
          color: white;

          font-size: 13px;
        }

        .backend-status span:not(.status-dot) {
          color: #8e9bb1;

          font-size: 11px;

          line-height: 1.4;
        }

        /* =================================================
           MAIN
        ================================================= */

        .main-content {
          margin-left: 285px;

          width:
            calc(100% - 285px);

          min-height: 100vh;
        }

        /* =================================================
           TOP BAR
        ================================================= */

        .topbar {
          height: 76px;

          background: white;

          border-bottom:
            1px solid #e5eaf2;

          display: flex;

          align-items: center;

          justify-content: space-between;

          padding:
            0 34px;

          position: sticky;

          top: 0;

          z-index: 900;
        }

        .topbar-left {
          display: flex;

          align-items: center;

          gap: 14px;
        }

        .topbar-left > div {
          display: flex;

          flex-direction: column;

          gap: 3px;
        }

        .topbar-label {
          color: #2563eb;

          font-size: 10px;

          font-weight: 850;

          letter-spacing: 1.5px;
        }

        .topbar-page {
          color: #10213f;

          font-size: 14px;

          font-weight: 750;
        }

        .topbar-right {
          display: flex;

          align-items: center;

          gap: 14px;
        }

        /* =================================================
           TOP CART
        ================================================= */

        .cart-top-button {
          border:
            1px solid #dfe6f0;

          background: white;

          color: #253d62;

          min-height: 40px;

          padding:
            0 13px;

          border-radius: 9px;

          display: flex;

          align-items: center;

          gap: 7px;

          font-size: 12px;

          font-weight: 700;

          transition:
            border-color 0.2s ease,
            color 0.2s ease;
        }

        .cart-top-button:hover {
          border-color: #2563eb;

          color: #2563eb;
        }

        .cart-top-button strong {
          min-width: 20px;

          height: 20px;

          border-radius: 50%;

          background: #2563eb;

          color: white;

          display: flex;

          align-items: center;

          justify-content: center;

          font-size: 10px;
        }

        /* =================================================
           SECURE
        ================================================= */

        .secure-indicator {
          border:
            1px solid #dfe6f0;

          border-radius: 9px;

          min-height: 40px;

          padding:
            0 13px;

          display: flex;

          align-items: center;

          gap: 7px;

          color: #52627a;

          font-size: 12px;

          font-weight: 650;

          background: #fff;
        }

        .secure-indicator span {
          color: #22c55e;

          font-size: 9px;
        }

        /* =================================================
           MOBILE MENU
        ================================================= */

        .mobile-menu {
          display: none;

          border:
            1px solid #dfe6f0;

          background: white;

          width: 40px;

          height: 40px;

          border-radius: 8px;

          color: #253d62;
        }

        /* =================================================
           PAGE CONTENT
        ================================================= */

        .page-content {
          width: 100%;

          min-height:
            calc(100vh - 76px);

          padding:
            30px
            34px
            60px;
        }

        /* =================================================
           MOBILE
        ================================================= */

        @media (max-width: 900px) {

          .sidebar {
            width: 250px;

            transform:
              translateX(-100%);

            transition:
              transform 0.25s ease;
          }

          .sidebar.mobile-open {
            transform:
              translateX(0);
          }

          .main-content {
            margin-left: 0;

            width: 100%;
          }

          .mobile-menu {
            display: block;
          }

          .topbar {
            padding:
              0 18px;
          }

          .page-content {
            padding:
              24px
              18px
              45px;
          }
        }

        /* =================================================
           SMALL MOBILE
        ================================================= */

        @media (max-width: 600px) {

          .topbar-right {
            gap: 6px;
          }

          .secure-indicator {
            display: none;
          }

          .cart-top-button {
            padding:
              0 9px;
          }
        }

      `}</style>

    </div>
  );
}

// ---------------------------------------------------------
// PAGE TITLE
// ---------------------------------------------------------

function getPageTitle(page) {
  const titles = {
    overview:
      "Payment Command Center",

    products:
      "Product Store",

    cart:
      "Your Cart",

    risk:
      "Risk Analysis",

    payments:
      "Secure Payments",

    history:
      "Payment History",

    agents:
      "AI Agent Activity",
  };

  return (
    titles[page] ||
    "Payment Command Center"
  );
}

export default App;