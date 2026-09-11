package com.spendwise.spending.service;

import com.spendwise.spending.model.Transaction;
import com.spendwise.spending.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class SpendingService {

    private final TransactionRepository transactionRepository;

    private static final Map<String, String> CATEGORY_COLORS = Map.of(
        "Groceries", "#00F2FE",
        "Fuel & Transport", "#7C3AED",
        "Fuel", "#7C3AED",
        "Utilities & Bills", "#3B82F6",
        "Utilities", "#3B82F6",
        "Dining & Entertainment", "#F59E0B",
        "Dining Out", "#F59E0B",
        "Shopping", "#10B981",
        "Health & Fitness", "#EC4899"
    );

    public SpendingService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    public List<Map<String, Object>> getTransactions(Long userId) {
        List<Transaction> list = transactionRepository.findByUserIdOrderByTransactionDateDesc(userId);
        return list.stream().map(this::toMap).collect(Collectors.toList());
    }

    @Transactional
    public Map<String, Object> createTransaction(Long userId, String merchant, String category, Double amount) {
        String id = "tx-" + System.currentTimeMillis();
        int points = calculateRewardPoints(merchant, category, amount != null ? amount : 0.0);

        Transaction tx = new Transaction(
            id,
            userId != null ? userId : 1L,
            merchant != null ? merchant : "Store Purchase",
            category != null ? category : "Shopping",
            amount != null ? amount : 0.0,
            "ZAR",
            LocalDateTime.now(),
            "Completed",
            points
        );
        tx = transactionRepository.save(tx);
        return toMap(tx);
    }

    public Map<String, Object> getTotalSpending(Long userId) {
        List<Transaction> list = transactionRepository.findByUserId(userId);
        double total = list.stream().mapToDouble(Transaction::getAmount).sum();

        Map<String, Object> resp = new HashMap<>();
        resp.put("total", Math.round(total * 100.0) / 100.0);
        resp.put("month", "August 2026");
        resp.put("changeVsLastMonth", -8.4);
        return resp;
    }

    public List<Map<String, Object>> getSpendingByCategory(Long userId) {
        List<Transaction> list = transactionRepository.findByUserId(userId);
        if (list.isEmpty()) {
            return Collections.emptyList();
        }

        Map<String, Double> categoryTotals = new HashMap<>();
        double grandTotal = 0;
        for (Transaction tx : list) {
            String cat = tx.getCategory();
            if (cat.equalsIgnoreCase("Fuel")) cat = "Fuel & Transport";
            if (cat.equalsIgnoreCase("Dining Out")) cat = "Dining & Entertainment";
            if (cat.equalsIgnoreCase("Utilities")) cat = "Utilities & Bills";

            double amt = tx.getAmount() != null ? tx.getAmount() : 0.0;
            categoryTotals.put(cat, categoryTotals.getOrDefault(cat, 0.0) + amt);
            grandTotal += amt;
        }

        List<Map<String, Object>> result = new ArrayList<>();
        for (Map.Entry<String, Double> entry : categoryTotals.entrySet()) {
            Map<String, Object> catMap = new HashMap<>();
            catMap.put("category", entry.getKey());
            double roundedAmt = Math.round(entry.getValue() * 100.0) / 100.0;
            catMap.put("amount", roundedAmt);
            double pct = grandTotal > 0 ? Math.round((roundedAmt / grandTotal) * 1000.0) / 10.0 : 0.0;
            catMap.put("percentage", pct);
            catMap.put("color", CATEGORY_COLORS.getOrDefault(entry.getKey(), "#6B7280"));
            result.add(catMap);
        }

        result.sort((a, b) -> Double.compare((Double) b.get("amount"), (Double) a.get("amount")));
        return result;
    }

    public int calculateRewardPoints(String merchant, String category, double amount) {
        if (merchant == null) return (int) Math.max(5, Math.round(amount / 20.0));
        String mLower = merchant.toLowerCase();
        if (mLower.contains("woolworths") || mLower.contains("pick n pay")) {
            return (int) Math.round((amount / 10.0) * 1.4);
        } else if (mLower.contains("engen") || mLower.contains("bp") || mLower.contains("shell")) {
            return (int) Math.round((amount / 10.0) * 1.8);
        } else if (mLower.contains("virgin active") || mLower.contains("planet fitness")) {
            return 250;
        } else if (mLower.contains("uber")) {
            return (int) Math.max(10, Math.round(amount / 12.0));
        } else {
            return (int) Math.max(5, Math.round(amount / 15.0));
        }
    }

    public Map<String, Object> toMap(Transaction tx) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", tx.getId());
        m.put("userId", tx.getUserId());
        m.put("merchant", tx.getMerchant());
        m.put("category", tx.getCategory());
        m.put("amount", tx.getAmount());
        m.put("date", tx.getDate());
        m.put("status", tx.getStatus());
        m.put("rewardsPoints", tx.getRewardsPoints());
        return m;
    }
}
