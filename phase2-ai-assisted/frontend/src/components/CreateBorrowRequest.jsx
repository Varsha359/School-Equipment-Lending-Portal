import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const CreateBorrowRequest = ({ equipment, onRequestSubmitted }) => {
    const [selectedQuantity, setSelectedQuantity] = useState(1);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!startDate || !endDate) {
            toast.error("Please select start and end dates");
            return;
        }
        if (new Date(startDate) >= new Date(endDate)) {
            toast.error("End date must be after start date");
            return;
        }
        if (new Date(startDate) < new Date().setHours(0, 0, 0, 0)) {
            toast.error("Start date cannot be in the past");
            return;
        }
        if (selectedQuantity < 1 || selectedQuantity > equipment.quantity) {
            toast.error("Invalid quantity");
            return;
        }

        const token = localStorage.getItem("authToken");

        try {
            setLoading(true);
            const res = await axios.post(
                "http://localhost:5001/api/borrow/create",
                {
                    equipmentId: equipment._id,
                    quantity: selectedQuantity,
                    startDate,
                    endDate,
                },
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            toast.success("Borrow request submitted!");
            onRequestSubmitted(res.data.borrowRequest);
            setLoading(false);
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to submit request");
            setLoading(false);
        }
    };

    return (
        <div className="border p-4 rounded-md shadow-md mt-2 bg-base-100">
            <h3 className="font-semibold mb-2">Request {equipment.name}</h3>

            <div className="flex flex-col md:flex-row gap-2 mb-2">
                <div>
                    <label className="block mb-1">Quantity</label>
                    <input
                        type="number"
                        min="1"
                        max={equipment.quantity}
                        value={selectedQuantity}
                        onChange={(e) => setSelectedQuantity(Number(e.target.value))}
                        className="input input-bordered w-full"
                    />
                </div>

                <div>
                    <label className="block mb-1">Start Date</label>
                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="input input-bordered w-full"
                    />
                </div>

                <div>
                    <label className="block mb-1">End Date</label>
                    <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="input input-bordered w-full"
                    />
                </div>
            </div>

            <button
                className={`btn btn-primary ${loading ? "loading" : ""}`}
                onClick={handleSubmit}
                disabled={loading}
            >
                Submit Request
            </button>
        </div>
    );
};

export default CreateBorrowRequest;
