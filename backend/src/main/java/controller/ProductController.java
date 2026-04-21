package com.shopsphere.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.shopsphere.backend.model.Product;
import com.shopsphere.backend.repository.ProductRepository;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductController {

    @Autowired
    private ProductRepository repo;

    // ✅ GET ALL
    @GetMapping
    public List<Product> getAll() {
        return repo.findAll();
    }

    // ✅ ADD (ADMIN ONLY)
    @PostMapping
    public Product add(@RequestBody Product p, @RequestParam String role) {
        if (!"ADMIN".equals(role)) {
            throw new RuntimeException("Access denied ❌");
        }
        return repo.save(p);
    }

    // ✅ UPDATE (ADMIN ONLY)
    @PutMapping("/{id}")
    public Product update(@PathVariable Long id,
                          @RequestBody Product updated,
                          @RequestParam String role) {

        if (!"ADMIN".equals(role)) {
            throw new RuntimeException("Access denied ❌");
        }

        Product p = repo.findById(id).orElseThrow();

        p.setName(updated.getName());
        p.setPrice(updated.getPrice());
        p.setDescription(updated.getDescription());
        p.setImage(updated.getImage());

        return repo.save(p);
    }

    // ✅ DELETE (ADMIN ONLY)
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id,
                         @RequestParam String role) {

        if (!"ADMIN".equals(role)) {
            throw new RuntimeException("Access denied ❌");
        }

        repo.deleteById(id);
        return "Deleted ✅";
    }
}