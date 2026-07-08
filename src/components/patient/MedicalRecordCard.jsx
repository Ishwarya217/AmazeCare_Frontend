import { useState } from "react";
import "../../styles/medicalRecordCard.css";

import PrescriptionModal from "./PrescriptionModal";
import RecommendedTestModal from "./RecommendedTestModal";

import { getPrescriptionByMedicalRecord } from "../../services/prescriptionService";
import { getRecommendedTestsByMedicalRecord } from "../../services/recommendedTestService";

const MedicalRecordCard = ({ record }) => {

    const [showPrescription, setShowPrescription] = useState(false);
    const [showTests, setShowTests] = useState(false);

    const [prescription, setPrescription] = useState(null);
    const [tests, setTests] = useState([]);

    const [loadingPrescription, setLoadingPrescription] = useState(false);
    const [loadingTests, setLoadingTests] = useState(false);

    const formatDate = (date) => {

        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    };

    // View Prescription

    const handleViewPrescription = async () => {

        try {

            setLoadingPrescription(true);

            const data = await getPrescriptionByMedicalRecord(
                    record.medicalRecordId
                );

            console.log("Prescription response:" ,data);
            setPrescription(data);

            setShowPrescription(true);

        }
        catch (err) {

            console.error(err);

            alert("Prescription not available.");

        }
        finally {

            setLoadingPrescription(false);

        }

    };

    // View Recommended Tests

    const handleViewTests = async () => {

        try {

            setLoadingTests(true);

            const data =
                await getRecommendedTestsByMedicalRecord(
                    record.medicalRecordId
                );

            setTests(data);

            setShowTests(true);

        }
        catch (err) {

            console.error(err);

            alert("No Recommended Tests Found.");

        }
        finally {

            setLoadingTests(false);

        }

    };

    return (

        <>
            <div className="medcard-container">

                {/* Header */}

                <div className="medcard-header">

                    <div>

                        <h3>{record.doctorName}</h3>

                        <span className="medcard-date">
                            {formatDate(record.createdAt)}
                        </span>

                    </div>

                </div>

                {/* Body */}

                <div className="medcard-body">

                    <div className="medcard-row">
                        <span>Diagnosis</span>
                        <strong>
                            {record.diagnosis || "N/A"}
                        </strong>
                    </div>

                    <div className="medcard-row">
                        <span>Symptoms</span>
                        <strong>
                            {record.symptoms || "N/A"}
                        </strong>
                    </div>

                    <div className="medcard-row">
                        <span>Examination</span>
                        <strong>
                            {record.physicalExamination || "N/A"}
                        </strong>
                    </div>

                    <div className="medcard-row">
                        <span>Treatment</span>
                        <strong>
                            {record.treatmentPlan || "N/A"}
                        </strong>
                    </div>

                    <div className="medcard-row">
                        <span>Follow-up</span>
                        <strong>
                            {formatDate(record.followUpDate)}
                        </strong>
                    </div>

                </div>

                {/* Footer */}

                <div className="medcard-actions">

                    <button
                        className="medcard-btn prescription-btn"
                        onClick={handleViewPrescription}
                        disabled={loadingPrescription}   > {

                            loadingPrescription
                                ? "Loading..."
                                : "View Prescription"

                        }

                    </button>

                    <button
                        className="medcard-btn test-btn"
                        onClick={handleViewTests}
                        disabled={loadingTests}
                    >

                        {

                            loadingTests
                                ? "Loading..."
                                : "View Recommended Tests"

                        }

                    </button>

                </div>

            </div>

            {

                showPrescription &&
                <PrescriptionModal
    prescription={prescription}
    medicalRecordId={record.medicalRecordId}
    onClose={() => setShowPrescription(false)}
/>                

            }

            {
                showTests &&   
                <RecommendedTestModal
    tests={tests}
    medicalRecordId={record.medicalRecordId}
    onClose={() => setShowTests(false)}
/>

            }

        </>

    );

};

export default MedicalRecordCard;