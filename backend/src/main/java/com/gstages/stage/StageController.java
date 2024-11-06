package com.gstages.stage;

import com.gstages.exception.UnifedExceptionForFront;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stages")
public class StageController {

    private final StageService stageService;

    public StageController(StageService stageService) {
        this.stageService = stageService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ROLE_STUDENT', 'ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> getAllStages() {
        List<StageDTO> allStages = stageService.getAllStages();
        return ResponseEntity.status(HttpStatus.OK).body(allStages);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ROLE_STUDENT', 'ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> getStageById(@PathVariable Long id) {
        try {
            StageDTO stage = stageService.getStageById(id);
            return new ResponseEntity<>(stage, HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @GetMapping("/{id}/name")
    @PreAuthorize("hasAnyRole('ROLE_STUDENT', 'ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> getStageNameById(@PathVariable Long id) {
        try {
            StageDTO stageDTO = stageService.getStageById(id);
            return new ResponseEntity<>(stageDTO.getName(), HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> updateStage(@PathVariable Long id, @RequestBody StageDTO stageDTO) {
        try {
            StageDTO updatedEntity = stageService.updateStage(id, stageDTO);
            return new ResponseEntity<>(updatedEntity, HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> addStage(@RequestBody StageDTO stageDTO) {
        try {
            StageDTO addedStage = stageService.addStage(stageDTO);
            return new ResponseEntity<>(addedStage, HttpStatus.CREATED);
        } catch (UnifedExceptionForFront e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ROLE_ENTERPRISE', 'ROLE_SUPERVISOR')")
    public ResponseEntity<?> removeStageById(@PathVariable Long id) {
        try {
            stageService.removeStage(id);
            return new ResponseEntity<>(HttpStatus.OK);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @GetMapping("/exists")
    @ResponseBody
    public boolean doesStageExist(@RequestParam String name, @RequestParam String description) {
        return stageService.doesStageExist(name, description);
    }

}
