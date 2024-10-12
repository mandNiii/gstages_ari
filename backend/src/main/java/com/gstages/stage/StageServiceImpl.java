package com.gstages.stage;

import com.gstages.exception.UnifedExceptionForFront;
import com.gstages.mapper.StageMapper;
import jakarta.persistence.EntityNotFoundException;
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
                .map(StageMapper.INSTANCE::stageToStageDTO)
                .collect(Collectors.toList());
    }

    @Override
    public StageDTO addStage(StageDTO stageDTO) {
        if (doesStageExist(stageDTO.getName(), stageDTO.getDescription())) {
            throw new UnifedExceptionForFront("Un stage avec le même nom et description existe déjà");
        }
        Stage stage = StageMapper.INSTANCE.stageDTOToStage(stageDTO);
        Stage savedStage = stageRepository.save(stage);
        return StageMapper.INSTANCE.stageToStageDTO(savedStage);
    }

    @Override
    public StageDTO getStageById(Long id) {
        if (!stageRepository.existsById(id)) {
            throw new EntityNotFoundException(String.format("Le stage {%s} n'existe pas", id));
        }
        Stage stage = stageRepository.getReferenceById(id);
        return StageMapper.INSTANCE.stageToStageDTO(stage);
    }

    @Override
    public StageDTO updateStage(StageDTO stageDTO) {
        if (!stageRepository.existsById(stageDTO.getId())) {
            throw new EntityNotFoundException("Le stage que vous essayez de mettre à jour n'existe pas");
        }
        Stage stage = StageMapper.INSTANCE.stageDTOToStage(stageDTO);
        Stage updatedStage = stageRepository.save(stage);
        return StageMapper.INSTANCE.stageToStageDTO(updatedStage);
    }

    @Override
    public void removeStage(Long id) {
        if (!stageRepository.existsById(id)) {
            throw new EntityNotFoundException("Le stage que vous essayez de supprimer à jour n'existe pas");
        }
        stageRepository.deleteById(id);
    }

    @Override
    public boolean doesStageExist(String name, String description) {
        Optional<Stage> existingStage = stageRepository.findByNameAndDescription(name, description);
        return existingStage.isPresent();
    }
}
