import React, { useState } from "react";
import NavBar from "../components/NavBar.jsx";
import LoginPage from "./LoginPage.jsx";
import SignupPage from "./SignupPage.jsx";

const HomePage = () => {
    // Track if the user is logged in
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Track which form to show: "login" or "signup"
    const [activeForm, setActiveForm] = useState("login");

    return (
        <div className="min-h-screen">
            <LoginPage/>
        </div>
    );
};

export default HomePage;
