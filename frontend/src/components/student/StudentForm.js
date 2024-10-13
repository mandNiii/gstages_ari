import React, { useState } from 'react';
import StudentService from './service/StudentService';
import '../Form.css';

const StudentForm = ({onStudentAdded}) => {
    const userRole = localStorage.getItem('role');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = (e) => {

        e.preventDefault();
        const newStudent = {firstName, lastName};

        StudentService.addStudent(newStudent)
            .then(addedStudent => {
                onStudentAdded(addedStudent);
                setFirstName('');
                setLastName('');
                setError(null);
            })
            .catch(() => {
                setError(`Error while trying to add student : ${newStudent}`);
            });
    };


    return (
        <div className="form-container">
            {userRole === 'ROLE_STUDENT' ? (
                <p className="disabled-message">
                    La création et la suppression d'un étudiant ne sont disponibles que pour les comptes directeur et tuteur.
                </p>
            ) : (
                <h2>Ajouter un étudiant</h2>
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
                    Ajouter
                </button>
            </form>
        </div>
    );
};

export default StudentForm;