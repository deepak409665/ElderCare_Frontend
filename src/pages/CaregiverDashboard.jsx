import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import {
    caregiverAPI,
    bookingAPI,
    careNoteAPI
} from "../services/api";
import Loading from "../components/Loading";

function CaregiverDashboard() {
    const { user } = useAuth();

    const [profile, setProfile] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [careNotes, setCareNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hasProfile, setHasProfile] = useState(true);
    const [saving, setSaving] = useState(false);
    const [noteForm, setNoteForm] = useState({ booking: "", note: "" });
    const [showNoteForm, setShowNoteForm] = useState(false);

    const [availabilityForm, setAvailabilityForm] = useState({
        availability: true,
        serviceArea: "",
        pricePerDay: "",
        profileImage: ""
    });

    const loadData = async () => {
        try {
            const cgRes = await caregiverAPI.getMyProfile();
            const cg = cgRes.data.caregiver;
            setProfile(cg);
            setAvailabilityForm({
                availability: cg.availability,
                serviceArea: cg.serviceArea || "",
                pricePerDay: cg.pricePerDay?.toString() || "",
                profileImage: cg.profileImage || ""
            });
        } catch {
            setHasProfile(false);
        }

        try {
            const [bookRes, noteRes] = await Promise.all([
                bookingAPI.getMyBookings(),
                careNoteAPI.getAll().catch(() => ({ data: { careNotes: [] } }))
            ]);
            setBookings(bookRes.data.bookings || []);
            setCareNotes(noteRes.data.careNotes || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadData();
    }, []);

    const handleStatusUpdate = async (bookingId, status) => {
        try {
            await bookingAPI.updateStatus(bookingId, status);
            await loadData();
        } catch (err) {
            alert(err.response?.data?.message || "Failed to update.");
        }
    };

    const handleAvailabilitySave = async () => {
        setSaving(true);
        try {
            await caregiverAPI.updateMyProfile({
                availability: availabilityForm.availability,
                serviceArea: availabilityForm.serviceArea,
                pricePerDay: Number(availabilityForm.pricePerDay),
                profileImage: availabilityForm.profileImage.trim() || undefined
            });
            await loadData();
        } catch (err) {
            alert(err.response?.data?.message || "Failed to update profile.");
        } finally {
            setSaving(false);
        }
    };

    const handleAddNote = async (e) => {
        e.preventDefault();
        try {
            const booking = bookings.find((b) => b._id === noteForm.booking);
            await careNoteAPI.create({
                booking: noteForm.booking,
                patient: booking?.patient?._id,
                note: noteForm.note
            });
            setNoteForm({ booking: "", note: "" });
            setShowNoteForm(false);
            await loadData();
        } catch (err) {
            alert(err.response?.data?.message || "Failed to add care note.");
        }
    };

    if (loading) return <Loading message="Loading dashboard..." />;

    const pending = bookings.filter((b) => b.status === "Pending");
    const active = bookings.filter((b) =>
        ["Accepted", "In Progress"].includes(b.status)
    );
    const completed = bookings.filter((b) => b.status === "Completed");

    const formatDate = (d) =>
        new Date(d).toLocaleDateString("en-IN", {
            day: "numeric", month: "short", year: "numeric"
        });

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Welcome, {user?.name || "Caregiver"}</h1>
                <p>Manage your profile, bookings and care notes.</p>
            </div>

            {!hasProfile && (
                <div className="warning-banner">
                    You haven't set up your caregiver profile yet.
                </div>
            )}

            <div className="stats-grid">
                <div className="stat-card">
                    <span>Pending</span>
                    <strong>{pending.length}</strong>
                    <small>Requests</small>
                </div>
                <div className="stat-card">
                    <span>Active</span>
                    <strong>{active.length}</strong>
                    <small>Services</small>
                </div>
                <div className="stat-card">
                    <span>Completed</span>
                    <strong>{completed.length}</strong>
                    <small>Total</small>
                </div>
                <div className="stat-card">
                    <span>Rating</span>
                    <strong>{profile?.rating > 0 ? `${profile.rating}/5` : "N/A"}</strong>
                    <small>Your rating</small>
                </div>
            </div>

            {/* Profile Status */}
            {profile && (
                <section className="dashboard-card">
                    <h2>Profile Status</h2>
                    <div className="profile-status-row">
                        <span className={`verified-badge ${profile.verificationStatus !== "Verified" ? "pending" : ""}`}>
                            {profile.verificationStatus === "Verified"
                                ? "✓ Verified"
                                : `⏳ ${profile.verificationStatus}`}
                        </span>
                        <span className={profile.availability ? "status-available" : "status-unavailable"}>
                            {profile.availability ? "● Available" : "● Unavailable"}
                        </span>
                        <span>{profile.serviceArea}</span>
                    </div>
                </section>
            )}

            {/* Manage Availability */}
            <section className="dashboard-card">
                <h2>Manage Availability</h2>
                <div className="form-row">
                    <div className="form-group">
                        <label>
                            <input
                                type="checkbox"
                                checked={availabilityForm.availability}
                                onChange={(e) =>
                                    setAvailabilityForm({
                                        ...availabilityForm,
                                        availability: e.target.checked
                                    })
                                }
                            />
                            {" "}Currently Available
                        </label>
                    </div>
                    <div className="form-group">
                        <label>Service Area</label>
                        <input
                            value={availabilityForm.serviceArea}
                            onChange={(e) =>
                                setAvailabilityForm({
                                    ...availabilityForm,
                                    serviceArea: e.target.value
                                })
                            }
                        />
                    </div>
                    <div className="form-group">
                        <label>Price Per Day (₹)</label>
                        <input
                            type="number"
                            value={availabilityForm.pricePerDay}
                            onChange={(e) =>
                                setAvailabilityForm({
                                    ...availabilityForm,
                                    pricePerDay: e.target.value
                                })
                            }
                        />
                    </div>
                    <div className="form-group">
                        <label>Profile Image URL</label>
                        <input
                            type="url"
                            placeholder="https://example.com/caregiver-photo.jpg"
                            value={availabilityForm.profileImage}
                            onChange={(e) => setAvailabilityForm({ ...availabilityForm, profileImage: e.target.value })}
                        />
                        {availabilityForm.profileImage && (
                            <img className="profile-image-preview" src={availabilityForm.profileImage} alt="Profile preview" onError={(event) => { event.currentTarget.style.display = "none"; }} />
                        )}
                    </div>
                </div>
                <button
                    className="btn-primary"
                    onClick={handleAvailabilitySave}
                    disabled={saving}
                >
                    {saving ? "Saving..." : "Update Availability"}
                </button>
            </section>

            {/* Incoming Requests */}
            <section className="dashboard-card">
                <h2>Incoming Booking Requests</h2>
                {pending.length === 0 ? (
                    <p className="text-muted">No pending requests.</p>
                ) : (
                    <div className="bookings-list">
                        {pending.map((b) => (
                            <div key={b._id} className="booking-card">
                                <strong>{b.patient?.fullName}</strong>
                                <span>{b.service?.serviceName}</span>
                                <span>{formatDate(b.bookingDate)} at {b.bookingTime}</span>
                                <div className="booking-actions">
                                    <button
                                        className="btn-primary"
                                        onClick={() => handleStatusUpdate(b._id, "Accepted")}
                                    >
                                        Accept
                                    </button>
                                    <button
                                        className="btn-danger"
                                        onClick={() => handleStatusUpdate(b._id, "Cancelled")}
                                    >
                                        Reject
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Active Services */}
            <section className="dashboard-card">
                <h2>Active Services</h2>
                {active.length === 0 ? (
                    <p className="text-muted">No active services.</p>
                ) : (
                    <div className="bookings-list">
                        {active.map((b) => (
                            <div key={b._id} className="booking-card">
                                <strong>{b.patient?.fullName}</strong>
                                <span>{b.service?.serviceName} — {b.status}</span>
                                <div className="booking-actions">
                                    {b.status === "Accepted" && (
                                        <button
                                            className="btn-primary"
                                            onClick={() =>
                                                handleStatusUpdate(b._id, "In Progress")
                                            }
                                        >
                                            Start Service
                                        </button>
                                    )}
                                    {b.status === "In Progress" && (
                                        <button
                                            className="btn-primary"
                                            onClick={() =>
                                                handleStatusUpdate(b._id, "Completed")
                                            }
                                        >
                                            Mark Completed
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Care Notes */}
            <section className="dashboard-card">
                <div className="dashboard-card-header">
                    <h2>Care Notes</h2>
                    <button
                        className="btn-secondary"
                        onClick={() => setShowNoteForm(!showNoteForm)}
                    >
                        Add Note
                    </button>
                </div>

                {showNoteForm && (
                    <form onSubmit={handleAddNote} className="note-form">
                        <select
                            value={noteForm.booking}
                            onChange={(e) =>
                                setNoteForm({ ...noteForm, booking: e.target.value })
                            }
                            required
                        >
                            <option value="">Select booking</option>
                            {bookings
                                .filter((b) =>
                                    ["Accepted", "In Progress", "Completed"].includes(b.status)
                                )
                                .map((b) => (
                                    <option key={b._id} value={b._id}>
                                        {b.patient?.fullName} — {formatDate(b.bookingDate)}
                                    </option>
                                ))}
                        </select>
                        <textarea
                            value={noteForm.note}
                            onChange={(e) =>
                                setNoteForm({ ...noteForm, note: e.target.value })
                            }
                            placeholder="Write care note..."
                            required
                            rows={3}
                        />
                        <button type="submit" className="btn-primary">Save Note</button>
                    </form>
                )}

                {careNotes.length === 0 ? (
                    <p className="text-muted">No care notes yet.</p>
                ) : (
                    <div className="notes-list">
                        {careNotes.slice(0, 5).map((n) => (
                            <div key={n._id} className="note-item">
                                <strong>{n.patient?.fullName}</strong>
                                <p>{n.note}</p>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default CaregiverDashboard;
