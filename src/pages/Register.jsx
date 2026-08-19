import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import { useAuth } from "../context/AuthContext";

function Register() {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [form, setForm] = useState({ name: "", email: "", password: "", role: "patient" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const update = (field, value) => setForm({ ...form, [field]: value });
    const submit = async (event) => {
        event.preventDefault(); setLoading(true); setError("");
        try {
            const result = await register(form.name, form.email, form.password, form.role);
            navigate(result.user?.role === "caregiver" ? "/caregiver/dashboard" : "/patient/dashboard", { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || "Unable to create your account. Please try again.");
        } finally { setLoading(false); }
    };
    return <main className="auth-page"><section className="auth-card">
        <div className="auth-brand"><Logo /><p>Care & nursing, made personal</p></div>
        <h1>Create your account</h1><p className="auth-intro">Join CareWise to arrange trusted care for a loved one.</p>
        {error && <div className="error-banner" role="alert">{error}</div>}
        <form className="auth-form" onSubmit={submit}>
            <label>Full name<input value={form.name} onChange={(e) => update("name", e.target.value)} autoComplete="name" required /></label>
            <label>Email<input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} autoComplete="email" required /></label>
            <label>Password<input type="password" value={form.password} onChange={(e) => update("password", e.target.value)} minLength="6" autoComplete="new-password" required /></label>
            <label>I am registering as<select value={form.role} onChange={(e) => update("role", e.target.value)}><option value="patient">Patient / family member</option><option value="caregiver">Caregiver</option></select></label>
            <button className="btn-primary" disabled={loading}>{loading ? "Creating account…" : "Create account"}</button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p>
    </section></main>;
}
export default Register;
