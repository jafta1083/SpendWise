package com.spendwise.rewards.model;

import jakarta.persistence.*;

@Entity
@Table(name = "user_rewards")
public class UserRewards {
    @Id
    private Long userId;

    private Integer vitalityPoints;
    private String tier;
    private Integer nextTierPoints;
    private Double cashbackEarned;

    public UserRewards() {}

    public UserRewards(Long userId, Integer vitalityPoints, String tier, Integer nextTierPoints, Double cashbackEarned) {
        this.userId = userId;
        this.vitalityPoints = vitalityPoints;
        this.tier = tier != null ? tier : "Diamond";
        this.nextTierPoints = nextTierPoints != null ? nextTierPoints : 20000;
        this.cashbackEarned = cashbackEarned != null ? cashbackEarned : 0.0;
    }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Integer getVitalityPoints() { return vitalityPoints; }
    public void setVitalityPoints(Integer vitalityPoints) { this.vitalityPoints = vitalityPoints; }

    public String getTier() { return tier; }
    public void setTier(String tier) { this.tier = tier; }

    public Integer getNextTierPoints() { return nextTierPoints; }
    public void setNextTierPoints(Integer nextTierPoints) { this.nextTierPoints = nextTierPoints; }

    public Double getCashbackEarned() { return cashbackEarned; }
    public void setCashbackEarned(Double cashbackEarned) { this.cashbackEarned = cashbackEarned; }
}
