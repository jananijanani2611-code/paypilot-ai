package com.paypilot.service;

import com.paypilot.model.CartItem;
import com.paypilot.model.Product;
import com.paypilot.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CartService {

    private final ProductRepository productRepository;

    private final List<CartItem> cart = new ArrayList<>();

    public CartService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public CartItem addProduct(Long productId, int quantity) {

        if (quantity <= 0) {
            throw new IllegalArgumentException(
                    "Quantity must be greater than zero."
            );
        }

        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Product with ID "
                                        + productId
                                        + " was not found."
                        )
                );

        if (product.getStock() < quantity) {
            throw new IllegalArgumentException(
                    "Not enough stock available for "
                            + product.getName()
                            + "."
            );
        }

        CartItem existingItem = cart.stream()
                .filter(item ->
                        item.getProductId().equals(productId))
                .findFirst()
                .orElse(null);

        if (existingItem != null) {

            int newQuantity =
                    existingItem.getQuantity() + quantity;

            if (product.getStock() < newQuantity) {
                throw new IllegalArgumentException(
                        "You cannot add more than "
                                + product.getStock()
                                + " units of "
                                + product.getName()
                                + "."
                );
            }

            existingItem.setQuantity(newQuantity);

            return existingItem;
        }

        CartItem item = new CartItem(
                product.getId(),
                product.getName(),
                product.getPrice(),
                quantity
        );

        cart.add(item);

        return item;
    }

    public List<CartItem> getCart() {
        return new ArrayList<>(cart);
    }

    public double getTotal() {

        return cart.stream()
                .mapToDouble(CartItem::getTotal)
                .sum();
    }

    public int getItemCount() {

        return cart.stream()
                .mapToInt(CartItem::getQuantity)
                .sum();
    }

    public void clearCart() {
        cart.clear();
    }
}