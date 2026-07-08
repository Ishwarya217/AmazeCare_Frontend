import "../../styles/RecommendedTestModal.css";
import {
    FaTimes,
    FaFlask,
    FaDownload
} from "react-icons/fa";

import { downloadRecommendedTestsPdf } from "../../services/recommendedTestService";

const RecommendedTestModal = ({
    tests,
    medicalRecordId,
    onClose
}) => {

    const handleDownload = async () => {

        try {

            const blob =
                await downloadRecommendedTestsPdf(medicalRecordId);

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;

            link.download = `RecommendedTests_${medicalRecordId}.pdf`;

            document.body.appendChild(link);

            link.click();

            link.remove();

            window.URL.revokeObjectURL(url);

        }
        catch (err) {

            console.error(err);

            alert("Unable to download Recommended Tests report.");

        }

    };

    return (

        <div
            className="rt-overlay"
            onClick={onClose}
        >

            <div
                className="rt-modal"
                onClick={(e) => e.stopPropagation()}
            >

                {/* Header */}

                <div className="rt-header">

                    <div className="rt-title">

                        <FaFlask />

                        <h2>
                            Recommended Tests
                        </h2>

                    </div>

                    <button
                        className="rt-close-btn"
                        onClick={onClose}
                    >
                        <FaTimes />
                    </button>

                </div>

                {/* Body */}

                <div className="rt-body">

                    {

                        !tests || tests.length === 0 ?

                            (

                                <div className="rt-empty">

                                    No Recommended Tests Available

                                </div>

                            )

                            :

                            tests.map((test) => (

                                <div
                                    className="rt-card"
                                    key={test.testId}
                                >

                                    <div className="rt-row">

                                        <span>Test Name</span>

                                        <strong>
                                            {test.testName || "N/A"}
                                        </strong>

                                    </div>

                                    <div className="rt-row">

                                        <span>Description</span>

                                        <strong>
                                            {test.testDescription || "N/A"}
                                        </strong>

                                    </div>

                                    <div className="rt-row">

                                        <span>Medical Record ID</span>

                                        <strong>
                                            {test.medicalRecordId || "N/A"}
                                        </strong>

                                    </div>

                                    <div className="rt-row">

                                        <span>Priority</span>

                                        <strong>
                                            {test.priority || "N/A"}
                                        </strong>

                                    </div>

                                </div>

                            ))

                    }

                    {/* Download Button */}

                    {

                        tests &&
                        tests.length > 0 &&

                        <div className="rt-footer">

                            <button
                                className="rt-download-btn"
                                onClick={handleDownload}
                            >

                                <FaDownload />

                                Download as PDF

                            </button>

                        </div>

                    }

                </div>

            </div>

        </div>

    );

};

export default RecommendedTestModal;
