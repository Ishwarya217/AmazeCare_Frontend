import "../../components/appointments/ViewAppointment.css";
import { FaTimes } from "react-icons/fa";

const ViewAppointment = ({
    appointment,
    onClose
}) => {

    return (

        <div
            className="ad-view-overlay"
            onClick={onClose}
        >

            <div
                className="ad-view-modal"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Header */}

                <div className="ad-view-header">

                    <h2>
                        Appointment Details
                    </h2>

                    <button
                        className="ad-close-btn"
                        onClick={onClose}
                    >
                        <FaTimes />
                    </button>

                </div>

                {/* Body */}

                <div className="ad-view-body">

                    <div className="ad-view-card">

                        <h3>
                            Patient Information
                        </h3>

                        <div className="ad-view-grid">

                            <div>

                                <label>
                                    Patient Name
                                </label>

                                <span>
                                    {appointment.patientName}
                                </span>

                            </div>

                            <div>

                                <label>
                                    Patient ID
                                </label>

                                <span>
                                    #{appointment.patientId}
                                </span>

                            </div>

                        </div>

                    </div>

                    <div className="ad-view-card">

                        <h3>
                            Doctor Information
                        </h3>

                        <div className="ad-view-grid">

                            <div>

                                <label>
                                    Doctor
                                </label>

                                <span>
                                    {appointment.doctorName}
                                </span>

                            </div>

                            <div>

                                <label>
                                    Doctor ID
                                </label>

                                <span>
                                    #{appointment.doctorId}
                                </span>

                            </div>

                        </div>

                    </div>

                    <div className="ad-view-card">

                        <h3>
                            Appointment Details
                        </h3>

                        <div className="ad-view-grid">

                            <div>

                                <label>
                                    Date & Time
                                </label>

                                <span>

                                    {

                                        new Date(
                                            appointment.appointmentDate
                                        ).toLocaleString(
                                            "en-IN",
                                            {
                                                day: "2-digit",
                                                month: "long",
                                                year: "numeric",
                                                hour: "2-digit",
                                                minute: "2-digit"
                                            }
                                        )

                                    }

                                </span>

                            </div>

                            <div>

                                <label>
                                    Visit Type
                                </label>

                                <span>
                                    {appointment.visitType}
                                </span>

                            </div>

                            <div>

                                <label>
                                    Status
                                </label>

                                <span
                                    className={`ad-status ${appointment.status.toLowerCase()}`}
                                >
                                    {appointment.status}
                                </span>

                            </div>

                            <div>

                                <label>
                                    Created On
                                </label>

                                <span>

                                    {

                                        new Date(
                                            appointment.createdAt
                                        ).toLocaleDateString(
                                            "en-IN"
                                        )

                                    }

                                </span>

                            </div>

                        </div>

                    </div>

                    <div className="ad-view-card">

                        <h3>
                            Symptoms
                        </h3>

                        <p className="ad-symptoms">

                            {appointment.symptoms}

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default ViewAppointment;