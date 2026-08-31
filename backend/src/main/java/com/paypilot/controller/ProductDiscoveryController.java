package com.paypilot.controller;

import com.paypilot.dto.ProductSearchRequest;
import com.paypilot.model.Product;
import com.paypilot.service.ProductDiscoveryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/discovery")
public class ProductDiscoveryController {

    private final ProductDiscoveryService discoveryService;

    public ProductDiscoveryController(
            ProductDiscoveryService discoveryService
    ) {
        this.discoveryService = discoveryService;
    }

    @PostMapping("/products")
    public ResponseEntity<List<Product>> discoverProducts(
            @RequestBody ProductSearchRequest request
    ) {

        List<Product> products =
                discoveryService.discoverProducts(request);

        return ResponseEntity.ok(products);
    }
}