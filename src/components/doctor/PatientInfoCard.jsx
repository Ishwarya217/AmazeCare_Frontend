import "../../styles/patientInfoCard.css";
import patientImg from "../../assets/images/patient.png";
import {
    FaUser,
    FaPhoneAlt,
    FaCalendarAlt,
    FaNotesMedical
} from "react-icons/fa";

const PatientInfoCard = ({ appointment }) => {

    return (

        <div className="patient-info-card">

            <div className="patient-profile">

                <img
                    src={patientImg}
                    alt="patient"
                />

                <div>

                    <h3>
                        {appointment.patientName}
                    </h3>

                    <span>
                        Patient ID :
                        {appointment.patientId}
                    </span>

                </div>

            </div>

            <div className="patient-details-grid">

                <div className="patient-detail">

                    <FaUser className="patient-icon" />

                    <div>

                        <label>Age</label>

                        <p>25</p>

                    </div>

                </div>

                <div className="patient-detail">

                    <FaUser className="patient-icon" />

                    <div>

                        <label>Gender</label>

                        <p>Male</p>

                    </div>




                </div>

                <div className="patient-detail">

                    <FaPhoneAlt className="patient-icon" />

                    <div>

                        <label>Phone</label>

                        <p>8248151385</p>

                    </div>

                </div>

                <div className="patient-detail">

                    <FaCalendarAlt className="patient-icon" />

                    <div>

                        <label>Appointment</label>

                        <p>

                            {new Date(
                                appointment.appointmentDate
                            ).toLocaleDateString("en-IN")}

                        </p>

                    </div>

                </div>

                <div className="patient-detail full-width">

                    <FaNotesMedical className="patient-icon" />

                    <div>
                        <label>Current Symptoms</label>
                        <p>
                            {appointment.symptoms}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientInfoCard;