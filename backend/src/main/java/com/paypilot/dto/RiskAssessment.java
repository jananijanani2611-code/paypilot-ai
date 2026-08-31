package com.paypilot.dto;

public class RiskAssessment {

    private double riskScore;
    private String riskLevel;
    private boolean paymentAllowed;
    private String reason;

    public RiskAssessment() {
    }

    public RiskAssessment(
            double riskScore,
            String riskLevel,
            boolean paymentAllowed,
            String reason
    ) {
        this.riskScore = riskScore;
        this.riskLevel = riskLevel;
        this.paymentAllowed = paymentAllowed;
        this.reason = reason;
    }

    public double getRiskScore() {
        return riskScore;
    }

    public void setRiskScore(double riskScore) {
        this.riskScore = riskScore;
    }

    public String getRiskLevel() {
        return riskLevel;
    }

    public void setRiskLevel(String riskLevel) {
        this.riskLevel = riskLevel;
    }

    public boolean isPaymentAllowed() {
        return paymentAllowed;
    }

    public void setPaymentAllowed(boolean paymentAllowed) {
        this.paymentAllowed = paymentAllowed;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }
}