package com.musify.authservice.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/status")
    public String status() {
        return "✅ AuthService funcionando correctamente en el puerto 8080";
    }
}
