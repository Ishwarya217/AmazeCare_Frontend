import "../../styles/PrescriptionModal.css";
import {
    FaTimes,
    FaPrescriptionBottleAlt,
    FaDownload
} from "react-icons/fa";

import { downloadPrescriptionPdf } from "../../services/prescriptionService";

const PrescriptionModal = ({
    prescription,
    medicalRecordId,
    onClose
}) => {

    if (!prescription) return null;

    const handleDownload = async () => {

        try {

            const blob =
                await downloadPrescriptionPdf(medicalRecordId);

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;

            link.download = `Prescription_${medicalRecordId}.pdf`;

            document.body.appendChild(link);

            link.click();

            link.remove();

            window.URL.revokeObjectURL(url);

        }
        catch (err) {

            console.error(err);

            alert("Unable to download prescription.");

        }

    };

    return (

        <div
            className="pm-overlay"
            onClick={onClose}
        >

            <div
                className="pm-modal"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Header */}

                <div className="pm-header">

                    <div className="pm-title">

                        <FaPrescriptionBottleAlt />

                        <h2>Prescription</h2>

                    </div>

                    <button
                        className="pm-close-btn"
                        onClick={onClose}
                    >
                        <FaTimes />
                    </button>

                </div>

                {/* Body */}

                <div className="pm-body">

                    <div className="pm-card">

                        <div className="pm-row">
                            <span>Medicine Name</span>
                            <strong>
                                {prescription.medicineName || "N/A"}
                            </strong>
                        </div>

                        <div className="pm-row">
                            <span>Dosage</span>
                            <strong>
                                {prescription.dosage || "N/A"}
                            </strong>
                        </div>

                        <div className="pm-row">
                            <span>Frequency</span>
                            <strong>
                                {prescription.frequency || "N/A"}
                            </strong>
                        </div>

                        <div className="pm-row">
                            <span>Duration</span>
                            <strong>
                                {
                                    prescription.durationInDays
                                        ? `${prescription.durationInDays} Days`
                                        : "N/A"
                                }
                            </strong>
                        </div>

                        <div className="pm-row">
                            <span>Instructions</span>
                            <strong>
                                {prescription.foodInstruction || "N/A"}
                            </strong>
                        </div>

                        <div className="pm-row">
                            <span>Notes</span>
                            <strong>
                                {prescription.notes || "N/A"}
                            </strong>
                        </div>

                    </div>

                    {/* Download Button */}

                    <div className="pm-footer">

                        <button
                            className="pm-download-btn"
                            onClick={handleDownload}
                        >
                            <FaDownload />
                            Download as PDF
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default PrescriptionModal;
