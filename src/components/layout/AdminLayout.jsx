import Sidebar from "./adminSidebar";
import Topbar from "./adminTopbar";
import "./adminLayout.css";

const AdminLayout = ({ children }) => {
    return (
        <div className="ad-layout">

            <Sidebar />

            <div className="ad-main-content">

                <Topbar />

                <div className="ad-page-content">
                    {children}
                </div>

            </div>

        </div>
    );
};

export default AdminLayout;