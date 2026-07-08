import api from "./api";

export const getPatientAppointments = async () => {
    try {
        const response = await api.get("/Appointment/patient");
        return response.data;
    } catch (error) {
        console.error("Error fetching appointments:", error);
        throw error;
    }

};


export const createAppointment = async (appointmentData) => {
    try {
        const res = await api.post("/Appointment", appointmentData);
        return res.data;
    }
    catch (error) {
        console.error("Error creating appointments:", error);
        throw error;
    }
};

export const cancelAppointment = async (id) => {
    try {
        const res = await api.put(`/Appointment/Cancel/${id}`);
        return res.data;
    } catch (error) {
        console.error("Cancel error:", error);
        throw error;
    }
};

export const getAvailableSlots = async (doctorId, date) => {
    try {
        const response = await api.get(
            `/Appointment/doctor/${doctorId}/available-slots?date=${date}`
        );

        return response.data;
    } catch (error) {
        console.error("Error fetching available slots:", error);
        throw error;
    }
};
