package com.spendwise.user.controller;

import com.spendwise.user.dto.AuthResponse;
import com.spendwise.user.dto.LoginRequest;
import com.spendwise.user.dto.RegisterRequest;
import com.spendwise.user.dto.UserResponse;
import com.spendwise.user.service.UserService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class UserControllerTest {

    @Mock
    private UserService userService;

    @InjectMocks
    private UserController userController;

    @Test
    void testLoginEndpointSuccess() {
        LoginRequest req = new LoginRequest("john.doe@example.com", "password123");
        Map<String, Object> userMap = new HashMap<>();
        userMap.put("id", 1L);
        userMap.put("email", "john.doe@example.com");
        when(userService.login(any(LoginRequest.class))).thenReturn(new AuthResponse(true, "token", userMap));

        ResponseEntity<AuthResponse> response = userController.login(req);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertTrue(response.getBody().isSuccess());
    }

    @Test
    void testLoginEndpointUnauthorized() {
        LoginRequest req = new LoginRequest("bad@example.com", "wrong");
        when(userService.login(any(LoginRequest.class))).thenReturn(new AuthResponse(false, "Invalid credentials"));

        ResponseEntity<AuthResponse> response = userController.login(req);

        assertEquals(HttpStatus.UNAUTHORIZED, response.getStatusCode());
    }

    @Test
    void testGetUserEndpoint() {
        UserResponse u = new UserResponse();
        u.setId(1L);
        u.setName("John Doe");
        when(userService.getUserById(1L)).thenReturn(Optional.of(u));

        ResponseEntity<UserResponse> response = userController.getUser(1L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals("John Doe", response.getBody().getName());
    }
}
