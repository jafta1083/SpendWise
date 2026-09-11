package com.spendwise.rewards.controller;

import com.spendwise.rewards.service.RewardsService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.HashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class RewardsControllerTest {

    @Mock
    private RewardsService rewardsService;

    @InjectMocks
    private RewardsController rewardsController;

    @Test
    void testGetAvailableRewardsEndpoint() {
        Map<String, Object> data = new HashMap<>();
        data.put("vitalityPoints", 18450);
        when(rewardsService.getAvailableRewards(1L)).thenReturn(data);

        ResponseEntity<Map<String, Object>> response = rewardsController.getAvailableRewards(1L, null);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(18450, response.getBody().get("vitalityPoints"));
    }

    @Test
    void testRedeemVoucherEndpoint() {
        Map<String, Object> payload = new HashMap<>();
        payload.put("voucherId", "v-1");
        Map<String, Object> result = new HashMap<>();
        result.put("success", true);
        when(rewardsService.redeemVoucher(1L, "v-1")).thenReturn(result);

        ResponseEntity<Map<String, Object>> response = rewardsController.redeemVoucher(payload, 1L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertTrue((Boolean) response.getBody().get("success"));
    }
}
