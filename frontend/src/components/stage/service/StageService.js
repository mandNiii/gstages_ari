import axios from "axios";

const ALL_STAGES_URL = 'http://localhost:8080/api/stages';

const getAllStages = async () => {
    try {
        const response = await axios.get(ALL_STAGES_URL);
        return response.data;
    } catch (error) {
        console.error("Error while trying to get all stages");
    }
}

const addStage = async (stage) => {
    try {
        const response = await axios.post(ALL_STAGES_URL, stage);
        return response.data;
    } catch (error) {
        console.error(`Error while trying to add stage : ${stage}`);
    }
}

const deleteStage = async (id) => {
    try {
        await axios.delete(`${ALL_STAGES_URL}/${id}`);
    } catch (error) {
        console.error(`Error while trying to delete the stage: ${id}`, error);
        throw error;
    }
};

const checkStageExists = async (name, description) => {
    try {
        const response = await axios.get(`${ALL_STAGES_URL}/exists`, {
            params: { name, description }
        });
        return response.data; // boolean value here
    } catch (error) {
        console.error("Error while trying to check if the stage exists:", error);
        throw error;
    }
};

export default {
    getAllStages,
    addStage,
    deleteStage,
    checkStageExists
};
