import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import DoctorLayout from "../../components/doctor/DoctorLayout";

import PatientInfoCard from "../../components/doctor/PatientInfoCard";
import ConsultationForm from "../../components/doctor/ConsultationForm";
import PrescriptionTable from "../../components/doctor/PrescriptionTable";
import RecommendedTestTable from "../../components/doctor/RecommendedTestTable";
import ConsultationActions from "../../components/doctor/ConsultationActions";

import { getAppointmentById } from "../../services/doctorAppointmentService";
import { completeConsultation } from "../../services/consultationService";
import { completeAppointment } from "../../services/doctorAppointmentService";
import { useNavigate } from "react-router-dom";
import "../../styles/consultation.css";
import { toast } from "react-toastify";

const Consultation = () => {

    const { appointmentId } = useParams();
    const [appointment, setAppointment] = useState(null);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [medicalRecord, setMedicalRecord] = useState({

        symptoms: "",

        physicalExamination: "",

        diagnosis: "",

        treatmentPlan: "",

        prescriptionNotes: "",

        followUpDate: ""

    });

    const [prescriptions, setPrescriptions] = useState([]);

    const [recommendedTests, setRecommendedTests] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        let isMounted = true;

        const loadAppointment = async () => {

            try {

                setLoading(true);

                const data = await getAppointmentById(appointmentId);

                if (!isMounted) return;

                setAppointment(data);

                setMedicalRecord(prev => ({
                    ...prev,
                    symptoms: data.symptoms
                }));

            } catch (error) {

                console.error(error);

                if (isMounted) {
                    alert("Unable to load appointment.");
                }

            } finally {

                if (isMounted) {
                    setLoading(false);
                }

            }

        };

        if (appointmentId) {
            loadAppointment();
        }

        return () => {
            isMounted = false;
        };

    }, [appointmentId]);

    const handleSave = async () => {

        try {

            setSaving(true);

            await completeConsultation({

                medicalRecord: {

                    appointmentId:
                        appointment.appointmentId,

                    patientId:
                        appointment.patientId,

                    doctorId:
                        appointment.doctorId,

                    symptoms:
                        medicalRecord.symptoms,

                    physicalExamination:
                        medicalRecord.physicalExamination,

                    diagnosis:
                        medicalRecord.diagnosis,

                    treatmentPlan:
                        medicalRecord.treatmentPlan,

                    prescriptionNotes:
                        medicalRecord.prescriptionNotes,

                    followUpDate:
                        medicalRecord.followUpDate

                },

                prescriptions,

                tests:
                    recommendedTests

            });
            // Update appointment status
            await completeAppointment(appointment.appointmentId);

            // Success message
            toast.success("Consultation completed successfully!");

            // Redirect back
            setTimeout(() => { navigate("/doctor/ManageAppointments"); }, 1500);           

        }

        catch (error) {

            console.error(error);
            toast.error("Unable to complete consultation.");

        }

        finally {

            setSaving(false);

        }

    };

    if (loading) {

        return (

            <DoctorLayout>

                <div className="consultation-loading">

                    Loading consultation...

                </div>

            </DoctorLayout>

        );

    }

    return (

        <DoctorLayout>

            <div className="consultation-page">

                <div className="consultation-header">

                    <div>


                        <h2>

                            Patient Consultation

                        </h2>

                    </div>

                </div>

                {

                    appointment &&

                    <>

                        <PatientInfoCard

                            appointment={appointment}

                        />

                        <ConsultationForm

                            medicalRecord={medicalRecord}

                            setMedicalRecord={setMedicalRecord}

                        />

                        <PrescriptionTable

                            prescriptions={prescriptions}

                            setPrescriptions={setPrescriptions}

                        />

                        <RecommendedTestTable

                            tests={recommendedTests}

                            setTests={setRecommendedTests}

                        />

                        <ConsultationActions

                            loading={saving}

                            onSave={handleSave}

                        />

                    </>

                }

            </div>

        </DoctorLayout>

    );

};

export default Consultation;