package com.gstages.enterprise;

import com.gstages.exception.UnifedExceptionForFront;
import com.gstages.stage.StageService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/enterprises")
public class EnterpriseController {

    private final EnterpriseService enterpriseService;

    private final StageService stageService;

    public EnterpriseController(EnterpriseService enterpriseService, StageService stageService) {
        this.enterpriseService = enterpriseService;
        this.stageService = stageService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ROLE_STUDENT', 'ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> getAllEnterprises() {
        List<EnterpriseDTO> allEnterprises = enterpriseService.getAllEnterprises();
        return ResponseEntity.status(HttpStatus.OK).body(allEnterprises);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ROLE_STUDENT', 'ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> getEnterpriseById(@PathVariable Long id) {
        try {
            EnterpriseDTO enterprise = enterpriseService.getEnterpriseById(id);
            return new ResponseEntity<>(enterprise, HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @GetMapping("/stage/{id}")
    @PreAuthorize("hasAnyRole('ROLE_STUDENT', 'ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> getEnterprisesStagesById(@PathVariable Long id) {
        try {
            EnterpriseDTO enterprise = enterpriseService.getEnterpriseById(id);
            List<String> stageNames = enterprise.getStages().stream()
                    .map(stageId -> stageService.getStageById(stageId).getName())
                    .toList();
            return new ResponseEntity<>(stageNames, HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @GetMapping("/{id}/name")
    @PreAuthorize("hasAnyRole('ROLE_STUDENT', 'ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> getEnterpriseNameById(@PathVariable Long id) {
        try {
            EnterpriseDTO enterprise = enterpriseService.getEnterpriseById(id);
            return new ResponseEntity<>(enterprise.getName(), HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> updateEnterprise(@PathVariable Long id, @RequestBody EnterpriseDTO enterpriseDTO) {
        try {
            EnterpriseDTO updatedEnterprise = enterpriseService.updateEnterprise(id, enterpriseDTO);
            return new ResponseEntity<>(updatedEnterprise, HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> addEnterprise(@RequestBody EnterpriseDTO enterpriseDTO) {
        try {
            EnterpriseDTO addedEnterprise = enterpriseService.addEnterprise(enterpriseDTO);
            return new ResponseEntity<>(addedEnterprise, HttpStatus.OK);
        } catch (UnifedExceptionForFront e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> removeEnterpriseById(@PathVariable Long id) {
        try {
            enterpriseService.removeEnterprise(id);
            return new ResponseEntity<>(HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @GetMapping("/exists")
    @ResponseBody
    public boolean doesEnterpriseExist(@RequestParam String name, @RequestParam String address) {
        return enterpriseService.doesEnterpriseExist(name, address);
    }

}
