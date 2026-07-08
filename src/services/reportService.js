import API from "./api";

export const downloadDoctorsReport = async () => {
    const response = await API.get("/Reports/doctors", {
        responseType: "blob"
    });

    return response.data;
};

export const downloadPatientsReport = async () => {
    const response = await API.get("/Reports/patients", {
        responseType: "blob"
    });

    return response.data;
};

export const downloadAppointmentsReport = async () => {
    const response = await API.get("/Reports/appointments", {
        responseType: "blob"
    });

    return response.data;
};

export const downloadDashboardReport = async () => {
    const response = await API.get("/Reports/dashboard", {
        responseType: "blob"
    });

    return response.data;
};