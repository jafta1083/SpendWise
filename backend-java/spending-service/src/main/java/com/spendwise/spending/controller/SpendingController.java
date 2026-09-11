package com.spendwise.spending.controller;

import com.spendwise.spending.service.SpendingService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/spending")
public class SpendingController {

    private final SpendingService spendingService;

    public SpendingController(SpendingService spendingService) {
        this.spendingService = spendingService;
    }

    @GetMapping("/transactions/user/{userId}")
    public ResponseEntity<List<Map<String, Object>>> getTransactions(
            @PathVariable Long userId,
            @RequestHeader(value = "X-User-Id", required = false) Long headerUserId) {
        Long targetUserId = headerUserId != null ? headerUserId : userId;
        return ResponseEntity.ok(spendingService.getTransactions(targetUserId));
    }

    @PostMapping("/transactions")
    public ResponseEntity<Map<String, Object>> createTransaction(
            @RequestBody Map<String, Object> payload,
            @RequestHeader(value = "X-User-Id", required = false) Long headerUserId) {
        Long userId = headerUserId;
        if (userId == null && payload.containsKey("userId")) {
            try {
                userId = Long.valueOf(String.valueOf(payload.get("userId")));
            } catch (Exception ignored) {}
        }
        if (userId == null) {
            userId = 1L;
        }

        String merchant = payload.containsKey("merchant") ? String.valueOf(payload.get("merchant")) : "Purchase";
        String category = payload.containsKey("category") ? String.valueOf(payload.get("category")) : "Shopping";
        Double amount = 0.0;
        if (payload.containsKey("amount")) {
            try {
                amount = Double.valueOf(String.valueOf(payload.get("amount")));
            } catch (Exception ignored) {}
        }

        Map<String, Object> createdTx = spendingService.createTransaction(userId, merchant, category, amount);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("transaction", createdTx);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/total/user/{userId}")
    public ResponseEntity<Map<String, Object>> getTotalSpending(
            @PathVariable Long userId,
            @RequestHeader(value = "X-User-Id", required = false) Long headerUserId) {
        Long targetUserId = headerUserId != null ? headerUserId : userId;
        return ResponseEntity.ok(spendingService.getTotalSpending(targetUserId));
    }

    @GetMapping("/category/user/{userId}")
    public ResponseEntity<List<Map<String, Object>>> getSpendingByCategory(
            @PathVariable Long userId,
            @RequestHeader(value = "X-User-Id", required = false) Long headerUserId) {
        Long targetUserId = headerUserId != null ? headerUserId : userId;
        return ResponseEntity.ok(spendingService.getSpendingByCategory(targetUserId));
    }
}
