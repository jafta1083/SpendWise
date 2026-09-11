package com.spendwise.spending.service;

import com.spendwise.spending.model.Transaction;
import com.spendwise.spending.repository.TransactionRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class SpendingServiceTest {

    @Mock
    private TransactionRepository transactionRepository;

    @InjectMocks
    private SpendingService spendingService;

    @Test
    void testPartnerRewardPointsCalculation() {
        assertEquals(250, spendingService.calculateRewardPoints("Virgin Active Gym", "Health & Fitness", 690.0));
        assertTrue(spendingService.calculateRewardPoints("Woolworths Food", "Groceries", 845.50) > 100);
        assertTrue(spendingService.calculateRewardPoints("Engen QuickShop", "Fuel", 950.00) > 150);
        assertTrue(spendingService.calculateRewardPoints("Unknown Merchant", "Other", 300.00) > 0);
    }

    @Test
    void testCreateTransaction() {
        when(transactionRepository.save(any(Transaction.class))).thenAnswer(inv -> inv.getArgument(0));

        Map<String, Object> result = spendingService.createTransaction(1L, "Pick n Pay", "Groceries", 450.0);

        assertNotNull(result);
        assertEquals("Pick n Pay", result.get("merchant"));
        assertEquals("Groceries", result.get("category"));
        assertEquals(450.0, result.get("amount"));
        assertTrue((int) result.get("rewardsPoints") > 0);
    }

    @Test
    void testGetTotalSpendingAndCategoryBreakdown() {
        Transaction tx1 = new Transaction("tx-1", 1L, "Store 1", "Groceries", 500.0, "ZAR", LocalDateTime.now(), "Completed", 50);
        Transaction tx2 = new Transaction("tx-2", 1L, "Store 2", "Fuel", 500.0, "ZAR", LocalDateTime.now(), "Completed", 50);
        when(transactionRepository.findByUserId(1L)).thenReturn(List.of(tx1, tx2));

        Map<String, Object> total = spendingService.getTotalSpending(1L);
        assertEquals(1000.0, total.get("total"));

        List<Map<String, Object>> categories = spendingService.getSpendingByCategory(1L);
        assertEquals(2, categories.size());
        assertEquals(50.0, categories.get(0).get("percentage"));
    }
}
