import React, { useState } from 'react';

const students = [
    { id: 1, firstName: 'John', lastName: 'Doe' },
    { id: 2, firstName: 'Jane', lastName: 'Smith' },
    { id: 3, firstName: 'Alice', lastName: 'Johnson' }
];

const StudentList = () => {
    const [selectedStudent, setSelectedStudent] = useState(null);

    const handleClick = (student) => {
        if (selectedStudent && selectedStudent.id === student.id) {
            setSelectedStudent(null);
        } else {
            setSelectedStudent(student);
        }
    };

    return (
        <div>
            <h1>Liste des étudiants</h1>
            <ul>
                {students.map((student) => (
                    <li key={student.id} onClick={() => handleClick(student)}>
                        {student.firstName} {student.lastName}
                        {selectedStudent && selectedStudent.id === student.id && (
                            <div style={{ fontSize: '0.8em', color: 'gray' }}>
                                ID : {selectedStudent.id}
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default StudentList;
