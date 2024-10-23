import axios from "../../auth/AxiosConfig";
import { handleError } from "../../utils/ApiUtils";

const ALL_STUDENTS_URL = 'http://localhost:8080/api/students';


const getAllStudents = async () => {
    try {
        const response = await axios.get(ALL_STUDENTS_URL);
        return response.data;
    } catch(error) {
        handleError(error, "getting all students");
    }
}

const updateStudent = async (id, student) => {
    try {
        const response = await axios.put(`${ALL_STUDENTS_URL}/${id}`, student);
        return response.data;
    } catch (error) {
        handleError(error, "updating a student");
    }
}

const addStudent = async (student) => {
    try {
        const response = await axios.post(ALL_STUDENTS_URL, student);
        return response.data;
    } catch (error) {
        handleError(error, "adding a student");
    }
}

const deleteStudent = async (id) => {
    try {
        await axios.delete(`${ALL_STUDENTS_URL}/${id}`);
    } catch (error) {
        handleError(error, "deleting a student");
    }
};

export default {
    getAllStudents,
    addStudent,
    updateStudent,
    deleteStudent
};