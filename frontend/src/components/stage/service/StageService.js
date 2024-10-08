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

const deleteStage = async (id) => {
    try {
        await axios.delete(`${ALL_STAGES_URL}/${id}`);
    } catch (error) {
        console.error(`Error while trying to delete the stage: ${id}`, error);
        throw error;
    }
};

export default {
    getAllStages, deleteStage
};
