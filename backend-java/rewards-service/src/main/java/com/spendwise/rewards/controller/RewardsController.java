package com.spendwise.rewards.controller;

import com.spendwise.rewards.service.RewardsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/rewards")
public class RewardsController {

    private final RewardsService rewardsService;

    public RewardsController(RewardsService rewardsService) {
        this.rewardsService = rewardsService;
    }

    @GetMapping("/available/{userId}")
    public ResponseEntity<Map<String, Object>> getAvailableRewards(
            @PathVariable Long userId,
            @RequestHeader(value = "X-User-Id", required = false) Long headerUserId) {
        Long targetUserId = headerUserId != null ? headerUserId : userId;
        return ResponseEntity.ok(rewardsService.getAvailableRewards(targetUserId));
    }

    @GetMapping("/challenges")
    public ResponseEntity<List<Map<String, Object>>> getActiveChallenges() {
        return ResponseEntity.ok(rewardsService.getActiveChallenges());
    }

    @PostMapping("/redeem")
    public ResponseEntity<Map<String, Object>> redeemVoucher(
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
        String voucherId = String.valueOf(payload.get("voucherId"));
        Map<String, Object> result = rewardsService.redeemVoucher(userId, voucherId);
        return ResponseEntity.ok(result);
    }
}
