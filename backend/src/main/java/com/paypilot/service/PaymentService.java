package com.paypilot.service;

import com.paypilot.dto.PaymentDecision;
import com.paypilot.dto.PaymentRequest;
import com.paypilot.dto.PaymentResult;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class PaymentService {

    private final CheckoutService checkoutService;
    private final PaymentHistoryService historyService;

    public PaymentService(
            CheckoutService checkoutService,
            PaymentHistoryService historyService
    ) {
        this.checkoutService = checkoutService;
        this.historyService = historyService;
    }

    public PaymentResult processPayment(
            PaymentRequest request
    ) {

        if (request == null) {
            throw new IllegalArgumentException(
                    "Payment request cannot be empty."
            );
        }

        /*
         * Payment cannot proceed without
         * explicit user consent.
         */
        if (!request.isUserConsent()) {

            return new PaymentResult(
                    "CONSENT_REQUIRED",
                    null,
                    0,
                    request.getPaymentMethod(),
                    "Payment was not processed. "
                            + "Explicit user consent is required."
            );
        }

        /*
         * A payment method is required.
         */
        if (request.getPaymentMethod() == null
                || request.getPaymentMethod().trim().isEmpty()) {

            return new PaymentResult(
                    "PAYMENT_METHOD_REQUIRED",
                    null,
                    0,
                    null,
                    "Please select a payment method."
            );
        }

        /*
         * Run the complete checkout decision:
         *
         * 1. Cart validation
         * 2. Spending-limit check
         * 3. Risk assessment
         */
        PaymentDecision decision =
                checkoutService.prepareCheckout();

        /*
         * Stop the payment if the checkout
         * decision does not allow processing.
         */
        if (!"CONSENT_REQUIRED".equals(
                decision.getStatus()
        )) {

            return new PaymentResult(
                    decision.getStatus(),
                    null,
                    decision.getAmount(),
                    request.getPaymentMethod(),
                    decision.getMessage()
            );
        }

        /*
         * Development payment simulation.
         *
         * In a production version this section
         * would call a real payment gateway.
         */
        String transactionId =
                "PP-"
                        + UUID.randomUUID()
                        .toString()
                        .substring(0, 8)
                        .toUpperCase();

        /*
         * Create the successful payment result.
         */
        PaymentResult result = new PaymentResult(
                "PAYMENT_SUCCESS",
                transactionId,
                decision.getAmount(),
                request.getPaymentMethod(),
                "Payment completed successfully."
        );

        /*
         * Save the successful transaction
         * into payment history.
         */
        historyService.recordPayment(
                transactionId,
                decision.getAmount(),
                request.getPaymentMethod(),
                "PAYMENT_SUCCESS"
        );

        return result;
    }
}