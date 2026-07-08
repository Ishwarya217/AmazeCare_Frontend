import { NavLink } from "react-router-dom";
import {
    FaChartPie,
    FaCalendarPlus,
    FaExchangeAlt,
    FaFileMedical,
    FaUser,
    FaSignOutAlt
} from "react-icons/fa";

import "../../styles/patientSidebar.css";
import logo from "../../assets/images/logo.png";

const PatientSidebar = () => {

    return (

        <aside className="p-sidebar">

            <div className="p-sidebar-logo">

                <img
                    src={logo}
                    alt="AmazeCare Logo"
                />

            </div>

            <nav className="p-sidebar-links">
                <NavLink
                    to="/patient/dashboard"
                    className={({ isActive }) =>
                        isActive
                            ? "p-sidebar-link active"
                            : "p-sidebar-link"
                    }
                >
                    <FaChartPie className="p-icon" />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink
                    to="/patient/BookAppointment"
                    className={({ isActive }) =>
                        isActive
                            ? "p-sidebar-link active"
                            : "p-sidebar-link"
                    }
                >
                    <FaCalendarPlus className="p-icon" />
                    <span>Book Appointment</span>
                </NavLink>

                <NavLink
                    to="/patient/MyAppointments"
                    className={({ isActive }) =>
                        isActive
                            ? "p-sidebar-link active"
                            : "p-sidebar-link"
                    }
                >
                    <FaExchangeAlt className="p-icon" />
                    <span>My Appointments</span>
                </NavLink>

                <NavLink
                    to="/patient/MedicalRecords"
                    className={({ isActive }) =>
                        isActive
                            ? "p-sidebar-link active"
                            : "p-sidebar-link"
                    }
                >
                    <FaFileMedical className="p-icon" />
                    <span>Medical Reports</span>
                </NavLink>

                <NavLink
                    to="/patient/patientProfile"
                    className={({ isActive }) =>
                        isActive
                            ? "p-sidebar-link active"
                            : "p-sidebar-link"
                    }
                >
                    <FaUser className="p-icon" />
                    <span>My Profile</span>
                </NavLink>

                <NavLink
                    to="/login"
                    className="p-sidebar-link p-logout"
                >
                    <FaSignOutAlt className="p-icon" />
                    <span>Logout</span>
                </NavLink>

            </nav>

        </aside>

    );
};

export default PatientSidebar;