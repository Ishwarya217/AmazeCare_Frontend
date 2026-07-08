import { useEffect, useState } from "react";
import DoctorLayout from "../../components/doctor/DoctorLayout";
import DoctorAppointmentCard from "../../components/doctor/DoctorAppointmentCard";

import {
    getDoctorAppointments,
    approveAppointment,
    rejectAppointment,
    completeAppointment
}from "../../services/doctorAppointmentService";
import { getMyDoctorProfile } from "../../services/doctorService";
import { FaSearch } from "react-icons/fa";
import "../../styles/manageDoctorAppointments.css";
import { toast } from "react-toastify";

const ManageAppointments = () => {

    const [appointments, setAppointments] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [search, setSearch] =
        useState("");

    const [statusFilter, setStatusFilter] =
        useState("all");

    useEffect(() => {

        const fetchAppointments =
            async () => {

                try {

                    const doctor =
                        await getMyDoctorProfile();

                    const data =
                        await getDoctorAppointments(
                            doctor.doctorId
                        );

                    setAppointments(data);

                }
                catch (error) {

                    console.error(error);

                }
                finally {

                    setLoading(false);
                }
            };

        fetchAppointments();

    }, []);

    const handleApprove =
        async (id) => {

            if (
                !window.confirm(
                    "Approve this appointment?"
                )
            )
                return;

            try {

                await approveAppointment(id);

                setAppointments(prev =>
                    prev.map(a =>
                        a.appointmentId === id
                            ? {
                                ...a,
                                status: "Confirmed"
                            }
                            : a
                    )
                );
                toast.success("Appointment approved successfully!");
            }
            catch (error) {
                console.error(error);
                toast.error("Unable to approve appointment.");
            }
        };

    const handleReject =
        async (id) => {

            if (
                !window.confirm(
                    "Reject this appointment?"
                )
            )
                return;

            try {

                await rejectAppointment(id);

                setAppointments(prev =>
                    prev.map(a =>
                        a.appointmentId === id
                            ? {
                                ...a,
                                status: "Rejected"
                            }
                            : a
                    )
                );

                toast.success("Appointment rejected successfully!");
            }
            catch (error) {
                console.error(error);
                toast.error("Unable to reject appointment.");
            }
        };

    const handleComplete =
        async (id) => {

            if (
                !window.confirm(
                    "Mark appointment as completed?"
                )
            )
                return;

            try {

                await completeAppointment(id);

                setAppointments(prev =>
                    prev.map(a =>
                        a.appointmentId === id
                            ? {
                                ...a,
                                status: "Completed"
                            }
                            : a
                    )
                );
                toast.success("Appointment completed successfully!");
            }
            catch (error) {
                console.error(error);
                toast.error("Unable to complete appointment");
            }
        };

    const filteredAppointments =
        appointments.filter(a => {

            const matchesSearch =
                a.patientName
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    );

            const matchesStatus =
                statusFilter === "all"
                    ? true
                    : a.status
                        ?.toLowerCase() ===
                    statusFilter;

            return (
                matchesSearch &&
                matchesStatus
            );
        });

    return (
        <DoctorLayout>

            <div className="doctor-manage-container">

                <div className="doctor-manage-header">

                    <h2>
                        Manage Appointments
                    </h2>


                </div>
                <div className="doctor-filter-bar">

                    <div className="doctor-search-box">

                        <FaSearch className="doctor-search-icon" />

                        <input
                            type="text"
                            placeholder="Search patient..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="rejected">Rejected</option>
                    </select>

                </div>

                {loading ? (
                    <p>Loading appointments...</p>
                ) : filteredAppointments.length === 0 ? (
                    <div className="doctor-empty-state">
                        No appointments found
                    </div>
                ) : (
                    <div className="doctor-appointments-grid">

                        {filteredAppointments.map(
                            appointment => (
                                <DoctorAppointmentCard
                                    key={
                                        appointment.appointmentId
                                    }
                                    appointment={
                                        appointment
                                    }
                                    onApprove={
                                        handleApprove
                                    }
                                    onReject={
                                        handleReject
                                    }
                                    onComplete={
                                        handleComplete
                                    }
                                />
                            )
                        )}

                    </div>
                )}

            </div>

        </DoctorLayout>
    );
};

export default ManageAppointments;