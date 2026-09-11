package com.spendwise.rewards.model;

import jakarta.persistence.*;

@Entity
@Table(name = "reward_vouchers")
public class RewardVoucher {
    @Id
    private String id;

    @Column(nullable = false)
    private String partner;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private Integer costPoints;

    @Column(nullable = false)
    private String code;

    private Boolean isRedeemed;
    private Long redeemedByUserId;

    public RewardVoucher() {
        this.isRedeemed = false;
    }

    public RewardVoucher(String id, String partner, String title, Integer costPoints, String code) {
        this.id = id;
        this.partner = partner;
        this.title = title;
        this.costPoints = costPoints;
        this.code = code;
        this.isRedeemed = false;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getPartner() { return partner; }
    public void setPartner(String partner) { this.partner = partner; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public Integer getCostPoints() { return costPoints; }
    public void setCostPoints(Integer costPoints) { this.costPoints = costPoints; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public Boolean getIsRedeemed() { return isRedeemed; }
    public void setIsRedeemed(Boolean isRedeemed) { this.isRedeemed = isRedeemed; }

    public Long getRedeemedByUserId() { return redeemedByUserId; }
    public void setRedeemedByUserId(Long redeemedByUserId) { this.redeemedByUserId = redeemedByUserId; }
}
