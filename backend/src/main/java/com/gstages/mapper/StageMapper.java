package com.gstages.mapper;

import com.gstages.enterprise.Enterprise;
import com.gstages.enterprise.EnterpriseDTO;
import com.gstages.stage.Stage;
import com.gstages.stage.StageDTO;
import com.gstages.student.Student;
import com.gstages.student.StudentDTO;
import com.gstages.user.AppUser;
import com.gstages.user.AppUserDTO;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

import java.util.List;
import java.util.stream.Collectors;

@Mapper
public interface StageMapper {

    StageMapper INSTANCE = Mappers.getMapper(StageMapper.class);

    @Mapping(source = "enterprise.id", target = "enterpriseId")
    StageDTO stageToStageDTO(Stage stage);

    @Mapping(source = "enterpriseId", target = "enterprise")
    Stage stageDTOToStage(StageDTO stageDTO);


    @Mapping(target = "stageIds", expression = "java(mapStageIds(enterprise.getStages()))")
    EnterpriseDTO enterpriseToEnterpriseDTO(Enterprise enterprise);


    @Mapping(target = "stages", ignore = true)
    Enterprise enterpriseDTOToEnterprise(EnterpriseDTO enterpriseDTO);


    default List<Long> mapStageIds(List<Stage> stages) {
        return stages != null ? stages.stream()
                .map(Stage::getId)
                .collect(Collectors.toList()) : List.of();
    }

    default Enterprise map(Long enterpriseId) {
        if (enterpriseId == null) {
            return null;
        }
        Enterprise enterprise = new Enterprise();
        enterprise.setId(enterpriseId);
        return enterprise;
    }

    StudentDTO studentToStudentDTO(Student student);

    Student studentDTOToStudent(StudentDTO studentDTO);

    AppUserDTO appUserToAppUserDTO(AppUser appUser);

    AppUser appUserDTOToAppUser(AppUserDTO appUserDTO);

}