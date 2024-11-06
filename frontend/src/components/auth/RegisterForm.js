import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from './service/AuthService'
import '../Form.css';

const RegisterForm = ({ onRegister }) => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await AuthService.register({firstName, lastName, email, password, role});
            setError(null);
            navigate('/login');
        } catch (error) {
            setError(error.message);
        }
    };

    const handleLogin = () => {
        navigate('/login');
    };

    return (
        <div className="centered-form-container">
            <div className="centered-form">
                <h2>Register</h2>
                {error && <div className="error-message">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>First Name</label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Last Name</label>
                        <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Role</label>
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            required
                        >
                            <option value="">Select a role</option>
                            <option value="ROLE_STUDENT">Student</option>
                            <option value="ROLE_SUPERVISOR">Supervisor</option>
                            <option value="ROLE_ENTERPRISE">Enterprise</option>
                        </select>
                    </div>
                    <div className="button-group">
                        <button type="submit" className="button-register">Register</button>
                        <button type="button" className="button-submit" onClick={handleLogin}>
                            Login
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );

};

export default RegisterForm;
