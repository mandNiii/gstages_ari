package com.gstages.user;

import com.gstages.login.LoginRequest;

import java.util.Map;
import java.util.Optional;

public interface AppUserService {

    Optional<AppUserDTO> registerUser(AppUserRegistrationDTO appUserRegistrationDTO);

    Optional<Map<String, Object>> login(LoginRequest loginRequest);

}
