import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

import Dashboard from "./pages/admin/Dashboard";
import ManageDoctors from "./pages/admin/ManageDoctors";
import AppointmentsList from "./pages/admin/AppointmentsList";

import SystemSettings from "./pages/admin/SystemSettings";
import Reports from "./pages/admin/Reports";

import PatientDashboard from "./pages/patient/PatientDashboard";
import BookAppointment from "./pages/patient/BookAppointment";
import MyAppointments from "./pages/patient/MyAppointments";
import MedicalRecords from "./pages/patient/MedicalRecords";
import PatientProfile from "./pages/patient/PatientProfile";

import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import ManageAppointments from "./pages/doctor/ManageAppointments";
import Consultation from "./pages/doctor/Consultation";
import PatientHistory from "./pages/doctor/PatientHistory";
import DoctorProfile from "./pages/doctor/DoctorProfile";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
    return (
        <BrowserRouter>
            <ToastContainer
                position="top-right"
                autoClose={2500}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnHover
                draggable
                theme="colored"
            />
            <Routes>

                {/* Public Routes */}
                <Route path="/" element={<Home />} />

               
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route path="/admin/dashboard" element={<Dashboard />} />
                <Route path="/admin/doctors" element={<ManageDoctors />} />
                <Route path="/admin/AppointmentsList" element={<AppointmentsList />} />
                <Route path="/admin/Reports" element={<Reports />} />
                <Route path="/admin/SystemSettings" element={<SystemSettings />} />                

                <Route path="/patient/dashboard" element={<PatientDashboard />} />
                <Route path="/patient/BookAppointment" element={<BookAppointment />} />
                <Route path="/patient/MyAppointments" element={<MyAppointments />} />
                <Route path="/patient/MedicalRecords" element={<MedicalRecords />} />
                <Route path="/patient/PatientProfile" element={<PatientProfile />} />


                <Route path="/doctor/DoctorDashboard" element={<DoctorDashboard />} />
                <Route path="/doctor/ManageAppointments" element={<ManageAppointments />} />
                <Route path="/doctor/Consultation/:appointmentId" element={<Consultation />} />
                <Route path="/doctor/PatientHistory" element={<PatientHistory />} />
                <Route path="/doctor/DoctorProfile" element={<DoctorProfile />} />

                       

            </Routes>
        </BrowserRouter>
    );
}

export default App;
