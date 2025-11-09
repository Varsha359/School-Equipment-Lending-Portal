import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const CreateEquipmentModal = ({ onClose, onCreated }) => {
    const [name, setName] = useState("");
    const [category, setCategory] = useState("Sports");
    const [condition, setCondition] = useState("Good");
    const [quantity, setQuantity] = useState(1);
    const [availability, setAvailability] = useState(true);

    const handleCreate = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("authToken");

        try {
            const res = await axios.post(
                "http://localhost:5001/api/equipment",
                { name, category, condition, quantity, availability },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("Equipment created successfully!");
            onCreated(res.data);
            onClose();
        } catch (err) {
            console.error(err);
            toast.error("Failed to create equipment.");
        }
    };

    return (
        // Fixed overlay covering the entire viewport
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
                    >
                        <option value="sports">Sports</option>
                        <option value="lab">Lab</option>
                        <option value="music">Music</option>
                        <option value="camera">Camera</option>
                        <option value="project">Project</option>
                    </select>
                    <select
                        value={condition}
                        onChange={(e) => setCondition(e.target.value)}
                        className="select select-bordered w-full"
                    >
                        <option value="new">New</option>
                        <option value="good">Good</option>
                        <option value="fair">Fair</option>
                        <option value="poor">Poor</option>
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
                        <button
                            type="button"
                            className="btn"
                            onClick={onClose}
                        >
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
