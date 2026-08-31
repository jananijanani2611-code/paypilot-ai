package com.paypilot.controller;

import com.paypilot.service.PaymentIntelligenceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/intelligence")
@CrossOrigin(origins = "*")
public class PaymentIntelligenceController {

    private final PaymentIntelligenceService intelligenceService;

    public PaymentIntelligenceController(
            PaymentIntelligenceService intelligenceService
    ) {
        this.intelligenceService = intelligenceService;
    }

    @GetMapping("/analyze")
    public ResponseEntity<?> analyzePayment(
            @RequestParam double amount,
            @RequestParam(required = false) String paymentMethod,
            @RequestParam(required = false) String paymentStatus
    ) {

        try {

            String recommendation =
                    intelligenceService.analyze(
                            amount,
                            paymentMethod,
                            paymentStatus
                    );

            return ResponseEntity.ok(
                    Map.of(
                            "status", "ANALYZED",
                            "amount", amount,
                            "paymentMethod",
                            paymentMethod == null
                                    ? "UNKNOWN"
                                    : paymentMethod,
                            "paymentStatus",
                            paymentStatus == null
                                    ? "UNKNOWN"
                                    : paymentStatus,
                            "recommendation", recommendation
                    )
            );

        } catch (Exception e) {

            return ResponseEntity.internalServerError().body(
                    Map.of(
                            "status", "ANALYSIS_FAILED",
                            "message",
                            e.getMessage() == null
                                    ? "Unable to analyze payment."
                                    : e.getMessage()
                    )
            );
        }
    }
}