import api from "./api";

export const getDoctors = async () => {
    const res = await api.get("/Doctor?pageNumber=1&pageSize=10");
    return res.data.data;
};

export const getDoctorAppointments = async (doctorId) => {
    try {
        const response = await api.get(`/Appointment/doctor/${doctorId}`
        );

        return response.data;
    }
    catch (error) {
        console.error("Error fetching doctor appointments:", error);
        throw error;
    }
};

export const getMyDoctorProfile = async () => {
    const response =
        await api.get("/Doctor/my-profile");

    return response.data;
};
 
export const getDoctorProfile = async (doctorId) => {

    const response = await api.get(
        `/Doctor/${doctorId}`
    );

    return response.data;

};


export const updateDoctorProfile = async (
    doctorId,
    doctorData
) => {

    const response = await api.put(
        `/Doctor/${doctorId}`,
        doctorData
    );

    return response.data;

};