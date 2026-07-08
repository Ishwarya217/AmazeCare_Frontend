import "../../styles/appointmentCard.css";

const AppointmentCard = ({ appointment, onCancel }) => {

    const formatDate = (date) => {
        return new Date(date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });
    };

    const getStatusClass = (status) => {
        switch (status) {
            case "Completed": return "status completed";
            case "Confirmed": return "status confirmed";
            case "Pending": return "status pending";
            case "Cancelled":
            case "Rejected": return "status cancelled";
            default: return "status";
        }
    };

    const canCancel = appointment.status === "Pending";

    return (
        <div className="appointment-card">

            <div className="card-header">
                <h3>{appointment.doctorName}</h3>
                <span className={getStatusClass(appointment.status)}>
                    {appointment.status}
                </span>
            </div>

            <p className="specialty">{appointment.specialty}</p>

            <p className="date">
                📅 {formatDate(appointment.appointmentDate)}
            </p>

            <div className="card-actions">
                {canCancel ? (
                    <button
                        className="cancel-btn"
                        onClick={() => onCancel(appointment.appointmentId)}
                    >
                        Cancel Appointment
                    </button>
                ) : (
                    <span className="disabled-text">No actions available</span>
                )}
            </div>

        </div>
    );
};

export default AppointmentCard;