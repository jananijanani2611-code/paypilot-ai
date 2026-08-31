package com.paypilot.service;

import org.springframework.stereotype.Service;

@Service
public class SpendingLimitService {

    // Development default.
    // Later this will come from the user's account.
    private double spendingLimit = 100000.0;

    public double getSpendingLimit() {
        return spendingLimit;
    }

    public void setSpendingLimit(double limit) {

        if (limit <= 0) {
            throw new IllegalArgumentException(
                    "Spending limit must be greater than zero."
            );
        }

        this.spendingLimit = limit;
    }

    public boolean isAllowed(double amount) {
        return amount <= spendingLimit;
    }

    public String getDecision(double amount) {

        if (amount <= spendingLimit) {
            return "Payment is within your spending limit.";
        }

        return "Payment exceeds your spending limit.";
    }
}