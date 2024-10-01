package com.gstages.gstages.impl;

import com.gstages.gstages.dto.StudentDTO;
import com.gstages.gstages.entity.Student;
import com.gstages.gstages.exception.StudentNotFoundException;
import com.gstages.gstages.repository.StudentRepository;
import com.gstages.gstages.service.StudentService;
import com.gstages.gstages.util.DtoConverter;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentServiceImpl implements StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Override
    public List<StudentDTO> getAllStudents() {
        List<Student> students = studentRepository.findAll();
        return students.stream()
                .map(DtoConverter::convertStudentToDto)
                .collect(Collectors.toList());
    }

    @Override
    public StudentDTO addStudent(StudentDTO studentDTO) {
        Student student = DtoConverter.convertStudentToEntity(studentDTO);
        Student savedStudent = studentRepository.save(student);
        return DtoConverter.convertStudentToDto(savedStudent);
    }

    @Override
    public StudentDTO getStudentById(Long id) {
        try {
            Student student = studentRepository.getReferenceById(id);
            return DtoConverter.convertStudentToDto(student);
        } catch (EntityNotFoundException e) {
            throw new StudentNotFoundException(id);
        }
    }

    @Override
    public StudentDTO updateStudent(StudentDTO studentDto) {
        Student student = DtoConverter.convertStudentToEntity(studentDto);
        Student updatedStudent = studentRepository.save(student);
        return DtoConverter.convertStudentToDto(updatedStudent);
    }

    @Override
    public void removeStudent(Long id) {
        studentRepository.deleteById(id);
    }
}
