import React, { useState } from "react";
import CreateBorrowRequest from "./CreateBorrowRequest";
import EditEquipmentModal from "./EditEquipmentModal";
import { EditIcon } from "lucide-react";

const EquipmentList = ({ equipment, onUpdated }) => {
    const [selectedEquipment, setSelectedEquipment] = useState(null); // For borrow modal
    const [editingEquipment, setEditingEquipment] = useState(null);  // For edit modal

    const role = localStorage.getItem("userRole");
    const isAdmin = role === "admin";
    const isStudent = role === "student";
    const isStaff = role === "staff";
    const canBorrow = isStudent || isStaff;

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {equipment.map((item) => (
                    <div key={item._id} className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow relative">
                        <div className="card-body">
                            <h3 className="card-title text-lg">{item.name}</h3>
                            <div className="space-y-1 text-sm">
                                <p><span className="font-semibold">Category:</span> {item.category}</p>
                                <p><span className="font-semibold">Condition:</span> 
                                    <span className={`badge badge-sm ml-2 ${
                                        item.condition === "New" ? "badge-success" :
                                        item.condition === "Good" ? "badge-info" :
                                        item.condition === "Fair" ? "badge-warning" : "badge-error"
                                    }`}>
                                        {item.condition}
                                    </span>
                                </p>
                                <p><span className="font-semibold">Quantity:</span> {item.quantity}</p>
                                <p>
                                    <span className="font-semibold">Status:</span>{" "}
                                    <span className={`badge badge-sm ${
                                        item.availability && item.quantity > 0 ? "badge-success" : "badge-error"
                                    }`}>
                                        {item.availability && item.quantity > 0 ? "Available" : "Unavailable"}
                                    </span>
                                </p>
                            </div>

                            <div className="card-actions justify-between items-center mt-4">
                                {/* Borrow button visible to students and staff, only if available */}
                                {canBorrow && item.availability && item.quantity > 0 && (
                                    <button
                                        className="btn btn-sm btn-primary"
                                        onClick={() => setSelectedEquipment(item)}
                                    >
                                        Request Borrow
                                    </button>
                                )}

                                {/* Edit icon visible only to admin */}
                                {isAdmin && (
                                    <button
                                        className="btn btn-sm btn-circle btn-ghost absolute top-2 right-2"
                                        onClick={() => setEditingEquipment(item)}
                                        title="Edit Equipment"
                                    >
                                        <EditIcon className="h-4 w-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Borrow modal (students and staff) */}
            {selectedEquipment && canBorrow && (
                <div className="modal modal-open">
                    <div className="modal-box relative">
                        <button
                            className="btn btn-sm btn-circle absolute right-2 top-2"
                            onClick={() => setSelectedEquipment(null)}
                        >
                            ✕
                        </button>
                        <CreateBorrowRequest
                            equipment={selectedEquipment}
                            onRequestSubmitted={() => setSelectedEquipment(null)}
                        />
                    </div>
                    <div
                        className="modal-backdrop fixed inset-0 bg-black opacity-50"
                        onClick={() => setSelectedEquipment(null)}
                    ></div>
                </div>
            )}

            {/* Edit modal (admins only) */}
            {editingEquipment && isAdmin && (
                <EditEquipmentModal
                    equipment={editingEquipment}
                    onClose={() => setEditingEquipment(null)}
                    onUpdated={(updatedItem) => {
                        onUpdated(updatedItem);
                        setEditingEquipment(null);
                    }}
                />
            )}
        </>
    );
};

export default EquipmentList;
