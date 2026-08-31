package com.paypilot.service;

import com.paypilot.dto.ProductSearchRequest;
import com.paypilot.model.Product;
import com.paypilot.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ProductDiscoveryService {

    private final ProductRepository productRepository;

    public ProductDiscoveryService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> discoverProducts(ProductSearchRequest request) {

        List<Product> products;

        String category = clean(request.getCategory());
        String brand = clean(request.getBrand());

        Double minPrice = request.getMinPrice();
        Double maxPrice = request.getMaxPrice();
        Double minimumRating = request.getMinimumRating();

        /*
         * Start with all products.
         * We then apply each filter one by one.
         */
        products = productRepository.findAll();

        // Category filter
        if (category != null) {
            products = products.stream()
                    .filter(product ->
                            product.getCategory()
                                    .equalsIgnoreCase(category))
                    .toList();
        }

        // Brand filter
        if (brand != null) {
            products = products.stream()
                    .filter(product ->
                            product.getBrand()
                                    .equalsIgnoreCase(brand))
                    .toList();
        }

        // Minimum price filter
        if (minPrice != null) {
            products = products.stream()
                    .filter(product ->
                            product.getPrice() >= minPrice)
                    .toList();
        }

        // Maximum price filter
        if (maxPrice != null) {
            products = products.stream()
                    .filter(product ->
                            product.getPrice() <= maxPrice)
                    .toList();
        }

        // Rating filter
        if (minimumRating != null) {
            products = products.stream()
                    .filter(product ->
                            product.getRating() >= minimumRating)
                    .toList();
        }

        return new ArrayList<>(products);
    }

    private String clean(String value) {

        if (value == null || value.trim().isEmpty()) {
            return null;
        }

        return value.trim();
    }
}