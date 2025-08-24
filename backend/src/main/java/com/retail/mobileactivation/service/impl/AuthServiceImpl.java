package com.retail.mobileactivation.service.impl;

import com.retail.mobileactivation.dto.LoginRequest;
import com.retail.mobileactivation.dto.LoginResponse;
import com.retail.mobileactivation.entity.Employee;
import com.retail.mobileactivation.repository.EmployeeRepository;
import com.retail.mobileactivation.security.JwtUtil;
import com.retail.mobileactivation.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {
    
    @Autowired
    private EmployeeRepository employeeRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Override
    public LoginResponse authenticate(LoginRequest loginRequest) {
        Employee employee = employeeRepository.findByUsername(loginRequest.getUsername())
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));
        
        if (!passwordEncoder.matches(loginRequest.getPassword(), employee.getPassword())) {
            throw new RuntimeException("Invalid username or password");
        }
        
        if (!employee.isActive()) {
            throw new RuntimeException("Account is deactivated");
        }
        
        // Generate JWT token
        String token = jwtUtil.generateToken(
            org.springframework.security.core.userdetails.User
                .withUsername(employee.getUsername())
                .password(employee.getPassword())
                .roles(employee.getRoles().stream()
                    .map(Enum::name)
                    .toArray(String[]::new))
                .build()
        );
        
        return new LoginResponse(token, employee);
    }
}
