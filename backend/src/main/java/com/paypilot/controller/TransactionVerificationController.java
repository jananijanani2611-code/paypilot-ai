package com.paypilot.controller;

import com.paypilot.dto.TransactionVerification;
import com.paypilot.service.TransactionVerificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/verification")
@CrossOrigin(origins = "*")
public class TransactionVerificationController {

    private final TransactionVerificationService verificationService;

    public TransactionVerificationController(
            TransactionVerificationService verificationService
    ) {
        this.verificationService = verificationService;
    }

    @GetMapping("/verify")
    public ResponseEntity<TransactionVerification> verifyTransaction(
            @RequestParam String transactionId,
            @RequestParam double expectedAmount,
            @RequestParam double receivedAmount,
            @RequestParam String paymentStatus
    ) {

        TransactionVerification result =
                verificationService.verify(
                        transactionId,
                        expectedAmount,
                        receivedAmount,
                        paymentStatus
                );

        return ResponseEntity.ok(result);
    }
}