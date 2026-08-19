import { Link } from "react-router-dom";
import MatchScore from "./MatchScore";
import CaregiverAvatar from "./CaregiverAvatar";

function CaregiverCard({
    caregiver,
    matchScore,
    reasons = [],
    showMatch = false,
    onBook
}) {
    const id = caregiver?.id || caregiver?._id;
    const name = caregiver?.fullName || caregiver?.name || "Caregiver";
    const specs = caregiver?.specialization || [];
    const isVerified = caregiver?.verificationStatus === "Verified";

    return (
        <div className="caregiver-card">
            <div className="caregiver-card-header">
                <CaregiverAvatar caregiver={caregiver} name={name} />

                <div className="caregiver-card-info">
                    <h3>{name}</h3>
                    <p className="caregiver-qualification">
                        {caregiver?.qualification}
                    </p>

                    {isVerified && (
                        <span className="verified-badge">
                            ✓ Verified
                        </span>
                    )}
                </div>

                {showMatch && matchScore != null && (
                    <MatchScore score={matchScore} size="small" />
                )}
            </div>

            <div className="caregiver-card-details">
                <div className="caregiver-detail">
                    <span>Experience</span>
                    <strong>{caregiver?.experience ?? 0} yrs</strong>
                </div>

                <div className="caregiver-detail">
                    <span>Rating</span>
                    <strong>
                        {caregiver?.rating > 0
                            ? `${caregiver.rating}/5 ★`
                            : "No ratings yet"}
                    </strong>
                </div>

                <div className="caregiver-detail">
                    <span>Price</span>
                    <strong>₹{caregiver?.pricePerDay}/day</strong>
                </div>

                <div className="caregiver-detail">
                    <span>Area</span>
                    <strong>{caregiver?.serviceArea || "—"}</strong>
                </div>
            </div>

            {specs.length > 0 && (
                <div className="caregiver-tags">
                    {specs.slice(0, 4).map((spec) => (
                        <span key={spec} className="caregiver-tag">
                            {spec}
                        </span>
                    ))}
                </div>
            )}

            {caregiver?.bio && (
                <p className="caregiver-bio">{caregiver.bio}</p>
            )}

            <div className="caregiver-availability">
                <span
                    className={
                        caregiver?.availability
                            ? "status-available"
                            : "status-unavailable"
                    }
                >
                    {caregiver?.availability
                        ? "● Available"
                        : "● Unavailable"}
                </span>
            </div>

            {reasons.length > 0 && (
                <div className="caregiver-reasons">
                    <strong>Why recommended:</strong>
                    <ul>
                        {reasons.map((reason) => (
                            <li key={reason}>✓ {reason}</li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="caregiver-card-actions">
                <Link
                    to={`/caregiver/${id}`}
                    className="btn-secondary"
                >
                    View Profile
                </Link>

                <button
                    className="btn-primary"
                    onClick={() => onBook ? onBook(id) : null}
                    disabled={!caregiver?.availability}
                >
                    Book Care
                </button>
            </div>
        </div>
    );
}

export default CaregiverCard;
