import React, { useState, useEffect } from 'react';
import StudentService from './service/StudentService';
import '../Form.css';
import StudentForm from './StudentForm';

const StudentList = () => {
    const userRole = localStorage.getItem('role');
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedStudentId, setSelectedStudentId] = useState(null);
    const [studentToEdit, setStudentToEdit] = useState(null);
    const [isAuthorized, setIsAuthorized] = useState(false);

    useEffect(() => {
        if (userRole === 'ROLE_SUPERVISOR') {
            setIsAuthorized(true);
            StudentService.getAllStudents()
                .then(data => {
                    setStudents(data);
                    setLoading(false);
                })
                .catch(() => {
                    setError("Unable to get the students list");
                    setLoading(false);
                });
        } else {
            setIsAuthorized(false);
        }
    }, [userRole]);

    const handleShowId = (id) => {
        setSelectedStudentId(selectedStudentId === id ? null : id);
    };

    const handleDelete = (id) => {
        StudentService.deleteStudent(id)
            .then(() => {
                setStudents(students.filter(student => student.id !== id));
            })
            .catch(() => {
                setError(`Error while trying to delete the student ${id}`);
            });
    };

    const handleStudentAdded = (newStudent) => {
        setStudents([...students, newStudent]);
    };

    const handleStudentUpdated = (updatedStudent) => {
        setStudents(students.map(student =>
            student.id === updatedStudent.id ? updatedStudent : student
        ));
        setStudentToEdit(null);
    };

    const handleEdit = (student) => {
        setStudentToEdit(student);
    };

    if (!isAuthorized) {
        return <h3>Cette page est uniquement disponible pour les superviseurs.</h3>;
    }

    if (loading) return <p>Chargement en cours...</p>;

    if (error) return <p>{error}</p>;

    return (
        <div className="container">
            <div className="list-container">
                <StudentForm
                    onStudentAdded={handleStudentAdded}
                    studentToEdit={studentToEdit}
                    onStudentUpdated={handleStudentUpdated}
                />
                {students.map(student => (
                    <div key={student.id} className="list-item">
                        <div className="item-header">
                            <h2>{student.firstName} {student.lastName}</h2>
                            <div className="button-group">
                                <button
                                    className="button button-show"
                                    onClick={() => handleShowId(student.id)}>
                                    {selectedStudentId === student.id ? "Masquer" : "Détails"}
                                </button>
                                <button
                                    className="button button-edit"
                                    onClick={() => handleEdit(student)}
                                    disabled={userRole === 'ROLE_STUDENT'}>
                                    Modifier
                                </button>
                                <button
                                    className="button button-delete"
                                    onClick={() => handleDelete(student.id)}
                                    disabled={userRole === 'ROLE_STUDENT'}
                                    title={userRole === 'ROLE_STUDENT' ? "Il faut être directeur pour pouvoir supprimer un étudiant" : ""}>
                                    Supprimer
                                </button>
                            </div>
                        </div>
                        {selectedStudentId === student.id && (
                            <div className="item-details">
                                <p>ID : {student.id}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentList;