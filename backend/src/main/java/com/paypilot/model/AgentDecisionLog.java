package com.paypilot.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

import java.time.LocalDateTime;

@Entity
public class AgentDecisionLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String agentName;

    private String decision;

    private String reason;

    private Integer riskScore;

    private Double amount;

    private String status;

    private LocalDateTime createdAt;

    public AgentDecisionLog() {
    }

    public AgentDecisionLog(
            String agentName,
            String decision,
            String reason,
            Integer riskScore,
            Double amount,
            String status
    ) {
        this.agentName = agentName;
        this.decision = decision;
        this.reason = reason;
        this.riskScore = riskScore;
        this.amount = amount;
        this.status = status;
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public String getAgentName() {
        return agentName;
    }

    public String getDecision() {
        return decision;
    }

    public String getReason() {
        return reason;
    }

    public Integer getRiskScore() {
        return riskScore;
    }

    public Double getAmount() {
        return amount;
    }

    public String getStatus() {
        return status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setAgentName(String agentName) {
        this.agentName = agentName;
    }

    public void setDecision(String decision) {
        this.decision = decision;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public void setRiskScore(Integer riskScore) {
        this.riskScore = riskScore;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}