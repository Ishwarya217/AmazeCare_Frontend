import api from "./api";

export const createPrescription = async (data) => {

    const response = await api.post(
        "/prescriptions",
        data
    );

    return response.data;
};


export const getPrescriptionByMedicalRecord = async (medicalRecordId) => {
    const response = await api.get(
        `/prescriptions/medical-record/${medicalRecordId}`
    );

    return response.data;
};


export const downloadPrescriptionPdf = async (medicalRecordId) => {

    const response = await api.get(
        `/prescriptions/download/${medicalRecordId}`,
        {
            responseType: "blob"
        }
    );

    return response.data;
};