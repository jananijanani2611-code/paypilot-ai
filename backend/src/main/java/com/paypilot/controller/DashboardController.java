package com.paypilot.controller;

import com.paypilot.service.AgentDecisionLogService;
import com.paypilot.service.CartService;
import com.paypilot.service.PaymentHistoryService;
import com.paypilot.service.SpendingLimitService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    private final CartService cartService;
    private final SpendingLimitService spendingLimitService;
    private final PaymentHistoryService paymentHistoryService;
    private final AgentDecisionLogService logService;

    public DashboardController(
            CartService cartService,
            SpendingLimitService spendingLimitService,
            PaymentHistoryService paymentHistoryService,
            AgentDecisionLogService logService
    ) {
        this.cartService = cartService;
        this.spendingLimitService = spendingLimitService;
        this.paymentHistoryService = paymentHistoryService;
        this.logService = logService;
    }

    @GetMapping("/summary")
    public ResponseEntity<?> getSummary() {

        double cartTotal = cartService.getTotal();
        double spendingLimit = spendingLimitService.getSpendingLimit();

        return ResponseEntity.ok(
                Map.of(
                        "cartTotal", cartTotal,
                        "spendingLimit", spendingLimit,
                        "remainingLimit",
                        Math.max(0, spendingLimit - cartTotal),
                        "cartItems",
                        cartService.getCart().size(),
                        "paymentHistory",
                        paymentHistoryService.getHistory(),
                        "agentLogs",
                        logService.getAllLogs()
                )
        );
    }
}