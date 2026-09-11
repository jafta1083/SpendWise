package com.spendwise.rewards.repository;

import com.spendwise.rewards.model.UserRewards;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRewardsRepository extends JpaRepository<UserRewards, Long> {
}
