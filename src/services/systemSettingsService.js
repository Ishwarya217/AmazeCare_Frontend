import api from "./api";

export const getSystemSettings = async () => {
    const response = await api.get("/SystemSettings");
    return response.data;
};

export const updateSystemSettings = async (settings) => {
    const response = await api.put("/SystemSettings", settings);
    return response.data;
};