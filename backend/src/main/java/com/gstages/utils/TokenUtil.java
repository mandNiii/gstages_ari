package com.gstages.utils;

import java.util.Base64;

public final class TokenUtil {

    private TokenUtil() {
        // Utility class
    }

    public static String generateToken(String email, String role) {
        String token = String.format("%s : %s", email, role);
        return Base64.getEncoder().encodeToString(token.getBytes());
    }

}
