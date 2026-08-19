import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { recommendationAPI, aiAPI } from "../services/api";
import CaregiverCard from "../components/CaregiverCard";
import Loading from "../components/Loading";

function Recommendations() {
    const navigate = useNavigate();

    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [explanation, setExplanation] = useState("");
    const [careRequirements, setCareRequirements] = useState("");
    const [analyzing, setAnalyzing] = useState(false);
    const [requirements, setRequirements] = useState(null);

    const fetchRecommendations = async (params = {}) => {
        setLoading(true);
        setError("");

        try {
            const response = await recommendationAPI.getRecommendations({
                limit: 10,
                ...params
            });

            setRecommendations(response.data.recommendations || []);
            setRequirements(response.data.requirements || null);

        } catch (err) {
            const msg = err.response?.data?.message;

            if (err.response?.status === 404) {
                setError(
                    "Please complete your patient profile first to get personalized recommendations."
                );
            } else {
                setError(msg || "Failed to load recommendations.");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchRecommendations();
    }, []);

    const handleAnalyzeAndRecommend = async () => {
        if (!careRequirements.trim()) return;

        setAnalyzing(true);
        setError("");

        try {
            const aiResponse = await aiAPI.recommendWithAI({
                problem: careRequirements,
                limit: 10
            });

            setRecommendations(aiResponse.data.recommendations || []);
            setRequirements(aiResponse.data.requirements || null);
            setExplanation(aiResponse.data.explanation || "");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to analyze requirements."
            );
        } finally {
            setAnalyzing(false);
        }
    };

    const handleBook = (caregiverId) => {
        navigate(`/book/${caregiverId}`);
    };

    if (loading) {
        return <Loading message="Finding the best caregivers for you..." />;
    }

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">
                    AI Caregiver Recommendations
                </h1>
                <p className="page-subtitle">
                    Caregivers ranked by compatibility with your care needs.
                </p>
            </div>

            {/* AI Requirement Input */}
            <div className="dashboard-card ai-input-card">
                <h2>Describe Your Care Needs</h2>
                <p>
                    Tell us about the care required and we'll find the best matches.
                </p>

                <textarea
                    className="care-requirements-input"
                    placeholder="e.g. My mother has diabetes and needs medication assistance from a qualified nurse..."
                    value={careRequirements}
                    onChange={(e) => setCareRequirements(e.target.value)}
                    rows={3}
                />

                <button
                    className="btn-primary"
                    onClick={handleAnalyzeAndRecommend}
                    disabled={analyzing || !careRequirements.trim()}
                >
                    {analyzing ? "Analyzing..." : "Get AI Recommendations"}
                </button>
            </div>

            {explanation && (
                <div className="ai-explanation-card">
                    <strong>AI Summary:</strong>
                    <p>{explanation}</p>
                </div>
            )}

            {requirements && (
                <div className="requirements-summary">
                    <strong>Detected Requirements:</strong>
                    {requirements.requiredSkills?.length > 0 && (
                        <div className="caregiver-tags">
                            {requirements.requiredSkills.map((s) => (
                                <span key={s} className="caregiver-tag">{s}</span>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {error && (
                <div className="error-banner">
                    <p>{error.includes("profile")
                        ? error
                        : "Unable to load recommendations right now. Please try again."}</p>
                    {error.includes("profile") && (
                        <button
                            className="btn-primary"
                            style={{ marginTop: "12px" }}
                            onClick={() => navigate("/profile")}
                        >
                            Complete Profile
                        </button>
                    )}
                    {!error.includes("profile") && (
                        <button
                            className="btn-primary"
                            style={{ marginTop: "12px" }}
                            onClick={() => fetchRecommendations()}
                        >
                            Retry
                        </button>
                    )}
                </div>
            )}

            {!error && recommendations.length === 0 && (
                <div className="empty-state">
                    <div className="empty-icon">⌕</div>
                    <h3>No caregivers found</h3>
                    <p>
                        Try updating your care requirements to get better matches.
                    </p>
                    <button
                        className="btn-primary"
                        onClick={() => fetchRecommendations()}
                    >
                        Try Again
                    </button>
                </div>
            )}

            {recommendations.length > 0 && (
                <>
                    <h2 className="section-subtitle">
                        {recommendations.length} caregiver{recommendations.length !== 1 ? "s" : ""} recommended for you
                    </h2>

                    <div className="caregiver-grid">
                        {recommendations.map((rec) => (
                            <CaregiverCard
                                key={rec.caregiver.id || rec.caregiver._id}
                                caregiver={rec.caregiver}
                                matchScore={rec.matchScore}
                                reasons={rec.reasons}
                                showMatch
                                onBook={handleBook}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default Recommendations;
