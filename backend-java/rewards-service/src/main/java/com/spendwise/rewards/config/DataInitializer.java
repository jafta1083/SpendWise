package com.spendwise.rewards.config;

import com.spendwise.rewards.model.Challenge;
import com.spendwise.rewards.model.RewardVoucher;
import com.spendwise.rewards.model.UserRewards;
import com.spendwise.rewards.repository.ChallengeRepository;
import com.spendwise.rewards.repository.RewardVoucherRepository;
import com.spendwise.rewards.repository.UserRewardsRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initRewardsData(UserRewardsRepository userRewardsRepository,
                                             RewardVoucherRepository voucherRepository,
                                             ChallengeRepository challengeRepository) {
        return args -> {
            if (userRewardsRepository.count() == 0) {
                userRewardsRepository.save(new UserRewards(1L, 18450, "Diamond", 20000, 3240.00));
            }

            if (voucherRepository.count() == 0) {
                voucherRepository.save(new RewardVoucher("v-1", "Woolworths", "R250 Grocery Voucher", 1200, "WW-8832-SP"));
                voucherRepository.save(new RewardVoucher("v-2", "Engen", "R200 Fuel Discount", 1000, "ENG-9102-FL"));
                voucherRepository.save(new RewardVoucher("v-3", "Uber Eats", "R150 Meal Voucher", 750, "UBER-4421-FD"));
                voucherRepository.save(new RewardVoucher("v-4", "Kauai / Starbucks", "Free Coffee & Muffin", 350, "SB-1092-CF"));
            }

            if (challengeRepository.count() == 0) {
                challengeRepository.save(new Challenge("c-1", 1L, "Healthy Food Partner Challenge", "Spend R500+ at Woolworths HealthyFood partner items", 500, 80, 3, false, "apple"));
                challengeRepository.save(new Challenge("c-2", 1L, "Drive Well Wednesday", "Log 5 smooth trips on Discovery Insure drive app", 300, 100, 1, true, "car"));
                challengeRepository.save(new Challenge("c-3", 1L, "Weekly 10,000 Steps Goal", "Achieve 10,000 steps 4 days this week", 450, 75, 2, false, "fitness"));
                challengeRepository.save(new Challenge("c-4", 1L, "Smart Budget Saver", "Keep dining expenses under R500 this week", 600, 90, 5, false, "wallet"));
            }
        };
    }
}
