package com.paypilot.dto;

import com.paypilot.model.Product;

public class ProductRecommendation {

    private Product product;
    private double score;
    private String reason;

    public ProductRecommendation() {
    }

    public ProductRecommendation(
            Product product,
            double score,
            String reason
    ) {
        this.product = product;
        this.score = score;
        this.reason = reason;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    public double getScore() {
        return score;
    }

    public void setScore(double score) {
        this.score = score;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }
}