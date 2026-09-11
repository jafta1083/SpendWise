package com.spendwise.rewards.service;

import com.spendwise.rewards.model.Challenge;
import com.spendwise.rewards.model.RewardVoucher;
import com.spendwise.rewards.model.UserRewards;
import com.spendwise.rewards.repository.ChallengeRepository;
import com.spendwise.rewards.repository.RewardVoucherRepository;
import com.spendwise.rewards.repository.UserRewardsRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class RewardsService {

    private final UserRewardsRepository userRewardsRepository;
    private final RewardVoucherRepository voucherRepository;
    private final ChallengeRepository challengeRepository;

    public RewardsService(UserRewardsRepository userRewardsRepository,
                          RewardVoucherRepository voucherRepository,
                          ChallengeRepository challengeRepository) {
        this.userRewardsRepository = userRewardsRepository;
        this.voucherRepository = voucherRepository;
        this.challengeRepository = challengeRepository;
    }

    public Map<String, Object> getAvailableRewards(Long userId) {
        UserRewards rewards = userRewardsRepository.findById(userId != null ? userId : 1L)
                .orElse(new UserRewards(userId != null ? userId : 1L, 18450, "Diamond", 20000, 3240.00));

        List<RewardVoucher> vouchers = voucherRepository.findByIsRedeemedFalse();
        List<Map<String, Object>> voucherList = vouchers.stream().map(v -> {
            Map<String, Object> m = new HashMap<>();
            m.put("id", v.getId());
            m.put("partner", v.getPartner());
            m.put("title", v.getTitle());
            m.put("costPoints", v.getCostPoints());
            m.put("code", v.getCode());
            return m;
        }).collect(Collectors.toList());

        Map<String, Object> resp = new HashMap<>();
        resp.put("vitalityPoints", rewards.getVitalityPoints());
        resp.put("tier", rewards.getTier());
        resp.put("nextTierPoints", rewards.getNextTierPoints());
        resp.put("cashbackEarned", rewards.getCashbackEarned());
        resp.put("vouchersAvailable", voucherList);
        return resp;
    }

    public List<Map<String, Object>> getActiveChallenges() {
        List<Challenge> challenges = challengeRepository.findAll();
        return challenges.stream().map(c -> {
            Map<String, Object> m = new HashMap<>();
            m.put("id", c.getId());
            m.put("title", c.getTitle());
            m.put("description", c.getDescription());
            m.put("rewardPoints", c.getRewardPoints());
            m.put("progress", c.getProgress());
            m.put("expiresDays", c.getExpiresDays());
            m.put("completed", c.getCompleted());
            m.put("icon", c.getIcon());
            return m;
        }).collect(Collectors.toList());
    }

    @Transactional
    public Map<String, Object> redeemVoucher(Long userId, String voucherId) {
        Map<String, Object> result = new HashMap<>();
        Optional<RewardVoucher> voucherOpt = voucherRepository.findById(voucherId);
        if (voucherOpt.isEmpty() || Boolean.TRUE.equals(voucherOpt.get().getIsRedeemed())) {
            result.put("success", false);
            result.put("message", "Voucher not available or already redeemed");
            return result;
        }

        RewardVoucher voucher = voucherOpt.get();
        UserRewards rewards = userRewardsRepository.findById(userId)
                .orElse(new UserRewards(userId, 18450, "Diamond", 20000, 3240.00));

        if (rewards.getVitalityPoints() < voucher.getCostPoints()) {
            result.put("success", false);
            result.put("message", "Insufficient Vitality points");
            return result;
        }

        rewards.setVitalityPoints(rewards.getVitalityPoints() - voucher.getCostPoints());
        userRewardsRepository.save(rewards);

        voucher.setIsRedeemed(true);
        voucher.setRedeemedByUserId(userId);
        voucherRepository.save(voucher);

        result.put("success", true);
        result.put("message", "Voucher redeemed successfully!");
        result.put("remainingPoints", rewards.getVitalityPoints());
        result.put("voucherCode", voucher.getCode());
        return result;
    }
}
