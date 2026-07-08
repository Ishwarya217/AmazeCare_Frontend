import AdminLayout from "../../components/layout/AdminLayout";
import {
    downloadDoctorsReport,
    downloadPatientsReport,
    downloadAppointmentsReport,
    downloadDashboardReport
} from "../../services/reportService";

import "../../styles/reports.css";
import { toast } from "react-toastify";
const Reports = () => {

    const downloadFile = (blob, fileName) => {

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = fileName;

        document.body.appendChild(link);

        link.click();

        link.remove();

        window.URL.revokeObjectURL(url);
    };

    const handleDownload = async (service, fileName) => {

        try {

            const blob = await service();

            downloadFile(blob, fileName);
            toast.success("Report downloaded successfully!");
        }

        catch (err) {

            console.error(err);

            toast.error("Unable to download report.");

        }
    };

    const reports = [
        {
            title: "Doctors Report",
            description: "Complete list of all registered doctors.",
            file: "DoctorsReport.pdf",
            action: downloadDoctorsReport
        },
        {
            title: "Patients Report",
            description: "Complete list of registered patients.",
            file: "PatientsReport.pdf",
            action: downloadPatientsReport
        },
        {
            title: "Appointments Report",
            description: "All appointment details and status.",
            file: "AppointmentsReport.pdf",
            action: downloadAppointmentsReport
        },
        {
            title: "Dashboard Summary",
            description: "Hospital statistics and overall summary.",
            file: "DashboardReport.pdf",
            action: downloadDashboardReport
        }
    ];

    return (

        <AdminLayout>

            <div className="reports-page">

                <div className="reports-header">

                    <h2>Reports</h2>

                    

                </div>

                <div className="reports-grid">

                    {reports.map((item) => (

                        <div
                            key={item.title}
                            className="report-card"
                        >

                            <div className="report-icon">
                                📄
                            </div>

                            <h3>
                                {item.title}
                            </h3>

                            <p>
                                {item.description}
                            </p>

                            <button
                                onClick={() =>
                                    handleDownload(
                                        item.action,
                                        item.file
                                    )
                                }
                            >
                                Download PDF
                            </button>

                        </div>

                    ))}

                </div>

            </div>

        </AdminLayout>

    );
};

export default Reports;