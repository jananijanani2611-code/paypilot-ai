package com.paypilot.controller;

import com.paypilot.dto.ProductRecommendation;
import com.paypilot.dto.ShoppingIntent;
import com.paypilot.dto.ShoppingIntentRequest;
import com.paypilot.service.ShoppingIntentService;
import com.paypilot.service.SmartProductSearchService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shopping")
public class ShoppingIntentController {

    private final ShoppingIntentService intentService;
    private final SmartProductSearchService productSearchService;

    public ShoppingIntentController(
            ShoppingIntentService intentService,
            SmartProductSearchService productSearchService
    ) {
        this.intentService = intentService;
        this.productSearchService = productSearchService;
    }

    @PostMapping("/search")
    public ResponseEntity<List<ProductRecommendation>> search(
            @RequestBody ShoppingIntentRequest request
    ) {

        ShoppingIntent intent =
                intentService.understand(request);

        List<ProductRecommendation> recommendations =
                productSearchService.search(intent);

        return ResponseEntity.ok(recommendations);
    }
}