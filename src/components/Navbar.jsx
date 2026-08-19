import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";

function Navbar() {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const dashboardPath =
        user?.role === "caregiver"
            ? "/caregiver/dashboard"
            : "/patient/dashboard";

    return (
        <header className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <Logo />
                </Link>

                <nav className="navbar-links">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        Home
                    </NavLink>

                    {isAuthenticated && (
                        <>
                            <NavLink to="/find-care" className="nav-link">
                                Find Care
                            </NavLink>
                            <NavLink to="/recommendations" className="nav-link">
                                AI Match
                            </NavLink>
                        </>
                    )}

                    <a href="/#how-it-works" className="nav-link">
                        How It Works
                    </a>
                </nav>

                <div className="navbar-actions">
                    {isAuthenticated ? (
                        <>
                            <Link to={dashboardPath} className="nav-user-name">
                                {user?.name}
                            </Link>
                            <button
                                className="btn-login"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn-login">
                                Login
                            </Link>
                            <Link to="/register" className="btn-register">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Navbar;
