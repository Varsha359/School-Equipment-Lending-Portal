import React, { useState } from "react";
import api from "../utils/api.js";

const CreateEquipmentModal = ({ onClose, onCreated }) => {
    const [name, setName] = useState("");
    const [category, setCategory] = useState("Sports");
    const [condition, setCondition] = useState("Good");
    const [quantity, setQuantity] = useState(1);
    const [availability, setAvailability] = useState(true);

    const categories = ["Sports", "Lab", "Music", "Electronics", "Project", "Other"];
    const conditions = ["New", "Good", "Fair", "Poor"];

    const handleCreate = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/equipment", {
                name,
                category,
                condition,
                quantity,
                availability,
            });
            if (response.success && response.data) {
                if (onCreated) onCreated(response.data);
                onClose();
            }
        } catch (err) {
            // Error is handled by API interceptor
            console.error(err);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-base-100 p-6 rounded shadow-md w-full max-w-md relative">
                <h2 className="text-xl font-bold mb-4">Create Equipment</h2>
                <form onSubmit={handleCreate} className="space-y-3">
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="input input-bordered w-full"
                        required
                    />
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
                            Create
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateEquipmentModal;
