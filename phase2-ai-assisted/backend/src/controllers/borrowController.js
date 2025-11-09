import Equipment from "../models/Equipment.js";
import BorrowRequest from "../models/BorrowRequest.js";

export const createBorrowRequest = async (req, res) => {
    try {
        const { equipmentId, quantity, startDate, endDate } = req.body;

        if (!equipmentId || !quantity || !startDate || !endDate) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const equipment = await Equipment.findById(equipmentId);
        if (!equipment) return res.status(404).json({ message: "Equipment not found" });

        // Check overlapping approved requests for the same equipment
        // Two date ranges overlap if: start1 <= end2 && end1 >= start2
        const overlapping = await BorrowRequest.find({
            equipmentId,
            status: "Approved",
            startDate: { $lte: new Date(endDate) },
            endDate: { $gte: new Date(startDate) }
        });

        const totalBooked = overlapping.reduce((sum, req) => sum + req.quantity, 0);
        const availableQuantity = equipment.quantity - totalBooked;

        if (quantity > availableQuantity) {
            return res.status(400).json({ 
                message: `Only ${availableQuantity} unit(s) available for ${equipment.name}. Requested: ${quantity}` 
            });
        }

        const borrowRequest = await BorrowRequest.create({
            userId: req.user._id,
            equipmentId,
            quantity,
            startDate,
            endDate,
        });

        res.status(201).json({ message: "Borrow request submitted", borrowRequest });
    } catch (error) {
        console.error("Error creating borrow request:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};


export const updateRequestStatus = async (req, res) => {
    try {
        const { requestId, status } = req.body; // status: "approved" | "rejected"

        if (!["Approved", "Rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const request = await BorrowRequest.findById(requestId);
        if (!request) return res.status(404).json({ message: "Request not found" });

        request.status = status;

        if (status === "Approved") {
            // Don't reduce quantity here - quantity is managed by overlapping check
            // The equipment quantity represents total inventory, not available units
            // Availability is calculated based on approved borrow requests
        }

        request.approvedBy = req.user._id;
        await request.save();

        res.status(200).json({ message: "Request updated", request });
    } catch (error) {
        console.error("Error updating request status:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};


export const markAsReturned = async (req, res) => {
    try {
        const { requestId } = req.body;

        const request = await BorrowRequest.findById(requestId);
        if (!request || request.status !== "Approved") {
            return res.status(400).json({ message: "Request not approved or not found" });
        }

        request.status = "Returned";
        await request.save();
        res.status(200).json({ message: "Item marked as returned", request });
    } catch (error) {
        console.error("Error marking return:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const getRequests = async (req, res) => {
    try {
        const { status } = req.query;
        const filter = {};
        const userRole = req.user.role;

        if (status && ["Pending", "Approved", "Rejected", "Returned"].includes(status)) {
            filter.status = status;
        }

        // If user is student, only show their own requests
        if (userRole === "student") {
            filter.userId = req.user._id;
        }

        // Populate user and equipment details
        const requests = await BorrowRequest.find(filter)
            .populate("userId", "name email role") // include user's name, email, role
            .populate("equipmentId", "name category condition quantity availability") // include equipment details
            .sort({ createdAt: -1 }); // newest first

        res.status(200).json({ requests });
    } catch (error) {
        console.error("Error fetching borrow requests:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};