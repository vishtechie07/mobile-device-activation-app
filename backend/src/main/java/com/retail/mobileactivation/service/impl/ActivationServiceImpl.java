package com.retail.mobileactivation.service.impl;

import com.retail.mobileactivation.dto.ActivationRequest;
import com.retail.mobileactivation.dto.UpgradeRequest;
import com.retail.mobileactivation.entity.Activation;
import com.retail.mobileactivation.entity.Customer;
import com.retail.mobileactivation.entity.Device;
import com.retail.mobileactivation.entity.Employee;
import com.retail.mobileactivation.repository.ActivationRepository;
import com.retail.mobileactivation.repository.CustomerRepository;
import com.retail.mobileactivation.repository.DeviceRepository;
import com.retail.mobileactivation.repository.EmployeeRepository;
import com.retail.mobileactivation.service.ActivationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.math.BigDecimal;
import java.util.List;

@Service
public class ActivationServiceImpl implements ActivationService {

    @Autowired
    private ActivationRepository activationRepository;
    
    @Autowired
    private CustomerRepository customerRepository;
    
    @Autowired
    private DeviceRepository deviceRepository;
    
    @Autowired
    private EmployeeRepository employeeRepository;

    // Clean price strings and convert to BigDecimal
    private BigDecimal parsePrice(String priceString) {
        if (priceString == null || priceString.trim().isEmpty()) {
            return BigDecimal.ZERO;
        }
        // Strip non-numeric chars except decimal point
        String cleanedPrice = priceString.replaceAll("[^\\d.]", "");
        try {
            return new BigDecimal(cleanedPrice);
        } catch (NumberFormatException e) {
            return BigDecimal.ZERO;
        }
    }

    @Override
    public List<Activation> getAllActivations() {
        return activationRepository.findAll();
    }

    @Override
    public Activation getActivationById(Long id) {
        return activationRepository.findById(id).orElse(null);
    }


    
    @Override
    public Activation createActivationFromRequest(ActivationRequest request) {
        // Set up customer
        Customer customer = new Customer();
        customer.setFirstName(request.getCustomer().getFirstName());
        customer.setLastName(request.getCustomer().getLastName());
        customer.setEmail(request.getCustomer().getEmail());
        customer.setPhoneNumber(request.getCustomer().getPhoneNumber());
        customer.setDateOfBirth(java.time.LocalDate.parse(request.getCustomer().getDateOfBirth()));
        customer = customerRepository.save(customer);
        
        // Set up device
        Device device = new Device();
        device.setBrand(request.getDevice().getName());
        device.setModel(request.getDevice().getDetails());
        device.setColor("Black");
        device.setPrice(parsePrice(request.getDevice().getPrice()));
        device.setStorageGB(128);
        device.setStatus(Device.DeviceStatus.AVAILABLE);
        device = deviceRepository.save(device);
        
        // Get employee from security context
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Employee employee = employeeRepository.findByUsername(userDetails.getUsername()).orElse(null);
        
        // Set up activation
        Activation activation = new Activation();
        activation.setCustomer(customer);
        activation.setDevice(device);
        activation.setPlanName(request.getPlan().getName());
        activation.setPlanDetails(request.getPlan().getDetails());
        activation.setPlanPrice(parsePrice(request.getPlan().getPrice()));
        activation.setType(Activation.ActivationType.NEW);
        activation.setStatus(Activation.ActivationStatus.PENDING);
        activation.setEmployee(employee);
        activation.setCreatedAt(LocalDateTime.now());
        
        return activationRepository.save(activation);
    }
    
    @Override
    public Activation createUpgradeFromRequest(ActivationRequest request) {
        // Try to find existing customer by phone number or email
        Customer customer = customerRepository.findByPhoneNumber(request.getCustomer().getPhoneNumber())
                .orElseGet(() -> customerRepository.findByEmail(request.getCustomer().getEmail())
                        .orElse(null));
        
        if (customer == null) {
            // Create new customer if not found
            customer = new Customer();
            customer.setFirstName(request.getCustomer().getFirstName() != null ? request.getCustomer().getFirstName() : "Customer");
            customer.setLastName(request.getCustomer().getLastName() != null ? request.getCustomer().getLastName() : "Upgrade");
            customer.setEmail(request.getCustomer().getEmail());
            customer.setPhoneNumber(request.getCustomer().getPhoneNumber());
            customer.setDateOfBirth(request.getCustomer().getDateOfBirth() != null ? 
                java.time.LocalDate.parse(request.getCustomer().getDateOfBirth()) : 
                java.time.LocalDate.of(1990, 1, 1));
            customer = customerRepository.save(customer);
        }
        
        // Create or find device
        Device device = new Device();
        device.setBrand(request.getDevice().getName());
        device.setModel(request.getDevice().getDetails());
        device.setColor("Black");
        device.setPrice(parsePrice(request.getDevice().getPrice()));
        device.setStorageGB(128);
        device.setStatus(Device.DeviceStatus.AVAILABLE);
        device = deviceRepository.save(device);
        
        // Get current employee from security context
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Employee employee = employeeRepository.findByUsername(userDetails.getUsername()).orElse(null);
        
        // Create activation
        Activation activation = new Activation();
        activation.setCustomer(customer);
        activation.setDevice(device);
        activation.setPlanName(request.getPlan().getName());
        activation.setPlanDetails(request.getPlan().getDetails());
        activation.setPlanPrice(parsePrice(request.getPlan().getPrice()));
        activation.setType(Activation.ActivationType.UPGRADE);
        activation.setStatus(Activation.ActivationStatus.PENDING);
        activation.setEmployee(employee);
        activation.setCreatedAt(LocalDateTime.now());
        
        return activationRepository.save(activation);
    }

    @Override
    public Activation createUpgradeFromUpgradeRequest(UpgradeRequest request) {
        // Try to find existing customer by phone number or email
        Customer customer = customerRepository.findByPhoneNumber(request.getCustomer().getPhoneNumber())
                .orElseGet(() -> customerRepository.findByEmail(request.getCustomer().getEmail())
                        .orElse(null));
        
        if (customer == null) {
            // Create new customer if not found
            customer = new Customer();
            customer.setFirstName("Customer");
            customer.setLastName("Upgrade");
            customer.setEmail(request.getCustomer().getEmail());
            customer.setPhoneNumber(request.getCustomer().getPhoneNumber());
            customer.setDateOfBirth(java.time.LocalDate.of(1990, 1, 1));
            customer = customerRepository.save(customer);
        }
        
        // Create or find device
        Device device = new Device();
        device.setBrand(request.getDevice().getName());
        device.setModel(request.getDevice().getDetails());
        device.setColor("Black");
        device.setPrice(parsePrice(request.getDevice().getPrice()));
        device.setStorageGB(128);
        device.setStatus(Device.DeviceStatus.AVAILABLE);
        device = deviceRepository.save(device);
        
        // Get current employee from security context
        UserDetails userDetails = (UserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Employee employee = employeeRepository.findByUsername(userDetails.getUsername()).orElse(null);
        
        // Create activation
        Activation activation = new Activation();
        activation.setCustomer(customer);
        activation.setDevice(device);
        activation.setPlanName(request.getPlan().getName());
        activation.setPlanDetails(request.getPlan().getDetails());
        activation.setPlanPrice(parsePrice(request.getPlan().getPrice()));
        activation.setType(Activation.ActivationType.UPGRADE);
        activation.setStatus(Activation.ActivationStatus.PENDING);
        activation.setEmployee(employee);
        activation.setCreatedAt(LocalDateTime.now());
        
        return activationRepository.save(activation);
    }

    @Override
    public Activation updateStatus(Long id, String status) {
        Activation activation = getActivationById(id);
        if (activation != null) {
            try {
                Activation.ActivationStatus newStatus = Activation.ActivationStatus.valueOf(status.toUpperCase());
                activation.setStatus(newStatus);
                if (newStatus == Activation.ActivationStatus.COMPLETED) {
                    activation.setCompletedAt(LocalDateTime.now());
                }
                return activationRepository.save(activation);
            } catch (IllegalArgumentException e) {
                throw new RuntimeException("Invalid status: " + status);
            }
        }
        throw new RuntimeException("Activation not found with id: " + id);
    }

    @Override
    public List<Activation> getRecentActivations() {
        return activationRepository.findTop10ByOrderByCreatedAtDesc();
    }

    @Override
    public Activation confirmActivation(Long id) {
        Activation activation = activationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Activation not found with ID: " + id));
        
        if (activation.getStatus() != Activation.ActivationStatus.PENDING) {
            throw new RuntimeException("Cannot confirm activation with status: " + activation.getStatus());
        }
        
        activation.setStatus(Activation.ActivationStatus.COMPLETED);
        activation.setCompletedAt(LocalDateTime.now());
        
        return activationRepository.save(activation);
    }
}
