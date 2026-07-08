import { useEffect, useState } from "react";
import DoctorLayout from "../../components/doctor/DoctorLayout";
import { getDoctorAppointments, getMyDoctorProfile } from "../../services/doctorService";
import "../../styles/doctorDashboard.css";

const DoctorDashboard = () => {

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const doctor =
                    await getMyDoctorProfile();

                console.log("Doctor Profile:", doctor);

                const data =
                    await getDoctorAppointments(
                        doctor.doctorId
                    );

                setAppointments(data);

                setAppointments(data);

            }
            catch (error) {

                console.error(error);

            }
            finally {

                setLoading(false);
            }
        };

        fetchDashboard();

    }, []);

    const today = new Date().toDateString();

    const todayAppointments =
        appointments.filter(
            a =>
                new Date(a.appointmentDate)
                    .toDateString() === today
        );

    const pendingCount =
        appointments.filter(
            a => a.status?.toLowerCase() === "pending"
        ).length;


    const confirmedCount =
        appointments.filter(
            a => a.status?.toLowerCase() === "confirmed"
        ).length;

    const completedCount =
        appointments.filter(
            a => a.status?.toLowerCase() === "completed"
        ).length;

    const cancelledCount =
        appointments.filter(
            a =>
                a.status?.toLowerCase() === "cancelled" ||
                a.status?.toLowerCase() === "rejected"
        ).length;

    const upcomingAppointments =
        appointments.filter(
            a =>
                new Date(a.appointmentDate)
                > new Date()
        );

    return (

        <DoctorLayout>

            <div className="doctor-dashboard-container">

                <div className="doctor-dashboard-banner">

                    <div>
                        <h2>
                            Welcome Doctor 👋
                        </h2>

                        <p>
                            Here's your healthcare overview today.
                        </p>
                    </div>

                </div>

                <div className="doctor-stats-grid">

                    <div className="doctor-stat-card">
                        <h3>
                            Today's Appointments
                        </h3>
                        <span>
                            {todayAppointments.length}
                        </span>
                    </div>

                    <div className="doctor-stat-card">
                        <h3>Pending</h3>
                        <span>{pendingCount}</span>
                    </div>

                    <div className="doctor-stat-card">
                        <h3>Confirmed</h3>
                        <span>{confirmedCount}</span>
                    </div>

                    <div className="doctor-stat-card">
                        <h3>Completed</h3>
                        <span>{completedCount}</span>
                    </div>
                    <div className="doctor-stat-card">
                        <h3>Cancelled</h3>
                        <span>{cancelledCount}</span>
                    </div>

                </div>

                <div className="doctor-dashboard-section">

                    <h3>
                        Upcoming Appointments
                    </h3>

                    {
                        loading
                            ?
                            <p>Loading...</p>
                            :
                            upcomingAppointments.length === 0
                                ?
                                <p>
                                    No upcoming appointments
                                </p>
                                :
                                <table className="doctor-dashboard-table">

                                    <thead>
                                        <tr>
                                            <th>Patient</th>
                                            <th>Date</th>
                                            <th>Visit Type</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {
                                            upcomingAppointments.map(
                                                appointment => (

                                                    <tr
                                                        key={
                                                            appointment.appointmentId
                                                        }
                                                    >

                                                        <td>
                                                            {
                                                                appointment.patientName
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                new Date(
                                                                    appointment.appointmentDate
                                                                ).toLocaleString("en-IN", {
                                                                    day: "2-digit",
                                                                    month: "short",
                                                                    year: "numeric",
                                                                    hour: "2-digit",
                                                                    minute: "2-digit"
                                                                })
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                appointment.visitType
                                                            }
                                                        </td>

                                                        <td>

                                                            <span
                                                                className={`doctor-status-badge doctor-status-${appointment.status.toLowerCase()}`}
                                                            >
                                                                {
                                                                    appointment.status
                                                                }
                                                            </span>

                                                        </td>

                                                    </tr>

                                                )
                                            )
                                        }

                                    </tbody>

                                </table>
                    }

                </div>

            </div>

        </DoctorLayout>

    );
};

export default DoctorDashboard;