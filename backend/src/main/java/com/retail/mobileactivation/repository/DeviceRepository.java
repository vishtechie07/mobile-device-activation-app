package com.retail.mobileactivation.repository;

import com.retail.mobileactivation.entity.Device;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DeviceRepository extends JpaRepository<Device, Long> {
    List<Device> findByStatus(Device.DeviceStatus status);
    List<Device> findByBrandAndModel(String brand, String model);
    List<Device> findByCarrier(String carrier);
}
