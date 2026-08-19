import { Link } from "react-router-dom";

import heroImage from "../assets/hero-caregiver.png";

function Home() {
    return (
        <div className="home-page">

            {/* =================================================
                HERO SECTION
            ================================================= */}

            <section className="hero-section">

                <div className="hero-container">

                    {/* ================= HERO CONTENT ================= */}

                    <div className="hero-content">

                        <div className="hero-badge">
                            <span>✦</span>
                            Trusted Elderly Care & Nursing Platform
                        </div>


                        <h1 className="hero-title">
                            Compassionate Care
                            <br />
                            for Your{" "}
                            <span>Loved Ones</span>
                        </h1>


                        <p className="hero-description">
                            CareWise connects families with trusted
                            caregivers and nursing professionals.
                            Find the right care for your loved ones
                            with confidence and peace of mind.
                        </p>


                        {/* ================= ACTIONS ================= */}

                        <div className="hero-actions">

                            <Link
                                to="/recommendations"
                                className="hero-primary-btn"
                            >
                                Find Care Now
                                <span>→</span>
                            </Link>


                            <a
                                href="#how-it-works"
                                className="hero-secondary-btn"
                            >
                                <span>▷</span>
                                How It Works
                            </a>

                        </div>


                        {/* ================= TRUST ================= */}

                        <div className="hero-trust">

                            <div className="trust-avatars">

                                <span>👩🏻</span>
                                <span>👨🏻</span>
                                <span>👩🏽</span>
                                <span>👨🏽</span>

                            </div>


                            <div>

                                <strong>
                                    Trusted care for families
                                </strong>

                                <p>
                                    Verified caregivers • Quality support
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* ================= HERO IMAGE ================= */}

                    <div className="hero-visual">

                        <div className="hero-image-wrapper">

                            <img
                                src={heroImage}
                                alt="Caregiver providing elderly care"
                                className="hero-image"
                            />

                        </div>


                        {/* Floating Trust Card */}

                        <div className="floating-care-card">

                            <div className="floating-icon">
                                ✓
                            </div>


                            <div>

                                <strong>
                                    Safe & Trusted Care
                                </strong>

                                <span>
                                    Care when your family needs it
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =================================================
                TRUST / STATS
            ================================================= */}

            <section className="stats-section">

                <div className="stats-container">

                    {/* Trusted Care */}

                    <div className="stat-item">

                        <div className="stat-icon purple">
                            ♡
                        </div>

                        <div>

                            <strong>
                                Trusted Care
                            </strong>

                            <span>
                                For elderly families
                            </span>

                        </div>

                    </div>


                    {/* Verified Caregivers */}

                    <div className="stat-item">

                        <div className="stat-icon teal">
                            ♙
                        </div>

                        <div>

                            <strong>
                                Verified Caregivers
                            </strong>

                            <span>
                                Qualified professionals
                            </span>

                        </div>

                    </div>


                    {/* Quality Service */}

                    <div className="stat-item">

                        <div className="stat-icon yellow">
                            ★
                        </div>

                        <div>

                            <strong>
                                Quality Service
                            </strong>

                            <span>
                                Care you can rely on
                            </span>

                        </div>

                    </div>


                    {/* Secure Platform */}

                    <div className="stat-item">

                        <div className="stat-icon purple">
                            🛡
                        </div>

                        <div>

                            <strong>
                                Secure Platform
                            </strong>

                            <span>
                                Your trust matters
                            </span>

                        </div>

                    </div>

                </div>

            </section>


            {/* =================================================
                HOW IT WORKS
            ================================================= */}

            <section
                id="how-it-works"
                className="how-section"
            >

                <div className="section-heading">

                    <span className="section-badge">
                        Simple Process
                    </span>


                    <h2>
                        How <span>CareWise</span> Works
                    </h2>


                    <p>
                        Getting the right care for your loved
                        ones is simple and hassle-free.
                    </p>

                </div>


                <div className="steps-container">

                    {/* STEP 01 */}

                    <div className="step-card">

                        <div className="step-number">
                            01
                        </div>


                        <div className="step-icon">
                            ⌕
                        </div>


                        <h3>
                            Tell Us Your Needs
                        </h3>


                        <p>
                            Share your loved one's requirements,
                            preferences, location and budget.
                        </p>

                    </div>


                    <div className="step-arrow">
                        →
                    </div>


                    {/* STEP 02 */}

                    <div className="step-card">

                        <div className="step-number teal-number">
                            02
                        </div>


                        <div className="step-icon teal-icon">
                            ✦
                        </div>


                        <h3>
                            AI Analyzes & Matches
                        </h3>


                        <p>
                            CareWise AI understands the requirements
                            and identifies suitable caregivers.
                        </p>

                    </div>


                    <div className="step-arrow">
                        →
                    </div>


                    {/* STEP 03 */}

                    <div className="step-card">

                        <div className="step-number yellow-number">
                            03
                        </div>


                        <div className="step-icon yellow-icon">
                            ▣
                        </div>


                        <h3>
                            Choose & Book
                        </h3>


                        <p>
                            Explore caregiver profiles, compare
                            options and make your booking.
                        </p>

                    </div>


                    <div className="step-arrow">
                        →
                    </div>


                    {/* STEP 04 */}

                    <div className="step-card">

                        <div className="step-number">
                            04
                        </div>


                        <div className="step-icon">
                            ♡
                        </div>


                        <h3>
                            Care & Support
                        </h3>


                        <p>
                            Your loved one receives quality care
                            with comfort and peace of mind.
                        </p>

                    </div>

                </div>

            </section>


            {/* =================================================
                AI CARE MATCHING
            ================================================= */}

            <section
                id="about"
                className="ai-section"
            >

                <div className="ai-container">

                    {/* AI CONTENT */}

                    <div className="ai-content">

                        <span className="section-badge">
                            Intelligent Care Matching
                        </span>


                        <h2>
                            Care that understands
                            <span> your needs.</span>
                        </h2>


                        <p>
                            CareWise uses AI to understand the
                            requirements you describe and convert
                            them into meaningful caregiver preferences.
                            This helps families discover caregivers
                            who are better suited to their needs.
                        </p>


                        <Link
                            to="/recommendations"
                            className="ai-button"
                        >
                            Try AI Care Matching →
                        </Link>

                    </div>


                    {/* AI DEMO CARD */}

                    <div className="ai-demo">

                        <div className="ai-demo-header">

                            <div className="ai-status-dot"></div>


                            <strong>
                                CareWise AI
                            </strong>


                            <span>
                                Analyzing
                            </span>

                        </div>


                        {/* User message */}

                        <div className="ai-message">

                            My mother has diabetes and needs
                            medication assistance.

                        </div>


                        {/* AI result */}

                        <div className="ai-result">

                            <strong>
                                Requirements detected
                            </strong>


                            <div className="requirement">
                                ✓ Diabetes Care
                            </div>


                            <div className="requirement">
                                ✓ Medication Assistance
                            </div>


                            <div className="requirement">
                                ✓ Caregiver Preference
                            </div>


                            <div className="requirement">
                                ✓ Location & Budget
                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =================================================
                CTA
            ================================================= */}

            <section
                id="contact"
                className="cta-section"
            >

                <div className="cta-content">

                    <span>
                        CAREWISE
                    </span>


                    <h2>
                        Find the care your loved
                        ones deserve.
                    </h2>


                    <p>
                        Start your journey toward trusted
                        elderly care today.
                    </p>


                    <Link
                        to="/register"
                        className="cta-button"
                    >
                        Get Started →
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default Home;