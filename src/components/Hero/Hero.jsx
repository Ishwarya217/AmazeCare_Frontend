import heroImage from "../../assets/images/hero-image.jpg";
import {
    FaUserMd,
    FaHospitalUser,
    FaHeartbeat,
    FaAmbulance
} from "react-icons/fa";

import "./Hero.css";

function Hero() {

    const stats = [
        {
            icon: <FaUserMd />,
            count: "56+",
            title: "Specialities"
        },
        {
            icon: <FaHospitalUser />,
            count: "256+",
            title: "Expert Doctors"
        },
        {
            icon: <FaHeartbeat />,
            count: "50k+",
            title: "Happy Patients"
        },
        {
            icon: <FaAmbulance />,
            count: "24/7",
            title: "Emergency Care"
        }
    ];

    return (
        <section className="hero-section">

            <div className="hero-container">

                <div className="hero-wrapper">

                    {/* LEFT */}
                    <div className="hero-left">

                        <span className="hero-welcome-tag">
                            Welcome To AmazeCare
                        </span>

                        <h1>
                            Exceptional Care,
                            <br />
                            Every Patient,
                            <span> Every Time</span>
                        </h1>

                        <p>
                            AmazeCare is dedicated to providing world-class healthcare
                            services with compassion, innovation, and excellence.
                        </p>

                        <div className="hero-buttons">
                            <button className="primary-btn-hero">
                                ✔ Book An Appointment
                            </button>

                            <button className="secondary-btn-hero">
                                👤 Find A Doctor
                            </button>
                        </div>

                    </div>

                    {/* RIGHT */}
                    <div className="hero-right">
                        <img src={heroImage} alt="Healthcare" />
                    </div>

                </div>

                {/* STATS */}
                <div className="hero-stats">

                    {stats.map((item, index) => (

                        <div className="hero-stat-card" key={index}>

                            <div className="hero-stat-icon">
                                {item.icon}
                            </div>

                            <div>
                                <h4>{item.count}</h4>
                                <p>{item.title}</p>
                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Hero;