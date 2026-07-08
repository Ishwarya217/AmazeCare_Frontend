import DoctorSidebar from "./DoctorSidebar";
import DoctorTopbar from "./DoctorTopbar";
import "../../styles/doctorLayout.css";

const DoctorLayout = ({ children }) => {
    return (
        <div className="d-layout">

            <DoctorSidebar />

            <div className="d-main-content">

                <DoctorTopbar />

                <div className="d-page-content">
                    {children}
                </div>

            </div>

        </div>
    );
};

export default DoctorLayout;