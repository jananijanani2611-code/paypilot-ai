import React, { useMemo } from "react";

function RiskAnalysis({ onNavigate }) {
  const transactions = useMemo(() => {
    try {
      const saved = localStorage.getItem("paypilot_transactions");

      if (!saved) {
        return [];
      }

      const parsed = JSON.parse(saved);

      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Risk analysis transaction loading error:", error);
      return [];
    }
  }, []);

  const failedPayments = transactions.filter((transaction) => {
    const status = String(transaction?.status || "").toUpperCase();

    return status === "FAILED" || status === "DECLINED";
  }).length;

  const successfulPayments = transactions.filter((transaction) => {
    const status = String(transaction?.status || "").toUpperCase();

    return (
      status === "SUCCESS" ||
      status === "COMPLETED" ||
      status === "PAID"
    );
  }).length;

  const totalTransactions = transactions.length;

  const riskScore =
    failedPayments >= 5
      ? 78
      : failedPayments >= 3
      ? 58
      : failedPayments >= 1
      ? 34
      : 12;

  const riskLevel =
    riskScore < 30
      ? "LOW"
      : riskScore < 60
      ? "MEDIUM"
      : "HIGH";

  const riskMessage =
    riskScore < 30
      ? "Your payment activity currently looks healthy."
      : riskScore < 60
      ? "Some payment patterns need additional attention."
      : "Several payment failures were detected. Additional verification is recommended.";

  const riskFactors = [
    {
      title: "Payment failures",
      value: failedPayments,
      description:
        failedPayments === 0
          ? "No recent failed transactions"
          : "Failed or declined transactions detected",
      status: failedPayments === 0 ? "Healthy" : "Review",
    },
    {
      title: "Successful payments",
      value: successfulPayments,
      description: "Completed payment transactions",
      status: "Normal",
    },
    {
      title: "Transaction activity",
      value: totalTransactions,
      description: "Transactions tracked by PayPilot",
      status: "Monitored",
    },
    {
      title: "AI monitoring",
      value: "ACTIVE",
      description: "Continuous payment risk monitoring",
      status: "Protected",
    },
  ];

  const getStatusClass = (status) => {
    if (status === "Healthy" || status === "Protected") {
      return "risk-status healthy";
    }

    if (status === "Review") {
      return "risk-status review";
    }

    return "risk-status normal";
  };

  return (
    <div className="risk-page">
      <style>{`
        .risk-page {
          max-width: 1200px;
          margin: 0 auto;
        }

        .risk-header {
          margin-bottom: 25px;
        }

        .risk-header h2 {
          margin: 0;
          color: #10213f;
          font-size: 30px;
          font-weight: 850;
        }

        .risk-header p {
          margin: 8px 0 0;
          color: #728099;
          font-size: 13px;
        }

        .risk-hero {
          background: linear-gradient(
            135deg,
            #10213f 0%,
            #174ea6 55%,
            #2563eb 100%
          );
          border-radius: 18px;
          padding: 30px;
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          margin-bottom: 22px;
        }

        .risk-hero-content {
          flex: 1;
        }

        .risk-hero-label {
          display: inline-block;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.4px;
          color: #bfdbfe;
          margin-bottom: 10px;
        }

        .risk-hero h3 {
          margin: 0 0 8px;
          font-size: 24px;
        }

        .risk-hero p {
          margin: 0;
          max-width: 650px;
          color: #dbeafe;
          font-size: 13px;
          line-height: 1.6;
        }

        .risk-score-card {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          border: 10px solid rgba(255,255,255,0.28);
          outline: 2px solid rgba(255,255,255,0.45);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .risk-score-card strong {
          font-size: 40px;
          line-height: 1;
        }

        .risk-score-card span {
          margin-top: 7px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #dbeafe;
        }

        .risk-level {
          margin-top: 7px;
          font-size: 11px;
          font-weight: 800;
        }

        .risk-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 22px;
        }

        .risk-card {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 14px;
          padding: 20px;
          box-shadow: 0 4px 15px rgba(16,33,63,0.035);
        }

        .risk-card-title {
          color: #728099;
          font-size: 11px;
          font-weight: 750;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .risk-card-value {
          margin-top: 12px;
          color: #10213f;
          font-size: 26px;
          font-weight: 850;
        }

        .risk-card-description {
          margin-top: 8px;
          color: #8a97ab;
          font-size: 11px;
          line-height: 1.5;
          min-height: 32px;
        }

        .risk-status {
          display: inline-flex;
          margin-top: 12px;
          padding: 5px 9px;
          border-radius: 20px;
          font-size: 9px;
          font-weight: 800;
        }

        .risk-status.healthy {
          background: #dcfce7;
          color: #15803d;
        }

        .risk-status.review {
          background: #fef3c7;
          color: #b45309;
        }

        .risk-status.normal {
          background: #eaf2ff;
          color: #2563eb;
        }

        .risk-panel {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 15px;
          padding: 22px;
          margin-bottom: 20px;
        }

        .risk-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .risk-panel-header h3 {
          margin: 0;
          color: #10213f;
          font-size: 17px;
        }

        .risk-panel-header span {
          color: #8491a7;
          font-size: 10px;
          font-weight: 750;
        }

        .risk-meter {
          height: 14px;
          background: #edf1f7;
          border-radius: 20px;
          overflow: hidden;
        }

        .risk-meter-fill {
          height: 100%;
          width: ${riskScore}%;
          background: #2563eb;
          border-radius: 20px;
          transition: width 0.4s ease;
        }

        .risk-meter-labels {
          display: flex;
          justify-content: space-between;
          margin-top: 8px;
          color: #8995a9;
          font-size: 10px;
        }

        .risk-explanation {
          margin-top: 20px;
          padding: 16px;
          background: #f7f9fc;
          border-radius: 11px;
        }

        .risk-explanation strong {
          display: block;
          color: #253d62;
          font-size: 13px;
          margin-bottom: 6px;
        }

        .risk-explanation p {
          margin: 0;
          color: #718097;
          font-size: 12px;
          line-height: 1.6;
        }

        .risk-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }

        .risk-button {
          min-height: 42px;
          padding: 0 17px;
          border-radius: 9px;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
        }

        .risk-button.primary {
          border: 0;
          background: #2563eb;
          color: white;
        }

        .risk-button.secondary {
          border: 1px solid #dfe6f0;
          background: white;
          color: #30486c;
        }

        .no-data {
          text-align: center;
          padding: 20px;
          color: #8793a7;
          font-size: 12px;
        }

        @media (max-width: 1000px) {
          .risk-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .risk-hero {
            flex-direction: column;
            align-items: flex-start;
          }

          .risk-score-card {
            align-self: center;
          }

          .risk-grid {
            grid-template-columns: 1fr;
          }

          .risk-actions {
            flex-direction: column;
          }

          .risk-button {
            width: 100%;
          }
        }
      `}</style>

      <div className="risk-header">
        <h2>Risk Analysis</h2>
        <p>
          Understand how PayPilot evaluates payment activity and
          transaction risk.
        </p>
      </div>

      <div className="risk-hero">
        <div className="risk-hero-content">
          <span className="risk-hero-label">
            PAYPILOT AI RISK ENGINE
          </span>

          <h3>{riskLevel} risk environment</h3>

          <p>{riskMessage}</p>
        </div>

        <div className="risk-score-card">
          <strong>{riskScore}</strong>
          <span>RISK SCORE</span>
          <div className="risk-level">{riskLevel}</div>
        </div>
      </div>

      <div className="risk-grid">
        {riskFactors.map((factor) => (
          <div className="risk-card" key={factor.title}>
            <div className="risk-card-title">
              {factor.title}
            </div>

            <div className="risk-card-value">
              {factor.value}
            </div>

            <div className="risk-card-description">
              {factor.description}
            </div>

            <div className={getStatusClass(factor.status)}>
              {factor.status}
            </div>
          </div>
        ))}
      </div>

      <div className="risk-panel">
        <div className="risk-panel-header">
          <h3>AI Risk Score</h3>
          <span>0 — 100</span>
        </div>

        <div className="risk-meter">
          <div className="risk-meter-fill" />
        </div>

        <div className="risk-meter-labels">
          <span>LOW RISK</span>
          <span>MEDIUM</span>
          <span>HIGH RISK</span>
        </div>

        <div className="risk-explanation">
          <strong>How PayPilot evaluates risk</strong>

          <p>
            The risk layer considers payment failures, transaction
            activity and available payment history before a payment
            is processed. A higher score means the transaction may
            require additional verification.
          </p>
        </div>

        <div className="risk-actions">
          <button
            className="risk-button primary"
            onClick={() => onNavigate("products")}
          >
            Continue Shopping
          </button>

          <button
            className="risk-button secondary"
            onClick={() => onNavigate("payments")}
          >
            View Payments
          </button>
        </div>
      </div>

      <div className="risk-panel">
        <div className="risk-panel-header">
          <h3>Risk Monitoring</h3>
          <span>LIVE ACTIVITY</span>
        </div>

        {transactions.length === 0 ? (
          <div className="no-data">
            No transactions available yet. Complete a payment to
            generate risk activity.
          </div>
        ) : (
          transactions.slice(0, 5).map((transaction, index) => {
            const status = String(
              transaction?.status || "UNKNOWN"
            ).toUpperCase();

            return (
              <div
                key={transaction?.id || index}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 15,
                  padding: "13px 0",
                  borderBottom: "1px solid #edf0f5",
                }}
              >
                <div>
                  <strong
                    style={{
                      display: "block",
                      color: "#253d62",
                      fontSize: 12,
                    }}
                  >
                    {transaction?.productName ||
                      transaction?.description ||
                      "Payment"}
                  </strong>

                  <span
                    style={{
                      display: "block",
                      marginTop: 4,
                      color: "#8a97ab",
                      fontSize: 10,
                    }}
                  >
                    {transaction?.createdAt ||
                      transaction?.date ||
                      "Recently"}
                  </span>
                </div>

                <strong
                  style={{
                    color:
                      status === "FAILED"
                        ? "#dc2626"
                        : "#15803d",
                    fontSize: 11,
                  }}
                >
                  {status}
                </strong>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default RiskAnalysis;