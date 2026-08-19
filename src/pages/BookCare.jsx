import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    caregiverAPI,
    serviceAPI,
    bookingAPI,
    patientAPI
} from "../services/api";
import Loading from "../components/Loading";

function BookCare() {
    const { caregiverId } = useParams();
    const navigate = useNavigate();

    const [caregiver, setCaregiver] = useState(null);
    const [services, setServices] = useState([]);
    const [patient, setPatient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const [form, setForm] = useState({
        service: "",
        bookingDate: "",
        bookingTime: "",
        notes: ""
    });

    useEffect(() => {
        const load = async () => {
            try {
                const [cgRes, svcRes, patRes] = await Promise.all([
                    caregiverAPI.getById(caregiverId),
                    serviceAPI.getAll(),
                    patientAPI.getProfile().catch(() => null)
                ]);

                setCaregiver(cgRes.data.caregiver);
                setServices(svcRes.data.services || []);
                if (patRes) setPatient(patRes.data.patient);
            } catch (err) {
                setError(err.response?.data?.message || "Failed to load booking details.");
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [caregiverId]);

    const selectedService = services.find((s) => s._id === form.service);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError("");

        try {
            const totalAmount = selectedService?.price || caregiver?.pricePerDay || 0;

            await bookingAPI.create({
                caregiver: caregiverId,
                service: form.service,
                bookingDate: form.bookingDate,
                bookingTime: form.bookingTime,
                notes: form.notes,
                totalAmount,
                address: patient?.address || ""
            });

            setSuccess(true);
            setTimeout(() => navigate("/bookings"), 2000);

        } catch (err) {
            setError(err.response?.data?.message || "Booking failed.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <Loading message="Loading booking form..." />;

    if (!caregiver) {
        return (
            <div className="page-container">
                <div className="error-banner">Caregiver not found.</div>
            </div>
        );
    }

    if (success) {
        return (
            <div className="page-container">
                <div className="success-banner">
                    <h2>Booking Confirmed!</h2>
                    <p>Redirecting to your bookings...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">Book Caregiver</h1>
                <p className="page-subtitle">
                    Booking with <strong>{caregiver.fullName}</strong>
                </p>
            </div>

            {!patient && (
                <div className="error-banner">
                    Please complete your patient profile before booking.
                    <button
                        className="btn-primary"
                        style={{ marginTop: "10px" }}
                        onClick={() => navigate("/profile")}
                    >
                        Complete Profile
                    </button>
                </div>
            )}

            {error && <div className="error-banner">{error}</div>}

            <form className="booking-form dashboard-card" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Service</label>
                    <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select a service</option>
                        {services.map((s) => (
                            <option key={s._id} value={s._id}>
                                {s.serviceName} — ₹{s.price} ({s.duration})
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Date</label>
                        <input
                            type="date"
                            name="bookingDate"
                            value={form.bookingDate}
                            onChange={handleChange}
                            min={new Date().toISOString().split("T")[0]}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Time</label>
                        <input
                            type="time"
                            name="bookingTime"
                            value={form.bookingTime}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                {selectedService && (
                    <div className="booking-summary">
                        <strong>Estimated Cost:</strong> ₹{selectedService.price}
                        <span> ({selectedService.duration})</span>
                    </div>
                )}

                <div className="form-group">
                    <label>Additional Notes</label>
                    <textarea
                        name="notes"
                        value={form.notes}
                        onChange={handleChange}
                        placeholder="Any special requirements..."
                        rows={3}
                    />
                </div>

                <button
                    type="submit"
                    className="btn-primary"
                    disabled={submitting || !patient}
                >
                    {submitting ? "Creating Booking..." : "Confirm Booking"}
                </button>
            </form>
        </div>
    );
}

export default BookCare;
