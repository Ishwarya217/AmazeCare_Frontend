import { useState,useEffect } from "react";
import { createAppointment, getAvailableSlots } from "../../services/appointmentService";
import "../../styles/appointmentForm.css";
import { toast } from "react-toastify";

const AppointmentForm = ({ selectedDoctor }) => {
    const [form, setForm] = useState({
        appointmentDate: "",
        appointmentTime: "",
        visitType: "",
        symptoms: "",
    });

    const [loading, setLoading] = useState(false);
    const [availableSlots, setAvailableSlots] = useState([]);
    const [slotLoading, setSlotLoading] = useState(false);

    useEffect(() => {

    if (
        !selectedDoctor ||
        !form.appointmentDate
    ) {
        setAvailableSlots([]);
        return;
    }

    const loadSlots = async () => {

        try {

            setSlotLoading(true);

            const slots =
                await getAvailableSlots(
                    selectedDoctor.doctorId,
                    form.appointmentDate
                );

            setAvailableSlots(slots);

        }

        catch (err) {

            console.error(err);

            setAvailableSlots([]);

        }

        finally {

            setSlotLoading(false);

        }

    };

    loadSlots();

},
[
    selectedDoctor,
    form.appointmentDate
]);
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedDoctor) {
            toast.warning("Please select a doctor first");
            return;
        }

        try {
            setLoading(true);

            const appointmentDateTime = `${form.appointmentDate}T${form.appointmentTime}`;

            await createAppointment({
                doctorId: selectedDoctor.doctorId,
                appointmentDate: appointmentDateTime,
                visitType: form.visitType,
                symptoms: form.symptoms,
            });
            toast.success("Appointment booked successfully!")
            

            setForm({
                appointmentDate: "",
                appointmentTime: "",
                visitType: "",
                symptoms: "",
            });
        } catch (err) {
            console.error(err);
            toast.error("Slot Unavailable! Please choose a different slot.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="appointment-form">

            <h3>Book Appointment</h3>

            <div className="info-box">

                {selectedDoctor ? (
                    <div className="selected-doc">
                        <p>
                            <strong>Doctor: </strong> 
                            <span>{selectedDoctor.fullName}</span>
                        </p>

                        <p>
                            <strong>Specialty: </strong>
                            <span>{selectedDoctor.specialty}</span>
                        </p>

                        <p>
                            <strong>Experience</strong>
                            <span>{selectedDoctor.experience} Years</span>
                        </p>
                    </div>
                ) : (
                    <div className="selected-doc">
                        <p>Please select a doctor from the list to continue.</p>
                    </div>
                )}

            </div>

            <form onSubmit={handleSubmit}>

                <div className="form-row">

                    <div className="form-group">
                        <label>Appointment Date</label>

                        <input
                            type="date"
                            name="appointmentDate"
                            value={form.appointmentDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group full-width">
    <label>Available Slots</label>

    {slotLoading ? (
        <p>Loading slots...</p>
    ) : availableSlots.length > 0 ? (
        <div className="slot-grid">
            {availableSlots.map((slot) => (
                <button
                    type="button"
                    key={slot}
                    className={`slot-btn ${
                        form.appointmentTime === slot ? "active-slot" : ""
                    }`}
                    onClick={() =>
                        setForm({
                            ...form,
                            appointmentTime: slot,
                        })
                    }
                >
                    {slot}
                </button>
            ))}
        </div>
    ) : (
        <p className="no-slots">No slots available</p>
    )}
</div>
                </div>

                <div className="form-row">

                    <div className="form-group full-width">

                        <label>Visit Type</label>

                        <select
                            name="visitType"
                            value={form.visitType}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Visit Type</option>
                            <option value="General Checkup">
                                General Checkup
                            </option>
                            <option value="Consultation">
                                Consultation
                            </option>
                            <option value="Emergency">
                                Emergency
                            </option>
                            <option value="Follow-up">
                                Follow-up
                            </option>
                        </select>

                    </div>

                </div>

                <div className="form-group">

                    <label>Symptoms / Reason for Visit</label>

                    <textarea
                        name="symptoms"
                        value={form.symptoms}
                        onChange={handleChange}
                        placeholder="Describe your symptoms or reason for booking this appointment..."
                        required
                    />

                </div>

                <button
                    type="submit"
                    disabled={!selectedDoctor || loading}
                >
                    {loading ? "Booking Appointment..." : "Book Appointment"}
                </button>

            </form>

        </div>
    );
};

export default AppointmentForm;