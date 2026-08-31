package com.paypilot.dto;

public class TransactionVerification {

    private boolean verified;
    private String transactionId;
    private double expectedAmount;
    private double receivedAmount;
    private String status;
    private String message;

    public TransactionVerification() {
    }

    public TransactionVerification(
            boolean verified,
            String transactionId,
            double expectedAmount,
            double receivedAmount,
            String status,
            String message
    ) {
        this.verified = verified;
        this.transactionId = transactionId;
        this.expectedAmount = expectedAmount;
        this.receivedAmount = receivedAmount;
        this.status = status;
        this.message = message;
    }

    public boolean isVerified() {
        return verified;
    }

    public String getTransactionId() {
        return transactionId;
    }

    public double getExpectedAmount() {
        return expectedAmount;
    }

    public double getReceivedAmount() {
        return receivedAmount;
    }

    public String getStatus() {
        return status;
    }

    public String getMessage() {
        return message;
    }
}