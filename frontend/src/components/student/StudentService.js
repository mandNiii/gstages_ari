import axios from "axios";

const ALL_STUDENTS_URL = 'http://localhost:8080/api/students';

const getAllStudents = async () => {
    try {
        const response = await axios.get(ALL_STUDENTS_URL);
        return response.data;
    } catch(error) {
        console.error("Error while try to get all students");
    }
}

export default {
    getAllStudents
};