package com.paypilot.service;

import com.paypilot.dto.PaymentResult;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
public class PaymentHistoryService {

    private final List<PaymentResult> history =
            new ArrayList<>();

    /**
     * Records a payment transaction in memory.
     */
    public synchronized PaymentResult recordPayment(
            String transactionId,
            double amount,
            String paymentMethod,
            String status
    ) {

        String message;

        if ("PAYMENT_SUCCESS".equals(status)) {
            message = "Payment completed successfully.";
        } else {
            message = "Payment was not completed.";
        }

        PaymentResult payment = new PaymentResult(
                status,
                transactionId,
                amount,
                paymentMethod,
                message
        );

        history.add(payment);

        return payment;
    }

    /**
     * Adds an already-created payment result
     * to the history.
     */
    public synchronized void addPayment(
            PaymentResult payment
    ) {

        if (payment == null) {
            return;
        }

        history.add(payment);
    }

    /**
     * Returns all payment history.
     */
    public synchronized List<PaymentResult> getHistory() {

        return Collections.unmodifiableList(
                new ArrayList<>(history)
        );
    }

    /**
     * Returns the number of payment records.
     */
    public synchronized int getCount() {

        return history.size();
    }

    /**
     * Clears all payment history.
     */
    public synchronized void clearHistory() {

        history.clear();
    }
}