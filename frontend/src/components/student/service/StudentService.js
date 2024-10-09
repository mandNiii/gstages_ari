import axios from "axios";

const ALL_STUDENTS_URL = 'http://localhost:8080/api/students';

const getAllStudents = async () => {
    try {
        const response = await axios.get(ALL_STUDENTS_URL);
        return response.data;
    } catch(error) {
        console.error("Error while trying to get all students");
    }
}

const addStudent = async (student) => {
    try {
        const response = await axios.post(ALL_STUDENTS_URL, student);
        return response.data;
    } catch (error) {
        console.error(`Error while trying to add student : ${student}`);
    }
}

const deleteStudent = async (id) => {
    try {
        await axios.delete(`${ALL_STUDENTS_URL}/${id}`);
    } catch (error) {
        console.error(`Error while trying to delete the student: ${id}`, error);
        throw error;
    }
};

export default {
    getAllStudents,
    addStudent,
    deleteStudent
};