import React from "react";

function Navbar({ title = "PayPilot AI", cartCount = 0, onCart }) {
  return (
    <header className="paypilot-navbar">
      <style>{`
        .paypilot-navbar {
          height: 64px;
          background: white;
          border-bottom: 1px solid #e5eaf2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
        }

        .navbar-title {
          color: #10213f;
          font-weight: 800;
          font-size: 16px;
        }

        .navbar-cart {
          border: 1px solid #dfe6f0;
          background: white;
          color: #253d62;
          border-radius: 8px;
          padding: 9px 13px;
          font-size: 11px;
          font-weight: 750;
        }
      `}</style>

      <div className="navbar-title">
        {title}
      </div>

      <button
        className="navbar-cart"
        onClick={onCart}
      >
        🛒 Cart {cartCount > 0 ? `(${cartCount})` : ""}
      </button>
    </header>
  );
}

export default Navbar;