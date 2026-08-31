package com.paypilot.controller;

import com.paypilot.model.CartItem;
import com.paypilot.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @PostMapping("/add")
    public ResponseEntity<?> addToCart(
            @RequestParam Long productId,
            @RequestParam(defaultValue = "1") int quantity
    ) {

        CartItem item =
                cartService.addProduct(productId, quantity);

        return ResponseEntity.ok(
                Map.of(
                        "status", "added",
                        "message",
                        item.getProductName()
                                + " added to your cart.",
                        "item", item,
                        "cartTotal", cartService.getTotal()
                )
        );
    }

    @GetMapping
    public ResponseEntity<?> getCart() {

        List<CartItem> items =
                cartService.getCart();

        return ResponseEntity.ok(
                Map.of(
                        "items", items,
                        "total", cartService.getTotal()
                )
        );
    }

    @DeleteMapping("/clear")
    public ResponseEntity<?> clearCart() {

        cartService.clearCart();

        return ResponseEntity.ok(
                Map.of(
                        "status", "cleared",
                        "message", "Your cart is now empty."
                )
        );
    }
}