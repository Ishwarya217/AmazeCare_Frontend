import { useEffect, useState } from "react";
import PatientLayout from "../../components/patient/patientLayout";
import MedicalRecordCard from "../../components/patient/MedicalRecordCard";
import { getMyMedicalRecords } from "../../services/medicalRecordService";
import { FaSearch } from "react-icons/fa";
import "../../styles/medicalRecords.css";

const MedicalRecords = () => {

    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {

        const fetchRecords = async () => {

            try {

                const data = await getMyMedicalRecords();

                setRecords(data);

            }
            catch (err) {

                console.error(err);

            }
            finally {

                setLoading(false);

            }

        };

        fetchRecords();

    }, []);

    const filteredRecords = records.filter(record =>

        record.doctorName
            ?.toLowerCase()
            .includes(search.toLowerCase())

        ||

        record.diagnosis
            ?.toLowerCase()
            .includes(search.toLowerCase())

    );

    return (

        <PatientLayout>

            <div className="medicalrecords-container">

                {/* Header */}

                <div className="medicalrecords-header">

                    <h2 className="medicalrecords-title">
                        My Medical Records
                    </h2>

                    <div className="medicalrecords-search-wrapper">

                        <FaSearch className="medicalrecords-search-icon" />

                        <input
                            type="text"
                            placeholder="Search by Doctor or Diagnosis..."
                            className="medicalrecords-search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                </div>

                {/* Body */}

                {

                    loading ?

                        (

                            <div className="medicalrecords-loader">

                                Loading Medical Records...

                            </div>

                        )

                        :

                        filteredRecords.length === 0 ?

                            (

                                <div className="medicalrecords-empty">

                                    No Medical Records Found

                                </div>

                            )  :

                            (

                                <div className="medicalrecords-grid">

                                    {

                                        filteredRecords.map(record => (

                                            <MedicalRecordCard
                                                key={record.medicalRecordId}
                                                record={record}
                                            />

                                        ))

                                    }

                                </div>

                            )

                }

            </div>

        </PatientLayout>

    );

};

export default MedicalRecords;
