package com.paypilot.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            // Allow frontend requests from the React/Vite application
            .cors(cors -> {})

            // API testing/development does not use CSRF tokens
            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

                // Health check
                .requestMatchers("/api/health").permitAll()

                // Product Store
                .requestMatchers("/api/products/**").permitAll()

                // AI Product Discovery
                .requestMatchers("/api/discovery/**").permitAll()

                // Intent detection
                .requestMatchers("/api/intent/**").permitAll()

                // Payment APIs
                .requestMatchers("/api/payments/**").permitAll()

                // Risk APIs
                .requestMatchers("/api/risk/**").permitAll()

                // Transaction APIs
                .requestMatchers("/api/transactions/**").permitAll()

                // H2 Database Console
                .requestMatchers("/h2-console/**").permitAll()

                // Allow browser CORS preflight requests
                .requestMatchers(
                    org.springframework.http.HttpMethod.OPTIONS,
                    "/**"
                ).permitAll()

                // Everything else requires authentication
                .anyRequest().authenticated()
            )

            // Required for H2 console iframe
            .headers(headers ->
                headers.frameOptions(frame ->
                    frame.sameOrigin()
                )
            );

        return http.build();
    }
}