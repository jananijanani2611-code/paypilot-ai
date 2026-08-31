package com.paypilot.service;

import com.paypilot.dto.TransactionVerification;
import org.springframework.stereotype.Service;

@Service
public class TransactionVerificationService {

    private final AgentDecisionLogService logService;

    public TransactionVerificationService(
            AgentDecisionLogService logService
    ) {
        this.logService = logService;
    }

    public TransactionVerification verify(
            String transactionId,
            double expectedAmount,
            double receivedAmount,
            String paymentStatus
    ) {

        if (transactionId == null || transactionId.isBlank()) {

            logService.record(
                    "Verification Agent",
                    "TRANSACTION_VERIFICATION",
                    "FAILED",
                    "Transaction ID is missing."
            );

            return new TransactionVerification(
                    false,
                    null,
                    expectedAmount,
                    receivedAmount,
                    "VERIFICATION_FAILED",
                    "Transaction ID is missing."
            );
        }

        if (!"PAYMENT_SUCCESS".equals(paymentStatus)) {

            logService.record(
                    "Verification Agent",
                    "TRANSACTION_VERIFICATION",
                    "FAILED",
                    "Payment status was not successful."
            );

            return new TransactionVerification(
                    false,
                    transactionId,
                    expectedAmount,
                    receivedAmount,
                    "VERIFICATION_FAILED",
                    "Payment was not successful."
            );
        }

        boolean amountMatches =
                Math.abs(expectedAmount - receivedAmount) < 0.01;

        if (!amountMatches) {

            logService.record(
                    "Verification Agent",
                    "TRANSACTION_VERIFICATION",
                    "FAILED",
                    "Expected and received payment amounts do not match."
            );

            return new TransactionVerification(
                    false,
                    transactionId,
                    expectedAmount,
                    receivedAmount,
                    "VERIFICATION_FAILED",
                    "Payment amount does not match the expected amount."
            );
        }

        logService.record(
                "Verification Agent",
                "TRANSACTION_VERIFICATION",
                "VERIFIED",
                "Transaction ID, payment status and amount were verified."
        );

        return new TransactionVerification(
                true,
                transactionId,
                expectedAmount,
                receivedAmount,
                "VERIFIED",
                "Transaction verified successfully."
        );
    }
}