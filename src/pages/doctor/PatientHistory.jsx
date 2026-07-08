import { useEffect, useState } from "react";
import DoctorLayout from "../../components/doctor/DoctorLayout";
import PatientHistoryCard from "../../components/doctor/PatientHistoryCard";
import HistoryFilters from "../../components/doctor/HistoryFilters";
import HistoryDetailsModal from "../../components/doctor/HistoryDetailsModal";
import { getPatientHistory } from "../../services/patientHistoryService";

import "../../styles/patientHistory.css";

const PatientHistory = () => {

    const [records, setRecords] = useState([]);
    const [filteredRecords, setFilteredRecords] = useState([]);
    const [selectedRecord, setSelectedRecord] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchHistory = async () => {

            try {

                const data =
                    await getPatientHistory();

                setRecords(data);
                setFilteredRecords(data);

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);
            }
        };

        fetchHistory();

    }, []);

    const handleSearch = (value) => {

        const filtered =
            records.filter(record =>
                record.patientName?.toLowerCase().includes(value.toLowerCase()) ||
                record.diagnosis?.toLowerCase().includes(value.toLowerCase()) ||
                record.doctorName?.toLowerCase().includes(value.toLowerCase())
            );

        setFilteredRecords(filtered);
    };

    return (

        <DoctorLayout>

            <div className="doctor-history-page">

                <div className="doctor-history-header">

                    <div>

                        <h2>Patient History</h2>
                    </div>

                </div>

                <HistoryFilters
                    onSearch={handleSearch}
                />

                {loading ? (

                    <div className="doctor-history-loader">
                        Loading history...
                    </div>

                ) : (

                    <div className="doctor-history-grid">

                        {
                            filteredRecords.map(record => (

                                <PatientHistoryCard
                                    key={record.medicalRecordId}
                                    record={record}
                                    onView={() =>
                                        setSelectedRecord(record)
                                    }
                                />

                            ))
                        }

                    </div>

                )}

                {
                    selectedRecord && (

                        <HistoryDetailsModal
                            record={selectedRecord}
                            onClose={() =>
                                setSelectedRecord(null)
                            }
                        />

                    )
                }

            </div>

        </DoctorLayout>

    );
};

export default PatientHistory;