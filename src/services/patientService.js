import api from "./api";

// Get Patient Profile
export const getPatientProfile = async (patientId) => {
    const response = await api.get(`/Patient/${patientId}`);
    return response.data;
};

// Update Patient Profile
export const updatePatientProfile = async (patientId, data) => {
    const response = await api.put(`/Patient/${patientId}`, data);
    return response.data;
};