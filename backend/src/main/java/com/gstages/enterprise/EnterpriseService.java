package com.gstages.enterprise;

import java.util.List;

public interface EnterpriseService {

    List<EnterpriseDTO> getAllEnterprises();

    EnterpriseDTO addEnterprise(EnterpriseDTO enterpriseDTO);

    EnterpriseDTO getEnterpriseById(Long id);

    EnterpriseDTO updateEnterprise(Long id, EnterpriseDTO enterpriseDTO);

    void saveEnterprise(Enterprise enterprise);

    void removeEnterprise(Long id);

    boolean doesEnterpriseExist(String name, String address);

}
