import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, roles }) {
    const { isAuthenticated, loading, user } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner" />
                <p>Loading...</p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    if (roles && !roles.includes(user?.role)) {
        const redirect =
            user?.role === "caregiver"
                ? "/caregiver/dashboard"
                : "/patient/dashboard";
        return <Navigate to={redirect} replace />;
    }

    return children;
}

export default ProtectedRoute;
