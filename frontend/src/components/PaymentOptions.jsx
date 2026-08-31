import React from "react";

function PaymentOptions({
  selected,
  onChange,
}) {
  const options = [
    {
      id: "UPI",
      title: "UPI",
      description: "Fast bank-to-bank payment",
    },
    {
      id: "CARD",
      title: "Card",
      description: "Credit or debit card",
    },
    {
      id: "NET_BANKING",
      title: "Net Banking",
      description: "Pay directly from your bank",
    },
  ];

  return (
    <div className="payment-options">
      <style>{`
        .payment-options {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .payment-option {
          border: 1px solid #dfe6f0;
          border-radius: 10px;
          padding: 14px;
          background: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .payment-option.selected {
          border-color: #2563eb;
          background: #f5f9ff;
        }

        .payment-option input {
          accent-color: #2563eb;
        }

        .payment-option strong {
          display: block;
          color: #253d62;
          font-size: 12px;
        }

        .payment-option span {
          display: block;
          color: #8290a7;
          font-size: 10px;
          margin-top: 3px;
        }
      `}</style>

      {options.map((option) => (
        <label
          key={option.id}
          className={
            selected === option.id
              ? "payment-option selected"
              : "payment-option"
          }
        >
          <input
            type="radio"
            name="payment-method"
            value={option.id}
            checked={selected === option.id}
            onChange={() => onChange(option.id)}
          />

          <div>
            <strong>{option.title}</strong>
            <span>{option.description}</span>
          </div>
        </label>
      ))}
    </div>
  );
}

export default PaymentOptions;