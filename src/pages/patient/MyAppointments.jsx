import { useEffect, useState } from "react";
import PatientLayout from "../../components/patient/patientLayout";
import AppointmentCard from "../../components/patient/AppointmentCard";
import { getPatientAppointments, cancelAppointment } from "../../services/appointmentService";
import "../../styles/manageAppointments.css";
import { FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";
const ManageAppointments = () => {

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("");

    useEffect(() => {
        let isMounted = true;

        const fetchData = async () => {
            try {
                const data = await getPatientAppointments();
                if (isMounted) {
                    setAppointments(data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, []);

    const handleCancel = async (id) => {
        const confirm = window.confirm("Are you sure you want to cancel this appointment?");
        if (!confirm) return;

        try {
            await cancelAppointment(id);

            setAppointments(prev =>
                prev.map(a =>
                    a.appointmentId === id
                        ? { ...a, status: "Cancelled" }
                        : a
                )
            );

            toast.success("Appointment cancelled successfully!");
        } catch (err) {
            console.error(err);
            toast.error("Unable to cancel the appointment");
        }
    };

    const filteredAppointments = appointments.filter(a =>
        a.doctorName.toLowerCase().includes(filter.toLowerCase()) ||
        a.status.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <PatientLayout>
            <div className="manage-container">

                <h2 className="page-title">Manage Appointments</h2>
                <div className="search-container">
                    <div className="search-box">
                        <FaSearch className="search-icon" />
                <input
                    type="text"
                    placeholder="Search by doctor or status..."
                    className="search-bar"
                    onChange={(e) => setFilter(e.target.value)}
                        />
                </div>
                </div>
                {loading ? (
                    <div className="loader">Loading appointments...</div>
                ) : filteredAppointments.length === 0 ? (
                    <div className="empty-state">No appointments found</div>
                ) : (
                    <div className="card-grid">
                        {filteredAppointments.map((appt) => (
                            <AppointmentCard
                                key={appt.appointmentId}
                                appointment={appt}
                                onCancel={handleCancel}
                            />
                        ))}
                    </div>
                )}

            </div>
        </PatientLayout>
    );
};

export default ManageAppointments;
