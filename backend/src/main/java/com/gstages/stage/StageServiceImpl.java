package com.gstages.stage;

import com.gstages.enterprise.Enterprise;
import com.gstages.enterprise.EnterpriseRepository;
import com.gstages.exception.UnifedExceptionForFront;
import com.gstages.mapper.DtoMapper;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class StageServiceImpl implements StageService {

    private final StageRepository stageRepository;

    private final EnterpriseRepository enterpriseRepository;

    private final DtoMapper dtoMapper;

    public StageServiceImpl(StageRepository stageRepository, EnterpriseRepository enterpriseRepository, DtoMapper dtoMapper) {
        this.stageRepository = stageRepository;
        this.enterpriseRepository = enterpriseRepository;
        this.dtoMapper = dtoMapper;
    }

    @Override
    public List<StageDTO> getAllStages() {
        List<Stage> stages = stageRepository.findAll();
        return stages.stream()
                .map(dtoMapper::stageToStageDTO)
                .collect(Collectors.toList());
    }

    @Override
    public StageDTO addStage(StageDTO stageDTO) {
        if (doesStageExist(stageDTO.getName(), stageDTO.getDescription())) {
            throw new UnifedExceptionForFront("Un stage avec le même nom et description existe déjà");
        }
        Stage stage = dtoMapper.stageDTOToStage(stageDTO);
        Stage savedStage = stageRepository.save(stage);
        return dtoMapper.stageToStageDTO(savedStage);
    }

    @Override
    public StageDTO getStageById(Long id) {
        if (!stageRepository.existsById(id)) {
            throw new EntityNotFoundException(String.format("Le stage {%s} n'existe pas", id));
        }
        Stage stage = stageRepository.getReferenceById(id);
        return dtoMapper.stageToStageDTO(stage);
    }

    @Override
    public StageDTO updateStage(Long id, StageDTO stageDTO) {
        if (!stageRepository.existsById(id)) {
            throw new EntityNotFoundException("Le stage que vous essayez de mettre à jour n'existe pas");
        }
        Stage newStage = stageRepository.getReferenceById(id);
        newStage.setName(stageDTO.getName());
        newStage.setDescription(stageDTO.getDescription());
        Enterprise newEnterprise = enterpriseRepository.getReferenceById(stageDTO.getEnterpriseId());
        newEnterprise.addStage(newStage);
        newStage.setEnterprise(enterpriseRepository.getReferenceById(stageDTO.getEnterpriseId()));
        enterpriseRepository.save(newEnterprise);
        return dtoMapper.stageToStageDTO(newStage);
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
