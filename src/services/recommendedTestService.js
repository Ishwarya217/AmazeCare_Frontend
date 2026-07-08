import api from "./api";

export const getRecommendedTestsByMedicalRecord = async (medicalRecordId) => {

    const response = await api.get(
        `/recommended-tests/medicalrecord/${medicalRecordId}`
    );

    return response.data;
};

export const createRecommendedTest = async (data) => {

    const response = await api.post(
        "/recommended-tests",
        data
    );

    return response.data;
};

export const downloadRecommendedTestsPdf = async (medicalRecordId) => {
     const response = await api.get(
        `/recommended-tests/download/${medicalRecordId}`,
        {
            responseType: "blob"
        }
    );

    return response.data;
};