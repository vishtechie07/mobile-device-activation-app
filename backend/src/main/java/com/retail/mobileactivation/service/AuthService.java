package com.retail.mobileactivation.service;

import com.retail.mobileactivation.dto.LoginRequest;
import com.retail.mobileactivation.dto.LoginResponse;

public interface AuthService {
    LoginResponse authenticate(LoginRequest loginRequest);
}
