import "../../styles/historyModal.css";

const HistoryDetailsModal = ({
    record,
    onClose
}) => {

    return (

        <div className="doctor-history-modal-overlay">

            <div className="doctor-history-modal">

                <div className="doctor-history-modal-header">

                    <h2>
                        Medical Record Details
                    </h2>

                    <button  onClick={onClose}>
                        ✕
                    </button>

                </div>

                <div className="doctor-history-modal-body">

                    <p>
                        <strong>Patient:</strong>
                        {" "}
                        <span>{record.patientName}</span>
                    </p>

                    <p>
                        <strong>Doctor:</strong>
                        {" "}
                    <span>{record.doctorName}</span>
                    </p>

                    <p>
                        <strong>Symptoms:</strong>
                        {" "}
                        <span>{record.symptoms}</span>
                    </p>

                    <p>
                        <strong>Physical Examination:</strong>
                        {" "}
                        <span>{record.physicalExamination}</span>
                    </p>

                    <p>
                        <strong>Diagnosis:</strong>
                        {" "}
                        <span>{record.diagnosis}</span>
                    </p>

                    <p>
                        <strong>Treatment Plan:</strong>
                        {" "}
                        <span>{record.treatmentPlan}</span>
                    </p>


                    <p>
                        <strong>Follow Up Date:</strong>
                        {" "}
                    <span>{
                            record.followUpDate
                                ?
                                new Date(
                                    record.followUpDate
                                ).toLocaleDateString()
                                :
                                "N/A"
                        }</span>
                    </p>

                </div>
               

            </div>

        </div>

    );
};

export default HistoryDetailsModal;