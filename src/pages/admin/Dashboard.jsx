import { useEffect, useState } from "react";
import API from "../../services/api";
import AdminLayout from "../../components/layout/AdminLayout";
import StatCard from "../../components/dashboard/StatCard";



const Dashboard = () => {

    const [data, setData] = useState({});

    useEffect(() => {

        const fetchDashboard = async () => {
            try {
                const res = await API.get("/dashboard");
                setData(res.data);
            }
            catch (err) {
                console.error(err);
            }
        };

        fetchDashboard();

    }, []);

    return (

        <AdminLayout>

            <div className="ad-dashboard">

                <div className="ad-dashboard-header">

                    <h2>Welcome Admin,<span className="ad-wave">👋</span></h2>

                    <p>
                        Monitor doctors, patients and appointments from one place.
                    </p>

                </div>

                <div className="ad-dashboard-grid">

                    <StatCard
                        title="Total Doctors"
                        value={data.totalDoctors}
                    />

                    <StatCard
                        title="Total Patients"
                        value={data.totalPatients}
                    />

                    <StatCard
                        title="Appointments"
                        value={data.totalAppointments}
                    />

                    <StatCard
                        title="Pending"
                        value={data.pendingAppointments}
                    />

                    <StatCard
                        title="Completed"
                        value={data.completedAppointments}
                    />

                </div>

            </div>

        </AdminLayout>

    );
};

export default Dashboard;