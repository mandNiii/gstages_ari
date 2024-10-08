package com.gstages.util;

import com.gstages.stage.Stage;
import com.gstages.stage.StageDTO;
import com.gstages.student.Student;
import com.gstages.student.StudentDTO;

public final class DtoConverter {

    private  DtoConverter() {
        //Utility class
    }

    public static StudentDTO convertStudentToDto(Student student) {
        StudentDTO studentDTO = new StudentDTO();
        studentDTO.setId(student.getId());
        studentDTO.setFirstName(student.getFirstName());
        studentDTO.setLastName(student.getLastName());
        return studentDTO;
    }

    public static Student convertStudentToEntity(StudentDTO studentDTO) {
        Student student = new Student();
        student.setId(student.getId());
        student.setFirstName(studentDTO.getFirstName());
        student.setLastName(studentDTO.getLastName());
        return student;
    }

    public static StageDTO convertStageToDto(Stage stage) {
        StageDTO stageDTO = new StageDTO();
        stageDTO.setId(stage.getId());
        stageDTO.setDescription(stage.getDescription());
        stageDTO.setName(stage.getName());
        return stageDTO;
    }

    public static Stage convertStageToEntity(StageDTO stageDTO) {
        Stage stage = new Stage();
        stage.setId(stageDTO.getId());
        stage.setDescription(stageDTO.getDescription());
        stage.setName(stageDTO.getName());
        return stage;
    }

}
