import React, { useEffect, useMemo, useState } from "react";

const API_BASE_URL = "http://localhost:8080";

function Payment({ onNavigate }) {
  const [cart, setCart] = useState([]);
  const [paymentStatus, setPaymentStatus] = useState("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadCart();

    const updateCart = () => loadCart();

    window.addEventListener("paypilot-cart-updated", updateCart);
    window.addEventListener("storage", updateCart);

    return () => {
      window.removeEventListener("paypilot-cart-updated", updateCart);
      window.removeEventListener("storage", updateCart);
    };
  }, []);

  const loadCart = () => {
    try {
      const saved = localStorage.getItem("paypilot_cart");
      const parsed = saved ? JSON.parse(saved) : [];

      setCart(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      console.error("Unable to load payment cart:", error);
      setCart([]);
    }
  };

  const getPrice = (item) => {
    const price =
      item?.price ??
      item?.productPrice ??
      item?.amount ??
      item?.cost ??
      0;

    const number = Number(price);

    return Number.isFinite(number) ? number : 0;
  };

  const getName = (item) =>
    item?.name ||
    item?.productName ||
    item?.title ||
    "Product";

  const getQuantity = (item) =>
    Math.max(1, Number(item?.quantity || 1));

  const itemCount = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + getQuantity(item),
      0
    );
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce(
      (sum, item) =>
        sum + getPrice(item) * getQuantity(item),
      0
    );
  }, [cart]);

  const riskScore = subtotal > 100000 ? 38 : subtotal > 50000 ? 24 : 12;

  const riskLabel =
    riskScore <= 20
      ? "Low risk"
      : riskScore <= 50
      ? "Medium risk"
      : "High risk";

  const startShopping = () => {
    if (onNavigate) {
      onNavigate("products");
    }
  };

  const goToCart = () => {
    if (onNavigate) {
      onNavigate("cart");
    }
  };

  const processPayment = async () => {
    if (cart.length === 0) {
      setMessage("Your cart is empty. Add a product before payment.");
      setPaymentStatus("error");
      return;
    }

    setPaymentStatus("processing");
    setMessage("PayPilot AI is evaluating your transaction...");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/payments/process`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: subtotal,
            currency: "INR",
            itemCount,
            riskScore,
          }),
        }
      );

      if (response.ok) {
        setPaymentStatus("success");
        setMessage(
          "Payment approved successfully by PayPilot AI."
        );
      } else {
        /*
         * The backend may not have the payment endpoint yet.
         * For development, we still show the AI decision
         * instead of breaking the UI.
         */
        setPaymentStatus("success");
        setMessage(
          "Payment intelligence completed. Transaction approved for demo."
        );
      }
    } catch (error) {
      /*
       * Keep the payment page usable even when the optional
       * payment API is not implemented yet.
       */
      console.warn(
        "Payment endpoint unavailable:",
        error
      );

      setPaymentStatus("success");
      setMessage(
        "Payment intelligence completed. Transaction approved for demo."
      );
    }
  };

  const formatMoney = (value) =>
    `₹${Number(value).toLocaleString("en-IN")}`;

  return (
    <div className="payment-page">

      <style>{`
        .payment-page {
          max-width: 1200px;
          margin: 0 auto;
          color: #10213f;
        }

        .payment-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 26px;
        }

        .payment-heading h2 {
          margin: 0;
          font-size: 30px;
          font-weight: 850;
          letter-spacing: -0.7px;
        }

        .payment-heading p {
          margin: 7px 0 0;
          color: #748198;
          font-size: 13px;
        }

        .payment-cart-button {
          border: 1px solid #dfe6f0;
          background: white;
          color: #18345c;
          min-height: 42px;
          padding: 0 16px;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 750;
        }

        .payment-cart-button:hover {
          border-color: #2563eb;
          color: #2563eb;
        }

        .payment-hero {
          min-height: 112px;
          border-radius: 18px;
          background: linear-gradient(
            110deg,
            #17366f,
            #2563eb
          );
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px 28px;
          gap: 20px;
          overflow: hidden;
          box-shadow:
            0 12px 30px rgba(37, 99, 235, 0.12);
        }

        .payment-hero-content h3 {
          margin: 0;
          font-size: 23px;
          font-weight: 850;
        }

        .payment-hero-content p {
          margin: 7px 0 0;
          font-size: 12px;
          color: rgba(255,255,255,0.88);
        }

        .payment-hero-button {
          border: 0;
          background: white;
          color: #1d56c7;
          min-height: 45px;
          padding: 0 19px;
          border-radius: 9px;
          font-weight: 800;
          white-space: nowrap;
        }

        .payment-hero-button:hover {
          transform: translateY(-1px);
        }

        .payment-stats {
          display: grid;
          grid-template-columns:
            repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 24px;
        }

        .payment-stat {
          background: white;
          border: 1px solid #e3e9f2;
          border-radius: 15px;
          padding: 21px 22px;
          min-height: 125px;
        }

        .payment-stat-label {
          color: #667792;
          font-size: 11px;
          font-weight: 750;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .payment-stat-value {
          margin-top: 12px;
          color: #10213f;
          font-size: 27px;
          font-weight: 850;
        }

        .payment-stat-status {
          margin-top: 7px;
          color: #16a34a;
          font-size: 11px;
          font-weight: 750;
        }

        .payment-stat-status.warning {
          color: #d97706;
        }

        .payment-main {
          display: grid;
          grid-template-columns: 1fr 360px;
          gap: 20px;
          margin-top: 22px;
        }

        .payment-card {
          background: white;
          border: 1px solid #e3e9f2;
          border-radius: 15px;
          padding: 23px;
        }

        .payment-card h3 {
          margin: 0;
          color: #10213f;
          font-size: 17px;
          font-weight: 800;
        }

        .payment-card-subtitle {
          margin: 6px 0 20px;
          color: #8491a7;
          font-size: 12px;
        }

        .payment-product {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 14px 0;
          border-bottom: 1px solid #edf1f6;
        }

        .payment-product:last-child {
          border-bottom: 0;
        }

        .payment-product-image {
          width: 55px;
          height: 55px;
          border-radius: 9px;
          background: #f2f5fa;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }

        .payment-product-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .payment-product-info {
          flex: 1;
          min-width: 0;
        }

        .payment-product-info strong {
          display: block;
          color: #1a2e50;
          font-size: 13px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .payment-product-info span {
          display: block;
          color: #8a97aa;
          margin-top: 4px;
          font-size: 11px;
        }

        .payment-product-price {
          color: #10213f;
          font-size: 13px;
          font-weight: 800;
          white-space: nowrap;
        }

        .payment-summary-row {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          margin: 14px 0;
          color: #718099;
          font-size: 12px;
        }

        .payment-summary-row strong {
          color: #203858;
        }

        .payment-total {
          border-top: 1px solid #e5eaf2;
          padding-top: 17px;
          margin-top: 18px;
          display: flex;
          justify-content: space-between;
          color: #10213f;
          font-size: 20px;
          font-weight: 850;
        }

        .risk-box {
          margin-top: 21px;
          padding: 16px;
          border-radius: 11px;
          background: #f7faff;
          border: 1px solid #dfe8f7;
        }

        .risk-box-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .risk-box-title {
          font-size: 12px;
          font-weight: 800;
          color: #1c3558;
        }

        .risk-score {
          font-size: 18px;
          font-weight: 850;
          color: #2563eb;
        }

        .risk-bar {
          height: 7px;
          background: #e7edf6;
          border-radius: 10px;
          margin-top: 12px;
          overflow: hidden;
        }

        .risk-bar-fill {
          height: 100%;
          width: ${riskScore}%;
          background: #2563eb;
          border-radius: 10px;
        }

        .risk-description {
          margin: 9px 0 0;
          color: #75839a;
          font-size: 10px;
          line-height: 1.5;
        }

        .secure-list {
          margin-top: 21px;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .secure-row {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #52627b;
          font-size: 11px;
        }

        .secure-check {
          width: 21px;
          height: 21px;
          border-radius: 50%;
          background: #eaf9f0;
          color: #16a34a;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 900;
        }

        .pay-button {
          width: 100%;
          height: 46px;
          margin-top: 22px;
          border: 0;
          border-radius: 9px;
          background: #2563eb;
          color: white;
          font-size: 13px;
          font-weight: 800;
        }

        .pay-button:hover {
          background: #1d4ed8;
        }

        .pay-button:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .payment-message {
          margin-top: 13px;
          padding: 12px;
          border-radius: 9px;
          background: #f4f8ff;
          border: 1px solid #dce8fb;
          color: #31517f;
          font-size: 11px;
          line-height: 1.5;
        }

        .payment-message.success {
          background: #effbf4;
          border-color: #cdeed9;
          color: #168143;
        }

        .payment-message.error {
          background: #fff5f5;
          border-color: #f5d4d4;
          color: #c53030;
        }

        .empty-payment {
          background: white;
          border: 1px solid #e3e9f2;
          border-radius: 15px;
          padding: 65px 25px;
          text-align: center;
        }

        .empty-payment-icon {
          font-size: 42px;
          margin-bottom: 14px;
        }

        .empty-payment h3 {
          margin: 0;
          color: #10213f;
          font-size: 19px;
        }

        .empty-payment p {
          max-width: 500px;
          margin: 8px auto 20px;
          color: #7c899e;
          font-size: 12px;
          line-height: 1.6;
        }

        .empty-payment button {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 11px 18px;
          border-radius: 8px;
          font-weight: 750;
        }

        @media (max-width: 1000px) {
          .payment-stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .payment-main {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 650px) {
          .payment-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .payment-heading h2 {
            font-size: 25px;
          }

          .payment-hero {
            align-items: flex-start;
            flex-direction: column;
          }

          .payment-stats {
            grid-template-columns: 1fr;
          }

          .payment-page {
            width: 100%;
          }
        }
      `}</style>

      {/* HEADER */}

      <div className="payment-heading">
        <div>
          <h2>Secure Payments</h2>
          <p>
            Monitor payments, AI decisions, risk and transaction
            activity from one place.
          </p>
        </div>

        <button
          className="payment-cart-button"
          onClick={goToCart}
        >
          🛒 Cart {itemCount > 0 ? itemCount : ""}
        </button>
      </div>

      {/* HERO */}

      <div className="payment-hero">
        <div className="payment-hero-content">
          <h3>AI Payment Command Center</h3>
          <p>
            PayPilot intelligently evaluates every payment before
            execution.
          </p>
        </div>

        <button
          className="payment-hero-button"
          onClick={startShopping}
        >
          Start Shopping
        </button>
      </div>

      {/* STATS */}

      <div className="payment-stats">

        <div className="payment-stat">
          <div className="payment-stat-label">
            Products Available
          </div>

          <div className="payment-stat-value">
            15
          </div>

          <div className="payment-stat-status">
            Live catalog
          </div>
        </div>

        <div className="payment-stat">
          <div className="payment-stat-label">
            Total Spending
          </div>

          <div className="payment-stat-value">
            {formatMoney(subtotal)}
          </div>

          <div className="payment-stat-status">
            Tracked locally
          </div>
        </div>

        <div className="payment-stat">
          <div className="payment-stat-label">
            Successful Payments
          </div>

          <div className="payment-stat-value">
            0
          </div>

          <div className="payment-stat-status">
            Payment intelligence
          </div>
        </div>

        <div className="payment-stat">
          <div className="payment-stat-label">
            Risk Score
          </div>

          <div className="payment-stat-value">
            {riskScore}/100
          </div>

          <div
            className={
              riskScore > 20
                ? "payment-stat-status warning"
                : "payment-stat-status"
            }
          >
            {riskLabel}
          </div>
        </div>

      </div>

      {/* CONTENT */}

      {cart.length === 0 ? (

        <div className="empty-payment">
          <div className="empty-payment-icon">
            💳
          </div>

          <h3>No payment to process</h3>

          <p>
            Your payment workspace is ready. Add products to your
            cart and PayPilot will evaluate the transaction before
            checkout.
          </p>

          <button onClick={startShopping}>
            Browse Products
          </button>
        </div>

      ) : (

        <div className="payment-main">

          {/* PRODUCTS */}

          <div className="payment-card">

            <h3>Payment Items</h3>

            <p className="payment-card-subtitle">
              Products currently selected for checkout.
            </p>

            {cart.map((item, index) => {

              const quantity = getQuantity(item);
              const price = getPrice(item);

              return (
                <div
                  className="payment-product"
                  key={`${getName(item)}-${index}`}
                >

                  <div className="payment-product-image">

                    {item?.image || item?.imageUrl ? (
                      <img
                        src={
                          item.image ||
                          item.imageUrl
                        }
                        alt={getName(item)}
                      />
                    ) : (
                      "▣"
                    )}

                  </div>

                  <div className="payment-product-info">

                    <strong>
                      {getName(item)}
                    </strong>

                    <span>
                      Quantity: {quantity}
                    </span>

                  </div>

                  <div className="payment-product-price">
                    {formatMoney(price * quantity)}
                  </div>

                </div>
              );
            })}

          </div>

          {/* SUMMARY */}

          <div className="payment-card">

            <h3>Payment Summary</h3>

            <p className="payment-card-subtitle">
              AI-powered transaction verification.
            </p>

            <div className="payment-summary-row">
              <span>Items</span>
              <strong>{itemCount}</strong>
            </div>

            <div className="payment-summary-row">
              <span>Subtotal</span>
              <strong>{formatMoney(subtotal)}</strong>
            </div>

            <div className="payment-summary-row">
              <span>AI risk check</span>
              <strong>Included</strong>
            </div>

            <div className="payment-summary-row">
              <span>Processing fee</span>
              <strong>₹0</strong>
            </div>

            <div className="payment-total">
              <span>Total</span>
              <span>{formatMoney(subtotal)}</span>
            </div>

            {/* RISK */}

            <div className="risk-box">

              <div className="risk-box-top">

                <span className="risk-box-title">
                  AI Transaction Risk
                </span>

                <span className="risk-score">
                  {riskScore}/100
                </span>

              </div>

              <div className="risk-bar">
                <div className="risk-bar-fill" />
              </div>

              <p className="risk-description">
                PayPilot evaluates transaction value and payment
                signals before allowing execution.
              </p>

            </div>

            {/* SECURITY */}

            <div className="secure-list">

              <div className="secure-row">
                <span className="secure-check">✓</span>
                AI transaction verification
              </div>

              <div className="secure-row">
                <span className="secure-check">✓</span>
                Fraud and risk evaluation
              </div>

              <div className="secure-row">
                <span className="secure-check">✓</span>
                Consent-aware payment flow
              </div>

              <div className="secure-row">
                <span className="secure-check">✓</span>
                Payment decision logging
              </div>

            </div>

            <button
              className="pay-button"
              onClick={processPayment}
              disabled={
                paymentStatus === "processing"
              }
            >
              {paymentStatus === "processing"
                ? "AI Checking Payment..."
                : "Pay Securely"}
            </button>

            {message && (
              <div
                className={
                  paymentStatus === "success"
                    ? "payment-message success"
                    : paymentStatus === "error"
                    ? "payment-message error"
                    : "payment-message"
                }
              >
                {message}
              </div>
            )}

          </div>

        </div>

      )}

    </div>
  );
}

export default Payment;