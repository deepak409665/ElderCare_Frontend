import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

// Attach JWT to every request automatically
API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle expired/invalid tokens globally
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            if (!window.location.pathname.includes("/login")) {
                window.location.href = "/login";
            }
        }
        return Promise.reject(error);
    }
);

// ── Auth ──
export const authAPI = {
    login: (email, password) =>
        API.post("/auth/login", { email, password }),
    register: (data) =>
        API.post("/auth/register", data),
    getProfile: () =>
        API.get("/auth/profile")
};

// ── Patient ──
export const patientAPI = {
    getProfile: () => API.get("/patient"),
    createProfile: (data) => API.post("/patient", data),
    updateProfile: (data) => API.put("/patient", data)
};

// ── Caregivers ──
export const caregiverAPI = {
    getAll: () => API.get("/caregivers"),
    getById: (id) => API.get(`/caregivers/${id}`),
    getMyProfile: () => API.get("/caregivers/me/profile"),
    createProfile: (data) => API.post("/caregivers", data),
    updateMyProfile: (data) => API.put("/caregivers/me/profile", data)
};

// ── Services ──
export const serviceAPI = {
    getAll: () => API.get("/services"),
    getById: (id) => API.get(`/services/${id}`)
};

// ── Recommendations ──
export const recommendationAPI = {
    getRecommendations: (params = {}) =>
        API.get("/recommendations", { params }),
    getManualRecommendations: (data) =>
        API.post("/recommendations/caregivers", data)
};

// ── AI ──
export const aiAPI = {
    analyzeRequirements: (problem) =>
        API.post("/ai/analyze", { problem }),
    recommendWithAI: (data) =>
        API.post("/ai/recommend", data)
};

// ── Bookings ──
export const bookingAPI = {
    create: (data) => API.post("/bookings", data),
    getMyBookings: () => API.get("/bookings/my"),
    getAll: () => API.get("/bookings"),
    getById: (id) => API.get(`/bookings/${id}`),
    updateStatus: (id, status) =>
        API.patch(`/bookings/${id}/status`, { status })
};

// ── Reviews ──
export const reviewAPI = {
    getAll: () => API.get("/reviews"),
    create: (data) => API.post("/reviews", data)
};

// ── Care Notes ──
export const careNoteAPI = {
    getAll: () => API.get("/care-notes"),
    create: (data) => API.post("/care-notes", data)
};

export default API;
