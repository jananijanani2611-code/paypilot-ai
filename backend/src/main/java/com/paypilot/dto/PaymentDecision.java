package com.paypilot.dto;

public class PaymentDecision {

    private String status;
    private double amount;
    private RiskAssessment risk;
    private String message;

    public PaymentDecision() {
    }

    public PaymentDecision(
            String status,
            double amount,
            RiskAssessment risk,
            String message
    ) {
        this.status = status;
        this.amount = amount;
        this.risk = risk;
        this.message = message;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    public RiskAssessment getRisk() {
        return risk;
    }

    public void setRisk(RiskAssessment risk) {
        this.risk = risk;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}