package com.paypilot.controller;

import com.paypilot.dto.RiskAssessment;
import com.paypilot.service.RiskService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/risk")
@CrossOrigin(origins = "*")
public class RiskController {

    private final RiskService riskService;

    public RiskController(RiskService riskService) {
        this.riskService = riskService;
    }

    // GET: /api/risk/assess?amount=60000
    @GetMapping("/assess")
    public RiskAssessment assessRisk(
            @RequestParam double amount
    ) {
        return riskService.assess(amount);
    }

    // POST: /api/risk/assess
    @PostMapping("/assess")
    public RiskAssessment assessRiskPost(
            @RequestBody RiskRequest request
    ) {
        return riskService.assess(request.amount());
    }

    public record RiskRequest(double amount) {
    }
}