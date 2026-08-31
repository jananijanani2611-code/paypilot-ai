package com.paypilot.service;

import com.paypilot.dto.ShoppingIntent;
import com.paypilot.dto.ShoppingIntentRequest;
import org.springframework.stereotype.Service;

import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class ShoppingIntentService {

    public ShoppingIntent understand(ShoppingIntentRequest request) {

        if (request == null || request.getMessage() == null) {
            return emptyIntent("");
        }

        String message = request.getMessage().trim();

        if (message.isEmpty()) {
            return emptyIntent("");
        }

        String text = message.toLowerCase(Locale.ROOT);

        String category = detectCategory(text);
        String brand = detectBrand(text);
        Double maxPrice = detectMaxPrice(text);
        Double minPrice = detectMinPrice(text);
        Double minimumRating = detectRating(text);
        String purpose = detectPurpose(text);

        return new ShoppingIntent(
                category,
                brand,
                minPrice,
                maxPrice,
                minimumRating,
                purpose,
                message
        );
    }

    private String detectCategory(String text) {

        if (containsAny(text, "laptop", "notebook", "computer")) {
            return "Laptop";
        }

        if (containsAny(text, "headphone", "headphones")) {
            return "Headphones";
        }

        if (containsAny(text, "earbud", "earbuds", "airpods")) {
            return "Earbuds";
        }

        if (containsAny(text, "running shoe", "running shoes", "sneaker", "sneakers")) {
            return "Running Shoes";
        }

        if (containsAny(text, "smartwatch", "smart watch", "watch")) {
            return "Smartwatch";
        }

        if (containsAny(text, "mouse", "wireless mouse")) {
            return "Mouse";
        }

        return null;
    }

    private String detectBrand(String text) {

        if (containsAny(text, "asus")) {
            return "ASUS";
        }

        if (containsAny(text, "lenovo")) {
            return "Lenovo";
        }

        if (containsAny(text, "hp", "hewlett packard")) {
            return "HP";
        }

        if (containsAny(text, "acer")) {
            return "Acer";
        }

        if (containsAny(text, "dell")) {
            return "Dell";
        }

        if (containsAny(text, "apple")) {
            return "Apple";
        }

        if (containsAny(text, "samsung")) {
            return "Samsung";
        }

        if (containsAny(text, "sony")) {
            return "Sony";
        }

        if (containsAny(text, "jbl")) {
            return "JBL";
        }

        if (containsAny(text, "nike")) {
            return "Nike";
        }

        if (containsAny(text, "adidas")) {
            return "Adidas";
        }

        if (containsAny(text, "puma")) {
            return "Puma";
        }

        if (containsAny(text, "logitech")) {
            return "Logitech";
        }

        return null;
    }

    private String detectPurpose(String text) {

        if (containsAny(
                text,
                "coding",
                "programming",
                "developer",
                "development",
                "software"
        )) {
            return "Coding and programming";
        }

        if (containsAny(
                text,
                "gaming",
                "game",
                "gaming laptop"
        )) {
            return "Gaming";
        }

        if (containsAny(
                text,
                "college",
                "student",
                "study",
                "studying"
        )) {
            return "College and study";
        }

        if (containsAny(
                text,
                "office",
                "work",
                "productivity"
        )) {
            return "Office and productivity";
        }

        if (containsAny(
                text,
                "running",
                "jogging",
                "fitness"
        )) {
            return "Running and fitness";
        }

        return null;
    }

    private Double detectMaxPrice(String text) {

        Pattern pattern = Pattern.compile(
                "(?:under|below|less than|upto|up to|max|maximum)\\s*(?:₹|rs\\.?|inr)?\\s*([0-9]+(?:\\.[0-9]+)?)\\s*(k|thousand|lakh|lakhs)?",
                Pattern.CASE_INSENSITIVE
        );

        Matcher matcher = pattern.matcher(text);

        if (!matcher.find()) {
            return null;
        }

        return convertAmount(
                matcher.group(1),
                matcher.group(2)
        );
    }

    private Double detectMinPrice(String text) {

        Pattern pattern = Pattern.compile(
                "(?:above|over|more than|minimum|at least)\\s*(?:₹|rs\\.?|inr)?\\s*([0-9]+(?:\\.[0-9]+)?)\\s*(k|thousand|lakh|lakhs)?",
                Pattern.CASE_INSENSITIVE
        );

        Matcher matcher = pattern.matcher(text);

        if (!matcher.find()) {
            return null;
        }

        return convertAmount(
                matcher.group(1),
                matcher.group(2)
        );
    }

    private Double detectRating(String text) {

        Pattern pattern = Pattern.compile(
                "(?:rating|rated)\\s*(?:of|at least|above)?\\s*([0-5](?:\\.[0-9]+)?)",
                Pattern.CASE_INSENSITIVE
        );

        Matcher matcher = pattern.matcher(text);

        if (!matcher.find()) {
            return null;
        }

        double rating = Double.parseDouble(matcher.group(1));

        if (rating < 0 || rating > 5) {
            return null;
        }

        return rating;
    }

    private Double convertAmount(String number, String unit) {

        double amount = Double.parseDouble(number);

        if (unit == null) {
            return amount;
        }

        String normalizedUnit = unit.toLowerCase(Locale.ROOT);

        if (normalizedUnit.equals("k")
                || normalizedUnit.equals("thousand")) {
            return amount * 1_000;
        }

        if (normalizedUnit.equals("lakh")
                || normalizedUnit.equals("lakhs")) {
            return amount * 100_000;
        }

        return amount;
    }

    private boolean containsAny(String text, String... values) {

        for (String value : values) {
            if (text.contains(value)) {
                return true;
            }
        }

        return false;
    }

    private ShoppingIntent emptyIntent(String message) {

        return new ShoppingIntent(
                null,
                null,
                null,
                null,
                null,
                null,
                message
        );
    }
}