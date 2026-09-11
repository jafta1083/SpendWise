package com.spendwise.spending.controller;

import com.spendwise.spending.service.SpendingService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class SpendingControllerTest {

    @Mock
    private SpendingService spendingService;

    @InjectMocks
    private SpendingController spendingController;

    @Test
    void testGetTransactions() {
        Map<String, Object> tx = new HashMap<>();
        tx.put("id", "tx-1");
        tx.put("amount", 200.0);
        when(spendingService.getTransactions(1L)).thenReturn(List.of(tx));

        ResponseEntity<List<Map<String, Object>>> response = spendingController.getTransactions(1L, null);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(1, response.getBody().size());
    }

    @Test
    void testCreateTransactionEndpoint() {
        Map<String, Object> payload = new HashMap<>();
        payload.put("merchant", "Woolworths");
        payload.put("category", "Groceries");
        payload.put("amount", 300.0);

        Map<String, Object> created = new HashMap<>(payload);
        created.put("id", "tx-new");
        created.put("rewardsPoints", 40);

        when(spendingService.createTransaction(any(), any(), any(), any())).thenReturn(created);

        ResponseEntity<Map<String, Object>> response = spendingController.createTransaction(payload, 1L);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertNotNull(response.getBody());
        assertTrue((Boolean) response.getBody().get("success"));
    }
}
