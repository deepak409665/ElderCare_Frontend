import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import { useAuth } from "../context/AuthContext";

function Login() {
    const navigate = useNavigate();
    const { login, isAuthenticated, user, loading: authLoading } = useAuth();
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const destination = (role) => role === "caregiver" ? "/caregiver/dashboard" : "/patient/dashboard";

    useEffect(() => {
        if (!authLoading && isAuthenticated) navigate(destination(user?.role), { replace: true });
    }, [authLoading, isAuthenticated, user, navigate]);

    const submit = async (event) => {
        event.preventDefault(); setLoading(true); setError("");
        try {
            const result = await login(form.email, form.password);
            navigate(destination(result.user?.role), { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || "Unable to log in. Please try again.");
        } finally { setLoading(false); }
    };

    return <main className="auth-page"><section className="auth-card">
        <div className="auth-brand"><Logo /><p>Care & nursing, made personal</p></div>
        <h1>Welcome back</h1><p className="auth-intro">Log in to continue to your CareWise account.</p>
        {error && <div className="error-banner" role="alert">{error}</div>}
        <form className="auth-form" onSubmit={submit}>
            <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" required /></label>
            <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete="current-password" required /></label>
            <button className="btn-primary" disabled={loading}>{loading ? "Logging in…" : "Login"}</button>
        </form>
        <p className="auth-switch">New to CareWise? <Link to="/register">Create an account</Link></p>
    </section></main>;
}
export default Login;
