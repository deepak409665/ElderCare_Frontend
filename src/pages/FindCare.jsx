import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { caregiverAPI, serviceAPI } from "../services/api";
import CaregiverCard from "../components/CaregiverCard";
import Loading from "../components/Loading";

function FindCare() {
    const navigate = useNavigate();

    const [caregivers, setCaregivers] = useState([]);
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [filterService, setFilterService] = useState("");
    const [filterQualification, setFilterQualification] = useState("");
    const [filterArea, setFilterArea] = useState("");
    const [sortBy, setSortBy] = useState("rating");

    useEffect(() => {
        const load = async () => {
            try {
                const [cgRes, svcRes] = await Promise.all([
                    caregiverAPI.getAll(),
                    serviceAPI.getAll()
                ]);
                setCaregivers(cgRes.data.caregivers || []);
                setServices(svcRes.data.services || []);
            } catch (err) {
                setError(err.response?.data?.message || "Failed to load caregivers.");
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const qualifications = [
        ...new Set(caregivers.map((c) => c.qualification).filter(Boolean))
    ];

    const areas = [
        ...new Set(caregivers.map((c) => c.serviceArea).filter(Boolean))
    ];

    let filtered = caregivers.filter((cg) => {
        if (cg.verificationStatus !== "Verified") return false;

        const name = (cg.fullName || "").toLowerCase();
        const specs = (cg.specialization || []).join(" ").toLowerCase();
        const qual = (cg.qualification || "").toLowerCase();
        const q = search.toLowerCase();

        if (q && !name.includes(q) && !specs.includes(q) && !qual.includes(q)) {
            return false;
        }
        if (filterQualification && cg.qualification !== filterQualification) {
            return false;
        }
        if (filterArea && cg.serviceArea !== filterArea) {
            return false;
        }
        if (filterService) {
            const svc = services.find((s) => s._id === filterService);
            if (svc) {
                const svcName = svc.serviceName.toLowerCase();
                const match = (cg.specialization || []).some(
                    (s) => s.toLowerCase().includes(svcName) ||
                        svcName.includes(s.toLowerCase())
                ) || qual.includes(svc.qualification?.toLowerCase() || "");
                if (!match) return false;
            }
        }
        return true;
    });

    filtered.sort((a, b) => {
        if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
        if (sortBy === "experience") return (b.experience || 0) - (a.experience || 0);
        if (sortBy === "price") return (a.pricePerDay || 0) - (b.pricePerDay || 0);
        return 0;
    });

    const handleBook = (caregiverId) => {
        navigate(`/book/${caregiverId}`);
    };

    if (loading) return <Loading message="Loading caregivers..." />;

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">Find Care</h1>
                <p className="page-subtitle">
                    Browse verified caregivers and find the right match.
                </p>
            </div>

            {/* Filters */}
            <div className="filter-bar">
                <input
                    type="text"
                    placeholder="Search by name, skill, qualification..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="filter-input"
                />

                <select
                    value={filterService}
                    onChange={(e) => setFilterService(e.target.value)}
                    className="filter-select"
                >
                    <option value="">All Services</option>
                    {services.map((s) => (
                        <option key={s._id} value={s._id}>
                            {s.serviceName}
                        </option>
                    ))}
                </select>

                <select
                    value={filterQualification}
                    onChange={(e) => setFilterQualification(e.target.value)}
                    className="filter-select"
                >
                    <option value="">All Qualifications</option>
                    {qualifications.map((q) => (
                        <option key={q} value={q}>{q}</option>
                    ))}
                </select>

                <select
                    value={filterArea}
                    onChange={(e) => setFilterArea(e.target.value)}
                    className="filter-select"
                >
                    <option value="">All Areas</option>
                    {areas.map((a) => (
                        <option key={a} value={a}>{a}</option>
                    ))}
                </select>

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="filter-select"
                >
                    <option value="rating">Sort by Rating</option>
                    <option value="experience">Sort by Experience</option>
                    <option value="price">Sort by Price</option>
                </select>
            </div>

            {error && <div className="error-banner">{error}</div>}

            {filtered.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">⌕</div>
                    <h3>No caregivers found</h3>
                    <p>Try adjusting your search or filters.</p>
                </div>
            ) : (
                <div className="caregiver-grid">
                    {filtered.map((cg) => (
                        <CaregiverCard
                            key={cg._id}
                            caregiver={cg}
                            onBook={handleBook}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default FindCare;
