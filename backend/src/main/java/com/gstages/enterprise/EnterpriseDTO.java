package com.gstages.enterprise;

import java.util.List;

public class EnterpriseDTO {

    private Long id;
    private String name;
    private String address;
    private List<Long> stageIds;

    public EnterpriseDTO(Long id, String name, String address, List<Long> stageIds) {
        this.id = id;
        this.name = name;
        this.address = address;
        this.stageIds = stageIds;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public List<Long> getStages() {
        return stageIds;
    }

    public void setStages(List<Long> stagesId) {
        this.stageIds = stagesId;
    }
}
