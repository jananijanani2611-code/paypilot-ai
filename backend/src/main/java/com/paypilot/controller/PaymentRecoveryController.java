package com.paypilot.controller;

import com.paypilot.service.PaymentRecoveryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/payment-recovery")
@CrossOrigin(origins = "*")
public class PaymentRecoveryController {

    private final PaymentRecoveryService paymentRecoveryService;

    public PaymentRecoveryController(
            PaymentRecoveryService paymentRecoveryService
    ) {
        this.paymentRecoveryService = paymentRecoveryService;
    }

    @PostMapping("/recover")
    public ResponseEntity<?> recoverPayment(
            @RequestParam String paymentStatus,
            @RequestParam(required = false) String paymentMethod
    ) {

        try {

            String message =
                    paymentRecoveryService.recoverPayment(
                            paymentStatus,
                            paymentMethod
                    );

            return ResponseEntity.ok(
                    Map.of(
                            "status", "RECOVERY_ANALYZED",
                            "paymentStatus", paymentStatus,
                            "paymentMethod",
                            paymentMethod == null
                                    ? "NOT_PROVIDED"
                                    : paymentMethod,
                            "message", message
                    )
            );

        } catch (Exception e) {

            return ResponseEntity.internalServerError().body(
                    Map.of(
                            "status", "RECOVERY_FAILED",
                            "message",
                            e.getMessage() == null
                                    ? "Unable to analyze payment failure."
                                    : e.getMessage()
                    )
            );
        }
    }
}