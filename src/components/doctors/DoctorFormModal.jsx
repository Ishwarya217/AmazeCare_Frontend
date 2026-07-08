import { useState } from "react";
import { FaTimes, FaUserMd } from "react-icons/fa";
import "./doctorFormModal.css";

const DoctorFormModal = ({
    isOpen,
    onClose,
    onSubmit,
    initialData
}) => {

    const getInitialForm = () => ({
        username: initialData?.username || "",
        email: initialData?.email || "",
        password: "",
        fullName: initialData?.fullName || "",
        specialty: initialData?.specialty || "",
        experience: initialData?.experience || "",
        qualification: initialData?.qualification || "",
        designation: initialData?.designation || "",
        consultationFee: initialData?.consultationFee || "",
        licenseNumber: initialData?.licenseNumber || "",
        mobileNumber: initialData?.mobileNumber || ""
    });

    const [form, setForm] = useState(getInitialForm());

    if (isOpen && form.fullName === "" && initialData) {
        setForm(getInitialForm());
    }

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        for (let key in form) {

            if (!form[key]) {
                alert(`${key} is required`);
                return;
            }

        }

        onSubmit({
            ...form,
            experience: Number(form.experience),
            consultationFee: Number(form.consultationFee)
        });

    };

    if (!isOpen) return null;

    return (

        <div className="ad-doctor-modal-overlay">

            <div className="ad-doctor-modal">

                <div className="ad-doctor-modal-header">

                    <div className="ad-modal-title">

                        <FaUserMd />

                        <h2>
                            {initialData ? "Edit Doctor" : "Add Doctor"}
                        </h2>

                    </div>

                    <button
                        className="ad-close-btn"
                        onClick={onClose}
                    >
                        <FaTimes />
                    </button>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="ad-doctor-form-grid"
                >

                    <input name="username" value={form.username} onChange={handleChange} placeholder="Username" />

                    <input name="email" value={form.email} onChange={handleChange} placeholder="Email Address" />

                    <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Password" />

                    <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full Name" />

                    <input name="specialty" value={form.specialty} onChange={handleChange} placeholder="Specialty" />

                    <input type="number" name="experience" value={form.experience} onChange={handleChange} placeholder="Experience (Years)" />

                    <input name="qualification" value={form.qualification} onChange={handleChange} placeholder="Qualification" />

                    <input name="designation" value={form.designation} onChange={handleChange} placeholder="Designation" />

                    <input type="number" name="consultationFee" value={form.consultationFee} onChange={handleChange} placeholder="Consultation Fee" />

                    <input name="licenseNumber" value={form.licenseNumber} onChange={handleChange} placeholder="License Number" />

                    <input
                        className="ad-full-width"
                        name="mobileNumber"
                        value={form.mobileNumber}
                        onChange={handleChange}
                        placeholder="Mobile Number"
                    />

                    <div className="ad-modal-actions">

                        <button
                            type="button"
                            className="ad-cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="ad-submit-btn"
                        >
                            {initialData ? "Update Doctor" : "Add Doctor"}
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );
};

export default DoctorFormModal;