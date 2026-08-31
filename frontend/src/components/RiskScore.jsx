import { useState } from "react";

const API_BASE_URL = "http://localhost:8080";

function RiskScore() {
    const [amount, setAmount] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function assessRisk() {
        const value = Number(amount);

        if (!amount || value <= 0) {
            setError("Please enter a valid transaction amount.");
            setResult(null);
            return;
        }

        try {
            setLoading(true);
            setError("");
            setResult(null);

            const response = await fetch(
                `${API_BASE_URL}/api/risk/assess?amount=${value}`
            );

            if (!response.ok) {
                throw new Error(
                    `Risk assessment failed (${response.status})`
                );
            }

            const data = await response.json();

            setResult(data);
        } catch (err) {
            console.error("Risk assessment error:", err);
            setError(
                err.message ||
                "Unable to connect to the risk assessment service."
            );
        } finally {
            setLoading(false);
        }
    }

    function getRiskLevel() {
        if (!result) return "NOT ASSESSED";

        return (
            result.riskLevel ||
            result.risk ||
            result.level ||
            "ASSESSED"
        );
    }

    function getRiskScore() {
        if (!result) return "—";

        return (
            result.riskScore ??
            result.score ??
            result.risk_score ??
            "—"
        );
    }

    function getMessage() {
        if (!result) return "";

        return (
            result.message ||
            result.reason ||
            result.description ||
            "Risk assessment completed."
        );
    }

    const riskLevel = getRiskLevel();

    return (
        <div className="risk-page">

            <div className="risk-header">
                <div>
                    <div className="eyebrow">
                        PAYPILOT AI
                    </div>

                    <h1>Risk Score</h1>

                    <p>
                        Evaluate transaction risk before processing
                        a payment.
                    </p>
                </div>

                <div className="risk-status">
                    <span
                        className={
                            result
                                ? "status-dot online"
                                : "status-dot"
                        }
                    />

                    {result
                        ? "Risk Assessed"
                        : "Ready for Assessment"}
                </div>
            </div>

            <div className="risk-grid">

                {/* INPUT CARD */}
                <div className="risk-card">

                    <div className="card-title">
                        Transaction Risk Check
                    </div>

                    <p className="card-description">
                        Enter the amount you want PayPilot to
                        evaluate.
                    </p>

                    <label>
                        Transaction Amount
                    </label>

                    <div className="amount-input">

                        <span>₹</span>

                        <input
                            type="number"
                            min="1"
                            placeholder="Enter amount"
                            value={amount}
                            onChange={(event) =>
                                setAmount(event.target.value)
                            }
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    assessRisk();
                                }
                            }}
                        />

                    </div>

                    <button
                        className="primary-button"
                        onClick={assessRisk}
                        disabled={loading}
                    >
                        {loading
                            ? "Analyzing..."
                            : "Assess Risk"}
                    </button>

                    {error && (
                        <div className="error-box">
                            {error}
                        </div>
                    )}

                </div>


                {/* RESULT CARD */}
                <div className="risk-card result-card">

                    <div className="card-title">
                        AI Risk Assessment
                    </div>

                    {!result && !loading && (
                        <div className="empty-result">

                            <div className="empty-icon">
                                🛡️
                            </div>

                            <h3>
                                No Assessment Yet
                            </h3>

                            <p>
                                Enter a transaction amount and
                                run the Risk Score.
                            </p>

                        </div>
                    )}

                    {loading && (
                        <div className="empty-result">

                            <div className="loader">
                                ◌
                            </div>

                            <h3>
                                Analyzing Transaction
                            </h3>

                            <p>
                                PayPilot is evaluating the
                                transaction risk.
                            </p>

                        </div>
                    )}

                    {result && !loading && (
                        <div className="assessment-result">

                            <div className="score-circle">
                                <strong>
                                    {getRiskScore()}
                                </strong>

                                <span>
                                    SCORE
                                </span>
                            </div>

                            <div
                                className={`risk-level ${String(
                                    riskLevel
                                )
                                    .toLowerCase()
                                    .replace(/\s+/g, "-")}`}
                            >
                                {riskLevel}
                            </div>

                            <div className="result-details">

                                <div className="detail-row">
                                    <span>
                                        Transaction Amount
                                    </span>

                                    <strong>
                                        ₹
                                        {Number(
                                            amount
                                        ).toLocaleString(
                                            "en-IN"
                                        )}
                                    </strong>
                                </div>

                                <div className="detail-row">
                                    <span>
                                        Risk Score
                                    </span>

                                    <strong>
                                        {getRiskScore()}
                                    </strong>
                                </div>

                                <div className="detail-row">
                                    <span>
                                        Decision
                                    </span>

                                    <strong>
                                        {riskLevel}
                                    </strong>
                                </div>

                            </div>

                            <div className="risk-message">
                                {getMessage()}
                            </div>

                        </div>
                    )}

                </div>

            </div>


            {/* HOW IT WORKS */}
            <div className="how-card">

                <div className="card-title">
                    How PayPilot Risk Scoring Works
                </div>

                <div className="steps">

                    <div className="step">
                        <span>01</span>

                        <div>
                            <strong>
                                Enter Amount
                            </strong>

                            <p>
                                Specify the transaction value.
                            </p>
                        </div>
                    </div>

                    <div className="step">
                        <span>02</span>

                        <div>
                            <strong>
                                AI Risk Check
                            </strong>

                            <p>
                                PayPilot evaluates the transaction.
                            </p>
                        </div>
                    </div>

                    <div className="step">
                        <span>03</span>

                        <div>
                            <strong>
                                Get Risk Score
                            </strong>

                            <p>
                                Review the calculated risk level.
                            </p>
                        </div>
                    </div>

                    <div className="step">
                        <span>04</span>

                        <div>
                            <strong>
                                Make Payment
                            </strong>

                            <p>
                                Continue when the transaction is
                                ready.
                            </p>
                        </div>
                    </div>

                </div>

            </div>


            <style>{`

                .risk-page {
                    width: 100%;
                    max-width: 1400px;
                    margin: 0 auto;
                    padding: 32px;
                    box-sizing: border-box;
                    color: #10213f;
                }

                .risk-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    gap: 24px;
                    margin-bottom: 28px;
                }

                .eyebrow {
                    font-size: 12px;
                    font-weight: 800;
                    letter-spacing: 1.5px;
                    color: #2563eb;
                    margin-bottom: 8px;
                }

                .risk-header h1 {
                    margin: 0;
                    font-size: 34px;
                    line-height: 1.15;
                    font-weight: 800;
                }

                .risk-header p {
                    margin: 10px 0 0;
                    color: #6b7f9f;
                    font-size: 15px;
                }

                .risk-status {
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    padding: 11px 16px;
                    border: 1px solid #dce5f2;
                    background: #ffffff;
                    border-radius: 12px;
                    font-size: 13px;
                    font-weight: 700;
                    white-space: nowrap;
                }

                .status-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #94a3b8;
                }

                .status-dot.online {
                    background: #16a34a;
                }

                .risk-grid {
                    display: grid;
                    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
                    gap: 22px;
                }

                .risk-card,
                .how-card {
                    background: #ffffff;
                    border: 1px solid #dfe7f2;
                    border-radius: 16px;
                    box-shadow: 0 8px 25px rgba(15, 35, 70, 0.04);
                }

                .risk-card {
                    padding: 26px;
                    min-width: 0;
                    box-sizing: border-box;
                }

                .card-title {
                    font-size: 18px;
                    font-weight: 800;
                    color: #10213f;
                }

                .card-description {
                    margin: 8px 0 24px;
                    color: #7183a1;
                    font-size: 14px;
                }

                label {
                    display: block;
                    margin-bottom: 9px;
                    font-size: 13px;
                    font-weight: 700;
                }

                .amount-input {
                    height: 54px;
                    display: flex;
                    align-items: center;
                    border: 1px solid #d6e0ee;
                    border-radius: 11px;
                    background: #ffffff;
                    overflow: hidden;
                    box-sizing: border-box;
                }

                .amount-input span {
                    padding-left: 16px;
                    font-size: 18px;
                    font-weight: 700;
                    color: #526886;
                }

                .amount-input input {
                    flex: 1;
                    width: 100%;
                    height: 100%;
                    border: 0;
                    outline: none;
                    padding: 0 14px;
                    font-size: 16px;
                    color: #10213f;
                    background: transparent;
                    box-sizing: border-box;
                }

                .primary-button {
                    width: 100%;
                    height: 50px;
                    margin-top: 18px;
                    border: 0;
                    border-radius: 10px;
                    background: #2563eb;
                    color: white;
                    font-size: 14px;
                    font-weight: 800;
                    cursor: pointer;
                    transition: 0.2s;
                }

                .primary-button:hover {
                    background: #1d4ed8;
                }

                .primary-button:disabled {
                    opacity: 0.65;
                    cursor: wait;
                }

                .error-box {
                    margin-top: 15px;
                    padding: 12px 14px;
                    border-radius: 9px;
                    background: #fff1f2;
                    color: #be123c;
                    font-size: 13px;
                    font-weight: 600;
                }

                .result-card {
                    min-height: 320px;
                }

                .empty-result {
                    min-height: 245px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: column;
                    text-align: center;
                    color: #7890b2;
                }

                .empty-icon {
                    font-size: 40px;
                    margin-bottom: 10px;
                }

                .empty-result h3 {
                    margin: 4px 0;
                    color: #263b5c;
                    font-size: 17px;
                }

                .empty-result p {
                    margin: 6px 0;
                    font-size: 13px;
                }

                .loader {
                    font-size: 42px;
                    animation: spin 1s linear infinite;
                    color: #2563eb;
                }

                @keyframes spin {
                    from {
                        transform: rotate(0deg);
                    }

                    to {
                        transform: rotate(360deg);
                    }
                }

                .assessment-result {
                    padding-top: 22px;
                }

                .score-circle {
                    width: 105px;
                    height: 105px;
                    margin: 0 auto 15px;
                    border-radius: 50%;
                    border: 7px solid #dbeafe;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    box-sizing: border-box;
                }

                .score-circle strong {
                    font-size: 27px;
                    line-height: 1;
                }

                .score-circle span {
                    margin-top: 5px;
                    font-size: 8px;
                    font-weight: 800;
                    letter-spacing: 1px;
                    color: #7b8ca7;
                }

                .risk-level {
                    width: fit-content;
                    margin: 0 auto 20px;
                    padding: 7px 16px;
                    border-radius: 30px;
                    background: #eff6ff;
                    color: #1d4ed8;
                    font-size: 12px;
                    font-weight: 800;
                    text-transform: uppercase;
                }

                .risk-level.high,
                .risk-level.critical,
                .risk-level.high-risk {
                    background: #fff1f2;
                    color: #dc2626;
                }

                .risk-level.medium,
                .risk-level.moderate,
                .risk-level.medium-risk {
                    background: #fff7ed;
                    color: #ea580c;
                }

                .risk-level.low,
                .risk-level.safe,
                .risk-level.low-risk {
                    background: #f0fdf4;
                    color: #16a34a;
                }

                .result-details {
                    border-top: 1px solid #e6edf6;
                    border-bottom: 1px solid #e6edf6;
                    padding: 10px 0;
                }

                .detail-row {
                    display: flex;
                    justify-content: space-between;
                    gap: 20px;
                    padding: 9px 0;
                    font-size: 13px;
                }

                .detail-row span {
                    color: #7386a3;
                }

                .detail-row strong {
                    color: #172b4d;
                }

                .risk-message {
                    margin-top: 15px;
                    padding: 12px 14px;
                    border-radius: 9px;
                    background: #f5f8fc;
                    color: #526986;
                    font-size: 13px;
                    line-height: 1.5;
                }

                .how-card {
                    margin-top: 22px;
                    padding: 26px;
                    box-sizing: border-box;
                }

                .steps {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 18px;
                    margin-top: 20px;
                }

                .step {
                    display: flex;
                    gap: 12px;
                    padding: 16px;
                    border-radius: 12px;
                    background: #f7f9fc;
                    min-width: 0;
                }

                .step > span {
                    color: #2563eb;
                    font-size: 12px;
                    font-weight: 900;
                }

                .step strong {
                    display: block;
                    font-size: 13px;
                    margin-bottom: 5px;
                }

                .step p {
                    margin: 0;
                    color: #7183a1;
                    font-size: 12px;
                    line-height: 1.4;
                }

                @media (max-width: 900px) {

                    .risk-grid {
                        grid-template-columns: 1fr;
                    }

                    .steps {
                        grid-template-columns: 1fr 1fr;
                    }

                }

                @media (max-width: 600px) {

                    .risk-page {
                        padding: 18px;
                    }

                    .risk-header {
                        flex-direction: column;
                    }

                    .steps {
                        grid-template-columns: 1fr;
                    }

                }

            `}</style>

        </div>
    );
}

export default RiskScore;