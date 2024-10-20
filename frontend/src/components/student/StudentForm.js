import React, { useState, useEffect } from 'react';
import StudentService from './service/StudentService';
import '../Form.css';

const StudentForm = ({ onStudentAdded, studentToEdit, onStudentUpdated }) => {
    const userRole = localStorage.getItem('role');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [error, setError] = useState(null);
    const [isEditing, setIsEditing] = useState(false);


    useEffect(() => {
        if (studentToEdit) {
            setFirstName(studentToEdit.firstName);
            setLastName(studentToEdit.lastName);
            setIsEditing(true);
        } else {
            setFirstName('');
            setLastName('');
            setIsEditing(false);
        }
    }, [studentToEdit]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const studentData = { firstName, lastName };

        if (isEditing) {
            StudentService.updateStudent(studentToEdit.id, studentData)
                .then(updatedStudent => {
                    onStudentUpdated(updatedStudent);
                    setFirstName('');
                    setLastName('');
                    setError(null);
                })
                .catch(() => {
                    setError(`Error while trying to update student: ${studentToEdit.id}`);
                });
        } else {
            StudentService.addStudent(studentData)
                .then(addedStudent => {
                    onStudentAdded(addedStudent);
                    setFirstName('');
                    setLastName('');
                    setError(null);
                })
                .catch(() => {
                    setError(`Error while trying to add student: ${studentData}`);
                });
        }
    };

    return (
        <div className="form-container">
            {userRole === 'ROLE_STUDENT' ? (
                <p className="disabled-message">
                    La création et la suppression d'un étudiant ne sont disponibles que pour les comptes directeur.
                </p>
            ) : (
                <h2>{isEditing ? "Modifier l'étudiant" : "Ajouter un étudiant"}</h2>
            )}
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Prénom :</label>
                    <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        disabled={userRole === 'ROLE_STUDENT'}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Nom :</label>
                    <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        disabled={userRole === 'ROLE_STUDENT'}
                        required
                    />
                </div>
                <button type="submit" className="button-submit"
                        disabled={userRole === 'ROLE_STUDENT'}>
                    {isEditing ? "Modifier" : "Ajouter"}
                </button>
            </form>
        </div>
    );
};

export default StudentForm;