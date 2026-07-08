import doctor1 from "../../assets/images/doctor1.jpg";
import doctor2 from "../../assets/images/doctor2.jpg";
import doctor3 from "../../assets/images/doctor3.jpg";
import doctor4 from "../../assets/images/doctor4.jpg";

import "./Doctors.css";

const doctors = [
    {
        image: doctor1,
        name: "Dr. Shiva Guru",
        specialty: "Orthodontist",
        experience: "12+ Years Experience",
    },
    {
        image: doctor2,
        name: "Dr. Anitha Kumari",
        specialty: "Neurology",
        experience: "12+ Years Experience",
    },
    {
        image: doctor3,
        name: "Dr. Nadya Anchari",
        specialty: "Pediatrics",
        experience: "10+ Years Experience",
    },
    {
        image: doctor4,
        name: "Dr. Ashok Reddy",
        specialty: "ENT",
        experience: "10+ Years Experience",
    },
];

function Doctors() {
    return (
        <section className="h-doctor-section">

            <h5 className="h-section-subtitle">OUR DOCTORS</h5>

            <h2 className="h-section-title">
                Meet Our Professional <br /> Specialists
            </h2>

            <div className="h-doctor-grid">

                {doctors.map((doctor, index) => (
                    <div className="h-doctor-card" key={index}>

                        <div className="h-image-container">
                            <img src={doctor.image} alt={doctor.name} />
                        </div>

                        <div className="h-doctor-info">
                            <h4>{doctor.name}</h4>
                            <p className="h-specialty">{doctor.specialty}</p>
                            <span className="h-experience">{doctor.experience}</span>
                        </div>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default Doctors;