import axios from "axios";

const API = axios.create({
   baseURL: "http://amazecare-backend.eba-ppjuk7bg.ap-south-1.elasticbeanstalk.com",
});


export const registerPatient = async (data) => {
    const response = await API.post(
        "/Auth/register-patient",
        data
    );

    return response.data;
};

export const loginUser = async (data) => {
    const response = await API.post(
        "/Auth/login",
        data
    );

    return response.data;

};
export const saveAuthData = (res) => {
    localStorage.setItem("token", res.token);

    const user = {
        userId: res.userId,
        patientId: res.patientId,
        doctorId: res.doctorId,
        role: res.role,
        username: res.username
    };

    localStorage.setItem("user", JSON.stringify(user));

    if (res.patientId)
        localStorage.setItem("patientId", res.patientId);

    if (res.doctorId)
        localStorage.setItem("doctorId", res.doctorId);
};
