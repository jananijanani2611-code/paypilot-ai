package com.paypilot.service;

import com.paypilot.dto.ProductRecommendation;
import com.paypilot.dto.ProductSearchRequest;
import com.paypilot.dto.ShoppingIntent;
import com.paypilot.model.Product;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
public class SmartProductSearchService {

    private final ProductDiscoveryService productDiscoveryService;

    public SmartProductSearchService(
            ProductDiscoveryService productDiscoveryService
    ) {
        this.productDiscoveryService = productDiscoveryService;
    }

    public List<ProductRecommendation> search(ShoppingIntent intent) {

        if (intent == null) {
            throw new IllegalArgumentException(
                    "Shopping intent cannot be empty."
            );
        }

        ProductSearchRequest request = new ProductSearchRequest();

        request.setCategory(intent.getCategory());
        request.setBrand(intent.getBrand());
        request.setMinPrice(intent.getMinPrice());
        request.setMaxPrice(intent.getMaxPrice());
        request.setMinimumRating(intent.getMinimumRating());

        List<Product> products =
                productDiscoveryService.discoverProducts(request);

        return rankProducts(products, intent);
    }

    private List<ProductRecommendation> rankProducts(
            List<Product> products,
            ShoppingIntent intent
    ) {

        List<ProductRecommendation> recommendations =
                new ArrayList<>();

        for (Product product : products) {

            double score = calculateScore(product, intent);

            String reason = buildReason(product, intent, score);

            recommendations.add(
                    new ProductRecommendation(
                            product,
                            Math.round(score * 100.0) / 100.0,
                            reason
                    )
            );
        }

        recommendations.sort(
                Comparator.comparingDouble(
                        ProductRecommendation::getScore
                ).reversed()
        );

        return recommendations;
    }

    private double calculateScore(
            Product product,
            ShoppingIntent intent
    ) {

        double score = 0.0;

        // Product quality
        score += product.getRating() * 20;

        // Stock availability
        if (product.getStock() > 10) {
            score += 10;
        } else if (product.getStock() > 0) {
            score += 5;
        }

        // Purpose matching
        if (intent.getPurpose() != null) {

            String purpose =
                    intent.getPurpose().toLowerCase();

            String description =
                    product.getDescription() == null
                            ? ""
                            : product.getDescription().toLowerCase();

            if ((purpose.contains("coding")
                    || purpose.contains("programming"))
                    && (description.contains("coding")
                    || description.contains("programming"))) {

                score += 20;
            }

            if ((purpose.contains("college")
                    || purpose.contains("study"))
                    && (description.contains("college")
                    || description.contains("study"))) {

                score += 15;
            }

            if ((purpose.contains("running")
                    || purpose.contains("fitness"))
                    && (description.contains("running")
                    || description.contains("fitness"))) {

                score += 20;
            }

            if ((purpose.contains("office")
                    || purpose.contains("productivity"))
                    && (description.contains("office")
                    || description.contains("productivity"))) {

                score += 15;
            }
        }

        // Brand preference
        if (intent.getBrand() != null
                && product.getBrand() != null
                && product.getBrand()
                .equalsIgnoreCase(intent.getBrand())) {

            score += 15;
        }

        // Budget value
        if (intent.getMaxPrice() != null) {

            double budget = intent.getMaxPrice();

            if (product.getPrice() <= budget) {

                double remaining =
                        budget - product.getPrice();

                if (remaining > budget * 0.20) {
                    score += 5;
                }
            }
        }

        return score;
    }

    private String buildReason(
            Product product,
            ShoppingIntent intent,
            double score
    ) {

        List<String> reasons = new ArrayList<>();

        if (product.getRating() >= 4.5) {
            reasons.add("high customer rating");
        }

        if (product.getStock() > 10) {
            reasons.add("good stock availability");
        }

        if (intent.getBrand() != null
                && product.getBrand() != null
                && product.getBrand()
                .equalsIgnoreCase(intent.getBrand())) {

            reasons.add("matches your preferred brand");
        }

        if (intent.getMaxPrice() != null
                && product.getPrice() <= intent.getMaxPrice()) {

            reasons.add("fits your budget");
        }

        if (reasons.isEmpty()) {
            reasons.add("matches your search requirements");
        }

        return "Recommended because it "
                + String.join(", ", reasons)
                + ".";
    }
}