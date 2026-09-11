package com.spendwise.rewards.service;

import com.spendwise.rewards.model.Challenge;
import com.spendwise.rewards.model.RewardVoucher;
import com.spendwise.rewards.model.UserRewards;
import com.spendwise.rewards.repository.ChallengeRepository;
import com.spendwise.rewards.repository.RewardVoucherRepository;
import com.spendwise.rewards.repository.UserRewardsRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class RewardsServiceTest {

    @Mock
    private UserRewardsRepository userRewardsRepository;

    @Mock
    private RewardVoucherRepository voucherRepository;

    @Mock
    private ChallengeRepository challengeRepository;

    @InjectMocks
    private RewardsService rewardsService;

    @Test
    void testGetAvailableRewards() {
        UserRewards ur = new UserRewards(1L, 18450, "Diamond", 20000, 3240.00);
        when(userRewardsRepository.findById(1L)).thenReturn(Optional.of(ur));
        RewardVoucher v = new RewardVoucher("v-1", "Woolworths", "R250 Voucher", 1200, "WW-123");
        when(voucherRepository.findByIsRedeemedFalse()).thenReturn(List.of(v));

        Map<String, Object> res = rewardsService.getAvailableRewards(1L);

        assertEquals(18450, res.get("vitalityPoints"));
        assertEquals("Diamond", res.get("tier"));
        List<?> list = (List<?>) res.get("vouchersAvailable");
        assertEquals(1, list.size());
    }

    @Test
    void testRedeemVoucherSuccess() {
        RewardVoucher v = new RewardVoucher("v-1", "Engen", "R200 Fuel", 1000, "ENG-123");
        when(voucherRepository.findById("v-1")).thenReturn(Optional.of(v));
        UserRewards ur = new UserRewards(1L, 5000, "Diamond", 20000, 1000.0);
        when(userRewardsRepository.findById(1L)).thenReturn(Optional.of(ur));

        Map<String, Object> result = rewardsService.redeemVoucher(1L, "v-1");

        assertTrue((Boolean) result.get("success"));
        assertEquals(4000, result.get("remainingPoints"));
        assertEquals("ENG-123", result.get("voucherCode"));
        assertTrue(v.getIsRedeemed());
        verify(userRewardsRepository).save(ur);
        verify(voucherRepository).save(v);
    }

    @Test
    void testRedeemVoucherInsufficientPoints() {
        RewardVoucher v = new RewardVoucher("v-1", "Woolworths", "R250 Voucher", 1200, "WW-123");
        when(voucherRepository.findById("v-1")).thenReturn(Optional.of(v));
        UserRewards ur = new UserRewards(1L, 500, "Gold", 10000, 200.0);
        when(userRewardsRepository.findById(1L)).thenReturn(Optional.of(ur));

        Map<String, Object> result = rewardsService.redeemVoucher(1L, "v-1");

        assertFalse((Boolean) result.get("success"));
        assertEquals("Insufficient Vitality points", result.get("message"));
    }
}
