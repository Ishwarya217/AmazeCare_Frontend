import { FaPlus, FaTrash } from "react-icons/fa";
import "../../styles/prescriptionTable.css";

const PrescriptionTable = ({
    prescriptions,
    setPrescriptions
}) => {

    const addMedicine = () => {

        setPrescriptions([
            ...prescriptions,
            {
                medicineName: "",
                dosage: "",
                frequency: "",
                foodInstruction: "",
                durationInDays: "",
                notes: ""
            }
        ]);

    };

    const updateMedicine = (index, field, value) => {

        const updated = [...prescriptions];

        updated[index][field] = value;

        setPrescriptions(updated);

    };

    const removeMedicine = (index) => {

        setPrescriptions(
            prescriptions.filter((_, i) => i !== index)
        );

    };

    return (

        <div className="prescription-card">

            <div className="prescription-header">

                <h3 className="section-title">

                    Prescription

                </h3>

                <button
                    className="add-medicine-btn"
                    onClick={addMedicine}
                >

                    <FaPlus />

                    Add Medicine

                </button>

            </div>

            <div className="table-wrapper">

                <table className="prescription-table">

                    <thead>

                        <tr>

                            <th>Medicine</th>

                            <th>Dosage</th>

                            <th>Frequency</th>

                            <th>Food</th>

                            <th>Duration</th>

                            <th>Notes</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            prescriptions.length === 0 ?

                                (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            className="empty-row"
                                        >

                                            No medicines added.

                                        </td>

                                    </tr>

                                )

                                :

                                prescriptions.map((item, index) => (

                                    <tr key={index}>

                                        <td>

                                            <input
                                                value={item.medicineName}
                                                onChange={(e) =>
                                                    updateMedicine(
                                                        index,
                                                        "medicineName",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Medicine"
                                            />

                                        </td>

                                        <td>

                                            <input
                                                value={item.dosage}
                                                onChange={(e) =>
                                                    updateMedicine(
                                                        index,
                                                        "dosage",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Dosage"
                                            />

                                        </td>

                                        <td>

                                            <input
                                                value={item.frequency}
                                                onChange={(e) =>
                                                    updateMedicine(
                                                        index,
                                                        "frequency",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="1-0-1"
                                            />

                                        </td>

                                        <td>

                                            <select
                                                value={item.foodInstruction}
                                                onChange={(e) =>
                                                    updateMedicine(
                                                        index,
                                                        "foodInstruction",
                                                        e.target.value
                                                    )
                                                }
                                            >

                                                <option value="">
                                                    Select
                                                </option>

                                                <option value="Before Food">
                                                    Before Food
                                                </option>

                                                <option value="After Food">
                                                    After Food
                                                </option>

                                            </select>

                                        </td>

                                        <td>

                                            <input
                                                type="number"
                                                min="1"
                                                value={item.durationInDays}
                                                onChange={(e) =>
                                                    updateMedicine(
                                                        index,
                                                        "durationInDays",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Days"
                                            />

                                        </td>

                                        <td>

                                            <input
                                                value={item.notes}
                                                onChange={(e) =>
                                                    updateMedicine(
                                                        index,
                                                        "notes",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Notes"
                                            />

                                        </td>

                                        <td>

                                            <button
                                                className="delete-btn"
                                                onClick={() =>
                                                    removeMedicine(index)
                                                }
                                            >

                                                <FaTrash />

                                            </button>

                                        </td>

                                    </tr>

                                ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

};

export default PrescriptionTable;