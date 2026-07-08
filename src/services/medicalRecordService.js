import api from "./api";

export const getMyMedicalRecords = async () => {

    const response = await api.get(
        "/medicalRecords/my-records"
    );

    return response.data;
};

export const createMedicalRecord = async (data) => {

    const response = await api.post(
        "/medicalRecords",
        data
    );

    return response.data;
};