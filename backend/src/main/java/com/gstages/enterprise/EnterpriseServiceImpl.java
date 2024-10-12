package com.gstages.enterprise;

import com.gstages.exception.UnifedExceptionForFront;
import com.gstages.mapper.StageMapper;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EnterpriseServiceImpl implements EnterpriseService {

    private final EnterpriseRepository enterpriseRepository;

    public EnterpriseServiceImpl(EnterpriseRepository enterpriseRepository) {
        this.enterpriseRepository = enterpriseRepository;
    }

    @Override
    public List<EnterpriseDTO> getAllEnterprises() {
        List<Enterprise> enterprises = enterpriseRepository.findAll();
        return enterprises.stream()
                .map(StageMapper.INSTANCE::enterpriseToEnterpriseDTO)
                .collect(Collectors.toList());
    }

    @Override
    public EnterpriseDTO addEnterprise(EnterpriseDTO enterpriseDTO) {
        if (doesEnterpriseExist(enterpriseDTO.getName(), enterpriseDTO.getAddress())) {
            throw new UnifedExceptionForFront("Une entreprise avec le même nom et la même addresse existe déjà");
        }
        Enterprise enterprise = StageMapper.INSTANCE.enterpriseDTOToEnterprise(enterpriseDTO);
        Enterprise savedEnterprise = enterpriseRepository.save(enterprise);
        return StageMapper.INSTANCE.enterpriseToEnterpriseDTO(savedEnterprise);
    }

    @Override
    public EnterpriseDTO getEnterpriseById(Long id) {
        if (!enterpriseRepository.existsById(id)) {
            throw new EntityNotFoundException(String.format("L'entreprise {%s} n'existe pas", id));
        }
        Enterprise enterprise = enterpriseRepository.getReferenceById(id);
        return StageMapper.INSTANCE.enterpriseToEnterpriseDTO(enterprise);
    }

    @Override
    public EnterpriseDTO updateEnterprise(EnterpriseDTO enterpriseDTO) {
        if (!enterpriseRepository.existsById(enterpriseDTO.getId())) {
            throw new EntityNotFoundException(String.format("L'entreprise {%s} n'existe pas", enterpriseDTO.getId()));
        }
        Enterprise enterprise = StageMapper.INSTANCE.enterpriseDTOToEnterprise(enterpriseDTO);
        Enterprise updatedEnterprise = enterpriseRepository.save(enterprise);
        return StageMapper.INSTANCE.enterpriseToEnterpriseDTO(updatedEnterprise);
    }

    @Override
    public void removeEnterprise(Long id) {
        if (!enterpriseRepository.existsById(id)) {
            throw new EntityNotFoundException(String.format("L'entreprise {%s} n'existe pas", id));
        }
        enterpriseRepository.deleteById(id);
    }

    @Override
    public boolean doesEnterpriseExist(String name, String address) {
        return enterpriseRepository.findByNameAndAddress(name, address).isPresent();
    }
}
