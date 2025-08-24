package com.retail.mobileactivation.dto;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

public class ActivationRequest {
    
    @NotNull
    private CustomerInfo customer;
    
    @NotNull
    private DeviceInfo device;
    
    @NotNull
    private PlanInfo plan;
    
    public static class CustomerInfo {
        @NotBlank
        private String firstName;
        
        @NotBlank
        private String lastName;
        
        @NotBlank
        private String email;
        
        @NotBlank
        private String phoneNumber;
        
        @NotBlank
        private String dateOfBirth;
        
        // Getters and Setters
        public String getFirstName() { return firstName; }
        public void setFirstName(String firstName) { this.firstName = firstName; }
        
        public String getLastName() { return lastName; }
        public void setLastName(String lastName) { this.lastName = lastName; }
        
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        
        public String getPhoneNumber() { return phoneNumber; }
        public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
        
        public String getDateOfBirth() { return dateOfBirth; }
        public void setDateOfBirth(String dateOfBirth) { this.dateOfBirth = dateOfBirth; }
    }
    
    public static class DeviceInfo {
        @NotBlank
        private String name;
        
        @NotBlank
        private String details;
        
        @NotBlank
        private String price;
        
        // Getters and Setters
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public String getDetails() { return details; }
        public void setDetails(String details) { this.details = details; }
        
        public String getPrice() { return price; }
        public void setPrice(String price) { this.price = price; }
    }
    
    public static class PlanInfo {
        @NotBlank
        private String name;
        
        @NotBlank
        private String details;
        
        @NotBlank
        private String price;
        
        // Getters and Setters
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public String getDetails() { return details; }
        public void setDetails(String details) { this.details = details; }
        
        public String getPrice() { return price; }
        public void setPrice(String price) { this.price = price; }
    }
    
    // Getters and Setters for main class
    public CustomerInfo getCustomer() { return customer; }
    public void setCustomer(CustomerInfo customer) { this.customer = customer; }
    
    public DeviceInfo getDevice() { return device; }
    public void setDevice(DeviceInfo device) { this.device = device; }
    
    public PlanInfo getPlan() { return plan; }
    public void setPlan(PlanInfo plan) { this.plan = plan; }
    
    @Override
    public String toString() {
        return "ActivationRequest{" +
                "customer=" + (customer != null ? "CustomerInfo{firstName='" + customer.firstName + "', lastName='" + customer.lastName + "'}" : "null") +
                ", device=" + (device != null ? "DeviceInfo{name='" + device.name + "', price='" + device.price + "'}" : "null") +
                ", plan=" + (plan != null ? "PlanInfo{name='" + plan.name + "', price='" + plan.price + "'}" : "null") +
                '}';
    }
}
