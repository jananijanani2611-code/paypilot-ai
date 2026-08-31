package com.paypilot.service;

import org.springframework.stereotype.Service;

@Service
public class PaymentIntelligenceService {

    private final AgentDecisionLogService logService;

    public PaymentIntelligenceService(
            AgentDecisionLogService logService
    ) {
        this.logService = logService;
    }

    public String analyze(
            double amount,
            String paymentMethod,
            String paymentStatus
    ) {

        if (amount <= 0) {
            return "Invalid payment amount.";
        }

        String method = paymentMethod == null
                ? "UNKNOWN"
                : paymentMethod.trim().toUpperCase();

        String status = paymentStatus == null
                ? "UNKNOWN"
                : paymentStatus.trim().toUpperCase();

        String recommendation;

        if ("PAYMENT_SUCCESS".equals(status)) {

            recommendation =
                    "Payment completed successfully. "
                    + "No further action is required.";

        } else if (amount >= 100000) {

            recommendation =
                    "High-value transaction detected. "
                    + "Additional verification is recommended "
                    + "before retrying the payment.";

        } else if ("UPI".equals(method)) {

            recommendation =
                    "For a failed UPI payment, verify the UPI ID "
                    + "and bank availability before retrying.";

        } else if ("CARD".equals(method)) {

            recommendation =
                    "For a failed card payment, verify card details "
                    + "and available balance or try another method.";

        } else {

            recommendation =
                    "Payment requires attention. Review the "
                    + "transaction details and retry if appropriate.";
        }

        logService.record(
                "Payment Intelligence Agent",
                "PAYMENT_ANALYSIS",
                recommendation,
                "ANALYZED"
        );

        return recommendation;
    }
}