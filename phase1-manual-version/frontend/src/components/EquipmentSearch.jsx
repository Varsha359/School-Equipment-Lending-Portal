// components/EquipmentSearch.jsx
import React from "react";

const EquipmentSearch = ({ searchQuery, setSearchQuery }) => {
    return (
        <input
            type="text"
            placeholder="Search equipment..."
            className="input input-bordered w-full md:w-1/3"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
        />
    );
};

export default EquipmentSearch;
