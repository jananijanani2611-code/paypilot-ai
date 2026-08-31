import React, { useState } from "react";
import PaymentOptions from "./PaymentOptions";
import ConsentDialog from "./ConsentDialog";
import PaymentStatus from "./PaymentStatus";

function Checkout({
  cart = [],
  onComplete,
}) {
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [consentOpen, setConsentOpen] = useState(false);
  const [status, setStatus] = useState("IDLE");

  const getPrice = (item) =>
    Number(
      item?.price ??
        item?.productPrice ??
        item?.amount ??
        0
    );

  const total = cart.reduce(
    (sum, item) =>
      sum +
      getPrice(item) *
        Number(item?.quantity || 1),
    0
  );

  const startPayment = () => {
    if (!cart.length) return;
    setConsentOpen(true);
  };

  const approvePayment = () => {
    setConsentOpen(false);
    setStatus("PROCESSING");

    setTimeout(() => {
      setStatus("SUCCESS");

      const transaction = {
        id: `PP-${Date.now()}`,
        amount: total,
        method: paymentMethod,
        status: "SUCCESS",
        createdAt: new Date().toLocaleString(),
        productName:
          cart.length === 1
            ? cart[0]?.name || cart[0]?.productName
            : `${cart.length} products`,
      };

      const previous = JSON.parse(
        localStorage.getItem(
          "paypilot_transactions"
        ) || "[]"
      );

      localStorage.setItem(
        "paypilot_transactions",
        JSON.stringify([
          transaction,
          ...(Array.isArray(previous) ? previous : []),
        ])
      );

      if (onComplete) {
        onComplete(transaction);
      }
    }, 1200);
  };

  if (status === "SUCCESS") {
    return (
      <PaymentStatus
        status="SUCCESS"
        amount={total}
        message={`Payment completed successfully using ${paymentMethod}.`}
      />
    );
  }

  return (
    <div className="checkout-component">
      <style>{`
        .checkout-component {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 15px;
          padding: 24px;
        }

        .checkout-component h2 {
          margin: 0 0 5px;
          color: #10213f;
        }

        .checkout-component > p {
          color: #8290a7;
          font-size: 12px;
        }

        .checkout-section {
          margin-top: 23px;
        }

        .checkout-section h3 {
          color: #253d62;
          font-size: 14px;
          margin-bottom: 12px;
        }

        .checkout-total {
          border-top: 1px solid #e5eaf2;
          margin-top: 22px;
          padding-top: 17px;
          display: flex;
          justify-content: space-between;
          color: #10213f;
          font-size: 19px;
          font-weight: 850;
        }

        .checkout-pay {
          width: 100%;
          height: 45px;
          border: 0;
          background: #2563eb;
          color: white;
          border-radius: 9px;
          margin-top: 20px;
          font-weight: 800;
        }

        .processing {
          text-align: center;
          padding: 25px;
          color: #2563eb;
          font-weight: 750;
        }
      `}</style>

      <h2>Secure Checkout</h2>

      <p>
        PayPilot will evaluate your transaction before payment.
      </p>

      <div className="checkout-section">
        <h3>Payment Method</h3>

        <PaymentOptions
          selected={paymentMethod}
          onChange={setPaymentMethod}
        />
      </div>

      <div className="checkout-total">
        <span>Total</span>
        <span>
          ₹{total.toLocaleString("en-IN")}
        </span>
      </div>

      {status === "PROCESSING" ? (
        <div className="processing">
          PayPilot is processing your payment...
        </div>
      ) : (
        <button
          className="checkout-pay"
          onClick={startPayment}
        >
          Review & Pay
        </button>
      )}

      <ConsentDialog
        open={consentOpen}
        amount={total}
        onApprove={approvePayment}
        onCancel={() => setConsentOpen(false)}
      />
    </div>
  );
}

export default Checkout;