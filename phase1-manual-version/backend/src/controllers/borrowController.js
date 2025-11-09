import Equipment from "../models/Equipment.js";
import BorrowRequest from "../models/BorrowRequest.js";

export const createBorrowRequest = async (req, res) => {
    try {
        const { equipmentId, quantity, startDate, endDate } = req.body;

        if (!equipmentId || !quantity || !startDate || !endDate) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const equipment = await Equipment.findById(equipmentId);
        if (!equipment) {
            return res.status(404).json({ message: "Equipment not found" });
        }

        if (quantity > equipment.quantity) {
            return res
                .status(400)
                .json({ message: `Only ${equipment.quantity} units available` });
        }

        // Check overlapping approved requests for the same period
        const overlapping = await BorrowRequest.find({
            equipmentId,
            status: "approved",
            $or: [
                { startDate: { $lte: endDate }, endDate: { $gte: startDate } },
            ],
        });

        let totalBooked = overlapping.reduce((sum, req) => sum + req.quantity, 0);

        if (totalBooked + quantity > equipment.quantity) {
            return res
                .status(400)
                .json({ message: `Not enough units available for the selected period` });
        }

        const borrow = await BorrowRequest.create({
            userId: req.user._id,
            equipmentId,
            quantity,
            startDate,
            endDate,
        });

        res.status(201).json({ message: "Borrow request submitted", borrow });
    } catch (error) {
        console.error("Error creating borrow request:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const updateRequestStatus = async (req, res) => {
    try {
        const { requestId, status } = req.body;

        if (!["approved", "rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const request = await BorrowRequest.findById(requestId);
        if (!request) return res.status(404).json({ message: "Request not found" });

        request.status = status;
        await request.save();

        if (status === "approved") {
            const equipment = await Equipment.findById(request.equipmentId);
            equipment.quantity -= request.quantity;
            equipment.availability = equipment.quantity > 0;
            await equipment.save();
        }

        res.status(200).json({ message: `Request ${status}`, request });
    } catch (error) {
        console.error("Error updating request status:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const markAsReturned = async (req, res) => {
    try {
        const { requestId } = req.body;
        const request = await BorrowRequest.findById(requestId);
        if (!request) return res.status(404).json({ message: "Request not found" });

        request.status = "returned";
        await request.save();

        const equipment = await Equipment.findById(request.equipmentId);
        equipment.quantity += request.quantity;
        equipment.availability = equipment.quantity > 0;
        await equipment.save();

        res.status(200).json({ message: "Equipment returned successfully", request });
    } catch (error) {
        console.error("Error marking return:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};
