// components/EquipmentFilter.jsx
import React from "react";

const EquipmentFilter = ({
                             filterCategory,
                             setFilterCategory,
                            filterCondition,
                            setFilterCondition,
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
                <option value="Sports">Sports</option>
                <option value="Lab">Lab</option>
                <option value="Music">Music</option>
                <option value="Electronics">Electronics</option>
                <option value="Project">Project</option>
            </select>

            <select
                className="select select-bordered"
                value={filterCondition}
                onChange={(e) => setFilterCondition(e.target.value)}
            >
                <option value="All">All Conditions</option>
                <option value="New">New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Poor">Poor</option>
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
