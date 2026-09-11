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
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Collections;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private BankAccountRepository bankAccountRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtTokenProvider jwtTokenProvider;

    @InjectMocks
    private UserService userService;

    private User sampleUser;

    @BeforeEach
    void setUp() {
        sampleUser = new User("john.doe@example.com", "hashedPassword", "John", "Doe", "Diamond Vitality", "SW-98234-ZA");
        sampleUser.setId(1L);
    }

    @Test
    void testLoginSuccess() {
        LoginRequest req = new LoginRequest("john.doe@example.com", "password123");
        when(userRepository.findByEmail("john.doe@example.com")).thenReturn(Optional.of(sampleUser));
        when(passwordEncoder.matches("password123", "hashedPassword")).thenReturn(true);
        when(jwtTokenProvider.generateToken(1L, "john.doe@example.com", "John Doe", "ROLE_USER")).thenReturn("mock-jwt-token");

        AuthResponse res = userService.login(req);

        assertTrue(res.isSuccess());
        assertEquals("mock-jwt-token", res.getToken());
        assertNotNull(res.getUser());
        assertEquals("john.doe@example.com", res.getUser().get("email"));
    }

    @Test
    void testLoginInvalidCredentials() {
        LoginRequest req = new LoginRequest("john.doe@example.com", "wrongpassword");
        when(userRepository.findByEmail("john.doe@example.com")).thenReturn(Optional.of(sampleUser));
        when(passwordEncoder.matches("wrongpassword", "hashedPassword")).thenReturn(false);

        AuthResponse res = userService.login(req);

        assertFalse(res.isSuccess());
        assertEquals("Invalid email or password", res.getMessage());
    }

    @Test
    void testRegisterSuccess() {
        RegisterRequest req = new RegisterRequest();
        req.setName("Jane Smith");
        req.setEmail("jane.smith@example.com");
        req.setPassword("secret123");

        when(userRepository.existsByEmail("jane.smith@example.com")).thenReturn(false);
        when(passwordEncoder.encode("secret123")).thenReturn("encodedSecret");
        User savedUser = new User("jane.smith@example.com", "encodedSecret", "Jane", "Smith", "Diamond Vitality", "SW-11111-ZA");
        savedUser.setId(2L);
        when(userRepository.save(any(User.class))).thenReturn(savedUser);
        when(jwtTokenProvider.generateToken(2L, "jane.smith@example.com", "Jane Smith", "ROLE_USER")).thenReturn("token-123");

        AuthResponse res = userService.register(req);

        assertTrue(res.isSuccess());
        assertEquals("token-123", res.getToken());
        verify(bankAccountRepository, times(1)).save(any(BankAccount.class));
    }

    @Test
    void testGetUserById() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(sampleUser));
        when(bankAccountRepository.findByUserId(1L)).thenReturn(Collections.emptyList());

        Optional<UserResponse> resp = userService.getUserById(1L);

        assertTrue(resp.isPresent());
        assertEquals("John Doe", resp.get().getName());
        assertEquals("Diamond Vitality", resp.get().getTier());
    }
}
