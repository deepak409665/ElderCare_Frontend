function StatCard({
    title,
    value,
    subtitle,
    icon,
    variant = "purple"
}) {
    return (
        <div className={`stat-card ${variant}`}>

            <div className="stat-card-top">

                <div className="stat-icon">
                    {icon}
                </div>

                <span className="stat-title">
                    {title}
                </span>

            </div>

            <h2>
                {value}
            </h2>

            {subtitle && (
                <p>
                    {subtitle}
                </p>
            )}

        </div>
    );
}

export default StatCard;