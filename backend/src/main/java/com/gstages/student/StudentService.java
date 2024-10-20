package com.gstages.student;

import java.util.List;

public interface StudentService {

    List<StudentDTO> getAllStudents();

    StudentDTO addStudent(StudentDTO studentDTO);

    StudentDTO getStudentById(Long id);

    StudentDTO updateStudent(Long id, StudentDTO studentDto);

    void saveStudent(Student student);

    void removeStudent(Long id);

}
