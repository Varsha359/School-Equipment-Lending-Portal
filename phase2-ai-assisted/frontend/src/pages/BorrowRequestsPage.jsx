import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const BorrowRequestsPage = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const role = localStorage.getItem("userRole");
    const isAdminOrStaff = role === "admin" || role === "staff";
    const isStudent = role === "student";
    const token = localStorage.getItem("authToken");
    const navigate = useNavigate();

    // Fetch borrow requests
    const fetchRequests = async () => {
        try {
            setLoading(true);
            const res = await axios.get("http://localhost:5001/api/borrow/requests", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setRequests(res.data.requests);
        } catch (err) {
            console.error(err);
            toast.error("Failed to load borrow requests.");
            if (err.response?.status === 401) {
                navigate("/login");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            fetchRequests();
        } else {
            navigate("/login");
        }
    }, []);

    // Approve / Reject request
    const handleUpdateStatus = async (requestId, status) => {
        try {
            const res = await axios.put(
                "http://localhost:5001/api/borrow/update-status",
                { requestId, status },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success(`Request ${status.toLowerCase()}`);
            setRequests((prev) =>
                prev.map((req) => (req._id === requestId ? res.data.request : req))
            );
            // Refresh equipment list if needed
            if (status === "Approved" || status === "Rejected") {
                fetchRequests();
            }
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
            fetchRequests();
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to mark returned");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-base-200 p-6 flex items-center justify-center">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    const getStatusBadge = (status) => {
        const badges = {
            Pending: "badge-warning",
            Approved: "badge-success",
            Rejected: "badge-error",
            Returned: "badge-info"
        };
        return badges[status] || "badge";
    };

    return (
        <div className="min-h-screen bg-base-200 p-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold mb-6 text-center">
                    {isStudent ? "My Borrow Requests" : "Borrow Requests"}
                </h2>

                {requests.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-lg text-gray-500">No borrow requests yet.</p>
                        {isStudent && (
                            <button
                                className="btn btn-primary mt-4"
                                onClick={() => navigate("/dashboard")}
                            >
                                Browse Equipment
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="space-y-4">
                        {requests.map((req) => (
                            <div key={req._id} className="card bg-base-100 shadow-md hover:shadow-lg transition-shadow">
                                <div className="card-body">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <h3 className="card-title text-lg mb-2">
                                                {req.equipmentId?.name || "Unknown Equipment"}
                                            </h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                                                {!isStudent && (
                                                    <p>
                                                        <strong>User:</strong> {req.userId?.name || req.userId?.email}
                                                    </p>
                                                )}
                                                <p>
                                                    <strong>Category:</strong> {req.equipmentId?.category}
                                                </p>
                                                <p>
                                                    <strong>Quantity:</strong> {req.quantity}
                                                </p>
                                                <p>
                                                    <strong>Start Date:</strong> {new Date(req.startDate).toLocaleDateString()}
                                                </p>
                                                <p>
                                                    <strong>End Date:</strong> {new Date(req.endDate).toLocaleDateString()}
                                                </p>
                                                <p>
                                                    <strong>Status:</strong>{" "}
                                                    <span className={`badge ${getStatusBadge(req.status)}`}>
                                                        {req.status}
                                                    </span>
                                                </p>
                                                {req.approvedBy && !isStudent && (
                                                    <p className="text-xs text-gray-500">
                                                        Approved by: {req.approvedBy?.name || "Admin"}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions for staff/admin */}
                                    {isAdminOrStaff && (
                                        <div className="card-actions justify-end mt-4">
                                            {req.status === "Pending" && (
                                                <>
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
                                                </>
                                            )}

                                            {req.status === "Approved" && (
                                                <button
                                                    className="btn btn-sm btn-warning"
                                                    onClick={() => handleMarkReturned(req._id)}
                                                >
                                                    Mark as Returned
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BorrowRequestsPage;
