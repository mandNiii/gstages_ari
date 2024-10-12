package com.gstages.stage;

public class StageDTO {

    private Long id;
    private String name;
    private String description;

    private Long enterpriseId;

    public StageDTO(Long id, String name, String description, Long enterpriseId) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.enterpriseId = enterpriseId;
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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Long getEnterpriseId() {
        return enterpriseId;
    }

    public void setEnterpriseId(Long enterpriseId) {
        this.enterpriseId = enterpriseId;
    }

}
