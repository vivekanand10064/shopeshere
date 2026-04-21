package com.shopsphere.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.shopsphere.backend.model.User;
import com.shopsphere.backend.repository.UserRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // 🔐 SIGNUP
    @PostMapping("/signup")
    public String signup(@RequestBody User user) {

        // 🚫 VALIDATION
        if (user.getUsername() == null || user.getUsername().trim().isEmpty()) {
            return "Username required ❌";
        }

        if (user.getPassword() == null || user.getPassword().trim().isEmpty()) {
            return "Password required ❌";
        }

        // default role
        if (user.getRole() == null || user.getRole().isEmpty()) {
            user.setRole("USER");
        }

        // 🚫 ONLY ONE ADMIN
        if ("ADMIN".equalsIgnoreCase(user.getRole())) {
            User existingAdmin = userRepository.findByRole("ADMIN");
            if (existingAdmin != null) {
                return "Admin already exists ❌";
            }
        }

        // 🚫 DUPLICATE USERNAME
        if (userRepository.findByUsername(user.getUsername()) != null) {
            return "Username already exists ❌";
        }

        userRepository.save(user);
        return "User registered ✅";
    }

    // 🔐 LOGIN
    @PostMapping("/login")
    public User login(@RequestBody User user) {

        if (user.getUsername() == null || user.getPassword() == null) {
            throw new RuntimeException("Invalid input ❌");
        }

        User dbUser = userRepository.findByUsername(user.getUsername());

        if (dbUser != null &&
            dbUser.getPassword().equals(user.getPassword())) {
            return dbUser;
        }

        throw new RuntimeException("Invalid credentials ❌");
    }
}