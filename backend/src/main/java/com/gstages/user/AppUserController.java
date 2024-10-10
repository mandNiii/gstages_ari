package com.gstages.user;

import com.gstages.login.LoginRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class AppUserController {

    private final AppUserService appUserService;

    public AppUserController(AppUserService appUserService) {
        this.appUserService = appUserService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody AppUserRegistrationDTO registrationDTO) {
        Optional<AppUserDTO> registeredUser = appUserService.registerUser(registrationDTO);
        if (registeredUser.isPresent()) {
            return ResponseEntity.status(HttpStatus.CREATED).body(registeredUser.get());
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email already in use.");
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        Optional<Map<String, Object>> loginResponse = appUserService.login(loginRequest);
        if (loginResponse.isPresent()) {
            return ResponseEntity.ok(loginResponse.get());
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
    }
}
