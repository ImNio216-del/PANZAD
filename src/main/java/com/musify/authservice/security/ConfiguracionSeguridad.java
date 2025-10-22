package com.musify.authservice.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class ConfiguracionSeguridad {

	@Bean
	public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
	    http
	        .authorizeHttpRequests(auth -> auth
	            // Vistas Thymeleaf públicas
	            .requestMatchers("/", "/index", "/landing").permitAll()
	            // Recursos estáticos
	            .requestMatchers("/css/**", "/js/**", "/assets/**").permitAll()
	            // Cualquier otra ruta requiere autenticación
	            .anyRequest().authenticated()
	        )
	        .csrf(csrf -> csrf.disable())
	        .formLogin(form -> form.disable())
	        .httpBasic(basic -> basic.disable());

	    return http.build();
	}


    // 🔐 Aquí defines el PasswordEncoder
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
