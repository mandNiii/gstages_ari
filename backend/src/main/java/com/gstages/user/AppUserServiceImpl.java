package com.gstages.user;

import com.gstages.login.LoginRequest;
import com.gstages.mapper.DtoMapper;
import com.gstages.utils.TokenUtil;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class AppUserServiceImpl implements AppUserService {

    private final AppUserRepository appUserRepository;

    private final BCryptPasswordEncoder bCryptPasswordEncoder;

    private final DtoMapper dtoMapper;

    public AppUserServiceImpl(AppUserRepository appUserRepository, BCryptPasswordEncoder bCryptPasswordEncoder, DtoMapper dtoMapper) {
        this.appUserRepository = appUserRepository;
        this.bCryptPasswordEncoder = bCryptPasswordEncoder;
        this.dtoMapper = dtoMapper;
    }

    @Override
    public Optional<AppUserDTO> registerUser(AppUserRegistrationDTO appUserRegistrationDTO) {
        Optional<AppUser> existingUser = appUserRepository.findByEmail(appUserRegistrationDTO.getEmail());
        if (existingUser.isPresent()) {
            return Optional.empty();
        }
        String hashedPassword = bCryptPasswordEncoder.encode(appUserRegistrationDTO.getPassword());
        AppUser newAppUser = new AppUser(appUserRegistrationDTO.getFirstName(), appUserRegistrationDTO.getLastName(),
                appUserRegistrationDTO.getEmail(), hashedPassword, appUserRegistrationDTO.getRole());
        AppUser registredAppUser = appUserRepository.save(newAppUser);
        return Optional.of(dtoMapper.appUserToAppUserDTO(registredAppUser));
    }

    @Override
    public Optional<Map<String, Object>> login(LoginRequest loginRequest) {
        Optional<AppUser> user = appUserRepository.findByEmail(loginRequest.getEmail());
        if (user.isPresent() && bCryptPasswordEncoder.matches(loginRequest.getPassword(), user.get().getPassword())) {
            String token = TokenUtil.generateToken(user.get().getEmail(), user.get().getRole().toString());
            AppUserDTO appUserDTO = dtoMapper.appUserToAppUserDTO(user.get());
            Map<String, Object> response = new HashMap<>();
            response.put("user", appUserDTO);
            response.put("token", token);
            return Optional.of(response);
        }
        return Optional.empty();
    }
}
