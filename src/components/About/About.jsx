import hospitalImage from "../../assets/images/hospital.jpg";

import "./About.css";

function About() {
    return (
        <section className="about-section">

            {/* ABOUT CONTENT */}
            <div className="about-wrapper">

                <div className="about-image">
                    <img src={hospitalImage} alt="Hospital" />
                </div>

                <div className="about-content">

                    <h5 className="about-section-subtitle">ABOUT US</h5>

                    <h2>AmazeCare</h2>

                    <p>
                        AmazeCare Hospital is a modern healthcare platform dedicated to delivering high-quality, patient-centered medical services with compassion, Innovation and excellence.
                    </p>

                    <p>
                        We combine advanced technology, experienced doctors, and a seamless digital system to ensure the best possible care experience for our beloved patients. High quality infrastructure with patient's comfortability as the first and foremost priority in all kind of services.
                    </p>

                    <button className="about-primary-btn about-glow-btn">
                        Learn more about us →
                    </button>

                </div>

            </div>

            

        </section>
    );
}

export default About;