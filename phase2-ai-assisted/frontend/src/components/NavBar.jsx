import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserIcon, LogOut, Home, Package, FileText } from "lucide-react";
import api from "../utils/api.js";
import toast from "react-hot-toast";

const NavBar = () => {
    const userRole = localStorage.getItem("userRole");
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            const token = localStorage.getItem("authToken");
            if (token) {
                await api.post("/auth/logout", { token });
            }
        } catch (err) {
            console.error("Logout error:", err);
        } finally {
            localStorage.removeItem("authToken");
            localStorage.removeItem("userRole");
            localStorage.removeItem("userId");
            toast.success("Logged out successfully");
            navigate("/");
        }
    };

    return (
        <header className="bg-primary border-b border-base-content/10 shadow-md">
            <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
                <Link to="/" className="text-2xl font-bold text-white hover:text-base-200 transition-colors">
                    School Equipment Lending Portal
                </Link>

                <div className="flex items-center gap-4">
                    {userRole ? (
                        <>
                            <div className="flex items-center gap-3">
                                <Link
                                    to="/dashboard"
                                    className="btn btn-ghost btn-sm text-white hover:bg-white hover:text-primary transition-colors"
                                >
                                    <Package className="h-4 w-4 mr-1" />
                                    Equipment
                                </Link>
                                <Link
                                    to="/borrow-requests"
                                    className="btn btn-ghost btn-sm text-white hover:bg-white hover:text-primary transition-colors"
                                >
                                    <FileText className="h-4 w-4 mr-1" />
                                    {userRole === "student" ? "My Requests" : "Requests"}
                                </Link>
                                <div className="flex items-center gap-2 bg-white text-primary px-3 py-1 rounded-full shadow-sm">
                                    <UserIcon className="h-5 w-5 text-primary" />
                                    <span className="font-medium text-sm">{userRole.toUpperCase()}</span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="btn btn-ghost btn-sm text-white hover:bg-white hover:text-primary transition-colors"
                                >
                                    <LogOut className="h-4 w-4 mr-1" />
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex gap-2">
                            <Link
                                to="/"
                                className="btn btn-ghost btn-sm text-white hover:bg-white hover:text-primary transition-colors"
                            >
                                <Home className="h-4 w-4 mr-1" />
                                Home
                            </Link>
                            <Link
                                to="/login"
                                className="btn btn-ghost btn-sm text-white hover:bg-white hover:text-primary transition-colors"
                            >
                                Login
                            </Link>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default NavBar;
