import { NavLink } from "react-router-dom";
import "../../styles/doctorSidebar.css";
import {
    FaChartPie,
    FaCalendarCheck,
    FaNotesMedical,
    FaUserMd,
    FaSignOutAlt
} from "react-icons/fa";
import logo from "../../assets/images/logo.png";

const DoctorSidebar = () => {

    return (

        <div className="d-sidebar">

            <div className="d-sidebar-logo">
                <img src={logo} alt="AmazeCare Logo" />
            </div>
            <div className="d-sidebar-links">
            <NavLink
                    to="/doctor/DoctorDashboard"
                    className={({ isActive }) =>
                        isActive
                            ? "d-sidebar-link active"
                            : "d-sidebar-link"
                    }
                    >
                    <FaChartPie className="d-icon" />
  
                    <span>Dashboard</span>
            </NavLink>

            <NavLink
                    to="/doctor/ManageAppointments"
                    className={({ isActive }) =>
                        isActive
                            ? "d-sidebar-link active"
                            : "d-sidebar-link"
                    }
                    >
                    <FaCalendarCheck className="d-icon" />
                    <span>Manage Appointments</span> 
            </NavLink>   

            <NavLink to="/doctor/patientHistory"
            className={({ isActive }) =>
                        isActive
                            ? "d-sidebar-link active"
                            : "d-sidebar-link"
                    }
            >
                    <FaNotesMedical className="d-icon" />
                    <span>Patient History</span>
            </NavLink>

                <NavLink to="/doctor/DoctorProfile"
                className={({ isActive }) =>
                        isActive
                            ? "d-sidebar-link active"
                            : "d-sidebar-link"
                    }
                >
                    <FaUserMd className="d-icon" />
                    <span>My Profile</span> 
            </NavLink>

               <NavLink
                    to="/login"
                    className="d-sidebar-link d-logout"
                >
                    <FaSignOutAlt className="d-icon" />
                    <span>Logout</span>
                </NavLink>
            </div>
        </div>
       

    );
};

export default DoctorSidebar;