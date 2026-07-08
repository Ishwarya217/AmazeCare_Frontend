import "../../styles/medicalRecordForm.css";

const MedicalRecordForm = ({
    medicalRecord,
    setMedicalRecord
}) => {

    const handleChange = (e) => {

        setMedicalRecord({
            ...medicalRecord,
            [e.target.name]: e.target.value
        });
    };

    return (

        <div className="consult-record-container">

            <div className="consult-record-card">

                <h3>
                    1. Current Symptoms & Concerns
                </h3>

                <textarea
                    name="symptoms"
                    value={medicalRecord.symptoms}
                    onChange={handleChange}
                    placeholder="Enter symptoms..."
                />

            </div>

            <div className="consult-record-card">

                <h3>
                    2. Physical Examination
                </h3>

                <textarea
                    name="physicalExamination"
                    value={medicalRecord.physicalExamination}
                    onChange={handleChange}
                    placeholder="Physical findings..."
                />

            </div>

            <div className="consult-record-card">

                <h3>
                    3. Diagnosis
                </h3>

                <textarea
                    name="diagnosis"
                    value={medicalRecord.diagnosis}
                    onChange={handleChange}
                    placeholder="Diagnosis..."
                />

            </div>

            <div className="consult-record-card">

                <h3>
                    4. Treatment Plan
                </h3>

                <textarea
                    name="treatmentPlan"
                    value={medicalRecord.treatmentPlan}
                    onChange={handleChange}
                    placeholder="Treatment Plan..."
                />

            </div>

            <div className="consult-record-card">

                <h3>
                    Follow Up Date
                </h3>

                <input
                    type="date"
                    name="followUpDate"
                    value={medicalRecord.followUpDate}
                    onChange={handleChange}
                />

            </div>

        </div>
    );
};

export default MedicalRecordForm;