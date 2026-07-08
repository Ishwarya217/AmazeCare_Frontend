import { useEffect, useState } from "react";
import PatientLayout from "../../components/patient/patientLayout";
import AppointmentTable from "../../components/patient/AppointmentTable";
import { getPatientAppointments } from "../../services/appointmentService";
import "../../styles/patientDashboard.css";

const PatientDashboard = () => {

    const [upcoming, setUpcoming] = useState([]);
    const [completed, setCompleted] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchAppointments = async () => {

            try {

                const data = await getPatientAppointments();

                const upcomingAppointments = data.filter(
                    (appointment) =>
                        appointment.status === "Pending" ||
                        appointment.status === "Confirmed"
                );

                const completedAppointments = data.filter(
                    (appointment) =>
                        appointment.status === "Completed"
                );

                setUpcoming(upcomingAppointments);
                setCompleted(completedAppointments);

            }

            catch (error) {

                console.error(
                    "Error fetching appointments:",
                    error
                );

            }

            finally {

                setLoading(false);

            }

        };

        fetchAppointments();

    }, []);

    if (loading) {

        return (

            <PatientLayout>

                <div className="p-dashboard-container">

                    <p className="p-loading">
                        Loading appointments...
                    </p>

                </div>

            </PatientLayout>

        );

    }

    return (

        <PatientLayout>

            <div className="p-dashboard-container">

                <div className="p-dashboard-banner">

                    <div>
                        <h2>
                            Welcome Back 👋
                        </h2>

                        <p>
                            Manage your appointments, view your medical records,and stay on top of your healthcare journey.
                        </p>
                    </div>

                </div>

                <AppointmentTable
                    title="Upcoming Appointments"
                    data={upcoming}
                    isCompleted={false}
                />

                <AppointmentTable
                    title="Completed Consultations"
                    data={completed}
                    isCompleted={true}
                />

            </div>

        </PatientLayout>

    );

};

export default PatientDashboard;
