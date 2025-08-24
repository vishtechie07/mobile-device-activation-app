package com.retail.mobileactivation.dto;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

public class UpgradeRequest {
    
    @NotNull
    private UpgradeCustomerInfo customer;
    
    @NotNull
    private DeviceInfo device;
    
    @NotNull
    private PlanInfo plan;
    
    public static class UpgradeCustomerInfo {
        @NotBlank
        private String email;
        
        @NotBlank
        private String phoneNumber;
        
        // Getters and Setters
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        
        public String getPhoneNumber() { return phoneNumber; }
        public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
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
    public UpgradeCustomerInfo getCustomer() { return customer; }
    public void setCustomer(UpgradeCustomerInfo customer) { this.customer = customer; }
    
    public DeviceInfo getDevice() { return device; }
    public void setDevice(DeviceInfo device) { this.device = device; }
    
    public PlanInfo getPlan() { return plan; }
    public void setPlan(PlanInfo plan) { this.plan = plan; }
    
    @Override
    public String toString() {
        return "UpgradeRequest{" +
                "customer=" + (customer != null ? "UpgradeCustomerInfo{email='" + customer.email + "', phoneNumber='" + customer.phoneNumber + "'}" : "null") +
                ", device=" + (device != null ? "DeviceInfo{name='" + device.name + "', price='" + device.price + "'}" : "null") +
                ", plan=" + (plan != null ? "PlanInfo{name='" + plan.name + "', price='" + plan.price + "'}" : "null") +
                '}';
    }
}
