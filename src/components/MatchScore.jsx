function MatchScore({ score, size = "medium" }) {
    const value = Math.round(score || 0);

    let colorClass = "match-low";
    if (value >= 80) colorClass = "match-high";
    else if (value >= 60) colorClass = "match-medium";

    return (
        <div className={`match-score match-score-${size} ${colorClass}`}>
            <div className="match-score-ring">
                <svg viewBox="0 0 36 36">
                    <path
                        className="match-score-bg"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                        className="match-score-fill"
                        strokeDasharray={`${value}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                </svg>
                <span className="match-score-value">{value}%</span>
            </div>
            <span className="match-score-label">Match Score</span>
        </div>
    );
}

export default MatchScore;
