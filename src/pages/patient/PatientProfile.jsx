import { useEffect, useState } from "react";
import {
    getPatientProfile,
    updatePatientProfile
} from "../../services/patientService";
import PatientLayout from "../../components/patient/patientLayout";
import "../../styles/patientProfile.css";
import { FaUser, FaCheckCircle } from "react-icons/fa";


const PatientProfile = () => {

    const user = JSON.parse(localStorage.getItem("user"));
    const patientId = user?.patientId;

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [patient, setPatient] = useState({
        fullName: "",
        mobileNumber: "",
        address: "",
        medicalHistory: "",
        bloodGroup: "",
        emergencyContact: ""
    });
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        /*
        if (!patientId) {
            setLoading(false);
            return;
        }*/

        const fetchPatient = async () => {
            try {

                const data = await getPatientProfile(patientId);

                setPatient({
                    fullName: data.fullName || "",
                    mobileNumber: data.mobileNumber || "",
                    address: data.address || "",
                    medicalHistory: data.medicalHistory || "",
                    bloodGroup: data.bloodGroup || "",
                    emergencyContact: data.emergencyContact || ""
                });

            } catch (err) {

                console.error(err);
                setErrorMessage("Unable to load patient profile.");

            } finally {

                setLoading(false);

            }
        };

        fetchPatient();

    }, [patientId]);

    const handleChange = (e) => {

        setPatient({
            ...patient,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setSaving(true);
            setSuccessMessage("");
            setErrorMessage("");

            const response = await updatePatientProfile(
                patientId,
                patient
            );
            setSuccessMessage(response.message || "Profile updated successfully.");
            setTimeout(() => { setSuccessMessage(""); }, 4000);
           

        } catch (err) {

            console.error(err);
            setErrorMessage("Failed to updated profile");
            setTimeout(() => { setErrorMessage(""); },4000);

        } finally {

            setSaving(false);

        }

    };

    if (loading) {
        return (
            <div className="profile-loading">
                Loading Profile...
            </div>
        );
    }

    return (
        <PatientLayout>

            {loading ? (
                <div className="profile-loading">
                    Loading Profile...
                </div>
            ) : (

                <div className="patient-profile-container">
                        <div className="patient-profile-header">

                            <div className="patient-avatar">
                                <FaUser className="patient-avatar-icon" />
                            </div>

                            <div>

                                <h2>Patient Profile</h2>

                                <p>
                                    Manage your personal and medical information.
                                </p>

                            </div>

                        </div>

                        {successMessage && (
                            <div className="patient-success-message">
                                <FaCheckCircle />
                                <p>{successMessage}</p>
                            </div>
                        )}

                        {errorMessage && (
                            <div className="patient-error-message">
                                <p>{errorMessage}</p>
                            </div>
                        )}
                   
                    <form
                        className="profile-card"
                        onSubmit={handleSubmit}
                    >

                        <div className="profile-section">

                            <h3>Personal Information</h3>

                            <div className="profile-grid">

                                <div className="form-group">

                                    <label>Full Name</label>

                                    <input
                                        type="text"
                                        name="fullName"
                                        value={patient.fullName}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="form-group">

                                    <label>Mobile Number</label>

                                    <input
                                        type="text"
                                        name="mobileNumber"
                                        value={patient.mobileNumber}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                        </div>

                        <div className="profile-section">

                            <h3>Medical Information</h3>

                            <div className="profile-grid">

                                <div className="form-group">

                                    <label>Blood Group</label>

                                    <input
                                        type="text"
                                        name="bloodGroup"
                                        value={patient.bloodGroup}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="form-group">

                                    <label>Emergency Contact</label>

                                    <input
                                        type="text"
                                        name="emergencyContact"
                                        value={patient.emergencyContact}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                            <div className="form-group">

                                <label>Medical History</label>

                                <textarea
                                    rows="4"
                                    name="medicalHistory"
                                    value={patient.medicalHistory}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                        <div className="profile-section">

                            <h3>Address</h3>

                            <div className="form-group">

                                <textarea
                                    rows="3"
                                    name="address"
                                    value={patient.address}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                        <button
                            className="update-btn"
                            disabled={saving}
                        >
                            {saving
                                ? "Updating..."
                                : "Update Profile"}
                        </button>

                    </form>

                </div>

            )}

        </PatientLayout>
    );

}
export default PatientProfile;
