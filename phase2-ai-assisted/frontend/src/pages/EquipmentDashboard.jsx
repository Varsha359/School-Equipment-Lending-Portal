import React, { useEffect, useState } from "react";
import EquipmentList from "../components/EquipmentList";
import EquipmentSearch from "../components/EquipmentSearch";
import EquipmentFilter from "../components/EquipmentFilter";
import CreateEquipmentModal from "../components/CreateEquipmentModal";
import axios from "axios";
import toast from "react-hot-toast";
import {useNavigate} from "react-router-dom";

const EquipmentDashboard = () => {
    const navigate = useNavigate();
    const [equipment, setEquipment] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [filterCategory, setFilterCategory] = useState("All");
    const [filterCondition, setFilterCondition] = useState("All");
    const [filterAvailability, setFilterAvailability] = useState("All");
    const [showCreateModal, setShowCreateModal] = useState(false);

    const role = localStorage.getItem("userRole");
    const canEdit = role === "admin";
    const isAdminOrStaff = role === "admin" || role === "staff";

    const [loading, setLoading] = useState(true);

    // Fetch equipment from backend
    useEffect(() => {
        const fetchEquipment = async () => {
            const token = localStorage.getItem("authToken");
            if (!token) {
                navigate("/login");
                return;
            }
            try {
                setLoading(true);
                const res = await axios.get("http://localhost:5001/api/equipment", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setEquipment(res.data);
            } catch (err) {
                console.error(err);
                if (err.response?.status === 401) {
                    toast.error("Session expired. Please login again.");
                    navigate("/login");
                } else {
                    toast.error("Failed to load equipment.");
                }
            } finally {
                setLoading(false);
            }
        };
        fetchEquipment();
    }, []);

    // Filtered list
    const filteredEquipment = equipment.filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = filterCategory === "All" || item.category === filterCategory;
        const matchesCondition = filterCondition === "All" || item.condition === filterCondition;
        const matchesAvailability =
            filterAvailability === "All" ||
            (filterAvailability === "Available" ? item.availability : !item.availability);
        return matchesSearch && matchesCategory && matchesCondition && matchesAvailability;
    });

    if (loading) {
        return (
            <div className="min-h-screen bg-base-200 p-6 flex items-center justify-center">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-base-200 p-6">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold mb-6 text-center">Equipment Dashboard</h2>

                {isAdminOrStaff && (
                    <div className="flex justify-end mb-4 gap-2">
                        <button
                            className="btn btn-secondary"
                            onClick={() => navigate("/borrow-requests")}
                        >
                            View Borrow Requests
                        </button>
                        {canEdit && (
                            <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
                                + Create Equipment
                            </button>
                        )}
                    </div>
                )}


            {showCreateModal && (
                <CreateEquipmentModal
                    onClose={() => setShowCreateModal(false)}
                    onCreated={(newItem) => setEquipment([...equipment, newItem])}
                />
            )}

            <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
                <EquipmentSearch searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                <EquipmentFilter
                    filterCategory={filterCategory}
                    setFilterCategory={setFilterCategory}
                    filterCondition={filterCondition}
                    setFilterCondition={setFilterCondition}
                    filterAvailability={filterAvailability}
                    setFilterAvailability={setFilterAvailability}
                />
            </div>

                {filteredEquipment.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-lg text-gray-500">No equipment found matching your filters.</p>
                    </div>
                ) : (
                    <EquipmentList
                        equipment={filteredEquipment}
                        onUpdated={(updatedItem) => {
                            setEquipment((prev) =>
                                prev.map((eq) => (eq._id === updatedItem._id ? updatedItem : eq))
                            );
                        }}
                    />
                )}
            </div>
        </div>
    );
};

export default EquipmentDashboard;
