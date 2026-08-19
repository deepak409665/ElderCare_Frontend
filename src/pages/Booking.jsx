import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { bookingAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Loading from "../components/Loading";

const STATUS_COLORS = {
    Pending: "status-pending",
    Accepted: "status-accepted",
    "In Progress": "status-progress",
    Completed: "status-completed",
    Cancelled: "status-cancelled"
};

function Booking() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionLoading, setActionLoading] = useState(null);

    const loadBookings = async () => {
        try {
            const response = await bookingAPI.getMyBookings();
            setBookings(response.data.bookings || []);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to load bookings.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadBookings();
    }, []);

    const handleStatusUpdate = async (bookingId, status) => {
        setActionLoading(bookingId);
        try {
            await bookingAPI.updateStatus(bookingId, status);
            await loadBookings();
        } catch (err) {
            alert(err.response?.data?.message || "Failed to update status.");
        } finally {
            setActionLoading(null);
        }
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return "—";
        return new Date(dateStr).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    if (loading) return <Loading message="Loading bookings..." />;

    const isCaregiver = user?.role === "caregiver";

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">Bookings</h1>
                <p className="page-subtitle">
                    {isCaregiver
                        ? "Manage incoming and active booking requests."
                        : "Track your caregiver appointments and service status."}
                </p>
            </div>

            {error && <div className="error-banner">{error}</div>}

            {bookings.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">▣</div>
                    <h3>No bookings yet</h3>
                    <p>
                        {isCaregiver
                            ? "Booking requests from patients will appear here."
                            : "Find a caregiver and book your first care service."}
                    </p>
                    {!isCaregiver && (
                        <button
                            className="btn-primary"
                            onClick={() => navigate("/recommendations")}
                        >
                            Find Care
                        </button>
                    )}
                </div>
            ) : (
                <div className="bookings-list">
                    {bookings.map((booking) => (
                        <div key={booking._id} className="booking-card">
                            <div className="booking-card-header">
                                <div>
                                    <h3>
                                        {isCaregiver
                                            ? booking.patient?.fullName
                                            : booking.caregiver?.fullName}
                                    </h3>
                                    <p className="text-muted">
                                        {booking.service?.serviceName}
                                    </p>
                                </div>
                                <span
                                    className={`booking-status ${STATUS_COLORS[booking.status] || ""}`}
                                >
                                    {booking.status}
                                </span>
                            </div>

                            <div className="booking-details">
                                <div className="booking-detail">
                                    <span>Date</span>
                                    <strong>{formatDate(booking.bookingDate)}</strong>
                                </div>
                                <div className="booking-detail">
                                    <span>Time</span>
                                    <strong>{booking.bookingTime}</strong>
                                </div>
                                <div className="booking-detail">
                                    <span>Amount</span>
                                    <strong>₹{booking.totalAmount}</strong>
                                </div>
                                <div className="booking-detail">
                                    <span>Address</span>
                                    <strong>{booking.address}</strong>
                                </div>
                            </div>

                            {booking.notes && (
                                <p className="booking-notes">
                                    <strong>Notes:</strong> {booking.notes}
                                </p>
                            )}

                            <div className="booking-actions">
                                {isCaregiver && booking.status === "Pending" && (
                                    <>
                                        <button
                                            className="btn-primary"
                                            disabled={actionLoading === booking._id}
                                            onClick={() =>
                                                handleStatusUpdate(booking._id, "Accepted")
                                            }
                                        >
                                            Accept
                                        </button>
                                        <button
                                            className="btn-danger"
                                            disabled={actionLoading === booking._id}
                                            onClick={() =>
                                                handleStatusUpdate(booking._id, "Cancelled")
                                            }
                                        >
                                            Reject
                                        </button>
                                    </>
                                )}

                                {isCaregiver && booking.status === "Accepted" && (
                                    <button
                                        className="btn-primary"
                                        disabled={actionLoading === booking._id}
                                        onClick={() =>
                                            handleStatusUpdate(booking._id, "In Progress")
                                        }
                                    >
                                        Start Service
                                    </button>
                                )}

                                {isCaregiver && booking.status === "In Progress" && (
                                    <button
                                        className="btn-primary"
                                        disabled={actionLoading === booking._id}
                                        onClick={() =>
                                            handleStatusUpdate(booking._id, "Completed")
                                        }
                                    >
                                        Mark Completed
                                    </button>
                                )}

                                {!isCaregiver && booking.status === "Pending" && (
                                    <button
                                        className="btn-danger"
                                        disabled={actionLoading === booking._id}
                                        onClick={() =>
                                            handleStatusUpdate(booking._id, "Cancelled")
                                        }
                                    >
                                        Cancel Booking
                                    </button>
                                )}

                                {!isCaregiver &&
                                    booking.status === "Completed" && (
                                    <button
                                        className="btn-secondary"
                                        onClick={() =>
                                            navigate(
                                                `/caregiver/${booking.caregiver?._id}`
                                            )
                                        }
                                    >
                                        Leave Review
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Booking;
