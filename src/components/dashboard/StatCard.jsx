import doctorImg from "../../assets/images/doctor.png";
import patientImg from "../../assets/images/patient.png";
import appointmentImg from "../../assets/images/appointment.png";
import dashboardImg from "../../assets/images/dashboard.png";
import pendingImg from "../../assets/images/pending.png";
import completedImg from "../../assets/images/completed.png";
import "./StatCard.css";
const StatCard = ({ title, value }) => {

    const getImage = () => {

        if (title.includes("Doctors")) return doctorImg;
        if (title.includes("Patients")) return patientImg;
        if (title.includes("Appointment")) return appointmentImg;
        if (title.includes("Pending")) return pendingImg;
        if (title.includes("Completed")) return completedImg;

        return dashboardImg;
    };

    return (

        <div className="ad-stat-card">

            <div className="ad-stat-card-image">

                <img
                    src={getImage()}
                    alt={title}
                />

            </div>

            <div className="ad-stat-card-content">

                <span>{title}</span>

                <h2>{value ?? 0}</h2>

            </div>

        </div>

    );
};

export default StatCard;
