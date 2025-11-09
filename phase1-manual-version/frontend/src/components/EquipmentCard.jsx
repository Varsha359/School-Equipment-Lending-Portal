// components/EquipmentCard.jsx
import React from "react";

const EquipmentCard = ({ item }) => {
    return (
        <div className="card bg-base-100 shadow-xl p-4">
            <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
            <p><strong>Category:</strong> {item.category}</p>
            <p><strong>Condition:</strong> {item.condition}</p>
            <p><strong>Quantity:</strong> {item.quantity}</p>
            <p>
                <strong>Availability:</strong>{" "}
                <span
                    className={
                        item.availability ? "text-green-600" : "text-red-600"
                    }
                >
                    {item.availability ? "Available" : "Not Available"}
                </span>
            </p>
        </div>
    );
};

export default EquipmentCard;
