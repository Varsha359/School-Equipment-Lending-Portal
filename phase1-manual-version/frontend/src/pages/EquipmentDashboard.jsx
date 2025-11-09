// pages/EquipmentDashboard.jsx
import React, { useEffect, useState } from "react";
import EquipmentList from "../components/EquipmentList";
import EquipmentSearch from "../components/EquipmentSearch";
import EquipmentFilter from "../components/EquipmentFilter";
import axios from "axios";
import toast from "react-hot-toast";

const EquipmentDashboard = () => {
    const [equipment, setEquipment] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [filterCategory, setFilterCategory] = useState("All");
    const [filterAvailability, setFilterAvailability] = useState("All");

    useEffect(() => {
        const fetchEquipment = async () => {
            const token = localStorage.getItem("authToken");

            if (!token) {
                toast.error("Please log in again — session expired.");
                return;
            }

            try {
                const response = await axios.get("/equipment", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                });

                setEquipment(response.data);
                toast.success("Equipment loaded successfully!");
            } catch (error) {
                console.error("Error fetching equipment:", error);
                toast.error("Failed to load equipment. Please try again later.");
            }
        };

        fetchEquipment();
    }, []);

    // filter + search logic
    const filteredEquipment = equipment.filter((item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        const matchesCategory =
            filterCategory === "All" || item.category === filterCategory;
        const matchesAvailability =
            filterAvailability === "All" ||
            (filterAvailability === "Available"
                ? item.availability
                : !item.availability);

        return matchesSearch && matchesCategory && matchesAvailability;
    });

    return (
        <div className="min-h-screen bg-base-200 p-6">
            <h2 className="text-3xl font-bold mb-6 text-center">
                Equipment Dashboard
            </h2>

            <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
                <EquipmentSearch
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />
                <EquipmentFilter
                    filterCategory={filterCategory}
                    setFilterCategory={setFilterCategory}
                    filterAvailability={filterAvailability}
                    setFilterAvailability={setFilterAvailability}
                />
            </div>

            <EquipmentList equipment={filteredEquipment} />
        </div>
    );
};

export default EquipmentDashboard;
