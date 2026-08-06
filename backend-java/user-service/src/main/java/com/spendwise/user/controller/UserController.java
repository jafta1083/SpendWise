package com.spendwise.user.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getUser(@PathVariable Long id) {
        Map<String, Object> user = new HashMap<>();
        user.put("id", id);
        user.put("name", "John Doe");
        user.put("email", "john.doe@example.com");
        user.put("tier", "Diamond Vitality");
        user.put("joined", "2024-01-15");
        user.put("membershipNumber", "SW-98234-ZA");

        List<Map<String, Object>> accounts = new ArrayList<>();
        Map<String, Object> acc1 = new HashMap<>();
        acc1.put("bank", "Discovery Bank");
        acc1.put("type", "Platinum Suite");
        acc1.put("number", "•••• 4821");
        acc1.put("balance", 142850.50);
        accounts.add(acc1);

        Map<String, Object> acc2 = new HashMap<>();
        acc2.put("bank", "FNB Premier");
        acc2.put("type", "Cheque");
        acc2.put("number", "•••• 9102");
        acc2.put("balance", 28400.00);
        accounts.add(acc2);

        user.put("bankAccounts", accounts);

        return ResponseEntity.ok(user);
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> registerUser(@RequestBody Map<String, Object> userData) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        Map<String, Object> user = new HashMap<>();
        user.put("id", 1);
        user.put("name", userData.getOrDefault("name", "John Doe"));
        user.put("email", userData.getOrDefault("email", "john.doe@example.com"));
        response.put("user", user);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateUser(@PathVariable Long id, @RequestBody Map<String, Object> userData) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Profile updated successfully");
        return ResponseEntity.ok(response);
    }
}
