import React, { useState } from "react";

function ConsentDialog({
  open,
  amount = 0,
  onApprove,
  onCancel,
}) {
  const [consent, setConsent] = useState(false);

  if (!open) return null;

  return (
    <div className="consent-overlay">
      <style>{`
        .consent-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15,23,42,.55);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 5000;
          padding: 20px;
        }

        .consent-dialog {
          width: 100%;
          max-width: 470px;
          background: white;
          border-radius: 17px;
          padding: 25px;
          box-shadow: 0 25px 70px rgba(0,0,0,.2);
        }

        .consent-dialog h3 {
          margin: 0 0 8px;
          color: #10213f;
        }

        .consent-dialog p {
          color: #718097;
          font-size: 12px;
          line-height: 1.6;
        }

        .consent-amount {
          background: #f4f7fb;
          border-radius: 10px;
          padding: 17px;
          margin: 17px 0;
          color: #10213f;
          font-size: 24px;
          font-weight: 850;
        }

        .consent-check {
          display: flex;
          gap: 9px;
          align-items: flex-start;
          color: #53647e;
          font-size: 12px;
          line-height: 1.5;
        }

        .consent-actions {
          display: flex;
          gap: 10px;
          margin-top: 22px;
        }

        .consent-actions button {
          flex: 1;
          height: 42px;
          border-radius: 8px;
          font-weight: 750;
        }

        .consent-cancel {
          background: white;
          border: 1px solid #dfe6f0;
          color: #53647e;
        }

        .consent-approve {
          background: #2563eb;
          border: 0;
          color: white;
        }

        .consent-approve:disabled {
          opacity: .5;
          cursor: not-allowed;
        }
      `}</style>

      <div className="consent-dialog">
        <h3>Confirm Payment Consent</h3>

        <p>
          PayPilot is ready to authorize the payment below.
          Review the amount before continuing.
        </p>

        <div className="consent-amount">
          ₹{Number(amount).toLocaleString("en-IN")}
        </div>

        <label className="consent-check">
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) =>
              setConsent(event.target.checked)
            }
          />

          <span>
            I understand and authorize PayPilot to continue
            with this payment.
          </span>
        </label>

        <div className="consent-actions">
          <button
            className="consent-cancel"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="consent-approve"
            disabled={!consent}
            onClick={onApprove}
          >
            Approve Payment
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConsentDialog;