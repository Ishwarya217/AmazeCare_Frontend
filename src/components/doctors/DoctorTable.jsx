import {
    FaUserMd,
    FaEdit,
    FaTrashAlt
} from "react-icons/fa";

import "./doctorTable.css";

const DoctorTable = ({
    doctors,
    onEdit,
    onDelete
}) => {

    return (

        <div className="ad-doctor-table-wrapper">

            <table className="ad-doctor-table">

                <thead>

                    <tr>

                        <th>Doctor</th>

                        <th>Specialty</th>

                        <th>Qualification</th>

                        <th>Experience</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        doctors.length === 0 ?

                            <tr>

                                <td
                                    colSpan="5"
                                    className="ad-no-data"
                                >
                                    No doctors found.
                                </td>

                            </tr>

                            :

                            doctors.map(doc => (

                                <tr
                                    key={doc.doctorId}
                                >

                                    <td>

                                        <div className="ad-doctor-info">

                                            <div className="ad-doctor-avatar">

                                                <FaUserMd />

                                            </div>

                                            <div>

                                                <h4>
                                                    {doc.fullName}
                                                </h4>

                                            </div>

                                        </div>

                                    </td>

                                    <td>

                                        <span className="ad-specialty-badge">
                                            {doc.specialty}
                                        </span>

                                    </td>

                                    <td>
                                        {doc.qualification}
                                    </td>

                                    <td>
                                        {doc.experience} Years
                                    </td>

                                    <td>

                                        <div className="ad-action-buttons">

                                            <button
                                                className="ad-edit-btn"
                                                onClick={() => onEdit(doc)}
                                            >
                                                <FaEdit />
                                            </button>

                                            <button
                                                className="ad-delete-btn"
                                                onClick={() => onDelete(doc.doctorId)}
                                            >
                                                <FaTrashAlt />
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                    }

                </tbody>

            </table>

        </div>

    );
};

export default DoctorTable;