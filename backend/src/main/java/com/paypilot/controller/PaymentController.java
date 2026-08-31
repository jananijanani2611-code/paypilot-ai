package com.paypilot.controller;

import com.paypilot.dto.PaymentRequest;
import com.paypilot.dto.PaymentResult;
import com.paypilot.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin(
        origins = {
                "http://localhost:5173",
                "http://127.0.0.1:5173"
        }
)
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(
            PaymentService paymentService
    ) {
        this.paymentService = paymentService;
    }

    /**
     * Process a payment.
     *
     * POST /api/payment/process
     */
    @PostMapping("/process")
    public ResponseEntity<PaymentResult> processPayment(
            @RequestBody PaymentRequest request
    ) {

        PaymentResult result =
                paymentService.processPayment(request);

        return ResponseEntity.ok(result);
    }
}