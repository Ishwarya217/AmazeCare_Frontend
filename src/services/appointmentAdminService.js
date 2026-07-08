import api from "./api";

export const getAppointments = async (
    pageNumber = 1,
    pageSize = 10
) => {

    try {

        const response = await api.get(
            `/Appointment?pageNumber=${pageNumber}&pageSize=${pageSize}`
        );

        return response.data;

    } catch (error) {

        console.error("Error fetching appointments:", error);
        throw error;

    }

};