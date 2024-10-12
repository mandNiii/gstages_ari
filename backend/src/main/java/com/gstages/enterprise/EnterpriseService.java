package com.gstages.enterprise;

import java.util.List;

public interface EnterpriseService {

    List<EnterpriseDTO> getAllEnterprises();

    EnterpriseDTO addEnterprise(EnterpriseDTO enterpriseDTO);

    EnterpriseDTO getEnterpriseById(Long id);

    EnterpriseDTO updateEnterprise(EnterpriseDTO enterpriseDTO);

    void removeEnterprise(Long id);

    boolean doesEnterpriseExist(String name, String address);

}
