package com.paypilot.service;

import com.paypilot.dto.RiskAssessment;
import org.springframework.stereotype.Service;

@Service
public class RiskService {

    private final AgentDecisionLogService logService;

    public RiskService(AgentDecisionLogService logService) {
        this.logService = logService;
    }

    public RiskAssessment assess(double amount) {

        double score = 0.0;

        // Amount-based risk
        if (amount >= 100000) {
            score += 70;
        } else if (amount >= 50000) {
            score += 40;
        } else if (amount >= 20000) {
            score += 20;
        } else if (amount >= 10000) {
            score += 10;
        }

        String level;

        if (score >= 70) {
            level = "HIGH";
        } else if (score >= 30) {
            level = "MEDIUM";
        } else {
            level = "LOW";
        }

        boolean allowed = !level.equals("HIGH");

        String reason;

        switch (level) {

            case "HIGH":
                reason =
                        "High-value transaction detected. "
                        + "Payment requires additional verification.";
                break;

            case "MEDIUM":
                reason =
                        "Transaction has moderate financial risk. "
                        + "User confirmation is recommended.";
                break;

            default:
                reason =
                        "Transaction amount is within the normal "
                        + "risk range.";
        }

        // Save the agent's decision
        logService.logDecision(
                "Risk Agent",
                allowed ? "ALLOW" : "BLOCK",
                reason,
                (int) score,
                amount,
                "COMPLETED"
        );

        return new RiskAssessment(
                score,
                level,
                allowed,
                reason
        );
    }
}