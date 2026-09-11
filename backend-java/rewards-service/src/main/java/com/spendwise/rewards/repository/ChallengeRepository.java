package com.spendwise.rewards.repository;

import com.spendwise.rewards.model.Challenge;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChallengeRepository extends JpaRepository<Challenge, String> {
    List<Challenge> findByUserIdOrUserIdIsNull(Long userId);
}
