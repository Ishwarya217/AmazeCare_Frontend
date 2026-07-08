import api from "./api";

export const getDoctorAppointments = async (doctorId) => {
    const response = await api.get(
        `/Appointment/doctor/${doctorId}`
    );

    return response.data;
};

export const approveAppointment = async (appointmentId) => {
    const response = await api.put(
        `/Appointment/approve/${appointmentId}`
    );

    return response.data;
};

export const rejectAppointment = async (appointmentId) => {
    const response = await api.put(
        `/Appointment/reject/${appointmentId}`
    );

    return response.data;
};

export const completeAppointment = async (appointmentId) => {
    const response = await api.put(
        `/Appointment/complete/${appointmentId}`
    );

    return response.data;
};
export const getAppointmentById = async (appointmentId) => {

    const response =
        await api.get(
            `/Appointment/${appointmentId}`
        );

    return response.data;

};