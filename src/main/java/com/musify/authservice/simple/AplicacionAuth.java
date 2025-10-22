package com.musify.authservice.simple;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = "com.musify.authservice")
@EnableJpaRepositories(basePackages = "com.musify.authservice.repository")
@EntityScan(basePackages = "com.musify.authservice.model") 
public class AplicacionAuth {
    public static void main(String[] args) {
        SpringApplication.run(AplicacionAuth.class, args);
    }
}
