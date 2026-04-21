package com.shopsphere.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.shopsphere.backend.model.Order;
import com.shopsphere.backend.repository.OrderRepository;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173")
public class OrderController {

    @Autowired
    private OrderRepository repo;

    // ✅ SAVE ORDER
    @PostMapping
    public Order save(@RequestBody Order order) {

        order.setStatus("PLACED");
        order.setCreatedAt(java.time.LocalDateTime.now().toString());

        Order saved = repo.save(order);

        // 🔥 AUTO STATUS UPDATE
        new Thread(() -> {
            try {
                Thread.sleep(5000);
                saved.setStatus("SHIPPED");
                repo.save(saved);

                Thread.sleep(5000);
                saved.setStatus("DELIVERED");
                repo.save(saved);

            } catch (Exception e) {
                e.printStackTrace();
            }
        }).start();

        return saved;
    }

    // ✅ GET ORDERS BY USER
    @GetMapping("/{username}")
    public List<Order> getOrders(@PathVariable String username) {
        return repo.findByUsername(username);
    }
}