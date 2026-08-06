package com.spendwise.rewards.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/rewards")
public class RewardsController {

    @GetMapping("/available/{userId}")
    public ResponseEntity<Map<String, Object>> getAvailableRewards(@PathVariable Long userId) {
        Map<String, Object> data = new HashMap<>();
        data.put("vitalityPoints", 18450);
        data.put("tier", "Diamond");
        data.put("nextTierPoints", 20000);
        data.put("cashbackEarned", 3240.00);

        List<Map<String, Object>> vouchers = new ArrayList<>();
        vouchers.add(createVoucher("v-1", "Woolworths", "R250 Grocery Voucher", 1200, "WW-8832-SP"));
        vouchers.add(createVoucher("v-2", "Engen", "R200 Fuel Discount", 1000, "ENG-9102-FL"));
        vouchers.add(createVoucher("v-3", "Uber Eats", "R150 Meal Voucher", 750, "UBER-4421-FD"));
        vouchers.add(createVoucher("v-4", "Kauai / Starbucks", "Free Coffee & Muffin", 350, "SB-1092-CF"));
        data.put("vouchersAvailable", vouchers);

        return ResponseEntity.ok(data);
    }

    @GetMapping("/challenges")
    public ResponseEntity<List<Map<String, Object>>> getActiveChallenges() {
        List<Map<String, Object>> challenges = new ArrayList<>();
        challenges.add(createChallenge("c-1", "Healthy Food Partner Challenge", "Spend R500+ at Woolworths HealthyFood partner items", 500, 80, 3, false, "apple"));
        challenges.add(createChallenge("c-2", "Drive Well Wednesday", "Log 5 smooth trips on Discovery Insure drive app", 300, 100, 1, true, "car"));
        challenges.add(createChallenge("c-3", "Weekly 10,000 Steps Goal", "Achieve 10,000 steps 4 days this week", 450, 75, 2, false, "fitness"));
        challenges.add(createChallenge("c-4", "Smart Budget Saver", "Keep dining expenses under R500 this week", 600, 90, 5, false, "wallet"));
        return ResponseEntity.ok(challenges);
    }

    private Map<String, Object> createVoucher(String id, String partner, String title, int costPoints, String code) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", id);
        m.put("partner", partner);
        m.put("title", title);
        m.put("costPoints", costPoints);
        m.put("code", code);
        return m;
    }

    private Map<String, Object> createChallenge(String id, String title, String description, int rewardPoints, int progress, int expiresDays, boolean completed, String icon) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", id);
        m.put("title", title);
        m.put("description", description);
        m.put("rewardPoints", rewardPoints);
        m.put("progress", progress);
        m.put("expiresDays", expiresDays);
        m.put("completed", completed);
        m.put("icon", icon);
        return m;
    }
}
