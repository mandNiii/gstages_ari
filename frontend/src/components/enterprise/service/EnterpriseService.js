import axios from "../../auth/AxiosConfig";

import { handleError } from "../../utils/ApiUtils";

const ALL_ENTERPRISES_URL = 'http://localhost:8080/api/enterprises';

const getAllEnterprises = async () => {
    try {
        const response = await axios.get(ALL_ENTERPRISES_URL);
        return response.data;
    } catch (error) {
        handleError(error, "getting all enterprises");
    }
}

const getEnterpriseById = async (id) => {
    try {
        const response = await axios.get(`${ALL_ENTERPRISES_URL}/${id}`);
        return response.data;
    } catch (error) {
        handleError(error, "trying to get enterprise by id");
    }
}

const getEnterpriseNameById = async (id) => {
    try {
        const response = await axios.get(`${ALL_ENTERPRISES_URL}/${id}/name`);
        return response.data;
    } catch (error) {
        handleError(error, "trying to get enterprise name by id");
    }
}

const addEnterprise = async (enterprise) => {
    try {
        const response = await axios.post(ALL_ENTERPRISES_URL, enterprise);
        return response.data;
    } catch (error) {
        handleError(error, "adding an enterprise");
    }
}

const updateEnterprise = async (id, enterprise) => {
    try {
        const response = await axios.put(`${ALL_ENTERPRISES_URL}/${id}`, enterprise);
        return response.data;
    } catch (error) {
        handleError(error, "updating an enterprise");
    }
}

const deleteEnterprise = async (id) => {
    try {
        await axios.delete(`${ALL_ENTERPRISES_URL}/${id}`);
    } catch (error) {
        handleError(error, "deleting an enterprise");
    }
}

export default {
    getAllEnterprises,
    addEnterprise,
    updateEnterprise,
    deleteEnterprise,
    getEnterpriseById,
    getEnterpriseNameById
}