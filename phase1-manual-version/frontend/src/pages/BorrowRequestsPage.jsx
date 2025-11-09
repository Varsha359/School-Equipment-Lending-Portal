import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const BorrowRequestsPage = () => {
    const [requests, setRequests] = useState([]);
    const role = localStorage.getItem("userRole");
    const isAdminOrStaff = role === "admin" || role === "staff";
    const token = localStorage.getItem("authToken");

    // Fetch all borrow requests
    const fetchRequests = async () => {
        try {
            const res = await axios.get("http://localhost:5001/api/borrow/requests", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setRequests(res.data.requests);
        } catch (err) {
            console.error(err);
            toast.error("Failed to load borrow requests.");
        }
    };

    useEffect(() => {
        if (isAdminOrStaff) fetchRequests();
    }, []);

    // Approve / Reject request
    const handleUpdateStatus = async (requestId, status) => {
        try {
            const res = await axios.put(
                "http://localhost:5001/api/borrow/update-status",
                { requestId, status },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success(`Request ${status}`);
            setRequests((prev) =>
                prev.map((req) => (req._id === requestId ? res.data.request : req))
            );
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to update status");
        }
    };

    // Mark item as returned
    const handleMarkReturned = async (requestId) => {
        try {
            const res = await axios.put(
                "http://localhost:5001/api/borrow/mark-returned",
                { requestId },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("Item marked as returned");
            setRequests((prev) =>
                prev.map((req) => (req._id === requestId ? res.data.request : req))
            );
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to mark returned");
        }
    };

    if (!isAdminOrStaff) return <p>Access denied</p>;

    return (
        <div className="min-h-screen bg-base-200 p-6">
            <h2 className="text-3xl font-bold mb-6 text-center">Borrow Requests</h2>

            {requests.length === 0 ? (
                <p>No borrow requests yet.</p>
            ) : (
                <div className="space-y-4">
                    {requests.map((req) => (
                        <div key={req._id} className="border p-4 rounded-md shadow-md bg-base-100">
                            <p><strong>User:</strong> {req.userId.name || req.userId.email}</p>
                            <p><strong>Equipment:</strong> {req.equipmentId.name}</p>
                            <p><strong>Quantity:</strong> {req.quantity}</p>
                            <p>
                                <strong>Dates:</strong> {new Date(req.startDate).toLocaleDateString()} -{" "}
                                {new Date(req.endDate).toLocaleDateString()}
                            </p>
                            <p><strong>Status:</strong> {req.status}</p>

                            {/* Actions for staff/admin */}
                            {req.status === "Pending" && (
                                <div className="flex gap-2 justify-end mt-2">
                                    <button
                                        className="btn btn-sm btn-success"
                                        onClick={() => handleUpdateStatus(req._id, "Approved")}
                                    >
                                        Approve
                                    </button>
                                    <button
                                        className="btn btn-sm btn-error"
                                        onClick={() => handleUpdateStatus(req._id, "Rejected")}
                                    >
                                        Reject
                                    </button>
                                </div>
                            )}

                            {req.status === "Approved" && (
                                <div className="flex justify-end mt-2">
                                    <button
                                        className="btn btn-sm btn-warning"
                                        onClick={() => handleMarkReturned(req._id)}
                                    >
                                        Mark as Returned
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default BorrowRequestsPage;
