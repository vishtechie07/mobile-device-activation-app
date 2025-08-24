package com.retail.mobileactivation.entity;

import javax.persistence.*;
import javax.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "activations")
public class Activation {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "customer_id")
    @NotNull
    private Customer customer;
    
    @ManyToOne
    @JoinColumn(name = "device_id")
    @NotNull
    private Device device;
    
    @ManyToOne
    @JoinColumn(name = "employee_id")
    @NotNull
    private Employee employee;
    
    @Enumerated(EnumType.STRING)
    private ActivationType type;
    
    @Enumerated(EnumType.STRING)
    private ActivationStatus status = ActivationStatus.PENDING;
    
    private String phoneNumber;
    private String planName;
    private String planDetails;
    private BigDecimal planPrice;
    private BigDecimal monthlyCost;
    private String carrier;
    
    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime completedAt;
    
    // Constructors
    public Activation() {}
    
    public Activation(Customer customer, Device device, Employee employee, ActivationType type) {
        this.customer = customer;
        this.device = device;
        this.employee = employee;
        this.type = type;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }
    
    public Device getDevice() { return device; }
    public void setDevice(Device device) { this.device = device; }
    
    public Employee getEmployee() { return employee; }
    public void setEmployee(Employee employee) { this.employee = employee; }
    
    public ActivationType getType() { return type; }
    public void setType(ActivationType type) { this.type = type; }
    
    public ActivationStatus getStatus() { return status; }
    public void setStatus(ActivationStatus status) { this.status = status; }
    
    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    
    public String getPlanName() { return planName; }
    public void setPlanName(String planName) { this.planName = planName; }
    
    public String getPlanDetails() { return planDetails; }
    public void setPlanDetails(String planDetails) { this.planDetails = planDetails; }
    
    public BigDecimal getPlanPrice() { return planPrice; }
    public void setPlanPrice(BigDecimal planPrice) { this.planPrice = planPrice; }
    
    public BigDecimal getMonthlyCost() { return monthlyCost; }
    public void setMonthlyCost(BigDecimal monthlyCost) { this.monthlyCost = monthlyCost; }
    
    public String getCarrier() { return carrier; }
    public void setCarrier(String carrier) { this.carrier = carrier; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getCompletedAt() { return completedAt; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }
    
    public enum ActivationType {
        NEW, UPGRADE, TRADE_IN
    }
    
    public enum ActivationStatus {
        PENDING, IN_PROGRESS, COMPLETED, FAILED, CANCELLED
    }
}
