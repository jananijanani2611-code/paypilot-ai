import React from "react";

function OrderStatus({
  status = "PROCESSING",
  orderId,
}) {
  const normalized = String(status).toUpperCase();

  return (
    <div className="order-status">
      <style>{`
        .order-status {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 14px;
          padding: 20px;
        }

        .order-status h3 {
          margin: 0;
          color: #10213f;
          font-size: 16px;
        }

        .order-id {
          color: #8290a7;
          font-size: 10px;
          margin-top: 5px;
        }

        .order-progress {
          display: flex;
          gap: 7px;
          margin-top: 20px;
        }

        .order-step {
          flex: 1;
          height: 5px;
          background: #dbe2ec;
          border-radius: 5px;
        }

        .order-step.done {
          background: #2563eb;
        }

        .order-status-label {
          margin-top: 10px;
          color: #2563eb;
          font-size: 11px;
          font-weight: 800;
        }
      `}</style>

      <h3>Order Status</h3>

      {orderId && (
        <div className="order-id">
          Order #{orderId}
        </div>
      )}

      <div className="order-progress">
        <div className="order-step done" />
        <div
          className={
            normalized !== "PENDING"
              ? "order-step done"
              : "order-step"
          }
        />
        <div
          className={
            normalized === "DELIVERED" ||
            normalized === "COMPLETED"
              ? "order-step done"
              : "order-step"
          }
        />
      </div>

      <div className="order-status-label">
        {normalized}
      </div>
    </div>
  );
}

export default OrderStatus;