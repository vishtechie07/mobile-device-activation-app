package com.retail.mobileactivation.config;

import com.retail.mobileactivation.entity.Employee;
import com.retail.mobileactivation.entity.Device;
import com.retail.mobileactivation.repository.EmployeeRepository;
import com.retail.mobileactivation.repository.DeviceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Set up sample employees if needed
        if (employeeRepository.count() == 0) {
            Employee admin = new Employee();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setEmail("admin@retail.com");
            admin.setRoles(Set.of(Employee.Role.ADMIN));
            admin.setActive(true);
            employeeRepository.save(admin);

            Employee salesAssociate = new Employee();
            salesAssociate.setUsername("sales");
            salesAssociate.setPassword(passwordEncoder.encode("sales123"));
            salesAssociate.setFirstName("Sales");
            salesAssociate.setLastName("Associate");
            salesAssociate.setEmail("sales@retail.com");
            salesAssociate.setRoles(Set.of(Employee.Role.SALES_ASSOCIATE));
            salesAssociate.setActive(true);
            employeeRepository.save(salesAssociate);

            // Add the test employee that the frontend expects
            Employee testEmployee = new Employee();
            testEmployee.setUsername("john.doe");
            testEmployee.setPassword(passwordEncoder.encode("password123"));
            testEmployee.setFirstName("John");
            testEmployee.setLastName("Doe");
            testEmployee.setEmail("john.doe@retail.com");
            testEmployee.setRoles(Set.of(Employee.Role.SALES_ASSOCIATE));
            testEmployee.setActive(true);
            employeeRepository.save(testEmployee);
        }

        // Set up sample devices if needed
        if (deviceRepository.count() == 0) {
            Device iphone = new Device();
            iphone.setBrand("Apple");
            iphone.setModel("iPhone 15 Pro");
            iphone.setColor("Space Black");
            iphone.setPrice(new BigDecimal("999.99"));
            iphone.setStorageGB(128);
            iphone.setCarrier("Verizon");
            iphone.setStatus(Device.DeviceStatus.AVAILABLE);
            iphone.setQuantityInStock(10);
            deviceRepository.save(iphone);

            Device samsung = new Device();
            samsung.setBrand("Samsung");
            samsung.setModel("Galaxy S24");
            samsung.setColor("Phantom Black");
            samsung.setPrice(new BigDecimal("899.99"));
            samsung.setStorageGB(256);
            samsung.setCarrier("AT&T");
            samsung.setStatus(Device.DeviceStatus.AVAILABLE);
            samsung.setQuantityInStock(15);
            deviceRepository.save(samsung);
        }
    }
}
