const StatsCard = ({ title, value, icon, color, bgColor }) => {
    return (
        <div className="col-md-6 col-lg-3 mb-4">
            <div className="card stats-card shadow-sm h-100">
                <div className="card-body d-flex align-items-center">
                    <div className={`stats-icon ${bgColor} me-3`}>
                        <i className={`bi ${icon} ${color}`}></i>
                    </div>
                    <div>
                        <h6 className="text-muted mb-1 small">{title}</h6>
                        <h3 className="mb-0 fw-bold">{value}</h3>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatsCard;
