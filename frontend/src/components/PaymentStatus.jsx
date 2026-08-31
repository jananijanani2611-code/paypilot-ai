import React from "react";

function PaymentStatus({
  status = "PENDING",
  message,
  amount,
  onContinue,
}) {
  const normalized = String(status).toUpperCase();

  const success =
    normalized === "SUCCESS" ||
    normalized === "COMPLETED";

  const failed =
    normalized === "FAILED" ||
    normalized === "ERROR";

  return (
    <div className="payment-status">
      <style>{`
        .payment-status {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 16px;
          padding: 35px;
          text-align: center;
          max-width: 500px;
          margin: auto;
        }

        .payment-status-icon {
          width: 65px;
          height: 65px;
          border-radius: 50%;
          background: #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 17px;
          font-size: 25px;
        }

        .payment-status h3 {
          margin: 0;
          color: #10213f;
          font-size: 21px;
        }

        .payment-status p {
          color: #748198;
          font-size: 13px;
          line-height: 1.6;
        }

        .payment-status-amount {
          color: #10213f;
          font-size: 24px;
          font-weight: 850;
          margin: 18px 0;
        }

        .payment-status button {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 11px 20px;
          border-radius: 8px;
          font-weight: 750;
        }
      `}</style>

      <div className="payment-status-icon">
        {success ? "✓" : failed ? "!" : "•"}
      </div>

      <h3>
        {success
          ? "Payment Successful"
          : failed
          ? "Payment Failed"
          : "Payment Processing"}
      </h3>

      {amount !== undefined && (
        <div className="payment-status-amount">
          ₹{Number(amount).toLocaleString("en-IN")}
        </div>
      )}

      <p>
        {message ||
          (success
            ? "Your payment has been successfully processed."
            : failed
            ? "The payment could not be completed."
            : "PayPilot is evaluating and processing your payment.")}
      </p>

      {onContinue && (
        <button onClick={onContinue}>
          Continue
        </button>
      )}
    </div>
  );
}

export default PaymentStatus;