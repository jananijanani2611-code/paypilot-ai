package com.paypilot.service;

import org.springframework.stereotype.Service;

@Service
public class PaymentRecoveryService {

    private final AgentDecisionLogService logService;

    public PaymentRecoveryService(
            AgentDecisionLogService logService
    ) {
        this.logService = logService;
    }

    /**
     * Analyzes a failed payment and suggests
     * the best recovery action.
     */
    public String recoverPayment(
            String paymentStatus,
            String paymentMethod
    ) {

        if (paymentStatus == null || paymentStatus.isBlank()) {

            String reason = "Payment status is missing.";

            logService.record(
                    "Payment Recovery Agent",
                    "RECOVERY_FAILED",
                    reason,
                    "FAILED"
            );

            return reason;
        }

        if ("PAYMENT_SUCCESS".equalsIgnoreCase(paymentStatus)) {

            String message =
                    "Payment was already successful. "
                    + "No recovery action is required.";

            logService.record(
                    "Payment Recovery Agent",
                    "NO_ACTION",
                    message,
                    "COMPLETED"
            );

            return message;
        }

        if (paymentMethod == null || paymentMethod.isBlank()) {

            String message =
                    "Payment failed because the payment method "
                    + "was not provided. Please select another "
                    + "payment method and retry.";

            logService.record(
                    "Payment Recovery Agent",
                    "SELECT_PAYMENT_METHOD",
                    message,
                    "RETRY_REQUIRED"
            );

            return message;
        }

        String message;

        switch (paymentMethod.trim().toUpperCase()) {

            case "UPI":
                message =
                        "UPI payment failed. Please verify your "
                        + "UPI ID, check your bank balance, and "
                        + "retry the payment.";

                break;

            case "CARD":
                message =
                        "Card payment failed. Please verify your "
                        + "card details, available balance, and "
                        + "try again or use another payment method.";

                break;

            case "NET_BANKING":
                message =
                        "Net banking payment failed. Please verify "
                        + "your banking session and retry, or use "
                        + "another payment method.";

                break;

            default:
                message =
                        "Payment failed. Please retry the transaction "
                        + "or select another available payment method.";
        }

        logService.record(
                "Payment Recovery Agent",
                "PAYMENT_RECOVERY",
                message,
                "RETRY_REQUIRED"
        );

        return message;
    }
}