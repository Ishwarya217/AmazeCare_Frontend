import axios from "axios";

const API = axios.create({
    baseURL: "http://amazecare-backend.eba-ppjuk7bg.ap-south-1.elasticbeanstalk.com",
});

// Attach token automatically
API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});


export default API;