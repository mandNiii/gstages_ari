import React, { useState } from 'react';
import StudentService from './service/StudentService';
import '../List.css';

const StudentForm = ({onStudentAdded}) => {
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
        <form className="student-form" onSubmit={handleSubmit}>
            <h2>Ajouter un étudiant</h2>
            {error && <p className="error-message">{error}</p>}
            <div className="form-group">
                <label>Prénom :</label>
                <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <label>Nom :</label>
                <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                />
            </div>
            <button type="submit" className="button button-submit">Ajouter</button>
        </form>
    );
};

export default StudentForm;