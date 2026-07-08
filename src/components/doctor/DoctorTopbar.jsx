import "../../styles/doctorTopbar.css";
import { FaBars, FaBell } from "react-icons/fa";
import profileImg from "../../assets/images/doctor.png";
import { useEffect, useState } from "react";
import { getMyDoctorProfile } from "../../services/doctorService";

const DoctorTopbar = () => {

    const [user] = useState(() => {
        try {
            const storedUser = localStorage.getItem("user");
            return storedUser ? JSON.parse(storedUser) : null;
        }
        catch {
            return null;
        }
    });

    const [doctorName, setDoctorName] = useState("");

    useEffect(() => {

        const fetchDoctorProfile = async () => {

            try {

                const doctor =
                    await getMyDoctorProfile();

                setDoctorName(
                    doctor.fullName
                );

            }
            catch (error) {

                console.error(
                    "Failed to load doctor profile",
                    error
                );

            }
        };

        fetchDoctorProfile();

    }, []);

    return (
        <div className="d-topbar">

            {/* LEFT */}
            <div className="d-topbar-left">
                <FaBars className="d-menu-icon" />
                <h3>Doctor Dashboard</h3>
            </div>

            {/* RIGHT */}
            <div className="d-topbar-right">

                <div className="d-notification">
                    <FaBell />
                </div>

                <div className="d-profile">

                    <img
                        src={profileImg}
                        alt="doctor-profile"
                    />

                    <div className="d-user-info">

                        <span className="d-name">
                            {doctorName || user?.username || "Doctor"}
                        </span>

                        <span className="d-role">
                            {user?.role || "Doctor"}
                        </span>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default DoctorTopbar;