package com.gstages.student;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:3000")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    public List<StudentDTO> getAllStudents() {
        return studentService.getAllStudents();
    }

    @GetMapping("/{id}")
    public StudentDTO getStudentById(@PathVariable Long id) {
        return studentService.getStudentById(id);
    }

    @PutMapping
    public StudentDTO updateStudent(@RequestBody StudentDTO studentDto) {
        return studentService.updateStudent(studentDto);
    }

    @PostMapping
    public ResponseEntity<StudentDTO> addStudent(@RequestBody StudentDTO studentDTO) {
        StudentDTO addedStudentDto = studentService.addStudent(studentDTO);
        return new ResponseEntity<>(addedStudentDto, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public void removeStudentById(@PathVariable Long id) {
        studentService.removeStudent(id);
    }

}
