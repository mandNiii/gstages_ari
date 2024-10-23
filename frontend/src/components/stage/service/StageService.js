import axios from "../../auth/AxiosConfig";
import { handleError } from "../../utils/ApiUtils";

const ALL_STAGES_URL = 'http://localhost:8080/api/stages';

const getAllStages = async () => {
    try {
        const response = await axios.get(ALL_STAGES_URL);
        return response.data;
    } catch (error) {
        handleError(error, "getting all stages");
    }
}

const getStageNameById = async (id) => {
    try {
        const response = await axios.get(`${ALL_STAGES_URL}/${id}/name`);
        return response.data;
    } catch (error) {
        handleError(error, "getting stage name by id");
    }
}

const addStage = async (stage) => {
    try {
        const response = await axios.post(ALL_STAGES_URL, stage);
        return response.data;
    } catch (error) {
        handleError(error, "add a stage");
    }
};

const updateStage = async (id, stage) => {
    try {
        const response = await axios.put(`${ALL_STAGES_URL}/${id}`, stage);
        return response.data;
    } catch (error) {
        handleError(error, "add a stage");
    }
};

const deleteStage = async (id) => {
    try {
        await axios.delete(`${ALL_STAGES_URL}/${id}`);
    } catch (error) {
        handleError(error, "delete a stage");
    }
};


export default {
    getAllStages,
    addStage,
    updateStage,
    getStageNameById,
    deleteStage,
    handleError
}
