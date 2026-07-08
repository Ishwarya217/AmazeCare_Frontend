import {
        FaMapMarkerAlt,
        FaPhoneAlt,
        FaEnvelope,
        FaGlobe,
        FaFacebookF,
        FaInstagram,
        FaPinterestP,
        FaWhatsapp
}
    from "react-icons/fa";

import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
        <br/>
            <div className="support-card">

                <div className="support-left">

                    <div className="support-icon">
                        🎧
                    </div>

                    <div>
                        <h2>We're here for you, 24/7</h2>
                        <p>
                            Have questions or need assistance?
                        </p>
                    </div>

                </div>

                <div className="support-buttons">

                    <button
                        className="support-primary-btn"
                        
                        onClick={() => window.location.href = "tel:+918959559599"}
                    >
                        📞 +91 8959559599
                    </button>
                    <button
                        className="support-secondary-btn"
                        onClick={() => window.location.href = "mailto:info@amazecare.com"}                    >
                        ✉ info@amazecare.com
                    </button>

                </div>

            </div>

            <div className="footer-content">

                <div>
                    <h3>AmazeCare</h3>

                    <p><FaPhoneAlt /> +91 8959559599</p>

                    <p><FaEnvelope /> info@amazecare.com</p>

                    <p><FaMapMarkerAlt />123 Anna Salai, Chennai - 600001</p>

                    <p><FaGlobe /> www.amazecarehospital.com</p>
                </div>

                <div>
                    <h4>Quick Links</h4>

                    <p>Home</p>
                    <p>About</p>
                    <p>Doctors</p>
                    <p>Services</p>
                    <p>Contact us</p>
                </div>

                <div>
                    <h4>Our Specialities</h4>

                    <p>Cardiology</p>
                    <p>Neurology</p>
                    <p>Pediatrics</p>
                    <p>Orthopedics</p>
                    <p>Gynacology</p>
                </div>

                <div>
                    <h4>Our Services</h4>

                    <p> Emergency Care</p>
                    <p>Inpatient Care</p>
                    <p>Outpatient Care</p>
                    <p>Pharmacy</p>
                    <p>Lab Tests</p>
                </div>

            </div>

            <div className="footer-bottom">

                <p>
                    © 2026 AmazeCare
                </p>

                <div className="social-icons">

                    <FaFacebookF />
                    <FaWhatsapp />
                    <FaPinterestP />
                    <FaInstagram />

                </div>

            </div>

        </footer>
    );
}

export default Footer;