import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { caregiverAPI, reviewAPI } from "../services/api";
import Loading from "../components/Loading";
import CaregiverAvatar from "../components/CaregiverAvatar";

function CaregiverProfile() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [caregiver, setCaregiver] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const load = async () => {
            try {
                const [cgRes, revRes] = await Promise.all([
                    caregiverAPI.getById(id),
                    reviewAPI.getAll().catch(() => ({ data: { reviews: [] } }))
                ]);

                setCaregiver(cgRes.data.caregiver);

                const allReviews = revRes.data.reviews || [];
                setReviews(
                    allReviews.filter(
                        (r) =>
                            (r.caregiver?._id || r.caregiver)?.toString() === id
                    )
                );
            } catch (err) {
                setError(err.response?.data?.message || "Caregiver not found.");
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [id]);

    if (loading) return <Loading message="Loading caregiver profile..." />;

    if (error || !caregiver) {
        return (
            <div className="page-container">
                <div className="error-banner">{error || "Caregiver not found."}</div>
                <Link to="/find-care" className="btn-secondary">Back to Find Care</Link>
            </div>
        );
    }

    const isVerified = caregiver.verificationStatus === "Verified";

    return (
        <div className="page-container">
            <button
                className="back-link"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="profile-header-card">
                <CaregiverAvatar caregiver={caregiver} name={caregiver.fullName} className="large" />

                <div className="profile-header-info">
                    <h1>{caregiver.fullName}</h1>
                    <p className="caregiver-qualification">
                        {caregiver.qualification}
                    </p>

                    {isVerified && (
                        <span className="verified-badge">✓ Verified Caregiver</span>
                    )}

                    <div className="profile-stats-row">
                        <div className="profile-stat">
                            <strong>{caregiver.experience}</strong>
                            <span>Years Exp.</span>
                        </div>
                        <div className="profile-stat">
                            <strong>
                                {caregiver.rating > 0
                                    ? `${caregiver.rating}/5 ★`
                                    : "N/A"}
                            </strong>
                            <span>Rating</span>
                        </div>
                        <div className="profile-stat">
                            <strong>₹{caregiver.pricePerDay}</strong>
                            <span>Per Day</span>
                        </div>
                        <div className="profile-stat">
                            <strong>{caregiver.serviceArea}</strong>
                            <span>Service Area</span>
                        </div>
                    </div>
                </div>

                <div className="profile-header-actions">
                    <span
                        className={
                            caregiver.availability
                                ? "status-available"
                                : "status-unavailable"
                        }
                    >
                        {caregiver.availability ? "● Available" : "● Unavailable"}
                    </span>

                    <button
                        className="btn-primary"
                        disabled={!caregiver.availability}
                        onClick={() => navigate(`/book/${id}`)}
                    >
                        Book Caregiver
                    </button>
                </div>
            </div>

            {caregiver.bio && (
                <div className="dashboard-card">
                    <h2>About</h2>
                    <p className="text-muted">{caregiver.bio}</p>
                </div>
            )}

            {/* Specializations */}
            {caregiver.specialization?.length > 0 && (
                <div className="dashboard-card">
                    <h2>Specializations</h2>
                    <div className="caregiver-tags">
                        {caregiver.specialization.map((spec) => (
                            <span key={spec} className="caregiver-tag">{spec}</span>
                        ))}
                    </div>
                </div>
            )}

            {/* Reviews */}
            <div className="dashboard-card">
                <h2>Reviews ({reviews.length})</h2>

                {reviews.length === 0 ? (
                    <p className="text-muted">No reviews yet.</p>
                ) : (
                    <div className="reviews-list">
                        {reviews.map((review) => (
                            <div key={review._id} className="review-item">
                                <div className="review-rating">
                                    {"★".repeat(review.rating)}
                                    {"☆".repeat(5 - review.rating)}
                                </div>
                                <p>{review.comment}</p>
                                <small>
                                    — {review.patient?.fullName || "Patient"}
                                </small>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default CaregiverProfile;
