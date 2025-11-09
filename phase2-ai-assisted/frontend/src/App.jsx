import React from 'react'
import HomePage from "./pages/HomePage.jsx";
import {Route, Routes} from "react-router";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import NavBar from "./components/NavBar.jsx";
import EquipmentDashboard from "./pages/EquipmentDashboard.jsx";
import BorrowRequestsPage from "./pages/BorrowRequestsPage.jsx";

const App = () => {
    return (
        <div data-theme="lemonade">
            <NavBar/>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/login" element={<LoginPage/>}/>
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/dashboard" element={<EquipmentDashboard />} />
                <Route path="/borrow-requests" element={<BorrowRequestsPage />} />
            </Routes>
        </div>
    )
}
export default App
