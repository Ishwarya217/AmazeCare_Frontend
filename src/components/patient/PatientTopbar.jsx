import "../../styles/patientTopbar.css";
import { FaBars, FaBell } from "react-icons/fa";
import profileImg from "../../assets/images/patient.png";
import { useState, useEffect } from "react";

import NotificationDropdown from "./NotificationDropdown";

import {
    getNotifications,
    getUnreadCount,
    markAsRead
} from "../../services/notificationService";

const PatientTopbar = () => {

    const [user] = useState(() => {
        try {
            const storedUser = localStorage.getItem("user");
            return storedUser ? JSON.parse(storedUser) : null;
        }
        catch {
            return null;
        }
    });

    const patientId = user?.patientId;

    const [notifications, setNotifications] = useState([]);
    const [count, setCount] = useState(0);
    const [open, setOpen] = useState(false);


    const handleRead = async (notificationId) => {

        try {

            await markAsRead(notificationId);

            const notificationData =
                await getNotifications(patientId);

            setNotifications(notificationData);

            const unreadCount =
                await getUnreadCount(patientId);

            setCount(unreadCount);

        }
        catch (error) {

            console.error(error);

        }

    };

    useEffect(() => {

        if (!patientId) return;

        const fetchNotifications = async () => {

            try {

                const notificationData =
                    await getNotifications(patientId);

                setNotifications(notificationData);

                const unreadCount =
                    await getUnreadCount(patientId);

                setCount(unreadCount);

            }
            catch (error) {

                console.error(error);

            }

        };

        fetchNotifications();

        const interval = setInterval(fetchNotifications, 5000);

        return () => clearInterval(interval);

    }, [patientId]);

    return (

        <header className="p-topbar">

            {/* Left */}

            <div className="p-topbar-left">

                <FaBars className="p-menu-icon" />

                <h3>Patient Dashboard</h3>

            </div>

            {/* Right */}

            <div className="p-topbar-right">

                <div className="notification-container">

                    <div
                        className="notification-bell"
                        onClick={() => setOpen(!open)}
                    >

                        <FaBell />

                        {count > 0 && (

                            <span className="notification-badge">

                                {count}

                            </span>

                        )}

                    </div>

                    {open && (

                        <NotificationDropdown
                            notifications={notifications}
                            onRead={handleRead}
                        />

                    )}

                </div>

                <div className="p-profile">

                    <img
                        src={profileImg}
                        alt="Patient"
                    />

                    <div className="p-user-info">

                        <span className="name">

                            {user?.username || "Patient"}

                        </span>

                        <span className="role">

                            {user?.role || "Patient"}

                        </span>

                    </div>

                </div>

            </div>

        </header>

    );
};

export default PatientTopbar;