import "../../styles/patientHistoryCard.css";

const PatientHistoryCard = ({
    record,
    onView
}) => {

    return (

        <div className="doctor-history-card">

            <div className="doctor-history-card-top">

                <h3>
                    {record.patientName}
                </h3>

                <span>
                    #{record.medicalRecordId}
                </span>

            </div>

            <p>
                <strong>Diagnosis:</strong>
                {" "}
                <span>{record.diagnosis}</span>
            </p>

            <p>
                <strong>Doctor:</strong>
                {" "}
                <span>{record.doctorName}</span>
            </p>

            <p>
                <strong>Created:</strong>
                {" "}
                <span>{
                    new Date(
                        record.createdAt
                    ).toLocaleDateString()
                }</span>
            </p>

            <button
                className="doctor-history-view-btn"
                onClick={onView}
            >
                View Details
            </button>

        </div>

    );
};

export default PatientHistoryCard;