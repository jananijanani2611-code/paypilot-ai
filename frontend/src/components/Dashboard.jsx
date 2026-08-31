import React, { useEffect, useState } from "react";

const API_BASE_URL = "http://localhost:8080";

function Dashboard({ onNavigate, initialSection = "overview" }) {
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [backendOnline, setBackendOnline] = useState(false);

  useEffect(() => {
    loadDashboard();
  }, []);

  useEffect(() => {
    checkBackend();
  }, []);

  const checkBackend = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`);
      setBackendOnline(response.ok);
    } catch {
      setBackendOnline(false);
    }
  };

  const loadDashboard = async () => {
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/products`);

      if (response.ok) {
        const data = await response.json();
        setProducts(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Dashboard loading error:", error);
    } finally {
      setLoading(false);
    }

    const savedTransactions = localStorage.getItem(
      "paypilot_transactions"
    );

    if (savedTransactions) {
      try {
        const parsed = JSON.parse(savedTransactions);
        setTransactions(Array.isArray(parsed) ? parsed : []);
      } catch {
        setTransactions([]);
      }
    }
  };

  const totalProducts = products.length;

  const totalSpent = transactions.reduce(
    (sum, transaction) =>
      sum + Number(transaction?.amount || 0),
    0
  );

  const successfulPayments = transactions.filter(
    (transaction) =>
      transaction?.status === "SUCCESS" ||
      transaction?.status === "COMPLETED" ||
      transaction?.status === "success"
  ).length;

  const failedPayments = transactions.filter(
    (transaction) =>
      transaction?.status === "FAILED" ||
      transaction?.status === "failed"
  ).length;

  const riskScore =
    failedPayments > 3
      ? 72
      : failedPayments > 0
      ? 38
      : 12;

  const sectionTitle = {
    overview: "Payment Command Center",
    risk: "Risk Analysis",
    payments: "Secure Payments",
    history: "Payment History",
    agents: "AI Agent Activity",
  };

  return (
    <div className="dashboard-page">
      <style>{`
        .dashboard-page {
          max-width: 1400px;
          margin: 0 auto;
        }

        .dashboard-heading {
          margin-bottom: 28px;
        }

        .dashboard-heading h2 {
          margin: 0;
          font-size: 30px;
          color: #10213f;
          font-weight: 800;
        }

        .dashboard-heading p {
          margin: 8px 0 0;
          color: #687892;
          font-size: 14px;
        }

        .dashboard-banner {
          background: linear-gradient(135deg, #102a56, #2563eb);
          color: white;
          border-radius: 18px;
          padding: 28px;
          margin-bottom: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }

        .dashboard-banner h3 {
          margin: 0 0 8px;
          font-size: 22px;
        }

        .dashboard-banner p {
          margin: 0;
          color: #dbeafe;
          font-size: 13px;
        }

        .banner-button {
          border: 0;
          background: white;
          color: #1554c7;
          padding: 12px 18px;
          border-radius: 9px;
          font-weight: 750;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 24px;
        }

        .stat-card {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 15px;
          padding: 21px;
          box-shadow: 0 4px 16px rgba(16,33,63,0.04);
        }

        .stat-label {
          color: #728099;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .stat-value {
          font-size: 27px;
          color: #10213f;
          font-weight: 850;
        }

        .stat-footer {
          margin-top: 8px;
          color: #22a35a;
          font-size: 11px;
          font-weight: 650;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 20px;
        }

        .panel {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 15px;
          padding: 22px;
        }

        .panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .panel-header h3 {
          margin: 0;
          color: #10213f;
          font-size: 17px;
        }

        .panel-header span {
          color: #8290a7;
          font-size: 11px;
        }

        .risk-box {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .risk-circle {
          width: 105px;
          height: 105px;
          border-radius: 50%;
          border: 9px solid #22c55e;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .risk-circle strong {
          font-size: 28px;
          color: #10213f;
        }

        .risk-circle span {
          font-size: 10px;
          color: #728099;
        }

        .risk-text h4 {
          margin: 0 0 7px;
          color: #10213f;
        }

        .risk-text p {
          margin: 0;
          color: #728099;
          font-size: 12px;
          line-height: 1.6;
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .activity {
          padding: 13px;
          border: 1px solid #edf0f5;
          border-radius: 10px;
          display: flex;
          justify-content: space-between;
          gap: 12px;
        }

        .activity strong {
          display: block;
          color: #253d62;
          font-size: 12px;
        }

        .activity span {
          display: block;
          color: #8a97ab;
          font-size: 10px;
          margin-top: 4px;
        }

        .activity-status {
          color: #22a35a;
          font-size: 10px;
          font-weight: 800;
        }

        .empty-state {
          color: #8a97ab;
          text-align: center;
          padding: 25px 10px;
          font-size: 13px;
        }

        @media(max-width: 1000px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width: 600px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }

          .dashboard-banner {
            flex-direction: column;
            align-items: flex-start;
          }

          .risk-box {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="dashboard-heading">
        <h2>{sectionTitle[initialSection] || sectionTitle.overview}</h2>
        <p>
          Monitor payments, AI decisions, risk and transaction activity
          from one place.
        </p>
      </div>

      <div className="dashboard-banner">
        <div>
          <h3>AI Payment Command Center</h3>
          <p>
            PayPilot intelligently evaluates every payment before
            execution.
          </p>
        </div>

        <button
          className="banner-button"
          onClick={() => onNavigate("products")}
        >
          Start Shopping
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">PRODUCTS AVAILABLE</div>
          <div className="stat-value">
            {loading ? "..." : totalProducts}
          </div>
          <div className="stat-footer">Live catalog</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">TOTAL SPENDING</div>
          <div className="stat-value">
            ₹{totalSpent.toLocaleString("en-IN")}
          </div>
          <div className="stat-footer">Tracked locally</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">SUCCESSFUL PAYMENTS</div>
          <div className="stat-value">{successfulPayments}</div>
          <div className="stat-footer">Payment intelligence</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">RISK SCORE</div>
          <div className="stat-value">{riskScore}/100</div>
          <div className="stat-footer">
            {riskScore < 30 ? "Low risk" : "Review recommended"}
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <div className="panel-header">
            <h3>AI Risk Intelligence</h3>
            <span>REAL TIME</span>
          </div>

          <div className="risk-box">
            <div className="risk-circle">
              <strong>{riskScore}</strong>
              <span>RISK</span>
            </div>

            <div className="risk-text">
              <h4>
                {riskScore < 30
                  ? "Payment environment looks healthy"
                  : "Additional verification recommended"}
              </h4>

              <p>
                PayPilot evaluates transaction activity,
                payment history and failure patterns before
                approving a transaction.
              </p>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>System Status</h3>
            <span>LIVE</span>
          </div>

          <div className="activity-list">
            <div className="activity">
              <div>
                <strong>Spring Boot Backend</strong>
                <span>API connection</span>
              </div>

              <div className="activity-status">
                {backendOnline ? "ONLINE" : "OFFLINE"}
              </div>
            </div>

            <div className="activity">
              <div>
                <strong>AI Decision Engine</strong>
                <span>Payment orchestration</span>
              </div>

              <div className="activity-status">
                READY
              </div>
            </div>

            <div className="activity">
              <div>
                <strong>Risk Monitor</strong>
                <span>Fraud detection layer</span>
              </div>

              <div className="activity-status">
                ACTIVE
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="panel" style={{ marginTop: 20 }}>
        <div className="panel-header">
          <h3>Recent Payment Activity</h3>
          <span>{transactions.length} TRANSACTIONS</span>
        </div>

        {transactions.length === 0 ? (
          <div className="empty-state">
            No payment activity yet. Complete a checkout to see
            transactions here.
          </div>
        ) : (
          <div className="activity-list">
            {transactions.slice(0, 5).map((transaction, index) => (
              <div className="activity" key={transaction.id || index}>
                <div>
                  <strong>
                    {transaction.productName ||
                      transaction.description ||
                      "Payment"}
                  </strong>

                  <span>
                    {transaction.createdAt ||
                      transaction.date ||
                      "Recently"}
                  </span>
                </div>

                <div className="activity-status">
                  ₹{Number(transaction.amount || 0).toLocaleString("en-IN")}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;