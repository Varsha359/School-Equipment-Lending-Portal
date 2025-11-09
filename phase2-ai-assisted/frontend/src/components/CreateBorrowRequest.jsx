import React, { useState } from "react";
import api from "../utils/api.js";
import toast from "react-hot-toast";
import { validateDateRange, validateQuantity } from "../utils/validation.js";

const CreateBorrowRequest = ({ equipment, onRequestSubmitted }) => {
    const [selectedQuantity, setSelectedQuantity] = useState(1);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        // Validate date range
        const dateValidation = validateDateRange(startDate, endDate);
        if (!dateValidation.valid) {
            toast.error(dateValidation.message);
            return;
        }

        // Validate quantity
        const quantityValidation = validateQuantity(selectedQuantity, equipment.quantity);
        if (!quantityValidation.valid) {
            toast.error(quantityValidation.message);
            return;
        }

        try {
            setLoading(true);
            const response = await api.post("/borrow/create", {
                equipmentId: equipment._id,
                quantity: selectedQuantity,
                startDate,
                endDate,
            });
            if (response.success && response.data) {
                onRequestSubmitted(response.data);
            }
        } catch (err) {
            // Error is handled by API interceptor
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="p-4">
            <h3 className="font-bold text-lg mb-4">Request {equipment.name}</h3>
            <div className="space-y-4">
                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-semibold">Quantity</span>
                        <span className="label-text-alt">Available: {equipment.quantity}</span>
                    </label>
                    <input
                        type="number"
                        min="1"
                        max={equipment.quantity}
                        value={selectedQuantity}
                        onChange={(e) => setSelectedQuantity(Number(e.target.value))}
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-semibold">Start Date</span>
                    </label>
                    <input
                        type="date"
                        value={startDate}
                        min={today}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div className="form-control">
                    <label className="label">
                        <span className="label-text font-semibold">End Date</span>
                    </label>
                    <input
                        type="date"
                        value={endDate}
                        min={startDate || today}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="input input-bordered w-full"
                        required
                    />
                </div>

                <div className="flex justify-end gap-2 mt-4">
                    <button
                        className="btn btn-ghost"
                        onClick={() => onRequestSubmitted()}
                        disabled={loading}
                    >
                        Cancel
                    </button>
                    <button
                        className={`btn btn-primary ${loading ? "loading" : ""}`}
                        onClick={handleSubmit}
                        disabled={loading}
                    >
                        {loading ? "Submitting..." : "Submit Request"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CreateBorrowRequest;
