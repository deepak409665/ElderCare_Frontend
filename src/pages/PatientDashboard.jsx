import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
    bookingAPI,
    recommendationAPI,
    patientAPI
} from "../services/api";
import CaregiverCard from "../components/CaregiverCard";
import Loading from "../components/Loading";

function PatientDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    const [hasProfile, setHasProfile] = useState(true);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const bookingsRes = await bookingAPI.getMyBookings().catch(() => ({
                    data: { bookings: [] }
                }));
                setBookings(bookingsRes.data.bookings || []);

                try {
                    const recRes = await recommendationAPI.getRecommendations({ limit: 3 });
                    setRecommendations(recRes.data.recommendations || []);
                } catch {
                    setHasProfile(false);
                }

                await patientAPI.getProfile().catch(() => setHasProfile(false));

            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    if (loading) return <Loading message="Loading dashboard..." />;

    const upcoming = bookings.filter(
        (b) => ["Pending", "Accepted", "In Progress"].includes(b.status)
    );

    const formatDate = (d) =>
        new Date(d).toLocaleDateString("en-IN", {
            day: "numeric", month: "short", year: "numeric"
        });

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Welcome, {user?.name || "there"}</h1>
                <p>Manage your elderly care and nursing services.</p>
            </div>

            {!hasProfile && (
                <div className="warning-banner">
                    Complete your patient profile to get personalized recommendations.
                    <button
                        className="btn-primary"
                        style={{ marginTop: "10px" }}
                        onClick={() => navigate("/profile")}
                    >
                        Create Profile
                    </button>
                </div>
            )}

            <div className="stats-grid">
                <div className="stat-card">
                    <span>Upcoming</span>
                    <strong>{upcoming.length}</strong>
                    <small>Bookings</small>
                </div>
                <div className="stat-card">
                    <span>Total</span>
                    <strong>{bookings.length}</strong>
                    <small>All Bookings</small>
                </div>
                <div className="stat-card">
                    <span>AI Matches</span>
                    <strong>{recommendations.length}</strong>
                    <small>Recommended</small>
                </div>
                <div className="stat-card">
                    <span>Status</span>
                    <strong>{hasProfile ? "Active" : "Setup"}</strong>
                    <small>Your account</small>
                </div>
            </div>

            {/* Upcoming Bookings */}
            <section className="dashboard-card">
                <div className="dashboard-card-header">
                    <div>
                        <h2>Upcoming Bookings</h2>
                        <p>Your scheduled caregiver appointments.</p>
                    </div>
                </div>

                {upcoming.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">♡</div>
                        <h3>No upcoming bookings</h3>
                        <p>Find a trusted caregiver and book your first service.</p>
                        <button
                            className="btn-primary"
                            onClick={() => navigate("/recommendations")}
                        >
                            Find Care
                        </button>
                    </div>
                ) : (
                    <div className="bookings-list compact">
                        {upcoming.slice(0, 3).map((b) => (
                            <div key={b._id} className="booking-card compact">
                                <strong>{b.caregiver?.fullName}</strong>
                                <span>{b.service?.serviceName}</span>
                                <span>{formatDate(b.bookingDate)} at {b.bookingTime}</span>
                                <span className={`booking-status status-${b.status.toLowerCase().replace(" ", "-")}`}>
                                    {b.status}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Top Recommendations */}
            {recommendations.length > 0 && (
                <section className="dashboard-card">
                    <div className="dashboard-card-header">
                        <div>
                            <h2>Recommended Caregivers</h2>
                            <p>Top matches based on your profile.</p>
                        </div>
                        <button
                            className="btn-secondary"
                            onClick={() => navigate("/recommendations")}
                        >
                            View All
                        </button>
                    </div>

                    <div className="caregiver-grid">
                        {recommendations.map((rec) => (
                            <CaregiverCard
                                key={rec.caregiver.id || rec.caregiver._id}
                                caregiver={rec.caregiver}
                                matchScore={rec.matchScore}
                                reasons={rec.reasons.slice(0, 3)}
                                showMatch
                                onBook={(id) => navigate(`/book/${id}`)}
                            />
                        ))}
                    </div>
                </section>
            )}

            {/* Quick Actions */}
            <section className="dashboard-card">
                <h2>Quick Actions</h2>
                <div className="quick-actions">
                    <button onClick={() => navigate("/find-care")}>
                        <span>⌕</span> Find Care
                    </button>
                    <button onClick={() => navigate("/recommendations")}>
                        <span>✦</span> AI Match
                    </button>
                    <button onClick={() => navigate("/bookings")}>
                        <span>▣</span> My Bookings
                    </button>
                    <button onClick={() => navigate("/profile")}>
                        <span>○</span> My Profile
                    </button>
                </div>
            </section>
        </div>
    );
}

export default PatientDashboard;
