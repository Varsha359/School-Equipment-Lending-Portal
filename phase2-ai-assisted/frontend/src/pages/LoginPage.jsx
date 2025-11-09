// LoginPage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import NavBar from "../components/NavBar.jsx";

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:5001/api/auth/login",
                { email, password },
                { headers: { "Content-Type": "application/json" } }
            );

            // Save token in localStorage
            const token = response.data.token;
            localStorage.setItem("authToken", token);
            localStorage.setItem("userRole", response.data.role);
            toast.success("Login successful! Redirecting...");
            setTimeout(() => navigate("/dashboard"), 1500);
        } catch (err) {
            console.error("Login failed:", err);
            toast.error("Invalid email or password. Please try again.");
        }
    };

    return (
        <div className="min-h-screen flex items-start justify-center bg-base-200 pt-20">
            <div className="card w-full max-w-md shadow-xl bg-base-100 p-6">
                <h2 className="text-2xl font-bold text-center mb-2">Welcome!</h2>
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
                            onChange={(e) => setEmail(e.target.value)}
                            className="input input-bordered w-full"
                            required
                        />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Password</span>
                        </label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="input input-bordered w-full"
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary w-full">
                        Login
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
