import { useEffect, useState } from "react";
import DoctorLayout from "../../components/doctor/DoctorLayout";
import {
    getDoctorProfile,
    updateDoctorProfile
} from "../../services/doctorService";
import { FaUserMd, FaCheckCircle } from "react-icons/fa";
import "../../styles/doctorProfile.css";

const DoctorProfile = () => {

    const user = JSON.parse(localStorage.getItem("user"));
    const doctorId = user?.doctorId;

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [doctor, setDoctor] = useState({
        fullName: "",
        specialty: "",
        experience: "",
        qualification: "",
        designation: "",
        consultationFee: "",
        mobileNumber: "",
        isAvailable: true
    });
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {

        const fetchDoctor = async () => {

            try {

                const data = await getDoctorProfile(doctorId);

                setDoctor({
                    fullName: data.fullName || "",
                    specialty: data.specialty || "",
                    experience: data.experience || "",
                    qualification: data.qualification || "",
                    designation: data.designation || "",
                    consultationFee: data.consultationFee || "",
                    mobileNumber: data.mobileNumber || "",
                    isAvailable: data.isAvailable
                });

            } catch (err) {

                console.error(err);
                setErrorMessage("Unable to load patient profile.");

            } finally {

                setLoading(false);

            }

        };

        if (doctorId)
            fetchDoctor();

    }, [doctorId]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setDoctor(prev => ({
            ...prev,
            [name]: value
        }));

    };

    const handleToggle = () => {

        setDoctor(prev => ({
            ...prev,
            isAvailable: !prev.isAvailable
        }));

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setSaving(true);

            const response = await updateDoctorProfile(
                doctorId,
                doctor
            );

            setSuccessMessage(
                response.message || "Profile updated successfully."
            );

            // Hide after 4 seconds
            setTimeout(() => {
                setSuccessMessage("");
            }, 4000);

        } catch (err) {

            console.error(err);
            setErrorMessage("Failed to update profile");
            setTimeout(() => { setErrorMessage(""); }, 4000);

        } finally {

            setSaving(false);

        }

    };

    if (loading) {

        return (

            <DoctorLayout>

                <div className="doctor-profile-loading">
                    Loading Profile...
                </div>

            </DoctorLayout>

        );

    }

    return (

        <DoctorLayout>

            <div className="doctor-profile-container">

                {/* Header */}

                <div className="doctor-profile-header">

                    <div className="doctor-avatar">
                        <FaUserMd className="doctor-avatar-icon" />
                    </div>
                    

                    <div>

                        <h2>Doctor Profile</h2>

                        <p>
                            Manage your professional information and
                            consultation availability.
                        </p>

                    </div>

            </div>
                {
                    successMessage && (

                        <div className="doctor-success-message">

                            <FaCheckCircle />

                            <span>{successMessage}</span>

                        </div>

                    )
                }
                {
                    errorMessage && (
                    <div className="doctor-error-message">
                        {errorMessage}
                    </div>
                )}
            


                {/* Card */}

                <form
                    className="doctor-profile-card"
                    onSubmit={handleSubmit}
                >

                    {/* Professional */}

                    <div className="doctor-section">

                        <h3>Professional Information</h3>

                        <div className="doctor-grid">

                            <div className="doctor-form-group">

                                <label>Full Name</label>

                                <input
                                    type="text"
                                    name="fullName"
                                    value={doctor.fullName}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="doctor-form-group">

                                <label>Specialty</label>

                                <input
                                    type="text"
                                    name="specialty"
                                    value={doctor.specialty}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="doctor-form-group">

                                <label>Designation</label>

                                <input
                                    type="text"
                                    name="designation"
                                    value={doctor.designation}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="doctor-form-group">

                                <label>Qualification</label>

                                <input
                                    type="text"
                                    name="qualification"
                                    value={doctor.qualification}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>

                    {/* Experience */}

                    <div className="doctor-section">

                        <h3>Experience & Consultation</h3>

                        <div className="doctor-grid">

                            <div className="doctor-form-group">

                                <label>Experience (Years)</label>

                                <input
                                    type="number"
                                    name="experience"
                                    value={doctor.experience}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="doctor-form-group">

                                <label>Consultation Fee (₹)</label>

                                <input
                                    type="number"
                                    name="consultationFee"
                                    value={doctor.consultationFee}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>

                    {/* Contact */}

                    <div className="doctor-section">

                        <h3>Contact Information</h3>

                        <div className="doctor-grid">

                            <div className="doctor-form-group">

                                <label>Mobile Number</label>

                                <input
                                    type="text"
                                    name="mobileNumber"
                                    value={doctor.mobileNumber}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="doctor-form-group">

                                <label>Availability</label>

                                <div className="availability-container">

                                    <label className="switch">

                                        <input
                                            type="checkbox"
                                            checked={doctor.isAvailable}
                                            onChange={handleToggle}
                                        />

                                        <span className="slider"></span>

                                    </label>

                                    <span
                                        className={
                                            doctor.isAvailable
                                                ? "available-text"
                                                : "unavailable-text"
                                        }
                                    >

                                        {
                                            doctor.isAvailable
                                                ? "Available"
                                                : "Unavailable"
                                        }

                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Button */}

                    <button
                        className="doctor-update-btn"
                        disabled={saving}
                    >

                        {
                            saving
                                ? "Updating..."
                                : "Update Profile"
                        }

                    </button>

                </form>

            </div>

        </DoctorLayout>

    );

};

export default DoctorProfile;