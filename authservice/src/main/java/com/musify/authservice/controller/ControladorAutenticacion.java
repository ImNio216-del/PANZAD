package com.musify.authservice.controller;

import com.musify.authservice.model.Usuario;
import com.musify.authservice.simple.service.ServicioAutenticacion;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class ControladorAutenticacion {

    private final ServicioAutenticacion servicioAutenticacion;

    public ControladorAutenticacion(ServicioAutenticacion servicioAutenticacion) {
        this.servicioAutenticacion = servicioAutenticacion;
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody Usuario usuario) {
        String token = servicioAutenticacion.autenticar(usuario.getEmail(), usuario.getPassword());
        return ResponseEntity.ok(token);
    }

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody Usuario usuario) {
        servicioAutenticacion.registrar(usuario);
        return ResponseEntity.ok("Usuario registrado correctamente");
    }
}
