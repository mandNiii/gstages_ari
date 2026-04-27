import axios from 'axios';
import { handleError } from "../../utils/ApiUtils";

const API_URL = 'http://localhost:8080/api/auth';

const register = async (userData) => {
    try {
        const response = await axios.post(`${API_URL}/register`, userData);
        return response.data;
    } catch (error) {
        handleError(error, "register");
    }
};

const login = async (email, password) => {
    try {
        const response = await axios.post(`${API_URL}/login`, { email, password });
        return response.data;
    } catch (error) {
        handleError(error, "login");
    }
};

const isTokenValid = async (token) => {
    try {
        const response = await axios.post(`${API_URL}/validate-token`, token);
        return response.data;
    } catch (error) {
        return false;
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