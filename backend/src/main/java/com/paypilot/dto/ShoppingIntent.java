package com.paypilot.dto;

public class ShoppingIntent {

    private String category;
    private String brand;
    private Double minPrice;
    private Double maxPrice;
    private Double minimumRating;
    private String purpose;
    private String originalMessage;

    public ShoppingIntent() {
    }

    public ShoppingIntent(
            String category,
            String brand,
            Double minPrice,
            Double maxPrice,
            Double minimumRating,
            String purpose,
            String originalMessage
    ) {
        this.category = category;
        this.brand = brand;
        this.minPrice = minPrice;
        this.maxPrice = maxPrice;
        this.minimumRating = minimumRating;
        this.purpose = purpose;
        this.originalMessage = originalMessage;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public Double getMinPrice() {
        return minPrice;
    }

    public void setMinPrice(Double minPrice) {
        this.minPrice = minPrice;
    }

    public Double getMaxPrice() {
        return maxPrice;
    }

    public void setMaxPrice(Double maxPrice) {
        this.maxPrice = maxPrice;
    }

    public Double getMinimumRating() {
        return minimumRating;
    }

    public void setMinimumRating(Double minimumRating) {
        this.minimumRating = minimumRating;
    }

    public String getPurpose() {
        return purpose;
    }

    public void setPurpose(String purpose) {
        this.purpose = purpose;
    }

    public String getOriginalMessage() {
        return originalMessage;
    }

    public void setOriginalMessage(String originalMessage) {
        this.originalMessage = originalMessage;
    }
}