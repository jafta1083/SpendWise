package com.spendwise.rewards.repository;

import com.spendwise.rewards.model.RewardVoucher;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RewardVoucherRepository extends JpaRepository<RewardVoucher, String> {
    List<RewardVoucher> findByIsRedeemedFalse();
    List<RewardVoucher> findByRedeemedByUserId(Long userId);
}
