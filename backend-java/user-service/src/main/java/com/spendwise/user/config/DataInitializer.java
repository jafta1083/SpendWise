package com.spendwise.user.config;

import com.spendwise.user.model.BankAccount;
import com.spendwise.user.model.User;
import com.spendwise.user.repository.BankAccountRepository;
import com.spendwise.user.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initUserData(UserRepository userRepository,
                                          BankAccountRepository bankAccountRepository,
                                          PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByEmail("john.doe@example.com").isEmpty()) {
                User demoUser = new User(
                    "john.doe@example.com",
                    passwordEncoder.encode("password123"),
                    "John",
                    "Doe",
                    "Diamond Vitality",
                    "SW-98234-ZA"
                );
                demoUser = userRepository.save(demoUser);

                bankAccountRepository.save(new BankAccount(
                    demoUser.getId(),
                    "Discovery Bank",
                    "Platinum Suite",
                    "•••• 4821",
                    142850.50
                ));

                bankAccountRepository.save(new BankAccount(
                    demoUser.getId(),
                    "FNB Premier",
                    "Cheque",
                    "•••• 9102",
                    28400.00
                ));
            }
        };
    }
}
