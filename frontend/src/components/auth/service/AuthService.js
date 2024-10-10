import axios from 'axios';

const API_URL = 'http://localhost:8080/api/users';

const register = async (userData) => {
    try {
        const response = await axios.post(`${API_URL}/register`, userData);
        return response.data;
    } catch (error) {
        console.error('Error during registration:', error);
        throw error;
    }
};

const login = async (email, password) => {
    try {
        const response = await axios.post(`${API_URL}/login`, { email, password });
        return response.data;
    } catch (error) {
        console.error('Login error:', error);
        throw new Error('Invalid credentials');
    }
};

const isAuthenticated = () => {
    return localStorage.getItem('token') !== null;
};

export default {
    login,
    register,
    isAuthenticated
};