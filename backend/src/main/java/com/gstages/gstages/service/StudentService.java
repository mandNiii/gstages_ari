package com.gstages.gstages.service;

import com.gstages.gstages.dto.StudentDTO;

import java.util.List;

public interface StudentService {

    List<StudentDTO> getAllStudents();

    StudentDTO addStudent(StudentDTO studentDTO);

    StudentDTO getStudentById(Long id);

    StudentDTO updateStudent(StudentDTO studentDto);

    void removeStudent(Long id);

}
