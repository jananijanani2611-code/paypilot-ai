package com.paypilot.dto;

public class ShoppingIntentRequest {

    private String message;

    public ShoppingIntentRequest() {
    }

    public ShoppingIntentRequest(String message) {
        this.message = message;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}