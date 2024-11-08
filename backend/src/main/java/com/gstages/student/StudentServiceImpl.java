package com.gstages.student;

import com.gstages.exception.UnifedExceptionForFront;
import com.gstages.mapper.DtoMapper;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;

    private final DtoMapper dtoMapper;

    public StudentServiceImpl(StudentRepository studentRepository, DtoMapper dtoMapper) {
        this.studentRepository = studentRepository;
        this.dtoMapper = dtoMapper;
    }

    @Override
    public List<StudentDTO> getAllStudents() {
        List<Student> students = studentRepository.findAll();
        return students.stream()
                .map(dtoMapper::studentToStudentDTO)
                .collect(Collectors.toList());
    }


    @Override
    public StudentDTO addStudent(StudentDTO studentDTO) {
        try {
            Student student = dtoMapper.studentDTOToStudent(studentDTO);
            Student savedStudent = studentRepository.save(student);
            return dtoMapper.studentToStudentDTO(savedStudent);
        } catch (Exception e) {
            throw new UnifedExceptionForFront("Une erreur s'est produite lors de l'ajout de l'étudiant");
        }
    }

    @Override
    public StudentDTO getStudentById(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new EntityNotFoundException(String.format("L'étudiant {%s} n'existe pas", id));
        }
        Student student = studentRepository.getReferenceById(id);
        return dtoMapper.studentToStudentDTO(student);
    }

    @Override
    public StudentDTO updateStudent(Long id, StudentDTO studentDto) {
        if (!studentRepository.existsById(id)) {
            throw new EntityNotFoundException("L'étudiant que vous essayez de modifier n'existe pas");
        }
        Student updatedStudent = studentRepository.getReferenceById(id);
        updatedStudent.setFirstName(studentDto.getFirstName());
        updatedStudent.setLastName(studentDto.getLastName());
        studentRepository.save(updatedStudent);
        return dtoMapper.studentToStudentDTO(updatedStudent);
    }

    @Override
    public void saveStudent(Student student) {
        studentRepository.save(student);
    }

    @Override
    public void removeStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new EntityNotFoundException("L'étudiant que vous essayez de supprimer n'existe pas");
        }
        studentRepository.deleteById(id);
    }
}
