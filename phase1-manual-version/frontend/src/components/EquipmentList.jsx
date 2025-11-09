import React from "react";
import EquipmentCard from "./EquipmentCard";

const EquipmentList = ({ equipment }) => {
    if (!equipment.length)
        return (
            <p className="text-center text-gray-500">
                No equipment found.
            </p>
        );

    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {equipment.map((item) => (
                <EquipmentCard key={item._id} item={item} />
            ))}
        </div>
    );
};

export default EquipmentList;
