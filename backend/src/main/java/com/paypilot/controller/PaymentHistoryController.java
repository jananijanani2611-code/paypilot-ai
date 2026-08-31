package com.paypilot.controller;

import com.paypilot.dto.PaymentResult;
import com.paypilot.service.PaymentHistoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin(
        origins = {
                "http://localhost:5173",
                "http://127.0.0.1:5173"
        }
)
public class PaymentHistoryController {

    private final PaymentHistoryService historyService;

    public PaymentHistoryController(
            PaymentHistoryService historyService
    ) {
        this.historyService = historyService;
    }

    /**
     * Get all successful payment transactions.
     *
     * GET /api/payment/history
     */
    @GetMapping("/history")
    public ResponseEntity<List<PaymentResult>> getPaymentHistory() {

        return ResponseEntity.ok(
                historyService.getHistory()
        );
    }

    /**
     * Get the number of recorded transactions.
     *
     * GET /api/payment/history/count
     */
    @GetMapping("/history/count")
    public ResponseEntity<Map<String, Object>> getHistoryCount() {

        Map<String, Object> response =
                new LinkedHashMap<>();

        response.put(
                "count",
                historyService.getCount()
        );

        return ResponseEntity.ok(response);
    }

    /**
     * Clear payment history.
     *
     * DELETE /api/payment/history
     */
    @DeleteMapping("/history")
    public ResponseEntity<Map<String, String>> clearHistory() {

        historyService.clearHistory();

        Map<String, String> response =
                new LinkedHashMap<>();

        response.put(
                "status",
                "cleared"
        );

        response.put(
                "message",
                "Payment history has been cleared."
        );

        return ResponseEntity.ok(response);
    }
}