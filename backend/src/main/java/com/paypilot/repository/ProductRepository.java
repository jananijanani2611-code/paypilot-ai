package com.paypilot.repository;

import com.paypilot.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Find products by category
    List<Product> findByCategoryIgnoreCase(String category);

    // Find products by brand
    List<Product> findByBrandIgnoreCase(String brand);

    // Find products within a price range
    List<Product> findByPriceBetween(double minPrice, double maxPrice);

    // Find products matching a category and price range
    List<Product> findByCategoryIgnoreCaseAndPriceBetween(
            String category,
            double minPrice,
            double maxPrice
    );

    // Find products with good ratings
    List<Product> findByRatingGreaterThanEqual(double rating);
}