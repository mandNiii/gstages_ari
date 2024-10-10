package com.gstages.user;

import com.gstages.login.LoginRequest;
import com.gstages.utils.DtoConverter;
import com.gstages.utils.TokenUtil;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class AppUserServiceImpl implements AppUserService {

    private final AppUserRepository appUserRepository;

    public AppUserServiceImpl(AppUserRepository appUserRepository) {
        this.appUserRepository = appUserRepository;
    }

    @Override
    public Optional<AppUserDTO> registerUser(AppUserRegistrationDTO appUserRegistrationDTO) {
        Optional<AppUser> existingUser = appUserRepository.findByEmail(appUserRegistrationDTO.getEmail());
        if (existingUser.isPresent()) {
            return Optional.empty();
        }
        AppUser newAppUser = new AppUser(appUserRegistrationDTO.getFirstName(), appUserRegistrationDTO.getLastName(),
                appUserRegistrationDTO.getEmail(), appUserRegistrationDTO.getPassword(), appUserRegistrationDTO.getRole());
        AppUser registredAppUser = appUserRepository.save(newAppUser);
        return Optional.of(DtoConverter.convertUserEntityToDto(registredAppUser));
    }

    @Override
    public Optional<Map<String, Object>> login(LoginRequest loginRequest) {
        Optional<AppUser> user = appUserRepository.findByEmail(loginRequest.getEmail());
        if (user.isPresent() && user.get().getPassword().equalsIgnoreCase(loginRequest.getPassword())) {
            String token = TokenUtil.generateToken(user.get().getEmail(), user.get().getRole());
            AppUserDTO appUserDTO = DtoConverter.convertUserEntityToDto(user.get());
            Map<String, Object> response = new HashMap<>();
            response.put("user", appUserDTO);
            response.put("token", token);
            return Optional.of(response);
        }
        return Optional.empty();
    }
}
