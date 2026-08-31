package com.paypilot.controller;

import com.paypilot.dto.PaymentDecision;
import com.paypilot.service.CheckoutService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/checkout")
public class CheckoutController {

    private final CheckoutService checkoutService;

    public CheckoutController(CheckoutService checkoutService) {
        this.checkoutService = checkoutService;
    }

    @GetMapping("/review")
    public ResponseEntity<PaymentDecision> reviewCheckout() {

        PaymentDecision decision =
                checkoutService.prepareCheckout();

        return ResponseEntity.ok(decision);
    }
}