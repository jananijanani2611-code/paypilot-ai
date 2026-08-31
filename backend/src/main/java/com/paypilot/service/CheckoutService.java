package com.paypilot.service;

import com.paypilot.dto.PaymentDecision;
import com.paypilot.dto.RiskAssessment;
import org.springframework.stereotype.Service;

@Service
public class CheckoutService {

    private final CartService cartService;
    private final SpendingLimitService spendingLimitService;
    private final RiskService riskService;

    public CheckoutService(
            CartService cartService,
            SpendingLimitService spendingLimitService,
            RiskService riskService
    ) {
        this.cartService = cartService;
        this.spendingLimitService = spendingLimitService;
        this.riskService = riskService;
    }

    public PaymentDecision prepareCheckout() {

        double total = cartService.getTotal();

        if (total <= 0) {
            throw new IllegalStateException(
                    "Your cart is empty."
            );
        }

        boolean withinLimit =
                spendingLimitService.isAllowed(total);

        RiskAssessment risk =
                riskService.assess(total);

        if (!withinLimit) {

            return new PaymentDecision(
                    "LIMIT_EXCEEDED",
                    total,
                    risk,
                    "Payment cannot continue because "
                            + "it exceeds your spending limit."
            );
        }

        if (!risk.isPaymentAllowed()) {

            return new PaymentDecision(
                    "RISK_BLOCKED",
                    total,
                    risk,
                    "Payment requires additional verification."
            );
        }

        return new PaymentDecision(
                "CONSENT_REQUIRED",
                total,
                risk,
                "Review the payment details and explicitly "
                        + "approve the transaction."
        );
    }
}