import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";

function Sidebar({ isOpen, setIsOpen }) {
    const { user } = useAuth();
    const isCaregiver = user?.role === "caregiver";

    const closeOnMobile = () => {
        if (window.innerWidth <= 768 && setIsOpen) {
            setIsOpen(false);
        }
    };

    const dashboardPath = isCaregiver
        ? "/caregiver/dashboard"
        : "/patient/dashboard";

    return (
        <>
            {isOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside
                className={`sidebar ${isOpen ? "sidebar-open" : "sidebar-collapsed"}`}
            >
                <div className="sidebar-header">
                    <div className="sidebar-brand">
                        <Logo className="sidebar-logo" />
                    </div>
                </div>

                <nav className="sidebar-nav">
                    <div className="sidebar-section-title">MAIN</div>

                    <NavLink to={dashboardPath} onClick={closeOnMobile}>
                        <span className="sidebar-icon">⌂</span>
                        <span className="sidebar-label">Dashboard</span>
                    </NavLink>

                    {!isCaregiver && (
                        <>
                            <NavLink to="/find-care" onClick={closeOnMobile}>
                                <span className="sidebar-icon">⌕</span>
                                <span className="sidebar-label">Find Care</span>
                            </NavLink>

                            <NavLink to="/recommendations" onClick={closeOnMobile}>
                                <span className="sidebar-icon">✦</span>
                                <span className="sidebar-label">AI Match</span>
                            </NavLink>
                        </>
                    )}

                    <NavLink to="/bookings" onClick={closeOnMobile}>
                        <span className="sidebar-icon">▣</span>
                        <span className="sidebar-label">Bookings</span>
                    </NavLink>

                    <div className="sidebar-section-title account-title">
                        ACCOUNT
                    </div>

                    {!isCaregiver && (
                        <NavLink to="/profile" onClick={closeOnMobile}>
                            <span className="sidebar-icon">○</span>
                            <span className="sidebar-label">Profile</span>
                        </NavLink>
                    )}
                </nav>

                <div className="sidebar-help">
                    <div className="help-icon">?</div>
                    <div className="sidebar-help-content">
                        <strong>Need help?</strong>
                        <p>We're here for you.</p>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
