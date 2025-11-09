import React, { useEffect, useState } from "react";
import EquipmentList from "../components/EquipmentList";
import EquipmentSearch from "../components/EquipmentSearch";
import EquipmentFilter from "../components/EquipmentFilter";
import CreateEquipmentModal from "../components/CreateEquipmentModal";
import axios from "axios";
import toast from "react-hot-toast";

const EquipmentDashboard = () => {
    const [equipment, setEquipment] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [filterCategory, setFilterCategory] = useState("All");
    const [filterCondition, setFilterCondition] = useState("All");
    const [filterAvailability, setFilterAvailability] = useState("All");
    const [showModal, setShowModal] = useState(false);

    const role = localStorage.getItem("userRole");
    const canEdit = role === "admin" || role === "staff";

    useEffect(() => {
        const fetchEquipment = async () => {
            const token = localStorage.getItem("authToken");
            try {
                const response = await axios.get("/equipment", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setEquipment(response.data);
            } catch (err) {
                console.error(err);
                toast.error("Failed to load equipment.");
            }
        };
        fetchEquipment();
    }, []);

    const filteredEquipment = equipment.filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = filterCategory === "All" || item.category === filterCategory;
        const matchesCondition = filterCondition === "All" || item.condition === filterCondition; // fixed
        const matchesAvailability =
            filterAvailability === "All" ||
            (filterAvailability === "Available" ? item.availability : !item.availability);
        return matchesSearch && matchesCategory && matchesCondition && matchesAvailability;
    });

    return (
        <div className="min-h-screen bg-base-200 p-6">
            <h2 className="text-3xl font-bold mb-6 text-center">Equipment Dashboard</h2>

            {canEdit && (
                <div className="flex justify-end mb-4">
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowModal(true)}
                    >
                        + Create Equipment
                    </button>
                </div>
            )}

            {showModal && (
                <CreateEquipmentModal
                    onClose={() => setShowModal(false)}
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

            <EquipmentList
                equipment={filteredEquipment}
                onUpdated={(updatedItem) => {
                    setEquipment((prev) =>
                        prev.map((eq) => (eq._id === updatedItem._id ? updatedItem : eq))
                    );
                }}
            />
        </div>
    );
};

export default EquipmentDashboard;
