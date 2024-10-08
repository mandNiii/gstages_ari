package com.gstages.student;

import java.util.List;

public interface StudentService {

    List<StudentDTO> getAllStudents();

    StudentDTO addStudent(StudentDTO studentDTO);

    StudentDTO getStudentById(Long id);

    StudentDTO updateStudent(StudentDTO studentDto);

    void removeStudent(Long id);

}
