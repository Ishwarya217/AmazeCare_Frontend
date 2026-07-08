import { FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar-section-home">

            <div className="navbar-wrapper-home">

                {/* LOGO */}
                <div className="logo-section-home">
                    <img src={logo} alt="AmazeCare" className="logo-home" />
                </div>

                {/* NAV LINKS */}
                <ul className="nav-links-home">
                    <li><Link to="/" className="active">Home</Link></li>
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Our Doctors</a></li>
                    <li><a href="#">Contact Us</a></li>
                </ul>

                {/* EMERGENCY */}
                <div className="emergency-section-home">
                    <div className="call-icon-home">
                        <FaPhoneAlt />
                    </div>

                    <div className="emergency-text-home">
                        <span>24/7 Emergency</span>
                        <p>+91 8959559599</p>
                    </div>
                </div>

                {/* BUTTONS */}
                <div className="nav-buttons-home">
                    <Link to="/login">
                        <button className="secondary-btn-home">Log In</button>
                    </Link>

                    <Link to="/register">
                        <button className="primary-btn-home glow-btn-home">Register</button>
                    </Link>
                </div>

            </div>

        </nav>
    );
}

export default Navbar;