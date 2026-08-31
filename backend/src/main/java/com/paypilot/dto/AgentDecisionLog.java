package com.paypilot.dto;

import java.time.LocalDateTime;

public class AgentDecisionLog {

    private String agentName;
    private String action;
    private String decision;
    private String reason;
    private LocalDateTime timestamp;

    public AgentDecisionLog() {
    }

    public AgentDecisionLog(
            String agentName,
            String action,
            String decision,
            String reason
    ) {
        this.agentName = agentName;
        this.action = action;
        this.decision = decision;
        this.reason = reason;
        this.timestamp = LocalDateTime.now();
    }

    public String getAgentName() {
        return agentName;
    }

    public String getAction() {
        return action;
    }

    public String getDecision() {
        return decision;
    }

    public String getReason() {
        return reason;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }
}