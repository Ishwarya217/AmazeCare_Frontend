import "./Testimonials.css";
import { FaStar } from "react-icons/fa";

import patient1 from "../../assets/images/patient1.jpg";
import patient2 from "../../assets/images/patient2.jpg";

function Testimonials() {
    return (
        <section className="testimonial-section">

            <h5 className="testimonial-section-subtitle">TESTIMONIALS</h5>

            <h2 className="testimonial-section-title">
                What They Say After  Visiting Our Hospital
            </h2>

            <div className="testimonial-grid">

                {/* CARD 1 */}
                <div className="testimonial-card">

                    <img src={patient1} alt="patient" className="testimonial-image" />

                    <h4>Isha Mathew</h4>

                    <p>
                        The service was very good. Great hospitality with great staffs.
                    </p>

                    <div className="stars">
                        <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                    </div>

                </div>

                {/* CARD 2 */}
                <div className="testimonial-card">

                    <img src={patient2} alt="patient" className="testimonial-image" />

                    <h4>John Doe</h4>

                    <p>
                        Excellent experience. Professional staff and
                        quality treatment.
                    </p>

                    <div className="stars">
                        <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Testimonials;