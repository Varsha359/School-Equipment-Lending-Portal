// components/EquipmentSearch.jsx
import React from "react";
import { Search } from "lucide-react";

const EquipmentSearch = ({ searchQuery, setSearchQuery }) => {
    return (
        <div className="relative w-full md:w-1/3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
                type="text"
                placeholder="Search equipment..."
                className="input input-bordered w-full pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
    );
};

export default EquipmentSearch;
