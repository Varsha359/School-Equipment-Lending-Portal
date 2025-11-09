import React from "react";
import EquipmentCard from "./EquipmentCard";

const EquipmentList = ({ equipment, onUpdated }) => {
    if (equipment.length === 0)
        return <p className="text-center text-gray-500">No equipment found.</p>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {equipment.map((item) => (
                <EquipmentCard key={item._id} item={item} onUpdated={onUpdated} />
            ))}
        </div>
    );
};

export default EquipmentList;
