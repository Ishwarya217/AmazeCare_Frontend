import api from "./api";

export const getNotifications = async (patientId) => {
    const response = await api.get(
        `/Notification/patient/${patientId}`
    );
    return response.data;
};

export const getUnreadCount = async (patientId) => {
    const response = await api.get(
        `/Notification/unread-count/${patientId}`
    );
    return response.data.count;
};

export const markAsRead = async (notificationId) => {
    await api.put(
        `/Notification/read/${notificationId}`
    );
};