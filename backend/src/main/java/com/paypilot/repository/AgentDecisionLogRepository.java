package com.paypilot.repository;

import com.paypilot.model.AgentDecisionLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AgentDecisionLogRepository
        extends JpaRepository<AgentDecisionLog, Long> {
}