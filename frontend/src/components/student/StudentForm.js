import React, { useState } from 'react';
import StudentService from './service/StudentService';
import '../Form.css';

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
        <div className="form-container">
            <h2>Ajouter un étudiant</h2>
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit}>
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
                <button type="submit" className="button-submit">Ajouter</button>
            </form>
        </div>
    );
};

export default StudentForm;