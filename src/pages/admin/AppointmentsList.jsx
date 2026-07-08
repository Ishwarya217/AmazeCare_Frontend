import { useEffect, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import ViewAppointment from "../../components/appointments/ViewAppointment";
import { getAppointments } from "../../services/appointmentAdminService";
import "../../styles/appointmentsList.css";

import {
    FaSearch,
    FaEye
} from "react-icons/fa";

const AppointmentsList = () => {

    const [appointments, setAppointments] = useState([]);

    const [selectedAppointment, setSelectedAppointment] =
        useState(null);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] =
        useState("");

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const loadAppointments = async () => {

            try {

                const res = await getAppointments(1, 100);

                setAppointments(res.data);

            }
            catch (err) {

                console.error("Error fetching appointments:", err);

            }
            finally {

                setLoading(false);

            }

        };

        loadAppointments();

    }, []);

    const filteredAppointments = appointments.filter((appointment) => {

        const matchesSearch =
            appointment.patientName
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "" ||
            appointment.status === statusFilter;

        return matchesSearch && matchesStatus;

    });

    return (

        <AdminLayout>

            <div className="ad-appointments-page">

                <div className="ad-page-header">

                    <h2>
                        Appointments List
                    </h2>

                </div>

                {/* Toolbar */}

                <div className="ad-appointment-toolbar">

                    <div className="ad-search-box">

                        <FaSearch />

                        <input
                            type="text"
                            placeholder="Search Patient..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) =>
                            setStatusFilter(e.target.value)
                        }
                    >

                        <option value="">
                            All Status
                        </option>

                        <option value="Pending">
                            Pending
                        </option>

                        <option value="Confirmed">
                            Confirmed
                        </option>

                        <option value="Completed">
                            Completed
                        </option>

                        <option value="Cancelled">
                            Cancelled
                        </option>

                    </select>

                </div>

                {/* Table */}

                <div className="ad-appointment-card">
                    {
                        loading ? (

                            <p className="ad-loading">
                                Loading appointments...
                            </p>

                        ) : filteredAppointments.length === 0 ? (

                            <p className="ad-no-data">
                                No appointments found.
                            </p>

                        ) : (

                            <table className="ad-appointment-table">

                                <thead>

                                    <tr>

                                        <th>ID</th>

                                        <th>Patient</th>

                                        <th>Doctor</th>

                                        <th>Date</th>

                                        <th>Visit</th>

                                        <th>Status</th>

                                        <th>Action</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {

                                        filteredAppointments.map((app) => (

                                            <tr
                                                key={app.appointmentId}
                                            >

                                                <td>
                                                    {app.appointmentId}
                                                </td>

                                                <td>
                                                    {app.patientName}
                                                </td>

                                                <td>
                                                    {app.doctorName}
                                                </td>

                                                <td>

                                                    {

                                                        new Date(
                                                            app.appointmentDate
                                                        ).toLocaleString(
                                                            "en-IN",
                                                            {
                                                                day: "2-digit",
                                                                month: "short",
                                                                year: "numeric",
                                                                hour: "2-digit",
                                                                minute: "2-digit"
                                                            }
                                                        )

                                                    }

                                                </td>

                                                <td>
                                                    {app.visitType}
                                                </td>

                                                <td>

                                                    <span
                                                        className={`ad-status ${app.status.toLowerCase()}`}
                                                    >

                                                        {app.status}

                                                    </span>

                                                </td>

                                                <td>

                                                    <button
                                                        className="ad-view-btn"
                                                        onClick={() =>
                                                            setSelectedAppointment(app)
                                                        }
                                                    >

                                                        <FaEye />

                                                    </button>

                                                </td>

                                            </tr>

                                        ))

                                    }

                                </tbody>

                            </table>

                        )

                    }

                </div>

            </div>

            {

                selectedAppointment && (

                    <ViewAppointment
                        appointment={selectedAppointment}
                        onClose={() =>
                            setSelectedAppointment(null)
                        }
                    />

                )

            }

        </AdminLayout>

    );

};

export default AppointmentsList;