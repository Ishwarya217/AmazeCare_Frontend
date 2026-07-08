import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Auth.module.css";
import InputField from "../../components/Auth/InputField";
import RoleSelector from "../../components/Auth/RoleSelector";
import authImage from "../../assets/images/auth-illustration.png";
import logo from "../../assets/images/logo.png";
import { loginUser, saveAuthData } from "../../services/authService";
import { toast } from "react-toastify";
const Login = () => {
    const [role, setRole] = useState("Admin");

    const [form, setForm] = useState({
        username: "",
        password: ""
    });

    const navigate = useNavigate();
    const [error, setError] = useState("");
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
        setError("");
    };


    const handleSubmit = async () => {
        try {
            setError("");
            const res = await loginUser(form);

            saveAuthData(res); 
            toast.success("Login successful!");

            const user = JSON.parse(localStorage.getItem("user"));
            const userRole = user?.role;


            if (userRole === "Admin") {
                setTimeout(() => navigate("/admin/dashboard"), 1200);
            }
            else if (userRole === "Doctor") {
                setTimeout(() => navigate("/doctor/DoctorDashboard"), 1200);
            }
            else if (userRole === "Patient") {
                setTimeout(() => navigate("/patient/dashboard"), 1200);
            }
            else {
                setTimeout(() => navigate("/"), 1200);
            }
        } catch (err) {
            console.error(err);
            setError("Invalid username or password");
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.authWrapper}>

                {/* Top Left Logo */}
                <div className={styles.logoSection}>
                    <img
                        src={logo}
                        alt="AmazeCare"
                        className={styles.logo}
                    />
                </div>

                {/* Illustration */}
                <div className={styles.left}>
                    <img
                        src={authImage}
                        alt="Doctors Illustration"
                    />
                </div>

                {/* Login Card */}
                <div className={styles.right}>

                    <div className={styles.cardHeader}>
                        <img
                            src={logo}
                            alt="AmazeCare Logo"
                            className={styles.cardLogoImg}
                        />
                    </div>

                    <div style={{ textAlign: "center", marginBottom: "18px" }}>
                        <h3
                            style={{
                                fontSize: "18px",
                                fontWeight: 600,
                                marginBottom: "4px",
                                color: "#2b2b2b"
                            }}
                        >
                            Welcome back
                        </h3>

                        <p className={styles.cardSubTitle}>
                            Sign in to your account to continue
                        </p>
                    </div>

                    <div className={styles.roleLabel}>
                        Role
                    </div>

                    <RoleSelector
                        selected={role}
                        setSelected={setRole}
                    />

                    <InputField
                        label="Username"
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        placeholder="Enter your username"
                    />
                    

                    <div className={styles.passwordRow}>
                        <label>Password</label>

                        <span className={styles.forgotLink}>
                            Forgot Password?
                        </span>
                    </div>

                    <InputField
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                    />
                    {error && (
                        <p className={styles.errorMessage}>
                            {error}
                        </p>
                    )}
                    <button
                        className={styles.primaryBtn}
                        onClick={handleSubmit}
                    >
                        Sign In
                    </button>

                    <p className={styles.link}>
                        New patient?{" "}
                        <span onClick={() => navigate("/register")}>
                            Create account
                        </span>
                    </p>

                </div>
            </div>
        </div>
    );
};

export default Login;