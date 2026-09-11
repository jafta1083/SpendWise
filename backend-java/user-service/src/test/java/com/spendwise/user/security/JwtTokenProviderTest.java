package com.spendwise.user.security;

import io.jsonwebtoken.Claims;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.*;

public class JwtTokenProviderTest {

    private JwtTokenProvider jwtTokenProvider;

    @BeforeEach
    void setUp() {
        jwtTokenProvider = new JwtTokenProvider();
        ReflectionTestUtils.setField(jwtTokenProvider, "jwtSecret", "spendwise-super-secret-jwt-key-spendwise-platform-production-key-256bits");
        ReflectionTestUtils.setField(jwtTokenProvider, "jwtExpirationMs", 3600000L);
    }

    @Test
    void testGenerateAndValidateToken() {
        String token = jwtTokenProvider.generateToken(1L, "john.doe@example.com", "John Doe", "ROLE_USER");
        assertNotNull(token);
        assertTrue(jwtTokenProvider.validateToken(token));

        Claims claims = jwtTokenProvider.getClaimsFromToken(token);
        assertEquals("john.doe@example.com", claims.getSubject());
        assertEquals(1, ((Number) claims.get("userId")).longValue());
        assertEquals("John Doe", claims.get("name"));
        assertEquals("ROLE_USER", claims.get("roles"));
    }

    @Test
    void testInvalidToken() {
        assertFalse(jwtTokenProvider.validateToken("invalid.jwt.token"));
    }
}
