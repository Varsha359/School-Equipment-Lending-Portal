// components/EquipmentFilter.jsx
import React from "react";

const EquipmentFilter = ({
                             filterCategory,
                             setFilterCategory,
                             filterAvailability,
                             setFilterAvailability,
                         }) => {
    return (
        <div className="flex gap-4 flex-wrap">
            <select
                className="select select-bordered"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
            >
                <option value="All">All Categories</option>
                <option value="sports">Sports</option>
                <option value="lab">Lab</option>
                <option value="music">Music</option>
                <option value="camera">Camera</option>
                <option value="project">Project</option>
            </select>

            <select
                className="select select-bordered"
                value={filterAvailability}
                onChange={(e) => setFilterAvailability(e.target.value)}
            >
                <option value="All">All</option>
                <option value="Available">Available</option>
                <option value="Unavailable">Unavailable</option>
            </select>
        </div>
    );
};

export default EquipmentFilter;
