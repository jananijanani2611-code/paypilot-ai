package com.paypilot.service;

import com.paypilot.model.AgentDecisionLog;
import com.paypilot.repository.AgentDecisionLogRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AgentDecisionLogService {

    private final AgentDecisionLogRepository repository;

    public AgentDecisionLogService(
            AgentDecisionLogRepository repository
    ) {
        this.repository = repository;
    }

    /*
     * Simple method used by RiskService and
     * TransactionVerificationService.
     *
     * This keeps the agent logging code easy to use.
     */
    public AgentDecisionLog record(
            String agentName,
            String decision,
            String reason,
            String status
    ) {

        AgentDecisionLog log = new AgentDecisionLog(
                agentName,
                decision,
                reason,
                null,
                null,
                status
        );

        return repository.save(log);
    }

    /*
     * Detailed logging method.
     *
     * Used when we also have risk score
     * and transaction amount.
     */
    public AgentDecisionLog logDecision(
            String agentName,
            String decision,
            String reason,
            Integer riskScore,
            Double amount,
            String status
    ) {

        AgentDecisionLog log = new AgentDecisionLog(
                agentName,
                decision,
                reason,
                riskScore,
                amount,
                status
        );

        return repository.save(log);
    }

    public List<AgentDecisionLog> getAllLogs() {
        return repository.findAll();
    }

    public void clearLogs() {
        repository.deleteAll();
    }
}