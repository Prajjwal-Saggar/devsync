package com.devsync.auth_service.util;


import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

@Component
public class JwtUtil {
    @Value("${jwt.secret}")
    private String secret ;
    @Value("${jwt.expiration}")
    private Long expiration;

    // generates the signing key from your secret string
    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(secret.getBytes());
    }

    // called after login/register — creates the token
    public String generateToken(String email, String role, String name) {
        return Jwts.builder()
                .setSubject(email)
                .claim("role", role)
                .claim("name", name)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + expiration))
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }
    // called on every request — pulls email out of token
    public String extractEmail(String token) {
        return parseClaims(token).getSubject();
    }

    // called on every request — pulls role out of token
    public String extractRole(String token) {
        return parseClaims(token).get("role", String.class);
    }

    public String extractName(String token) {
        return parseClaims(token).get("name", String.class);
    }

    // checks token is valid and not expired
    public boolean isTokenValid(String token) {
        try {
            parseClaims(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }
    // internal — parses and verifies the token signature
    private Claims parseClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
}
