import { FaPlus, FaTrash } from "react-icons/fa";
import "../../styles/RecommendedTestTable.css";

const RecommendedTestTable = ({
    tests,
    setTests
}) => {

    const addTest = () => {

        setTests([
            ...tests,
            {
                testName: "",
                priority: "",
                testDescription: ""
            }
        ]);

    };

    const updateTest = (index, field, value) => {

        const updated = [...tests];

        updated[index][field] = value;

        setTests(updated);

    };

    const removeTest = (index) => {

        setTests(
            tests.filter((_, i) => i !== index)
        );

    };

    return (

        <div className="recommended-card">

            <div className="recommended-header">

                <h3 className="section-title">

                    Recommended Tests

                </h3>

                <button
                    className="add-test-btn"
                    onClick={addTest}
                >

                    <FaPlus />

                    Add Test

                </button>

            </div>

            <div className="recommended-table-wrapper">

                <table className="recommended-table">

                    <thead>

                        <tr>

                            <th>Test Name</th>

                            <th>Priority</th>

                            <th>Notes</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            tests.length === 0 ?

                                (

                                    <tr>

                                        <td
                                            colSpan="4"
                                            className="recommended-empty"
                                        >

                                            No recommended tests added.

                                        </td>

                                    </tr>

                                )

                                :

                                tests.map((test, index) => (

                                    <tr key={index}>

                                        <td>

                                            <input
                                                value={test.testName}
                                                onChange={(e) =>
                                                    updateTest(
                                                        index,
                                                        "testName",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Blood Test"
                                            />

                                        </td>

                                        <td>

                                            <select
                                                value={test.priority}
                                                onChange={(e) =>
                                                    updateTest(
                                                        index,
                                                        "priority",
                                                        e.target.value
                                                    )
                                                }
                                            >

                                                <option value="">
                                                    Select
                                                </option>

                                                <option value="Low">
                                                    Low
                                                </option>

                                                <option value="Medium">
                                                    Medium
                                                </option>

                                                <option value="High">
                                                    High
                                                </option>

                                            </select>

                                        </td>

                                        <td>

                                            <input
                                                value={test.testDescription}
                                                onChange={(e) =>
                                                    updateTest(
                                                        index,
                                                        "testDescription",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Additional notes..."
                                            />

                                        </td>

                                        <td>

                                            <button
                                                className="recommended-delete-btn"
                                                onClick={() =>
                                                    removeTest(index)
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

export default RecommendedTestTable;