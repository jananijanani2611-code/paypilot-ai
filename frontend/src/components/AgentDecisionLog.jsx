import React from "react";

function AgentDecisionLog({ decisions = [] }) {
  const fallback = [
    {
      agent: "Risk Agent",
      decision: "Payment risk evaluated",
      status: "APPROVED",
    },
    {
      agent: "Payment Agent",
      decision: "Payment route selected",
      status: "READY",
    },
    {
      agent: "Consent Agent",
      decision: "User consent required",
      status: "WAITING",
    },
  ];

  const data = decisions.length ? decisions : fallback;

  return (
    <div className="agent-log">
      <style>{`
        .agent-log {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 15px;
          padding: 20px;
        }

        .agent-log h3 {
          margin: 0 0 18px;
          color: #10213f;
          font-size: 17px;
        }

        .agent-log-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 13px 0;
          border-bottom: 1px solid #edf0f5;
        }

        .agent-log-row:last-child {
          border-bottom: 0;
        }

        .agent-name {
          color: #2563eb;
          font-size: 10px;
          font-weight: 850;
          text-transform: uppercase;
        }

        .agent-decision {
          color: #53647e;
          font-size: 12px;
          margin-top: 4px;
        }

        .agent-status {
          padding: 5px 9px;
          background: #eff6ff;
          color: #2563eb;
          border-radius: 15px;
          font-size: 9px;
          font-weight: 850;
        }
      `}</style>

      <h3>AI Agent Decision Log</h3>

      {data.map((item, index) => (
        <div className="agent-log-row" key={index}>
          <div>
            <div className="agent-name">
              {item.agent || "AI Agent"}
            </div>

            <div className="agent-decision">
              {item.decision || item.action || "Decision recorded"}
            </div>
          </div>

          <div className="agent-status">
            {item.status || "RECORDED"}
          </div>
        </div>
      ))}
    </div>
  );
}

export default AgentDecisionLog;