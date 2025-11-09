import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("authToken");
        if (token) {
            navigate("/dashboard");
        } else {
            navigate("/login");
        }
    }, [navigate]);

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center">
            <span className="loading loading-spinner loading-lg"></span>
        </div>
    );
};

export default HomePage;
