// SignupPage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import NavBar from "../components/NavBar.jsx";

const SignupPage = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("student"); // default role
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:5001/api/auth/signup",
                { name, email, password, role },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            console.log("Signup successful:", response.data);

            toast.success("Signup successful! Redirecting to login...");
            setTimeout(() => navigate("/"), 1500);
        } catch (err) {
            console.error("Signup failed:", err);
            const message =
                err.response?.data?.message ||
                "Signup failed. Please check your details.";
            toast.error(message);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-base-200">
            <div className="flex-1 flex items-start justify-center pt-12">
                <div className="card w-full max-w-md shadow-xl bg-base-100 p-6">
                    <h2 className="text-2xl font-bold text-center mb-2">Sign Up</h2>
                    <p className="text-center text-sm text-gray-500 mb-6">
                        Create your account to request or manage equipment
                    </p>

                    <form onSubmit={handleSignup} className="space-y-4">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Full Name</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="input input-bordered w-full"
                                required
                            />
                        </div>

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

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Role</span>
                            </label>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="select select-bordered w-full"
                            >
                                <option value="student">Student</option>
                                <option value="staff">Staff</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>

                        <button type="submit" className="btn btn-primary w-full">
                            Sign Up
                        </button>
                    </form>

                    <p className="text-center text-sm mt-4">
                        Already have an account?{" "}
                        <Link
                            to="/"
                            className="text-primary font-semibold link link-hover"
                        >
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
