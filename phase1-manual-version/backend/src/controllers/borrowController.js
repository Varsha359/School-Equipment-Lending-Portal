import Equipment from "../models/Equipment.js";
import BorrowRequest from "../models/BorrowRequest.js";

export const createBorrowRequest = async (req, res) => {
    try {
        const { items } = req.body; // [{ equipmentId, quantity, startDate, endDate }]
        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: "No items provided" });
        }

        const validatedItems = [];

        for (let item of items) {
            const { equipmentId, quantity, startDate, endDate } = item;
            if (!equipmentId || !quantity || !startDate || !endDate) {
                return res.status(400).json({ message: "Missing fields in one of the items" });
            }

            const equipment = await Equipment.findById(equipmentId);
            if (!equipment) return res.status(404).json({ message: `Equipment not found: ${equipmentId}` });

            // Check overlapping approved requests
            const overlapping = await BorrowRequest.find({
                "items.equipmentId": equipmentId,
                "items.status": "approved",
                "items.startDate": { $lte: new Date(endDate) },
                "items.endDate": { $gte: new Date(startDate) }
            });

            const totalBooked = overlapping.reduce((sum, req) => {
                const overlappingItem = req.items.find(i => i.equipmentId.toString() === equipmentId);
                return sum + (overlappingItem?.quantity || 0);
            }, 0);

            if (quantity + totalBooked > equipment.quantity) {
                return res.status(400).json({ message: `Not enough units available for ${equipment.name}` });
            }

            validatedItems.push({ equipmentId, quantity, startDate, endDate });
        }

        const borrowRequest = await BorrowRequest.create({
            userId: req.user._id,
            items: validatedItems,
        });

        res.status(201).json({ message: "Borrow request submitted", borrowRequest });
    } catch (error) {
        console.error("Error creating borrow request:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const updateRequestStatus = async (req, res) => {
    try {
        const { requestId, itemUpdates } = req.body;
        // itemUpdates = [{ itemId, status: "approved" | "rejected" }]

        const request = await BorrowRequest.findById(requestId);
        if (!request) return res.status(404).json({ message: "Request not found" });

        for (let update of itemUpdates) {
            const item = request.items.id(update.itemId);
            if (!item) continue;

            if (!["approved", "rejected"].includes(update.status)) continue;

            item.status = update.status;

            if (update.status === "approved") {
                const equipment = await Equipment.findById(item.equipmentId);
                equipment.quantity -= item.quantity;
                equipment.availability = equipment.quantity > 0;
                await equipment.save();
            }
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
        const { requestId, itemId } = req.body;
        const request = await BorrowRequest.findById(requestId);
        if (!request) return res.status(404).json({ message: "Request not found" });

        const item = request.items.id(itemId);
        if (!item || item.status !== "approved") {
            return res.status(400).json({ message: "Item not approved or not found" });
        }

        item.status = "returned";

        const equipment = await Equipment.findById(item.equipmentId);
        equipment.quantity += item.quantity;
        equipment.availability = true;
        await equipment.save();

        await request.save();
        res.status(200).json({ message: "Item marked as returned", item });
    } catch (error) {
        console.error("Error marking return:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};
