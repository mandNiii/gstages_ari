import React, { useState, useEffect } from 'react';
import StudentService from './StudentService';


const StudentList = () => {

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        StudentService.getAllStudents()
        .then(data => {
            setStudents(data);
            setLoading(false);
        })
        .catch(error => {
            setError("Unable to get the students list");
            setLoading(false);
        }); 
    }, [] );

    return (
        <div>
            <h1>Liste des étudiants</h1>
            <ul>
                <u1>    
                    {students.map(student => (
                        <li key = {student.id}>
                            {student.firstName} {student.lastName}
                        </li>
                    ))}
                </u1>
            </ul>
        </div>
    );
};

export default StudentList;
