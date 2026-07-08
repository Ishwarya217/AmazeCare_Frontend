import "../../styles/doctorCard.css";
import doctorImg from "../../assets/images/doctor.png";

const DoctorCard = ({ doctor, onSelect, isSelected }) => {
    return (
        <div className={`doctor-card ${isSelected ? "selected" : ""}`}>

            <div className="doc-left">
                <img src={doctorImg} alt="doctor" />
            </div>

            <div className="doc-center">
                <h4>{doctor.fullName}</h4>
                <p className="doc-specialty">{doctor.specialty}</p>
                <p className="doc-exp">{doctor.experience} years experience</p>

                <span className={`status ${doctor.isAvailable ? "available" : "unavailable"}`}>
                     {doctor.isAvailable ? "Available" : "Unavailable"}
                </span>
            </div>

            <div className="doc-right">
                <button
                    onClick={() => onSelect(doctor)}
                    disabled={isSelected}
                >
                    {isSelected ? "Selected ✓" : "Book Now"}
                </button>
            </div>

        </div>
    );
};

export default DoctorCard;