package com.spendwise.user.service;

import com.spendwise.user.dto.AuthResponse;
import com.spendwise.user.dto.LoginRequest;
import com.spendwise.user.dto.RegisterRequest;
import com.spendwise.user.dto.UserResponse;
import com.spendwise.user.model.BankAccount;
import com.spendwise.user.model.User;
import com.spendwise.user.repository.BankAccountRepository;
import com.spendwise.user.repository.UserRepository;
import com.spendwise.user.security.JwtTokenProvider;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final BankAccountRepository bankAccountRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    public UserService(UserRepository userRepository,
                       BankAccountRepository bankAccountRepository,
                       PasswordEncoder passwordEncoder,
                       JwtTokenProvider jwtTokenProvider) {
        this.userRepository = userRepository;
        this.bankAccountRepository = bankAccountRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (request.getEmail() == null || request.getEmail().isBlank()) {
            return new AuthResponse(false, "Email is required");
        }
        if (userRepository.existsByEmail(request.getEmail().trim().toLowerCase())) {
            return new AuthResponse(false, "User with this email already exists");
        }

        String email = request.getEmail().trim().toLowerCase();
        String firstName = request.getFirstName();
        String lastName = request.getLastName();

        if ((firstName == null || firstName.isBlank()) && request.getName() != null) {
            String[] parts = request.getName().trim().split("\\s+", 2);
            firstName = parts[0];
            lastName = parts.length > 1 ? parts[1] : "";
        }

        User user = new User(
            email,
            passwordEncoder.encode(request.getPassword()),
            firstName,
            lastName,
            "Diamond Vitality",
            "SW-" + (10000 + new Random().nextInt(90000)) + "-ZA"
        );
        user = userRepository.save(user);

        // Seed initial bank account for new registration
        BankAccount acc = new BankAccount(user.getId(), "Discovery Bank", "Platinum Suite", "•••• " + (1000 + new Random().nextInt(9000)), 50000.00);
        bankAccountRepository.save(acc);

        String token = jwtTokenProvider.generateToken(user.getId(), user.getEmail(), user.getName(), "ROLE_USER");

        Map<String, Object> userMap = buildUserMap(user);
        return new AuthResponse(true, token, userMap);
    }

    public AuthResponse login(LoginRequest request) {
        if (request.getEmail() == null || request.getPassword() == null) {
            return new AuthResponse(false, "Email and password are required");
        }

        String email = request.getEmail().trim().toLowerCase();
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty() || !passwordEncoder.matches(request.getPassword(), userOpt.get().getPassword())) {
            return new AuthResponse(false, "Invalid email or password");
        }

        User user = userOpt.get();
        String token = jwtTokenProvider.generateToken(user.getId(), user.getEmail(), user.getName(), "ROLE_USER");
        Map<String, Object> userMap = buildUserMap(user);

        return new AuthResponse(true, token, userMap);
    }

    public Optional<UserResponse> getUserById(Long id) {
        return userRepository.findById(id).map(this::toUserResponse);
    }

    public Optional<UserResponse> getUserByEmail(String email) {
        return userRepository.findByEmail(email.trim().toLowerCase()).map(this::toUserResponse);
    }

    @Transactional
    public Optional<UserResponse> updateUser(Long id, Map<String, Object> updates) {
        return userRepository.findById(id).map(user -> {
            if (updates.containsKey("name")) {
                String name = String.valueOf(updates.get("name")).trim();
                String[] parts = name.split("\\s+", 2);
                user.setFirstName(parts[0]);
                user.setLastName(parts.length > 1 ? parts[1] : "");
            }
            if (updates.containsKey("firstName")) {
                user.setFirstName(String.valueOf(updates.get("firstName")));
            }
            if (updates.containsKey("lastName")) {
                user.setLastName(String.valueOf(updates.get("lastName")));
            }
            if (updates.containsKey("vitalityTier")) {
                user.setVitalityTier(String.valueOf(updates.get("vitalityTier")));
            }
            userRepository.save(user);
            return toUserResponse(user);
        });
    }

    private Map<String, Object> buildUserMap(User user) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", user.getId());
        m.put("name", user.getName());
        m.put("firstName", user.getFirstName());
        m.put("lastName", user.getLastName());
        m.put("email", user.getEmail());
        m.put("tier", user.getVitalityTier());
        m.put("membershipNumber", user.getMembershipNumber());
        return m;
    }

    private UserResponse toUserResponse(User user) {
        UserResponse resp = new UserResponse();
        resp.setId(user.getId());
        resp.setName(user.getName());
        resp.setFirstName(user.getFirstName());
        resp.setLastName(user.getLastName());
        resp.setEmail(user.getEmail());
        resp.setTier(user.getVitalityTier());
        resp.setMembershipNumber(user.getMembershipNumber());
        resp.setJoined(user.getCreatedAt() != null ? user.getCreatedAt().format(DateTimeFormatter.ofPattern("yyyy-MM-dd")) : "2024-01-15");

        List<BankAccount> accounts = bankAccountRepository.findByUserId(user.getId());
        List<Map<String, Object>> accList = new ArrayList<>();
        for (BankAccount acc : accounts) {
            Map<String, Object> am = new HashMap<>();
            am.put("id", acc.getId());
            am.put("bank", acc.getBankName());
            am.put("type", acc.getAccountType());
            am.put("number", acc.getAccountNumberMasked());
            am.put("balance", acc.getBalance());
            accList.add(am);
        }
        resp.setBankAccounts(accList);
        return resp;
    }
}
