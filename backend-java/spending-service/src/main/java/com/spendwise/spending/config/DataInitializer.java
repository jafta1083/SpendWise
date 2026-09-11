package com.spendwise.spending.config;

import com.spendwise.spending.model.CategoryBudget;
import com.spendwise.spending.model.Transaction;
import com.spendwise.spending.repository.CategoryBudgetRepository;
import com.spendwise.spending.repository.TransactionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initSpendingData(TransactionRepository transactionRepository,
                                              CategoryBudgetRepository categoryBudgetRepository) {
        return args -> {
            if (transactionRepository.count() == 0) {
                Long userId = 1L;
                transactionRepository.save(new Transaction("tx-1", userId, "Woolworths Food", "Groceries", 845.50, "ZAR", LocalDateTime.of(2026, 8, 5, 14, 30), "Completed", 120));
                transactionRepository.save(new Transaction("tx-2", userId, "Engen QuickShop", "Fuel", 950.00, "ZAR", LocalDateTime.of(2026, 8, 4, 8, 15), "Completed", 180));
                transactionRepository.save(new Transaction("tx-3", userId, "Uber Eats", "Dining Out", 320.00, "ZAR", LocalDateTime.of(2026, 8, 3, 19, 45), "Completed", 25));
                transactionRepository.save(new Transaction("tx-4", userId, "Virgin Active Gym", "Health & Fitness", 690.00, "ZAR", LocalDateTime.of(2026, 8, 1, 7, 0), "Completed", 250));
                transactionRepository.save(new Transaction("tx-5", userId, "Takealot Online", "Shopping", 1450.00, "ZAR", LocalDateTime.of(2026, 7, 29, 11, 20), "Completed", 95));
                transactionRepository.save(new Transaction("tx-6", userId, "Eskom Prepaid", "Utilities", 1200.00, "ZAR", LocalDateTime.of(2026, 7, 28, 16, 10), "Completed", 50));

                categoryBudgetRepository.save(new CategoryBudget(userId, "Groceries", 2500.00));
                categoryBudgetRepository.save(new CategoryBudget(userId, "Fuel & Transport", 1500.00));
                categoryBudgetRepository.save(new CategoryBudget(userId, "Dining & Entertainment", 1000.00));
                categoryBudgetRepository.save(new CategoryBudget(userId, "Utilities & Bills", 1500.00));
            }
        };
    }
}
