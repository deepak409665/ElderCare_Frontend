import Logo from "./Logo";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                {/* Brand */}
                <div className="footer-brand">

                    <Logo variant="footer" />

                    <p>
                        Personal elderly care and nursing support
                        connecting families with trusted caregivers.
                    </p>

                </div>


                {/* Platform */}
                <div className="footer-section">

                    <h3>Platform</h3>

                    <Link to="/find-care">
                        Find Care
                    </Link>

                    <Link to="/recommendations">
                        AI Match
                    </Link>

                    <Link to="/bookings">
                        Bookings
                    </Link>

                    <Link to="/find-care">
                        Caregivers
                    </Link>

                </div>


                {/* Support */}
                <div className="footer-section">

                    <h3>Support</h3>

                    <p>Contact your care coordinator for help with your account or a booking.</p>

                </div>

            </div>


            {/* Bottom */}

            <div className="footer-bottom">

                <p>
                    © 2026 CareWise. All rights reserved.
                </p>

                <p>
                    Elderly Care & Nursing Platform
                </p>

            </div>

        </footer>
    );
}

export default Footer;
