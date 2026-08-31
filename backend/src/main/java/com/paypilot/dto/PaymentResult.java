package com.paypilot.dto;

public class PaymentResult {

    private String status;
    private String transactionId;
    private double amount;
    private String paymentMethod;
    private String message;

    public PaymentResult() {
    }

    public PaymentResult(
            String status,
            String transactionId,
            double amount,
            String paymentMethod,
            String message
    ) {
        this.status = status;
        this.transactionId = transactionId;
        this.amount = amount;
        this.paymentMethod = paymentMethod;
        this.message = message;
    }

    public String getStatus() {
        return status;
    }

    public String getTransactionId() {
        return transactionId;
    }

    public double getAmount() {
        return amount;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public String getMessage() {
        return message;
    }
}