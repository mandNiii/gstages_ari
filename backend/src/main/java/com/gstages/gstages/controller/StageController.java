package com.gstages.gstages.controller;

import com.gstages.gstages.dto.StageDTO;
import com.gstages.gstages.service.StageService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stages")
public class StageController {

    @Autowired
    StageService stageService;

    @GetMapping
    public List<StageDTO> getAllStages() {
        return stageService.getAllStages();
    }

    @GetMapping("/{id}")
    public StageDTO getStageById(@PathVariable Long id) {
        return stageService.getStageById(id);
    }

    @PutMapping
    public StageDTO updateStage(@RequestBody StageDTO stageDTO) {
        return stageService.updateStage(stageDTO);
    }

    @PostMapping
    public ResponseEntity<StageDTO> addStage(@RequestBody StageDTO stageDTO) {
        StageDTO addedStage = stageService.addStage(stageDTO);
        return new ResponseEntity<>(addedStage, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public void removeStageById(@PathVariable Long id) {
        stageService.removeStage(id);
    }







}
