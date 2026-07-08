import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Auth.module.css";

import InputField from "../../components/Auth/InputField";
import logo from "../../assets/images/logo.png";
import registerImage from "../../assets/images/register-illustration.png";
import { registerPatient } from "../../services/authService";
import { toast } from "react-toastify";

const Register = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        fullName: "",
        mobileNumber: "",
        gender: "",
        password: "",
        email: "",
        dob: "",
        emergencyContact: "",
        bloodGroup: "",
        medicalHistory: "",
        address: ""
    });
    const [errors, setErrors] = useState("");
    const validateForm = () => {

        const newErrors = {};

        if (!form.username.trim())
            newErrors.username = "Username is required";

        if (!form.fullName.trim())
            newErrors.fullName = "Full name is required";

        if (!form.mobileNumber.trim())
            newErrors.mobileNumber = "Mobile number is required";
        else if (!/^[6-9]\d{9}$/.test(form.mobileNumber))
            newErrors.mobileNumber = "Enter a valid mobile number";

        if (!form.gender)
            newErrors.gender = "Please select gender";

        if (!form.password)
            newErrors.password = "Password is required";
        else if (form.password.length < 6)
            newErrors.password = "Password must be at least 6 characters";

        if (!form.email.trim())
            newErrors.email = "Email is required";
        else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
        )
            newErrors.email = "Enter a valid email";

        if (!form.dob)
            newErrors.dob = "Date of birth is required";

        if (!form.emergencyContact.trim())
            newErrors.emergencyContact = "Alternative number is required";

        if (!form.bloodGroup)
            newErrors.bloodGroup = "Select blood group";

        if (!form.address.trim())
            newErrors.address = "Address is required";

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {

        if (!validateForm())
            return;

        try {

            const response = await registerPatient(form);
            toast.success("Registration successful! Please login to continue.");

            console.log(response);

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        }
        catch (error) {

            if (error.response?.data) {

                const message =
                    JSON.stringify(error.response.data);

                if (
                    message.toLowerCase().includes("username")
                ) {

                    setErrors(prev => ({
                        ...prev,
                        username: "Username already exists"
                    }));

                }
                else if (
                    message.toLowerCase().includes("email")
                ) {

                    setErrors(prev => ({
                        ...prev,
                        email: "Email already exists"
                    }));

                }
                else {

                    setErrors(prev => ({
                        ...prev,
                        general: "Registration failed."
                    }));

                }

            }
            else {

                setErrors(prev => ({
                    ...prev,
                    general: "Unable to connect to server."
                }));

            }

        }

    };

    return (
        <div className={styles.container}>
            <div className={styles.authWrapper}>

                {/* Logo */}
                <div className={styles.logoSection}>
                    <img
                        src={logo}
                        alt="AmazeCare Logo"
                        className={styles.logo}
                    />
                </div>

                {/* Left Illustration */}
                <div className={styles.registerLeft}>
                    <img
                        src={registerImage}
                        alt="Patient Registration"
                        className={styles.registerIllustration}
                    />
                </div>

                {/* Right Form Card */}
                <div className={styles.registerCard}>

                    <div style={{ marginBottom: "18px" }}>
                        <h3 className={styles.registerTitle}>
                            Create your patient account
                        </h3>

                        <p className={styles.registerSubtitle}>
                            Join AmazeCare to manage your health
                        </p>
                    </div>

                    <div className={styles.grid}>

                        <InputField
                            label="Username"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            placeholder="Enter Username"
                            error={errors.username}
                        />

                        <InputField
                            label="Full name"
                            name="fullName"
                            value={form.fullName}
                            onChange={handleChange}
                            placeholder="Enter full name"
                            error={errors.fullName}
                        />

                        <InputField
                            label="Mobile Number"
                            name="mobileNumber"
                            value={form.mobileNumber}
                            onChange={handleChange}
                            placeholder="Enter mobile number"
                            error={errors.mobileNumber}
                        />

                        <div className={styles.inputGroup}>
                            <label>Gender</label>
                            <select
                                name="gender"
                                value={form.gender}
                                onChange={handleChange}
                                className={errors.gender ? styles.inputError : ""}
                            >
                                {errors.gender &&
                                    <p className={styles.fieldError}>
                                        {errors.gender}
                                    </p>}

                                <option value="">Select gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <InputField
                            label="Enter password"
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Enter password"
                            error={errors.password}
                        />

                        <InputField
                            label="Email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter Email"
                            error={errors.email}
                        />

                        <div className={styles.inputGroup}>
                            <label>Date of Birth</label>
                            <input
                                type="date"
                                name="dob"
                                value={form.dob}
                                onChange={handleChange}
                                className={`${styles.dateInput} ${errors.dob ? styles.inputError : ""
                                    }`}
                            />

                            {errors.dob &&
                                <p className={styles.fieldError}>
                                    {errors.dob}
                                </p>}
                        </div>

                        <InputField
                            label="Alternative Number"
                            name="emergencyContact"
                            value={form.emergencyContact}
                            onChange={handleChange}
                            error={errors.emergencyContact}
                            placeholder="Enter mobile number"
                        />

                        <div className={styles.inputGroup}>
                            <label>Blood Group</label>

                            <select
                                name="bloodGroup"
                                value={form.bloodGroup}
                                onChange={handleChange}
                                className={errors.bloodGroup ? styles.inputError : ""}
                            >
                                {errors.bloodGroup &&
                                    <p className={styles.fieldError}>
                                        {errors.bloodGroup}
                                    </p>}
                            
                                <option value="">
                                    Select Blood Group
                                </option>

                                <option>A+</option>
                                <option>A-</option>
                                <option>B+</option>
                                <option>B-</option>
                                <option>AB+</option>
                                <option>AB-</option>
                                <option>O+</option>
                                <option>O-</option>
                            </select>
                        </div>

                        <InputField
                            label="Medical History"
                            name="medicalHistory"
                            value={form.medicalHistory}
                            onChange={handleChange}
                            error={errors.medicalHistory}
                            placeholder="Enter History"
                        />

                    </div>

                    <div className={styles.addressGroup}>
                        <label>Address</label>

                        <input
                            type="text"
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            placeholder="Enter Address"
                            className={errors.address ? styles.inputError : ""}
                        />

                        {errors.address &&
                            <p className={styles.fieldError}>
                                {errors.address}
                            </p>}
                    </div>
                    {errors.general &&
                        <div className={styles.errorMessage}>
                            {errors.general}
                        </div>}

                    <button
                        className={styles.primaryBtn}
                        onClick={handleSubmit}
                    >
                        Register
                    </button>

                    <p className={styles.loginLink}>
                        Already have an account?
                        <span
                            onClick={() => navigate("/login")}
                        >
                            {" "}Login
                        </span>
                    </p>

                </div>

            </div>
        </div>
    );
};

export default Register;