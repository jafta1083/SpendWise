package com.spendwise.spending.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Entity
@Table(name = "transactions")
public class Transaction {
    @Id
    private String id;

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false)
    private String merchant;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false)
    private Double amount;

    private String currency;
    private LocalDateTime transactionDate;
    private String status;
    private Integer rewardsPoints;

    public Transaction() {
        this.currency = "ZAR";
        this.status = "Completed";
        this.transactionDate = LocalDateTime.now();
    }

    public Transaction(String id, Long userId, String merchant, String category, Double amount, String currency, LocalDateTime transactionDate, String status, Integer rewardsPoints) {
        this.id = id;
        this.userId = userId;
        this.merchant = merchant;
        this.category = category;
        this.amount = amount;
        this.currency = currency != null ? currency : "ZAR";
        this.transactionDate = transactionDate != null ? transactionDate : LocalDateTime.now();
        this.status = status != null ? status : "Completed";
        this.rewardsPoints = rewardsPoints != null ? rewardsPoints : 0;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getMerchant() { return merchant; }
    public void setMerchant(String merchant) { this.merchant = merchant; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }

    public LocalDateTime getTransactionDate() { return transactionDate; }
    public void setTransactionDate(LocalDateTime transactionDate) { this.transactionDate = transactionDate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Integer getRewardsPoints() { return rewardsPoints; }
    public void setRewardsPoints(Integer rewardsPoints) { this.rewardsPoints = rewardsPoints; }

    public String getDate() {
        return transactionDate != null ? transactionDate.format(DateTimeFormatter.ofPattern("yyyy-MM-dd")) : "";
    }
}
