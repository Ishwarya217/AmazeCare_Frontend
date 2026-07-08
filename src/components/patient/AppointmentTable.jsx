import "../../styles/appointmentTable.css";
import { FaUserMd } from "react-icons/fa";

const AppointmentTable = ({ title, data, isCompleted }) => {

    return (

        <div className="p-card">

            {/* Card Header */}

            <div className="p-card-header">

                <h4>{title}</h4>

                <button className="view-btn">
                    View All
                </button>

            </div>

            {

                data.length === 0 ? (

                    <p className="p-empty">
                        No appointments available.
                    </p>

                ) : (

                    <div className="p-table-wrapper">

                        <table className="p-table">

                            <thead>

                                <tr>

                                    <th>Doctor</th>

                                    <th>
                                        {
                                            isCompleted
                                                ? "Diagnosis"
                                                : "Specialty"
                                        }
                                    </th>

                                    <th>Date & Time</th>

                                    <th>Status</th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    data.map((appointment) => (

                                        <tr
                                            key={appointment.appointmentId}
                                        >

                                            {/* Doctor */}

                                            <td>

                                                <div className="p-doctor-info">

                                                    <div className="p-doctor-avatar">

                                                        <FaUserMd />

                                                    </div>

                                                    <span className="p-doctor-name">

                                                        {appointment.doctorName}

                                                    </span>

                                                </div>

                                            </td>

                                            {/* Specialty / Diagnosis */}

                                            <td>

                                                {

                                                    isCompleted ? (

                                                        appointment.diagnosis || "N/A"

                                                    ) : (

                                                        <span className="p-specialty-badge">

                                                            {
                                                                appointment.specialty ||
                                                                appointment.visitType ||
                                                                "General"
                                                            }

                                                        </span>

                                                    )

                                                }

                                            </td>

                                            {/* Date */}

                                            <td>

                                                {

                                                    new Date(
                                                        appointment.appointmentDate
                                                    ).toLocaleString(
                                                        "en-IN",
                                                        {
                                                            day: "2-digit",
                                                            month: "short",
                                                            year: "numeric",
                                                            hour: "2-digit",
                                                            minute: "2-digit",
                                                        }
                                                    )

                                                }

                                            </td>

                                            {/* Status */}

                                            <td>

                                                <span
                                                    className={`p-status ${appointment.status.toLowerCase()}`}
                                                >

                                                    {appointment.status}

                                                </span>

                                            </td>

                                        </tr>

                                    ))

                                }

                            </tbody>

                        </table>

                    </div>

                )

            }

        </div>

    );

};

export default AppointmentTable;