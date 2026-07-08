import "../../styles/doctorList.css";
import DoctorCard from "./DoctorCard";
import { useState } from "react";
import { FaSearch, FaUserMd } from "react-icons/fa";

const DoctorList = ({
    doctors,
    loading,
    onSelect,
    selectedDoctor
}) => {

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const filteredDoctors = doctors.filter((d) => {

        return (
            d.fullName.toLowerCase().includes(search.toLowerCase()) &&
            (filter === "All" || d.specialty === filter)
        );

    });

    const specialties = [
        "All",
        ...new Set(doctors.map(d => d.specialty))
    ];

    return (

        <div className="ba-doctor-list">

            <div className="ba-doctor-header">

                <div>

                    <h2>
                        Find a Doctor
                    </h2>

                    <p>
                        Select a doctor to continue booking your appointment.
                    </p>

                </div>

            </div>

            <div className="ba-search-filter">

                <div className="ba-search-box">

                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Search doctor..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

                <select
                    value={filter}
                    onChange={(e) =>
                        setFilter(e.target.value)
                    }
                >

                    {

                        specialties.map((s, index) => (

                            <option key={index}>
                                {s}
                            </option>

                        ))

                    }

                </select>

            </div>

            <div className="ba-doctor-scroll">

                {

                    loading ? (

                        <div className="ba-loading">

                            <FaUserMd />

                            Loading doctors...

                        </div>

                    ) : filteredDoctors.length === 0 ? (

                        <div className="ba-empty">

                            No doctors found.

                        </div>

                    ) : (

                        filteredDoctors.map(doc => (

                            <DoctorCard
                                key={doc.doctorId}
                                doctor={doc}
                                onSelect={onSelect}
                                isSelected={
                                    selectedDoctor?.doctorId ===
                                    doc.doctorId
                                }
                            />

                        ))

                    )

                }

            </div>

        </div>

    );

};

export default DoctorList;