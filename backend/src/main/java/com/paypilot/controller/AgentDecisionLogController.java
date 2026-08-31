package com.paypilot.controller;

import com.paypilot.model.AgentDecisionLog;
import com.paypilot.service.AgentDecisionLogService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/agent")
@CrossOrigin(
        origins = "http://localhost:5173",
        methods = {
                RequestMethod.GET,
                RequestMethod.POST,
                RequestMethod.DELETE,
                RequestMethod.OPTIONS
        }
)
public class AgentDecisionLogController {

    private final AgentDecisionLogService logService;

    public AgentDecisionLogController(
            AgentDecisionLogService logService
    ) {
        this.logService = logService;
    }

    /**
     * Get all AI agent decision logs.
     *
     * GET /api/agent/logs
     */
    @GetMapping("/logs")
    public ResponseEntity<List<AgentDecisionLog>> getLogs() {

        return ResponseEntity.ok(
                logService.getAllLogs()
        );
    }

    /**
     * Clear all agent decision logs.
     *
     * DELETE /api/agent/logs
     */
    @DeleteMapping("/logs")
    public ResponseEntity<?> clearLogs() {

        logService.clearLogs();

        return ResponseEntity.ok(
                java.util.Map.of(
                        "status", "cleared",
                        "message", "All agent decision logs have been cleared."
                )
        );
    }
}