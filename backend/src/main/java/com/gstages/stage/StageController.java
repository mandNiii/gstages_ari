package com.gstages.stage;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stages")
@CrossOrigin(origins = "http://localhost:3000")
public class StageController {

    private final StageService stageService;

    public StageController(StageService stageService) {
        this.stageService = stageService;
    }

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

    @GetMapping("/exists")
    @ResponseBody
    public boolean doesStageExist(@RequestParam String name, @RequestParam String description) {
        return stageService.doesStageExist(name, description);
    }

}
