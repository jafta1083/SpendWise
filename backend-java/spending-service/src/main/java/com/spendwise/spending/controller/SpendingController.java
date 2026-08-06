package com.spendwise.spending.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/spending")
public class SpendingController {

    @GetMapping("/transactions/user/{userId}")
    public ResponseEntity<List<Map<String, Object>>> getTransactions(@PathVariable Long userId) {
        List<Map<String, Object>> txs = new ArrayList<>();

        txs.add(createTx("tx-1", "Woolworths Food", "Groceries", 845.50, "2026-08-05", "Completed", 120));
        txs.add(createTx("tx-2", "Engen QuickShop", "Fuel", 950.00, "2026-08-04", "Completed", 180));
        txs.add(createTx("tx-3", "Uber Eats", "Dining Out", 320.00, "2026-08-03", "Completed", 25));
        txs.add(createTx("tx-4", "Virgin Active Gym", "Health & Fitness", 690.00, "2026-08-01", "Completed", 250));
        txs.add(createTx("tx-5", "Takealot Online", "Shopping", 1450.00, "2026-07-29", "Completed", 95));
        txs.add(createTx("tx-6", "Eskom Prepaid", "Utilities", 1200.00, "2026-07-28", "Completed", 50));

        return ResponseEntity.ok(txs);
    }

    @PostMapping("/transactions")
    public ResponseEntity<Map<String, Object>> createTransaction(@RequestBody Map<String, Object> transaction) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        Map<String, Object> tx = new HashMap<>(transaction);
        tx.put("id", "tx-" + System.currentTimeMillis());
        tx.put("date", new Date().toString());
        response.put("transaction", tx);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/total/user/{userId}")
    public ResponseEntity<Map<String, Object>> getTotalSpending(@PathVariable Long userId) {
        Map<String, Object> total = new HashMap<>();
        total.put("total", 5455.50);
        total.put("month", "August 2026");
        total.put("changeVsLastMonth", -8.4);
        return ResponseEntity.ok(total);
    }

    @GetMapping("/category/user/{userId}")
    public ResponseEntity<List<Map<String, Object>>> getSpendingByCategory(@PathVariable Long userId) {
        List<Map<String, Object>> cats = new ArrayList<>();
        cats.add(createCat("Groceries", 1850.00, 33.9, "#00F2FE"));
        cats.add(createCat("Fuel & Transport", 1200.00, 22.0, "#7C3AED"));
        cats.add(createCat("Utilities & Bills", 1100.00, 20.1, "#3B82F6"));
        cats.add(createCat("Dining & Entertainment", 750.00, 13.7, "#F59E0B"));
        cats.add(createCat("Shopping", 555.50, 10.3, "#10B981"));
        return ResponseEntity.ok(cats);
    }

    private Map<String, Object> createTx(String id, String merchant, String category, double amount, String date, String status, int points) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", id);
        m.put("merchant", merchant);
        m.put("category", category);
        m.put("amount", amount);
        m.put("date", date);
        m.put("status", status);
        m.put("rewardsPoints", points);
        return m;
    }

    private Map<String, Object> createCat(String category, double amount, double percentage, String color) {
        Map<String, Object> m = new HashMap<>();
        m.put("category", category);
        m.put("amount", amount);
        m.put("percentage", percentage);
        m.put("color", color);
        return m;
    }
}
