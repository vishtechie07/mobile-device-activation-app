package com.retail.mobileactivation.controller;

import com.retail.mobileactivation.dto.ActivationRequest;
import com.retail.mobileactivation.dto.ActivationResponse;
import com.retail.mobileactivation.dto.UpgradeRequest;
import com.retail.mobileactivation.entity.Activation;
import com.retail.mobileactivation.service.ActivationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
@RequestMapping("/api/activations")
@CrossOrigin(origins = "http://localhost:3000")
public class ActivationController {
    
    private static final Logger logger = LoggerFactory.getLogger(ActivationController.class);
    
    @Autowired
    private ActivationService activationService;
    
    @GetMapping
    public ResponseEntity<List<ActivationResponse>> getAllActivations() {
        List<ActivationResponse> responses = activationService.getAllActivations().stream()
                .map(ActivationResponse::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(responses);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ActivationResponse> getActivationById(@PathVariable Long id) {
        Activation activation = activationService.getActivationById(id);
        if (activation != null) {
            return ResponseEntity.ok(new ActivationResponse(activation));
        }
        return ResponseEntity.notFound().build();
    }
    
    @PostMapping
    public ResponseEntity<ActivationResponse> createNewActivation(@Valid @RequestBody ActivationRequest request) {
        try {
            logger.info("Processing new activation request for customer: {}", request.getCustomer().getEmail());
            Activation created = activationService.createActivationFromRequest(request);
            logger.info("Successfully created activation with ID: {}", created.getId());
            return ResponseEntity.ok(new ActivationResponse(created));
        } catch (Exception e) {
            logger.error("Failed to create activation: {}", e.getMessage(), e);
            return ResponseEntity.badRequest().body(null);
        }
    }
    
    @PostMapping("/new")
    public ResponseEntity<ActivationResponse> createNewActivationLegacy(@Valid @RequestBody ActivationRequest request) {
        try {
            Activation created = activationService.createActivationFromRequest(request);
            return ResponseEntity.ok(new ActivationResponse(created));
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PostMapping("/upgrade")
    public ResponseEntity<ActivationResponse> createUpgrade(@RequestBody UpgradeRequest request) {
        try {
            logger.info("Processing device upgrade request for customer: {}", request.getCustomer().getPhoneNumber());
            Activation activation = activationService.createUpgradeFromUpgradeRequest(request);
            return ResponseEntity.ok(new ActivationResponse(activation));
        } catch (Exception e) {
            logger.error("Failed to process upgrade: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PutMapping("/{id}/confirm")
    public ResponseEntity<ActivationResponse> confirmActivation(@PathVariable Long id) {
        try {
            logger.info("Confirming activation with ID: {}", id);
            Activation activation = activationService.confirmActivation(id);
            return ResponseEntity.ok(new ActivationResponse(activation));
        } catch (Exception e) {
            logger.error("Failed to confirm activation {}: {}", id, e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    @PutMapping("/{id}/status")
    public ResponseEntity<ActivationResponse> updateStatus(
            @PathVariable Long id, 
            @RequestParam String status) {
        try {
            Activation updated = activationService.updateStatus(id, status);
            return ResponseEntity.ok(new ActivationResponse(updated));
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/recent")
    public ResponseEntity<List<ActivationResponse>> getRecentActivations() {
        List<ActivationResponse> responses = activationService.getRecentActivations().stream()
                .map(ActivationResponse::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(responses);
    }

}
