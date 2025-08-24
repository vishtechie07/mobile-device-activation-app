package com.retail.mobileactivation.dto;

import com.retail.mobileactivation.entity.Employee;
import java.util.Set;

public class LoginResponse {
    
    private String token;
    private String username;
    private String firstName;
    private String lastName;
    private Set<Employee.Role> roles;
    private String message;
    
    // Constructors
    public LoginResponse() {}
    
    public LoginResponse(String token, Employee employee) {
        this.token = token;
        this.username = employee.getUsername();
        this.firstName = employee.getFirstName();
        this.lastName = employee.getLastName();
        this.roles = employee.getRoles();
        this.message = "Login successful";
    }
    
    public LoginResponse(String message) {
        this.message = message;
    }
    
    // Getters and Setters
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    
    public Set<Employee.Role> getRoles() { return roles; }
    public void setRoles(Set<Employee.Role> roles) { this.roles = roles; }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
