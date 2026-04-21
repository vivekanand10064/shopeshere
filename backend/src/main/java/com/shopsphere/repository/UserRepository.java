package com.shopsphere.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.shopsphere.backend.model.User;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByUsername(String username);

    User findByRole(String role); // for admin check
}