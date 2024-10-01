package com.gstages.gstages.impl;

import com.gstages.gstages.dto.StageDTO;
import com.gstages.gstages.entity.Stage;
import com.gstages.gstages.exception.StageNotFoundException;
import com.gstages.gstages.repository.StageRepository;
import com.gstages.gstages.service.StageService;
import com.gstages.gstages.util.DtoConverter;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StageServiceImpl implements StageService {

    @Autowired
    StageRepository stageRepository;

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
}
