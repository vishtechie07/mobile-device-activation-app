package com.retail.mobileactivation.dto;

import com.retail.mobileactivation.entity.Activation;
import com.retail.mobileactivation.entity.Customer;
import com.retail.mobileactivation.entity.Device;

import java.time.LocalDateTime;

public class ActivationResponse {
    private Long id;
    private CustomerInfo customer;
    private DeviceInfo device;
    private PlanInfo plan;
    private String status;
    private LocalDateTime createdAt;
    private String employeeId;

    public static class CustomerInfo {
        private String firstName;
        private String lastName;
        private String email;
        private String phoneNumber;
        private String dateOfBirth;

        public CustomerInfo(Customer customer) {
            this.firstName = customer.getFirstName();
            this.lastName = customer.getLastName();
            this.email = customer.getEmail();
            this.phoneNumber = customer.getPhoneNumber();
            this.dateOfBirth = customer.getDateOfBirth() != null ? customer.getDateOfBirth().toString() : null;
        }

        // Getters
        public String getFirstName() { return firstName; }
        public String getLastName() { return lastName; }
        public String getEmail() { return email; }
        public String getPhoneNumber() { return phoneNumber; }
        public String getDateOfBirth() { return dateOfBirth; }
    }

    public static class DeviceInfo {
        private String name;
        private String details;
        private String price;

        public DeviceInfo(Device device) {
            this.name = device.getBrand() + " " + device.getModel();
            this.details = device.getColor() + ", " + device.getStorageGB() + "GB";
            this.price = "$" + device.getPrice().toString();
        }

        // Getters
        public String getName() { return name; }
        public String getDetails() { return details; }
        public String getPrice() { return price; }
    }

    public static class PlanInfo {
        private String name;
        private String details;
        private String price;

        public PlanInfo(Activation activation) {
            this.name = activation.getPlanName() != null ? activation.getPlanName() : "Basic Plan";
            this.details = activation.getPlanDetails() != null ? activation.getPlanDetails() : "Standard features";
            this.price = activation.getPlanPrice() != null ? "$" + activation.getPlanPrice().toString() + "/month" : "$0/month";
        }

        // Getters
        public String getName() { return name; }
        public String getDetails() { return details; }
        public String getPrice() { return price; }
    }

    public ActivationResponse(Activation activation) {
        this.id = activation.getId();
        this.customer = new CustomerInfo(activation.getCustomer());
        this.device = new DeviceInfo(activation.getDevice());
        this.plan = new PlanInfo(activation);
        this.status = activation.getStatus().name();
        this.createdAt = activation.getCreatedAt();
        this.employeeId = activation.getEmployee() != null ? activation.getEmployee().getId().toString() : null;
    }

    // Getters
    public Long getId() { return id; }
    public CustomerInfo getCustomer() { return customer; }
    public DeviceInfo getDevice() { return device; }
    public PlanInfo getPlan() { return plan; }
    public String getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public String getEmployeeId() { return employeeId; }
}
