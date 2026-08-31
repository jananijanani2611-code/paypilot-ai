package com.paypilot.service;

import com.paypilot.model.Product;
import com.paypilot.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Get all products
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    // Get one product by ID
    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    // Search products by category
    public List<Product> getProductsByCategory(String category) {
        return productRepository.findByCategoryIgnoreCase(category);
    }

    // Search products by brand
    public List<Product> getProductsByBrand(String brand) {
        return productRepository.findByBrandIgnoreCase(brand);
    }

    // Find products within a budget
    public List<Product> getProductsByPriceRange(
            double minPrice,
            double maxPrice
    ) {
        return productRepository.findByPriceBetween(minPrice, maxPrice);
    }

    // Find products by category and budget
    public List<Product> getProductsByCategoryAndPrice(
            String category,
            double minPrice,
            double maxPrice
    ) {
        return productRepository
                .findByCategoryIgnoreCaseAndPriceBetween(
                        category,
                        minPrice,
                        maxPrice
                );
    }

    // Find products with a minimum rating
    public List<Product> getHighlyRatedProducts(double minimumRating) {
        return productRepository
                .findByRatingGreaterThanEqual(minimumRating);
    }

    // Add a new product
    public Product addProduct(Product product) {
        return productRepository.save(product);
    }

    // Update an existing product
    public Product updateProduct(Long id, Product updatedProduct) {

        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Product not found with ID: " + id)
                );

        existingProduct.setName(updatedProduct.getName());
        existingProduct.setCategory(updatedProduct.getCategory());
        existingProduct.setDescription(updatedProduct.getDescription());
        existingProduct.setPrice(updatedProduct.getPrice());
        existingProduct.setRating(updatedProduct.getRating());
        existingProduct.setStock(updatedProduct.getStock());
        existingProduct.setBrand(updatedProduct.getBrand());
        existingProduct.setImageUrl(updatedProduct.getImageUrl());

        return productRepository.save(existingProduct);
    }

    // Delete a product
    public void deleteProduct(Long id) {

        if (!productRepository.existsById(id)) {
            throw new RuntimeException("Product not found with ID: " + id);
        }

        productRepository.deleteById(id);
    }
}