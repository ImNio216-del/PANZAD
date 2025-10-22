package com.musify.authservice.simple.service;

import com.musify.authservice.model.Usuario;
import com.musify.authservice.repository.RepositorioUsuario;
import com.musify.authservice.security.JwtServicio;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class ServicioAutenticacion {

    private final RepositorioUsuario repositorioUsuario;
    private final PasswordEncoder passwordEncoder;
    private final JwtServicio jwtServicio;

    public ServicioAutenticacion(RepositorioUsuario repositorioUsuario,
                                 PasswordEncoder passwordEncoder,
                                 JwtServicio jwtServicio) {
        this.repositorioUsuario = repositorioUsuario;
        this.passwordEncoder = passwordEncoder;
        this.jwtServicio = jwtServicio;
    }

    public void registrar(Usuario usuario) {
        usuario.setPassword(passwordEncoder.encode(usuario.getPassword()));
        repositorioUsuario.save(usuario);
    }

    public String autenticar(String email, String password) {
        Usuario usuario = repositorioUsuario.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        if (!passwordEncoder.matches(password, usuario.getPassword())) {
            throw new RuntimeException("Contraseña incorrecta");
        }

        return jwtServicio.generarToken(usuario);
    }
}
