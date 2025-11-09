import React, { useState } from "react";
import EditEquipmentModal from "./EditEquipmentModal";

const EquipmentCard = ({ item, onUpdated }) => {
    const role = localStorage.getItem("userRole");
    const canEdit = role === "admin" || role === "staff";
    const [equipment, setEquipment] = useState({});
    const [showEditModal, setShowEditModal] = useState(false);

    return (
        <div className="card bg-base-100 shadow-xl p-4 relative">
            <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
            <p><strong>Category:</strong> {item.category}</p>
            <p><strong>Condition:</strong> {item.condition}</p>
            <p><strong>Quantity:</strong> {item.quantity}</p>
            <p>
                <strong>Availability:</strong>{" "}
                <span className={item.availability ? "text-green-600" : "text-red-600"}>
                    {item.availability ? "Available" : "Not Available"}
                </span>
            </p>

            {canEdit && (
                <button
                    className="btn btn-sm btn-outline mt-3"
                    onClick={() => setShowEditModal(true)}
                >
                    Edit
                </button>
            )}

            {showEditModal && (
                <EditEquipmentModal
                    item={item}
                    onClose={() => setShowEditModal(false)}
                    onUpdated={(updatedItem) => {
                        // Update state in parent dashboard
                        setEquipment((prev) =>
                            prev.map((eq) => (eq._id === updatedItem._id ? updatedItem : eq))
                        );
                    }}
                />
            )}
        </div>
    );
};

export default EquipmentCard;
