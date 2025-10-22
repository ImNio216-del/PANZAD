package com.musify.authservice.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class VistaController {

    @GetMapping("/")
    public String landing() {
        return "landing";
    }

    @GetMapping("/index")
    public String index() {
        return "index";
    }
}

