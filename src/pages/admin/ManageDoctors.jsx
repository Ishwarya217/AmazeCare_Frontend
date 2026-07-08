import { useEffect, useState } from "react";
import API from "../../services/api";
import AdminLayout from "../../components/layout/AdminLayout";
import DoctorTable from "../../components/doctors/DoctorTable";
import DoctorFormModal from "../../components/doctors/DoctorFormModal";
import "../../styles/manageDoctors.css";
import { FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";

const ManageDoctors = () => {

    const [doctors, setDoctors] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [search, setSearch] = useState("");


    const fetchDoctors = () => {
        API.get("/Doctor?pageNumber=1&pageSize=10")
            .then((res) => setDoctors(res.data.data))
            .catch(console.error);
    };

    useEffect(() => {
        fetchDoctors();
    }, []);

    const filteredDoctors = doctors.filter((doc) =>
        doc.fullName.toLowerCase().includes(search.toLowerCase())
    );

    const handleAdd = async (data) => {

        try {

            await API.post("/Doctor", data);

            setModalOpen(false);

            fetchDoctors();

            toast.success("Doctor added successfully!");

        } catch (err) {

            console.error(err);

            toast.error("Unable to add doctor.");
        }
    };

    const handleEdit = async (data) => {

        await API.put(
            `/Doctor/${selectedDoctor.doctorId}`,
            data
        );

        setModalOpen(false);

        fetchDoctors();
        toast.success("Doctor details updated successfully!.");
    };

    const handleDelete = async (id) => {

        await API.delete(`/Doctor/${id}`);

        fetchDoctors();
        toast.success("Doctor deletion successfull!");
    };

    return (

        <AdminLayout>

            <div className="ad-manage-doctors">

                <div className="ad-manage-header">

                    <h2>
                        Manage Doctors
                    </h2>

                </div>
                <div className="ad-doctor-toolbar">
                <div className="ad-doctor-search">

                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Search doctor by name..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                    </div>

                    <button
                        className="ad-add-doctor-btn"
                        onClick={() => {
                            setSelectedDoctor(null);
                            setModalOpen(true);
                        }}
                    >
                        + Add Doctor
                    </button>

                </div>

                <div className="ad-doctor-table-card">

                    <DoctorTable
                        doctors={filteredDoctors}
                        onEdit={(doctor) => {
                            setSelectedDoctor(doctor);
                            setModalOpen(true);
                        }}
                        onDelete={handleDelete}
                    />

                </div>

                <DoctorFormModal
                    isOpen={modalOpen}
                    onClose={() => {
                        setModalOpen(false);
                        setSelectedDoctor(null);
                    }}
                    onSubmit={
                        selectedDoctor
                            ? handleEdit
                            : handleAdd
                    }
                    initialData={selectedDoctor}
                />

            </div>

        </AdminLayout>

    );
};

export default ManageDoctors;