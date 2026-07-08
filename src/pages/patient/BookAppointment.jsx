import { useEffect, useState } from "react";
import PatientLayout from "../../components/patient/patientLayout";
import DoctorList from "../../components/patient/DoctorList";
import AppointmentForm from "../../components/patient/AppointmentForm";
import { getDoctors } from "../../services/doctorService";
import "../../styles/bookAppointment.css";

const BookAppointment = () => {

    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchDoctors = async () => {

            try {

                const data = await getDoctors();

                setDoctors(data);

            } catch (err) {

                console.error("Error loading doctors:", err);

            } finally {

                setLoading(false);

            }

        };

        fetchDoctors();

    }, []);

    return (

        <PatientLayout>

            <div className="ba-page">


                <div className="ba-book-container">

                    <DoctorList
                        doctors={doctors}
                        loading={loading}
                        onSelect={setSelectedDoctor}
                        selectedDoctor={selectedDoctor}
                    />

                    <AppointmentForm
                        selectedDoctor={selectedDoctor}
                    />

                </div>

            </div>

        </PatientLayout>

    );

};

export default BookAppointment;
