import { NavLink } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import {
    FaRegWindowRestore,
    FaUserMd,
    FaUserCircle,
    FaCog,
    FaSignOutAlt, FaCalendarCheck
} from "react-icons/fa";

import "./adminSidebar.css";

const Sidebar = () => {

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
    };

    return (

        <aside className="ad-sidebar">

            <div className="ad-sidebar-logo">
                <img
                    src={logo}
                    alt="AmazeCare Logo"
                />
            </div>

            <nav className="ad-sidebar-links">

                <NavLink
                    to="/admin/dashboard"
                    className={({ isActive }) =>
                        isActive
                            ? "ad-sidebar-link active"
                            : "ad-sidebar-link"
                    }
                >
                    <FaRegWindowRestore className="ad-icon" />
                    <span>Overview</span>
                </NavLink>

                <NavLink
                    to="/admin/doctors"
                    className={({ isActive }) =>
                        isActive
                            ? "ad-sidebar-link active"
                            : "ad-sidebar-link"
                    }
                >
                    <FaUserMd className="ad-icon" />
                    <span>Doctor Management</span>
                </NavLink>


                <NavLink
                    to="/admin/AppointmentsList"
                    className={({ isActive }) =>
                        isActive
                            ? "ad-sidebar-link active"
                            : "ad-sidebar-link"
                    }
                >
                    <FaCalendarCheck className="ad-icon" />
                    <span>Appointments</span>
                </NavLink>

                <NavLink
                    to="/admin/reports"
                    className={({ isActive }) =>
                        isActive
                            ? "ad-sidebar-link active"
                            : "ad-sidebar-link"
                    }
                >
                    <FaUserCircle className="ad-icon" />
                    <span>Reports</span>
                </NavLink>

                <NavLink
                    to="/admin/SystemSettings"
                    className={({ isActive }) =>
                        isActive
                            ? "ad-sidebar-link active"
                            : "ad-sidebar-link"
                    }
                >
                    <FaCog className="ad-icon" />
                    <span>System Settings</span>
                </NavLink>

                <button
                    className="ad-logout"
                    onClick={handleLogout}
                >
                    <FaSignOutAlt className="ad-icon" />
                    <span>Logout</span>
                </button>

            </nav>

        </aside>

    );
};

export default Sidebar;