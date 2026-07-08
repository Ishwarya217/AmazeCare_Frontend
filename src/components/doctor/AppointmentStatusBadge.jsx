const AppointmentStatusBadge = ({ status }) => {

    return (
        <span
            className={`doctor-appointment-status doctor-status-${status?.toLowerCase()}`}
        >
            {status}
        </span>
    );
};

export default AppointmentStatusBadge;