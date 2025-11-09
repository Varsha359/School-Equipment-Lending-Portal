import React, { useState } from "react";
import api from "../utils/api.js";

const EditEquipmentModal = ({ equipment, onClose, onUpdated }) => {
    // Enum options – update based on your schema
    const categoryOptions = ["Sports", "Lab", "Music", "Electronics", "Project", "Other"];
    const conditionOptions = ["New", "Good", "Fair", "Poor"];

    const [name, setName] = useState(equipment.name);
    const [category, setCategory] = useState(equipment.category);
    const [condition, setCondition] = useState(equipment.condition);
    const [quantity, setQuantity] = useState(equipment.quantity);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!name || !category || !condition || quantity < 0) {
            toast.error("Please fill all fields correctly");
            return;
        }

        try {
            setLoading(true);
            const response = await api.put(`/equipment/${equipment._id}`, {
                name,
                category,
                condition,
                quantity,
            });
            if (response.success && response.data) {
                onUpdated(response.data);
            }
        } catch (err) {
            // Error is handled by API interceptor
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal modal-open">
            <div className="modal-box relative">
                <button className="btn btn-sm btn-circle absolute right-2 top-2" onClick={onClose}>
                    ✕
                </button>
                <h3 className="text-lg font-bold mb-4">Edit Equipment</h3>

                <div className="flex flex-col gap-2">
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="input input-bordered w-full"
                    />

                    {/* Category dropdown */}
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="select select-bordered w-full"
                    >
                        {categoryOptions.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>

                    {/* Condition dropdown */}
                    <select
                        value={condition}
                        onChange={(e) => setCondition(e.target.value)}
                        className="select select-bordered w-full"
                    >
                        {conditionOptions.map((cond) => (
                            <option key={cond} value={cond}>
                                {cond}
                            </option>
                        ))}
                    </select>

                    <input
                        type="number"
                        placeholder="Quantity"
                        min="0"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="input input-bordered w-full"
                    />
                </div>

                <button
                    className={`btn btn-primary mt-4 ${loading ? "loading" : ""}`}
                    onClick={handleSubmit}
                    disabled={loading}
                >
                    Save Changes
                </button>
            </div>
            <div
                className="modal-backdrop fixed inset-0 bg-black opacity-50"
                onClick={onClose}
            ></div>
        </div>
    );
};

export default EditEquipmentModal;
