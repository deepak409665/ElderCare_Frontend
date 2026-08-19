import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PatientDashboard from "./pages/PatientDashboard";
import CaregiverDashboard from "./pages/CaregiverDashboard";
import FindCare from "./pages/FindCare";
import Recommendations from "./pages/Recommendations";
import CaregiverProfile from "./pages/CaregiverProfile";
import Booking from "./pages/Booking";
import BookCare from "./pages/BookCare";
import Profile from "./pages/Profile";

import { AuthProvider } from "./context/AuthContext";

function PublicLayout({ children }) {
    return (
        <>
            <Navbar />
            <main>{children}</main>
            <Footer />
        </>
    );
}

function DashboardLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    return (
        <div className={`dashboard-page ${sidebarOpen ? "sidebar-is-open" : "sidebar-is-closed"}`}>
            <Navbar />
            <div className="dashboard-layout">
                <button className="sidebar-toggle" type="button" onClick={() => setSidebarOpen((open) => !open)} aria-label="Toggle navigation menu">☰</button>
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
                <main className="dashboard-main">
                    <div className="dashboard-content">
                        {children}
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    );
}

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public */}
                    <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Patient routes */}
                    <Route path="/patient/dashboard" element={
                        <ProtectedRoute roles={["user", "admin"]}>
                            <DashboardLayout><PatientDashboard /></DashboardLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/find-care" element={
                        <ProtectedRoute>
                            <DashboardLayout><FindCare /></DashboardLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/recommendations" element={
                        <ProtectedRoute roles={["user", "admin"]}>
                            <DashboardLayout><Recommendations /></DashboardLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/caregiver/:id" element={
                        <ProtectedRoute>
                            <DashboardLayout><CaregiverProfile /></DashboardLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/book/:caregiverId" element={
                        <ProtectedRoute roles={["user", "admin"]}>
                            <DashboardLayout><BookCare /></DashboardLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/bookings" element={
                        <ProtectedRoute>
                            <DashboardLayout><Booking /></DashboardLayout>
                        </ProtectedRoute>
                    } />
                    <Route path="/profile" element={
                        <ProtectedRoute roles={["user", "admin"]}>
                            <DashboardLayout><Profile /></DashboardLayout>
                        </ProtectedRoute>
                    } />

                    {/* Caregiver routes */}
                    <Route path="/caregiver/dashboard" element={
                        <ProtectedRoute roles={["caregiver", "admin"]}>
                            <DashboardLayout><CaregiverDashboard /></DashboardLayout>
                        </ProtectedRoute>
                    } />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
