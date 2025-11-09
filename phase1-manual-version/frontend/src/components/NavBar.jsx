import React from "react";
import { UserIcon } from "lucide-react";

const Navbar = () => {
    const userRole = localStorage.getItem("userRole"); // "student", "staff", "admin"

    return (
        <header className="bg-primary border-b border-base-content/10 shadow-md">
            <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3">
                <h1 className="text-2xl font-bold text-white">School Equipment Lending Portal</h1>

                <div className="flex items-center gap-4">
                    {userRole ? (
                        <div className="flex items-center gap-2 bg-white text-primary px-3 py-1 rounded-full shadow-sm">
                            <UserIcon className="h-5 w-5 text-primary" />
                            <span className="font-medium text-sm">{userRole.toUpperCase()}</span>
                        </div>
                    ) : (
                        <div className="flex gap-2">
                            <a
                                href="#"
                                className="btn btn-ghost btn-sm text-white hover:bg-white hover:text-primary transition-colors"
                            >
                                Home
                            </a>
                            <a
                                href="#"
                                className="btn btn-ghost btn-sm text-white hover:bg-white hover:text-primary transition-colors"
                            >
                                Login
                            </a>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
