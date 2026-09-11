package com.spendwise.rewards.model;

import jakarta.persistence.*;

@Entity
@Table(name = "challenges")
public class Challenge {
    @Id
    private String id;

    private Long userId;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String description;

    private Integer rewardPoints;
    private Integer progress;
    private Integer expiresDays;
    private Boolean completed;
    private String icon;

    public Challenge() {
        this.completed = false;
        this.progress = 0;
        this.expiresDays = 7;
        this.icon = "apple";
    }

    public Challenge(String id, Long userId, String title, String description, Integer rewardPoints, Integer progress, Integer expiresDays, Boolean completed, String icon) {
        this.id = id;
        this.userId = userId;
        this.title = title;
        this.description = description;
        this.rewardPoints = rewardPoints;
        this.progress = progress != null ? progress : 0;
        this.expiresDays = expiresDays != null ? expiresDays : 7;
        this.completed = completed != null ? completed : false;
        this.icon = icon != null ? icon : "apple";
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Integer getRewardPoints() { return rewardPoints; }
    public void setRewardPoints(Integer rewardPoints) { this.rewardPoints = rewardPoints; }

    public Integer getProgress() { return progress; }
    public void setProgress(Integer progress) { this.progress = progress; }

    public Integer getExpiresDays() { return expiresDays; }
    public void setExpiresDays(Integer expiresDays) { this.expiresDays = expiresDays; }

    public Boolean getCompleted() { return completed; }
    public void setCompleted(Boolean completed) { this.completed = completed; }

    public String getIcon() { return icon; }
    public void setIcon(String icon) { this.icon = icon; }
}
