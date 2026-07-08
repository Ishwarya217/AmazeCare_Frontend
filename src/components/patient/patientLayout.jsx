import PatientSidebar from "./PatientSidebar";
import PatientTopbar from "./PatientTopbar";
import "../../styles/patientLayout.css";

const PatientLayout = ({ children }) => {
    return (
        <div className="p-layout">
            <PatientSidebar />
            <div className="p-main-content">
                <PatientTopbar />
                <div className="p-page-content">{children}</div>
            </div>
        </div>
    );
};

export default PatientLayout;