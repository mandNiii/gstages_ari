package com.gstages.student;

import com.gstages.exception.StudentNotFoundException;
import com.gstages.utils.DtoConverter;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;

    public StudentServiceImpl(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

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
