import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const EditEquipmentModal = ({ item, onClose, onUpdated }) => {
    const [name, setName] = useState(item.name);
    const [category, setCategory] = useState(item.category);
    const [condition, setCondition] = useState(item.condition);
    const [quantity, setQuantity] = useState(item.quantity);
    const [availability, setAvailability] = useState(item.availability);

    const categories = ["Sports", "Lab", "Music", "Electronics","Project"];
    const conditions = ["Good", "Fair", "New", "Poor"]; // enum

    const handleUpdate = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("authToken");

        try {
            const res = await axios.put(
                `equipment/${item._id}`,
                { name, category, condition, quantity, availability },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("Equipment updated successfully!");
            if (onUpdated) onUpdated(res.data);
            onClose();
        } catch (err) {
            console.error(err);
            toast.error("Failed to update equipment.");
        }
    };


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-base-100 p-6 rounded shadow-md w-full max-w-md relative">
                <h2 className="text-xl font-bold mb-4">Edit Equipment</h2>
                <form onSubmit={handleUpdate} className="space-y-3">
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="input input-bordered w-full"
                        required
                    />

                    {/* Category select */}
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="select select-bordered w-full"
                        required
                    >
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>

                    <select
                        value={condition}
                        onChange={(e) => setCondition(e.target.value)}
                        className="select select-bordered w-full"
                        required
                    >
                        {conditions.map((cond) => (
                            <option key={cond} value={cond}>
                                {cond}
                            </option>
                        ))}
                    </select>

                    <input
                        type="number"
                        placeholder="Quantity"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="input input-bordered w-full"
                        min={1}
                        required
                    />

                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={availability}
                            onChange={(e) => setAvailability(e.target.checked)}
                            className="checkbox"
                        />
                        Available
                    </label>

                    <div className="flex justify-end gap-2 mt-2">
                        <button type="button" className="btn" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Update
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditEquipmentModal;
