package com.retail.mobileactivation.service;

import com.retail.mobileactivation.dto.ActivationRequest;
import com.retail.mobileactivation.dto.UpgradeRequest;
import com.retail.mobileactivation.entity.Activation;

import java.util.List;

public interface ActivationService {
    List<Activation> getAllActivations();
    Activation getActivationById(Long id);
    Activation createActivationFromRequest(ActivationRequest request);
    Activation createUpgradeFromRequest(ActivationRequest request);
    Activation createUpgradeFromUpgradeRequest(UpgradeRequest request);
    Activation confirmActivation(Long id);
    Activation updateStatus(Long id, String status);
    List<Activation> getRecentActivations();
}
