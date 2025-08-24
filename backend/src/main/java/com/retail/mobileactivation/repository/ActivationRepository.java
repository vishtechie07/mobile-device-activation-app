package com.retail.mobileactivation.repository;

import com.retail.mobileactivation.entity.Activation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActivationRepository extends JpaRepository<Activation, Long> {
    List<Activation> findByCustomerId(Long customerId);
    List<Activation> findByEmployeeId(Long employeeId);
    List<Activation> findByStatus(Activation.ActivationStatus status);
    List<Activation> findTop10ByOrderByCreatedAtDesc();
}
