// LoginPage.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../utils/api.js";
import { validateEmail } from "../utils/validation.js";

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};
        
        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!validateEmail(email)) {
            newErrors.email = "Please enter a valid email address";
        }
        
        if (!password) {
            newErrors.password = "Password is required";
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        try {
            setLoading(true);
            const response = await api.post("/auth/login", { email, password });

            // Save token in localStorage
            if (response.success && response.data) {
                localStorage.setItem("authToken", response.data.token);
                localStorage.setItem("userRole", response.data.role);
                localStorage.setItem("userId", response.data.userId);
                toast.success(response.message || "Login successful! Redirecting...");
                setTimeout(() => navigate("/dashboard"), 1500);
            }
        } catch (err) {
            // Error is handled by API interceptor
            console.error("Login failed:", err);
        } finally {
            setLoading(false);
        }
    };

    // Redirect if already logged in
    useEffect(() => {
        const token = localStorage.getItem("authToken");
        if (token) {
            navigate("/dashboard");
        }
    }, [navigate]);

    return (
        <div className="min-h-screen flex items-start justify-center bg-base-200 pt-20">
            <div className="card w-full max-w-md shadow-xl bg-base-100 p-6">
                <h2 className="text-2xl font-bold text-center mb-2">Welcome Back!</h2>
                <p className="text-center text-sm text-gray-500 mb-6">
                    Log in to request or return school equipment efficiently
                </p>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Email</span>
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (errors.email) setErrors({ ...errors, email: "" });
                            }}
                            className={`input input-bordered w-full ${errors.email ? "input-error" : ""}`}
                            required
                        />
                        {errors.email && (
                            <label className="label">
                                <span className="label-text-alt text-error">{errors.email}</span>
                            </label>
                        )}
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Password</span>
                        </label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (errors.password) setErrors({ ...errors, password: "" });
                            }}
                            className={`input input-bordered w-full ${errors.password ? "input-error" : ""}`}
                            required
                        />
                        {errors.password && (
                            <label className="label">
                                <span className="label-text-alt text-error">{errors.password}</span>
                            </label>
                        )}
                    </div>

                    <button 
                        type="submit" 
                        className={`btn btn-primary w-full ${loading ? "loading" : ""}`}
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="text-center text-sm mt-4">
                    Don't have an account?{" "}
                    <Link
                        to="/signup"
                        className="text-primary font-semibold link link-hover"
                    >
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
