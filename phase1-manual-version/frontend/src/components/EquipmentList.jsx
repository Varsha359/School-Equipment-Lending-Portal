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

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {equipment.map((item) => (
                    <div key={item._id} className="border p-4 rounded-md shadow-md bg-base-100 relative">
                        <h3 className="font-bold text-lg">{item.name}</h3>
                        <p>Category: {item.category}</p>
                        <p>Condition: {item.condition}</p>
                        <p>Available: {item.availability ? "Yes" : "No"}</p>
                        <p>Quantity: {item.quantity}</p>

                        {/* Borrow button visible only to students and only if available */}
                        {isStudent && item.availability && (
                            <button
                                className="btn btn-sm btn-outline mt-2"
                                onClick={() => setSelectedEquipment(item)}
                            >
                                Request Borrow
                            </button>
                        )}

                        {/* Edit icon visible only to admin */}
                        {isAdmin && (
                            <button
                                className="btn btn-sm btn-circle absolute top-2 right-2"
                                onClick={() => setEditingEquipment(item)}
                            >
                                <EditIcon />
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {/* Borrow modal (students only) */}
            {selectedEquipment && isStudent && (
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
