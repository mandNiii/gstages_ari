import React, { useState } from 'react';
import AuthService from './service/AuthService'
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import '../Form.css';

const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await AuthService.login(email, password);
            if (response && response.token && response.user.role) {
                login(response.token, response.user.role );
            }
            navigate('/');
        } catch (error) {
            setError(error.message);
        }
    };

    const handleRegister = () => {
        navigate('/register');
    };


    return (
        <div className="centered-form-container">
            <div className="centered-form">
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
                    <div className="button-group">
                        <button type="submit" className="button-submit">Login</button>
                        <button type="button" className="button-register" onClick={handleRegister}>
                            Register
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );

};

export default LoginForm;
