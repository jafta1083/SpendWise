package com.spendwise.gateway.filter;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.mock.http.server.reactive.MockServerHttpRequest;
import org.springframework.mock.web.server.MockServerWebExchange;
import org.springframework.test.util.ReflectionTestUtils;
import reactor.core.publisher.Mono;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class AuthenticationFilterTest {

    @InjectMocks
    private AuthenticationFilter authenticationFilter;

    @Mock
    private GatewayFilterChain filterChain;

    private final String secret = "spendwise-super-secret-jwt-key-spendwise-platform-production-key-256bits";

    @BeforeEach
    void setUp() {
        ReflectionTestUtils.setField(authenticationFilter, "jwtSecret", secret);
        lenient().when(filterChain.filter(any())).thenReturn(Mono.empty());
    }

    @Test
    void testOpenEndpointBypassesFilter() {
        MockServerHttpRequest request = MockServerHttpRequest.get("/api/users/login").build();
        MockServerWebExchange exchange = MockServerWebExchange.from(request);

        authenticationFilter.filter(exchange, filterChain).block();

        verify(filterChain, times(1)).filter(exchange);
        assertNull(exchange.getResponse().getStatusCode());
    }

    @Test
    void testProtectedEndpointWithoutAuthHeaderFails() {
        MockServerHttpRequest request = MockServerHttpRequest.get("/api/spending/transactions/user/1").build();
        MockServerWebExchange exchange = MockServerWebExchange.from(request);

        authenticationFilter.filter(exchange, filterChain).block();

        verify(filterChain, never()).filter(exchange);
        assertEquals(HttpStatus.UNAUTHORIZED, exchange.getResponse().getStatusCode());
    }

    @Test
    void testProtectedEndpointWithValidJwtSucceeds() {
        Key key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        String token = Jwts.builder()
                .setClaims(Map.of("userId", 1L, "roles", "ROLE_USER"))
                .setSubject("john.doe@example.com")
                .setExpiration(new Date(System.currentTimeMillis() + 3600000))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();

        MockServerHttpRequest request = MockServerHttpRequest.get("/api/spending/transactions/user/1")
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + token)
                .build();
        MockServerWebExchange exchange = MockServerWebExchange.from(request);

        authenticationFilter.filter(exchange, filterChain).block();

        verify(filterChain, times(1)).filter(any());
    }
}
