import { Link } from "react-router";
import { PlusIcon } from "lucide-react";
import React from "react";

const Navbar = () => {
    return (
        <header className="bg-base-300 border-b border-base-content/10">
            <nav className="w-full bg-primary text-primary-content p-4 shadow-md">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold">School Equipment Lending Portal</h1>
                    <div>
                        <a href="#" className="btn btn-ghost btn-sm">Home</a>
                        <a href="#" className="btn btn-ghost btn-sm ml-2">Login</a>
                    </div>
                </div>
            </nav>
        </header>
    );
};
export default Navbar;