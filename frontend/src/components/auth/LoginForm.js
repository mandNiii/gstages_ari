import React, { useState } from 'react';
import AuthService from './service/AuthService'
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import '../List.css';

const LoginForm = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await AuthService.login(email, password);
            login();
            navigate('/');
        } catch (error) {
            setError("Error during the login, please try again")
        }
    };

    return (
        <div className="student-form">
            <h2>Login</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit}>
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
                <button type="submit" className="button-submit">Login</button>
            </form>
        </div>
    );

};

export default LoginForm;
