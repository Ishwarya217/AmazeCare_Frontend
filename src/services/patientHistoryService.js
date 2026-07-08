import api from "./api";

export const getPatientHistory = async () => {
    const response =await api.get("/medicalRecords");

    return response.data;
};