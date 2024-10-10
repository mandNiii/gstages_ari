package com.gstages.stage;

import com.gstages.exception.StageNotFoundException;
import com.gstages.utils.DtoConverter;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class StageServiceImpl implements StageService {

    private final StageRepository stageRepository;

    public StageServiceImpl(StageRepository stageRepository) {
        this.stageRepository = stageRepository;
    }

    @Override
    public List<StageDTO> getAllStages() {
        List<Stage> stages = stageRepository.findAll();
        return stages.stream()
                .map(DtoConverter::convertStageToDto)
                .collect(Collectors.toList());
    }

    @Override
    public StageDTO addStage(StageDTO stageDTO) {
        Stage stage = DtoConverter.convertStageToEntity(stageDTO);
        if (doesStageExist(stage.getName(), stage.getDescription())) {
            throw new IllegalArgumentException("An internship with the same name and description already exists");
        }
        Stage savedStage = stageRepository.save(stage);
        return DtoConverter.convertStageToDto(savedStage);
    }

    @Override
    public StageDTO getStageById(Long id) {
        try {
            Stage stage = stageRepository.getReferenceById(id);
            return DtoConverter.convertStageToDto(stage);
        } catch (EntityNotFoundException e) {
            throw new StageNotFoundException(id);
        }
    }

    @Override
    public StageDTO updateStage(StageDTO stageDTO) {
        Stage stage = DtoConverter.convertStageToEntity(stageDTO);
        Stage updatedStage = stageRepository.save(stage);
        return DtoConverter.convertStageToDto(updatedStage);
    }

    @Override
    public void removeStage(Long id) {
        stageRepository.deleteById(id);
    }

    @Override
    public boolean doesStageExist(String name, String description) {
        Optional<Stage> existingStage = stageRepository.findByNameAndDescription(name, description);
        return existingStage.isPresent();
    }
}
