import "../../styles/consultationForm.css";

const ConsultationForm = ({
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

        <div className="consultation-form-card">

            <h3 className="section-title">

                Consultation Details

            </h3>

            <div className="consultation-grid">

                <div className="consultation-group full">

                    <label>

                        Current Symptoms & Concerns

                    </label>

                    <textarea

                        name="symptoms"

                        value={medicalRecord.symptoms}

                        onChange={handleChange}

                    />

                </div>

                <div className="consultation-group full">

                    <label>

                        Physical Examination

                    </label>

                    <textarea

                        name="physicalExamination"

                        value={medicalRecord.physicalExamination}

                        onChange={handleChange}

                    />

                </div>

                <div className="consultation-group full">

                    <label>

                        Diagnosis

                    </label>

                    <textarea

                        name="diagnosis"

                        value={medicalRecord.diagnosis}

                        onChange={handleChange}

                    />

                </div>

                <div className="consultation-group full">

                    <label>

                        Treatment Plan

                    </label>

                    <textarea

                        name="treatmentPlan"

                        value={medicalRecord.treatmentPlan}

                        onChange={handleChange}

                    />

                </div>

                <div className="consultation-group">

                    <label>

                        Follow Up Date

                    </label>

                    <input

                        type="date"

                        name="followUpDate"

                        value={medicalRecord.followUpDate}

                        onChange={handleChange}

                    />

                </div>

            </div>

        </div>

    );

};

export default ConsultationForm;