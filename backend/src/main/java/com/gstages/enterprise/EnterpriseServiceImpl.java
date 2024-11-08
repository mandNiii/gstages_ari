package com.gstages.enterprise;

import com.gstages.exception.UnifedExceptionForFront;
import com.gstages.mapper.DtoMapper;
import com.gstages.stage.Stage;
import com.gstages.stage.StageRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EnterpriseServiceImpl implements EnterpriseService {

    private final EnterpriseRepository enterpriseRepository;

    private final StageRepository stageRepository;

    private final DtoMapper dtoMapper;

    public EnterpriseServiceImpl(EnterpriseRepository enterpriseRepository, StageRepository stageRepository, DtoMapper dtoMapper) {
        this.enterpriseRepository = enterpriseRepository;
        this.stageRepository = stageRepository;
        this.dtoMapper = dtoMapper;
    }

    @Override
    public List<EnterpriseDTO> getAllEnterprises() {
        List<Enterprise> enterprises = enterpriseRepository.findAll();
        return enterprises.stream()
                .map(dtoMapper::enterpriseToEnterpriseDTO)
                .collect(Collectors.toList());
    }

    @Override
    public EnterpriseDTO addEnterprise(EnterpriseDTO enterpriseDTO) {
        if (doesEnterpriseExist(enterpriseDTO.getName(), enterpriseDTO.getAddress())) {
            throw new UnifedExceptionForFront("Une entreprise avec le même nom et la même addresse existe déjà");
        }
        Enterprise enterprise = dtoMapper.enterpriseDTOToEnterprise(enterpriseDTO);
        Enterprise savedEnterprise = enterpriseRepository.save(enterprise);
        return dtoMapper.enterpriseToEnterpriseDTO(savedEnterprise);
    }

    @Override
    public EnterpriseDTO getEnterpriseById(Long id) {
        if (!enterpriseRepository.existsById(id)) {
            throw new EntityNotFoundException(String.format("L'entreprise {%s} n'existe pas", id));
        }
        Enterprise enterprise = enterpriseRepository.getReferenceById(id);
        return dtoMapper.enterpriseToEnterpriseDTO(enterprise);
    }

    @Override
    public EnterpriseDTO updateEnterprise(Long id, EnterpriseDTO enterpriseDTO) {
        if (!enterpriseRepository.existsById(id)) {
            throw new EntityNotFoundException(String.format("L'entreprise {%s} n'existe pas", enterpriseDTO.getId()));
        }
        EnterpriseDTO newEnterprise = dtoMapper.enterpriseToEnterpriseDTO(enterpriseRepository.getReferenceById(id));
        newEnterprise.setAddress(enterpriseDTO.getAddress());
        newEnterprise.setName(enterpriseDTO.getName());
        newEnterprise.getStages().forEach(stageId -> {
                Stage stage = stageRepository.getReferenceById(stageId);
                stage.setEnterprise(dtoMapper.enterpriseDTOToEnterprise(newEnterprise));
                stageRepository.save(stage);
            });
        enterpriseRepository.save(dtoMapper.enterpriseDTOToEnterprise(newEnterprise));
        return newEnterprise;
    }

    @Override
    public void saveEnterprise(Enterprise enterprise) {
        enterpriseRepository.save(enterprise);
    }

    @Override
    public void removeEnterprise(Long id) {
        if (!enterpriseRepository.existsById(id)) {
            throw new EntityNotFoundException(String.format("L'entreprise {%s} n'existe pas", id));
        }
        Enterprise enterprise = enterpriseRepository.getReferenceById(id);
        stageRepository.deleteAll(enterprise.getStages());
        enterpriseRepository.deleteById(id);
    }

    @Override
    public boolean doesEnterpriseExist(String name, String address) {
        return enterpriseRepository.findByNameAndAddress(name, address).isPresent();
    }
}
