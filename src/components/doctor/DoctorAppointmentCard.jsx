import AppointmentStatusBadge from "./AppointmentStatusBadge";
import "../../styles/doctorAppointmentCard.css";
import { useNavigate } from "react-router-dom";

const DoctorAppointmentCard = ({
    appointment,
    onApprove,
    onReject
    //onComplete
}) => {

    const navigate = useNavigate();

    const status =
        appointment.status?.toLowerCase();

    const appointmentDate = new Date(appointment.appointmentDate);

const today = new Date();
// Compare only date (ignore time)
today.setHours(0, 0, 0, 0);
appointmentDate.setHours(0, 0, 0, 0);
const canStartConsultation =
    appointmentDate.getTime() <= today.getTime();

    return (
        <div className="doctor-appointment-card">

            <div className="doctor-appointment-header">

                <h3>
                    {appointment.patientName}
                </h3>

                <AppointmentStatusBadge
                    status={appointment.status}
                />

            </div>

            <div className="doctor-appointment-body">

                <p>
                    <strong>Date:</strong>{" "}
                    <span>
                    {new Date(
                        appointment.appointmentDate
                        ).toLocaleString("en-IN")}
                    </span>
                </p>

                <p>
                    <strong>Visit Type:</strong>{" "}
                    <span>{appointment.visitType}</span>
                </p>

                <p>
                    <strong>Symptoms:</strong>{" "}
                <span>{appointment.symptoms}</span>
                </p>

            </div>

            <div className="doctor-appointment-actions">

                {status === "pending" && (
                    <>
                        <button
                            className="doctor-btn-approve"
                            onClick={() =>
                                onApprove(
                                    appointment.appointmentId
                                )
                            }
                        >
                            Approve
                        </button>

                        <button
                            className="doctor-btn-reject"
                            onClick={() =>
                                onReject(
                                    appointment.appointmentId
                                )
                            }
                        >
                            Reject
                        </button>
                    </>
                )}

               {status === "confirmed" && (

    canStartConsultation ? (

        <button
            className="doctor-btn-complete"
            onClick={() =>
                navigate(
                    `/doctor/Consultation/${appointment.appointmentId}`
                )
            }
        >
            Start Consultation
        </button>

    ) : (

        <button
            className="doctor-btn-disabled"
            disabled
        >
            Available on{" "}
            {appointmentDate.toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            })}
        </button>

    )

)}
                {(status === "completed" ||
                    status === "cancelled" ||
                    status === "rejected") && (
                        <span className="doctor-no-action">
                            No actions available
                        </span>
                    )}

            </div>

        </div>
    );
};

export default DoctorAppointmentCard;