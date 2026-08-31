package com.paypilot.config;

import com.paypilot.model.Product;
import com.paypilot.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner loadSampleProducts(ProductRepository productRepository) {

        return args -> {

            // Don't add the products again if they already exist.
            if (productRepository.count() > 0) {
                return;
            }

            productRepository.save(
                    new Product(
                            "ASUS Vivobook 15",
                            "Laptop",
                            "15.6-inch laptop with Intel Core i5, 16GB RAM and 512GB SSD. Great for coding and college work.",
                            57999,
                            4.5,
                            12,
                            "ASUS",
                            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
                    )
            );

            productRepository.save(
                    new Product(
                            "Lenovo IdeaPad Slim 5",
                            "Laptop",
                            "Slim laptop with AMD Ryzen 5, 16GB RAM and 512GB SSD. Designed for productivity and programming.",
                            54999,
                            4.4,
                            15,
                            "Lenovo",
                            "https://images.unsplash.com/photo-1517336714739-489689fd1ca8"
                    )
            );

            productRepository.save(
                    new Product(
                            "HP Pavilion 14",
                            "Laptop",
                            "Compact 14-inch laptop with Intel Core i5, 16GB RAM and 512GB SSD.",
                            59999,
                            4.3,
                            8,
                            "HP",
                            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
                    )
            );

            productRepository.save(
                    new Product(
                            "Acer Aspire 5",
                            "Laptop",
                            "Affordable performance laptop with Intel Core i5, 16GB RAM and 512GB SSD.",
                            47999,
                            4.2,
                            20,
                            "Acer",
                            "https://images.unsplash.com/photo-1541807084-5c52b6b3adef"
                    )
            );

            productRepository.save(
                    new Product(
                            "Dell Inspiron 15",
                            "Laptop",
                            "Reliable 15-inch laptop suitable for programming, office work and everyday use.",
                            52999,
                            4.3,
                            10,
                            "Dell",
                            "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6"
                    )
            );

            productRepository.save(
                    new Product(
                            "Sony WH-1000XM5",
                            "Headphones",
                            "Premium wireless headphones with active noise cancellation and long battery life.",
                            29999,
                            4.7,
                            7,
                            "Sony",
                            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
                    )
            );

            productRepository.save(
                    new Product(
                            "JBL Tune 770NC",
                            "Headphones",
                            "Wireless noise-cancelling headphones with powerful bass and long battery life.",
                            5999,
                            4.4,
                            25,
                            "JBL",
                            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
                    )
            );

            productRepository.save(
                    new Product(
                            "Apple AirPods Pro",
                            "Earbuds",
                            "Premium wireless earbuds with active noise cancellation and spatial audio.",
                            24999,
                            4.6,
                            9,
                            "Apple",
                            "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434"
                    )
            );

            productRepository.save(
                    new Product(
                            "Samsung Galaxy Buds",
                            "Earbuds",
                            "Compact wireless earbuds with active noise cancellation and clear sound.",
                            8999,
                            4.3,
                            18,
                            "Samsung",
                            "https://images.unsplash.com/photo-1590658268037-6bf12165a8df"
                    )
            );

            productRepository.save(
                    new Product(
                            "Nike Revolution 7",
                            "Running Shoes",
                            "Lightweight running shoes designed for daily running and comfortable training.",
                            2999,
                            4.5,
                            30,
                            "Nike",
                            "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
                    )
            );

            productRepository.save(
                    new Product(
                            "Adidas Runfalcon 5",
                            "Running Shoes",
                            "Comfortable everyday running shoes with responsive cushioning.",
                            2799,
                            4.4,
                            22,
                            "Adidas",
                            "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
                    )
            );

            productRepository.save(
                    new Product(
                            "Puma Softride",
                            "Running Shoes",
                            "Soft and comfortable running shoes suitable for daily fitness activities.",
                            2499,
                            4.2,
                            17,
                            "Puma",
                            "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
                    )
            );

            productRepository.save(
                    new Product(
                            "Apple Watch SE",
                            "Smartwatch",
                            "Smartwatch with fitness tracking, notifications and health-focused features.",
                            29999,
                            4.6,
                            6,
                            "Apple",
                            "https://images.unsplash.com/photo-1546868871-7041f2a55e17"
                    )
            );

            productRepository.save(
                    new Product(
                            "Samsung Galaxy Watch",
                            "Smartwatch",
                            "Smartwatch with fitness tracking, sleep monitoring and smartphone integration.",
                            19999,
                            4.4,
                            11,
                            "Samsung",
                            "https://images.unsplash.com/photo-1546868871-7041f2a55e17"
                    )
            );

            productRepository.save(
                    new Product(
                            "Logitech MX Master 3S",
                            "Mouse",
                            "Ergonomic wireless mouse designed for productivity and long working sessions.",
                            8999,
                            4.7,
                            14,
                            "Logitech",
                            "https://images.unsplash.com/photo-1527814050087-3793815479db"
                    )
            );

            System.out.println("==========================================");
            System.out.println("PayPilot: Sample products loaded successfully");
            System.out.println("Total products: " + productRepository.count());
            System.out.println("==========================================");
        };
    }
}