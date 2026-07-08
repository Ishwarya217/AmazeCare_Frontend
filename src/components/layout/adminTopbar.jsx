import "./adminTopbar.css";
import { FaBars, FaBell } from "react-icons/fa";
import adminImg from "../../assets/images/admin.png";
import { useState } from "react";

const Topbar = () => {

    const [user] = useState(() => {
        try {
            const storedUser = localStorage.getItem("user");
            return storedUser ? JSON.parse(storedUser) : null;
        }
        catch {
            return null;
        }
    });

    return (

        <div className="ad-topbar">

            {/* Left */}

            <div className="ad-topbar-left">

                <FaBars className="ad-menu-icon" />

                <h3>
                    Admin Dashboard
                </h3>

            </div>

            {/* Right */}

            <div className="ad-topbar-right">

                <div className="ad-notification">
                    <FaBell />
                </div>

                <div className="ad-profile">

                    <img
                        src={adminImg}
                        alt="admin"
                    />

                    <div className="ad-user-info">

                        <span className="ad-name">
                            { "Ishwarya"}
                        </span>

                        <span className="ad-role">
                            {user?.role || "Administrator"}
                        </span>

                    </div>

                </div>

            </div>

        </div>

    );
};

export default Topbar;