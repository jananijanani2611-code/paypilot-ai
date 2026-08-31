package com.paypilot.controller;

import com.paypilot.model.Product;
import com.paypilot.service.ProductService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // GET /api/products
    // Returns all available products
    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }

    // GET /api/products/{id}
    // Returns one product
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {

        return productService.getProductById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // GET /api/products/category/Laptop
    // Returns products from a category
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Product>> getByCategory(
            @PathVariable String category
    ) {
        return ResponseEntity.ok(
                productService.getProductsByCategory(category)
        );
    }

    // GET /api/products/brand/ASUS
    // Returns products from a brand
    @GetMapping("/brand/{brand}")
    public ResponseEntity<List<Product>> getByBrand(
            @PathVariable String brand
    ) {
        return ResponseEntity.ok(
                productService.getProductsByBrand(brand)
        );
    }

    // GET /api/products/budget?min=10000&max=60000
    // Finds products within a budget
    @GetMapping("/budget")
    public ResponseEntity<List<Product>> getByBudget(
            @RequestParam double min,
            @RequestParam double max
    ) {
        return ResponseEntity.ok(
                productService.getProductsByPriceRange(min, max)
        );
    }

    // GET /api/products/search?category=Laptop&min=30000&max=60000
    // Finds products matching category + budget
    @GetMapping("/search")
    public ResponseEntity<List<Product>> searchProducts(
            @RequestParam String category,
            @RequestParam double min,
            @RequestParam double max
    ) {
        return ResponseEntity.ok(
                productService.getProductsByCategoryAndPrice(
                        category,
                        min,
                        max
                )
        );
    }

    // GET /api/products/rating?minimum=4.0
    // Returns highly rated products
    @GetMapping("/rating")
    public ResponseEntity<List<Product>> getHighlyRatedProducts(
            @RequestParam double minimum
    ) {
        return ResponseEntity.ok(
                productService.getHighlyRatedProducts(minimum)
        );
    }

    // POST /api/products
    // Adds a new product
    @PostMapping
    public ResponseEntity<Product> addProduct(
            @RequestBody Product product
    ) {
        Product savedProduct = productService.addProduct(product);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedProduct);
    }

    // PUT /api/products/{id}
    // Updates an existing product
    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id,
            @RequestBody Product product
    ) {
        try {
            Product updatedProduct =
                    productService.updateProduct(id, product);

            return ResponseEntity.ok(updatedProduct);

        } catch (RuntimeException exception) {
            return ResponseEntity.notFound().build();
        }
    }

    // DELETE /api/products/{id}
    // Deletes a product
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(
            @PathVariable Long id
    ) {
        try {
            productService.deleteProduct(id);

            return ResponseEntity.noContent().build();

        } catch (RuntimeException exception) {
            return ResponseEntity.notFound().build();
        }
    }
}