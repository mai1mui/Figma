// src/router.jsx
import React from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

// ===== Layout & Context =====
// import { AuthProvider } from "./contexts/AuthContext";
// import ProtectedRoute from "./components/ProtectedRoute";
// import RequireAuth from "./components/RequireAuth";

// ===== Public Pages =====
import HomePage from "./pages/Home/HomePage";
// import AboutIndex from "./pages/AboutIndex";
// import BlogIndex from "./pages/BlogIndex";
// import ContactIndex from "./pages/ContactIndex";
import Login from "./pages/Auth/LoginPage";
import Register from "./pages/Auth/RegisterPage";
import ForgotPassword from "./pages/Auth/ForgotPasword";
// import AuthCallback from "./pages/AuthCallback";
// import Updating from "./pages/Updating";

// ===== User/Admin Pages =====
import AdminDashboard from "./pages/DashboardPage/DashboardPageAdmin";
import UserDashboard from "./pages/DashboardPage/DashboardPageUser";

// ===== Checkout Pages (optional) =====
import Checkout from "./pages/Auth/Checkout";

// ======================================================
// ================ MAIN ROUTER COMPONENT ================
// ======================================================
export default function AppRouter() {
    return (
        <Router>
            <AuthProvider>
                <Routes>
                    {/* ---------- Public Routes ---------- */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutIndex />} />
                    {/* <Route path="/blog" element={<BlogIndex />} /> */}
                    {/* <Route path="/contact" element={<ContactIndex />} /> */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route
                        path="/forgot-password"
                        element={<ForgotPassword />}
                    />
                    <Route path="/auth/callback" element={<AuthCallback />} />
                    <Route path="/updating" element={<Updating />} />

                    {/* ---------- Checkout Routes ---------- */}
                    <Route
                        path="/checkout"
                        element={
                            <RequireAuth>
                                <Checkout />
                            </RequireAuth>
                        }
                    />
                    <Route
                        path="/checkout/success"
                        element={
                            <RequireAuth>
                                <OrderSuccess />
                            </RequireAuth>
                        }
                    />

                    {/* ---------- Admin Routes ---------- */}
                    <Route
                        path="/admin/*"
                        element={
                            <ProtectedRoute role="admin">
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* ---------- User Routes ---------- */}
                    <Route
                        path="/user/*"
                        element={
                            <ProtectedRoute role="user">
                                <UserDashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* ---------- Catch-all Redirect ---------- */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </AuthProvider>
        </Router>
    );
}
