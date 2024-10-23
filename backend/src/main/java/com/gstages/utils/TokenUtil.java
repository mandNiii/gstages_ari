package com.gstages.utils;

import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.JwtException;

import javax.crypto.SecretKey;
import java.util.Date;

public final class TokenUtil {

    private static final SecretKey SECRET_KEY = Keys.secretKeyFor(SignatureAlgorithm.HS512);

    private static final int ONE_DAY_IN_MILLISECONDS = 86400000;

    private TokenUtil() {
        // Utility class
    }

    public static String generateToken(String userEmail, String role) {
        return Jwts.builder()
                .setSubject(userEmail)
                .claim("role", role)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + ONE_DAY_IN_MILLISECONDS))
                .signWith(Keys.hmacShaKeyFor(SECRET_KEY.getEncoded()), SignatureAlgorithm.HS512)
                .compact();
    }

    public static String extractUsername(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(Keys.hmacShaKeyFor(SECRET_KEY.getEncoded()))
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }

    public static String extractUserRole(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(Keys.hmacShaKeyFor(SECRET_KEY.getEncoded()))
                .build()
                .parseClaimsJws(token)
                .getBody()
                .get("role", String.class);
    }

}
