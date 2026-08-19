import { useState, useEffect } from "react";
import { serviceAPI, patientAPI } from "../services/api";
import Loading from "../components/Loading";

function Profile() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isNew, setIsNew] = useState(false);
    const [services, setServices] = useState([]);

    const [form, setForm] = useState({
        fullName: "",
        age: "",
        gender: "Male",
        bloodGroup: "",
        medicalHistory: "",
        allergies: "",
        currentMedication: "",
        emergencyContact: "",
        address: "",
        careRequirements: "",
        preferredGender: "",
        requiredSkills: "",
        requiredService: "",
        requiredQualification: "",
        maxDistance: "50",
        maxPricePerDay: "",
        latitude: "",
        longitude: ""
    });

    useEffect(() => {
        const load = async () => {
            try {
                const [patRes, svcRes] = await Promise.all([
                    patientAPI.getProfile(),
                    serviceAPI.getAll()
                ]);

                const p = patRes.data.patient;
                setServices(svcRes.data.services || []);
                setForm({
                    fullName: p.fullName || "",
                    age: p.age || "",
                    gender: p.gender || "Male",
                    bloodGroup: p.bloodGroup || "",
                    medicalHistory: p.medicalHistory || "",
                    allergies: p.allergies || "",
                    currentMedication: p.currentMedication || "",
                    emergencyContact: p.emergencyContact || "",
                    address: p.address || "",
                    careRequirements: p.careRequirements || "",
                    preferredGender: p.preferences?.preferredGender || "",
                    requiredSkills: (p.preferences?.requiredSkills || []).join(", "),
                    requiredService: p.preferences?.requiredService?._id ||
                        p.preferences?.requiredService || "",
                    requiredQualification: p.preferences?.requiredQualification || "",
                    maxDistance: p.preferences?.maxDistance?.toString() || "50",
                    maxPricePerDay: p.preferences?.maxPricePerDay?.toString() || "",
                    latitude: p.location?.latitude?.toString() || "",
                    longitude: p.location?.longitude?.toString() || ""
                });
            } catch (err) {
                if (err.response?.status === 404) {
                    setIsNew(true);
                    const svcRes = await serviceAPI.getAll();
                    setServices(svcRes.data.services || []);
                } else {
                    setError(err.response?.data?.message || "Failed to load profile.");
                }
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setSuccess("");
    };

    const buildPayload = () => ({
        fullName: form.fullName,
        age: Number(form.age),
        gender: form.gender,
        bloodGroup: form.bloodGroup,
        medicalHistory: form.medicalHistory,
        allergies: form.allergies,
        currentMedication: form.currentMedication,
        emergencyContact: form.emergencyContact,
        address: form.address,
        careRequirements: form.careRequirements,
        preferences: {
            preferredGender: form.preferredGender || null,
            requiredSkills: form.requiredSkills
                ? form.requiredSkills.split(",").map((s) => s.trim()).filter(Boolean)
                : [],
            requiredService: form.requiredService || null,
            requiredQualification: form.requiredQualification || null,
            maxDistance: form.maxDistance ? Number(form.maxDistance) : 50,
            maxPricePerDay: form.maxPricePerDay ? Number(form.maxPricePerDay) : null
        },
        location: {
            latitude: form.latitude ? Number(form.latitude) : undefined,
            longitude: form.longitude ? Number(form.longitude) : undefined
        }
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");
        setSuccess("");

        try {
            const payload = buildPayload();

            if (isNew) {
                await patientAPI.createProfile(payload);
                setIsNew(false);
            } else {
                await patientAPI.updateProfile(payload);
            }

            setSuccess("Profile saved successfully!");

        } catch (err) {
            setError(err.response?.data?.message || "Failed to save profile.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <Loading message="Loading profile..." />;

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">
                    {isNew ? "Create Patient Profile" : "My Profile"}
                </h1>
                <p className="page-subtitle">
                    {isNew
                        ? "Set up your profile to get personalized caregiver recommendations."
                        : "Update your information and care preferences."}
                </p>
            </div>

            {error && <div className="error-banner">{error}</div>}
            {success && <div className="success-banner">{success}</div>}

            <form className="profile-form dashboard-card" onSubmit={handleSubmit}>
                <h2>Personal Information</h2>

                <div className="form-row">
                    <div className="form-group">
                        <label>Full Name</label>
                        <input name="fullName" value={form.fullName} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Age</label>
                        <input name="age" type="number" value={form.age} onChange={handleChange} required />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Gender</label>
                        <select name="gender" value={form.gender} onChange={handleChange}>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Blood Group</label>
                        <input name="bloodGroup" value={form.bloodGroup} onChange={handleChange} />
                    </div>
                </div>

                <div className="form-group">
                    <label>Address</label>
                    <input name="address" value={form.address} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label>Emergency Contact</label>
                    <input name="emergencyContact" value={form.emergencyContact} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label>Medical History</label>
                    <textarea name="medicalHistory" value={form.medicalHistory} onChange={handleChange} rows={2} />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Allergies</label>
                        <input name="allergies" value={form.allergies} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Current Medication</label>
                        <input name="currentMedication" value={form.currentMedication} onChange={handleChange} />
                    </div>
                </div>

                <h2 style={{ marginTop: "24px" }}>Care Preferences</h2>

                <div className="form-group">
                    <label>Care Requirements</label>
                    <textarea
                        name="careRequirements"
                        value={form.careRequirements}
                        onChange={handleChange}
                        placeholder="Describe the care needed..."
                        rows={3}
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Required Service</label>
                        <select name="requiredService" value={form.requiredService} onChange={handleChange}>
                            <option value="">Any Service</option>
                            {services.map((s) => (
                                <option key={s._id} value={s._id}>{s.serviceName}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Required Qualification</label>
                        <input name="requiredQualification" value={form.requiredQualification} onChange={handleChange} />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Preferred Caregiver Gender</label>
                        <select name="preferredGender" value={form.preferredGender} onChange={handleChange}>
                            <option value="">No Preference</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Required Skills (comma-separated)</label>
                        <input name="requiredSkills" value={form.requiredSkills} onChange={handleChange} />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Max Distance (km)</label>
                        <input name="maxDistance" type="number" value={form.maxDistance} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Max Budget (₹/day)</label>
                        <input name="maxPricePerDay" type="number" value={form.maxPricePerDay} onChange={handleChange} />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Latitude (optional)</label>
                        <input name="latitude" type="number" step="any" value={form.latitude} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Longitude (optional)</label>
                        <input name="longitude" type="number" step="any" value={form.longitude} onChange={handleChange} />
                    </div>
                </div>

                <button type="submit" className="btn-primary" disabled={saving}>
                    {saving ? "Saving..." : isNew ? "Create Profile" : "Save Changes"}
                </button>
            </form>
        </div>
    );
}

export default Profile;
