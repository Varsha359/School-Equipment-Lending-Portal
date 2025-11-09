import Equipment from "../models/Equipment.js";
import BorrowRequest from "../models/BorrowRequest.js";
import { ApiResponse } from "../utils/responseHandler.js";
import { ERROR_MESSAGES, SUCCESS_MESSAGES, BORROW_REQUEST_STATUS, USER_ROLES } from "../constants/index.js";

/**
 * Create Borrow Request
 * @route POST /api/borrow/create
 */
export const createBorrowRequest = async (req, res, next) => {
    try {
        const { equipmentId, quantity, startDate, endDate } = req.body;

        // Find equipment
        const equipment = await Equipment.findById(equipmentId);
        if (!equipment) {
            return ApiResponse.notFound(res, ERROR_MESSAGES.EQUIPMENT_NOT_FOUND);
        }

        // Check if equipment is available
        if (!equipment.availability || equipment.quantity === 0) {
            return ApiResponse.badRequest(res, "Equipment is not available");
        }

        // Check overlapping approved requests for the same equipment
        // Two date ranges overlap if: start1 <= end2 && end1 >= start2
        const overlapping = await BorrowRequest.find({
            equipmentId,
            status: BORROW_REQUEST_STATUS.APPROVED,
            startDate: { $lte: new Date(endDate) },
            endDate: { $gte: new Date(startDate) }
        });

        const totalBooked = overlapping.reduce((sum, req) => sum + req.quantity, 0);
        const availableQuantity = equipment.quantity - totalBooked;

        if (quantity > availableQuantity) {
            return ApiResponse.badRequest(res, 
                `Only ${availableQuantity} unit(s) available for ${equipment.name}. Requested: ${quantity}`
            );
        }

        // Create borrow request
        const borrowRequest = await BorrowRequest.create({
            userId: req.user._id,
            equipmentId,
            quantity,
            startDate: new Date(startDate),
            endDate: new Date(endDate),
        });

        await borrowRequest.populate([
            { path: "userId", select: "name email role" },
            { path: "equipmentId", select: "name category condition quantity availability" }
        ]);

        return ApiResponse.created(res, borrowRequest, SUCCESS_MESSAGES.REQUEST_CREATED);
    } catch (error) {
        next(error);
    }
};

/**
 * Update Request Status (Approve/Reject)
 * @route PUT /api/borrow/update-status
 */
export const updateRequestStatus = async (req, res, next) => {
    try {
        const { requestId, status } = req.body;

        // Find request
        const request = await BorrowRequest.findById(requestId);
        if (!request) {
            return ApiResponse.notFound(res, "Request not found");
        }

        // Check if request is already processed
        if (request.status !== BORROW_REQUEST_STATUS.PENDING) {
            return ApiResponse.badRequest(res, "Request has already been processed");
        }

        // If approving, check availability
        if (status === BORROW_REQUEST_STATUS.APPROVED) {
            const equipment = await Equipment.findById(request.equipmentId);
            
            // Check overlapping approved requests
            const overlapping = await BorrowRequest.find({
                equipmentId: request.equipmentId,
                status: BORROW_REQUEST_STATUS.APPROVED,
                _id: { $ne: requestId },
                startDate: { $lte: request.endDate },
                endDate: { $gte: request.startDate }
            });

            const totalBooked = overlapping.reduce((sum, req) => sum + req.quantity, 0);
            const availableQuantity = equipment.quantity - totalBooked;

            if (request.quantity > availableQuantity) {
                return ApiResponse.badRequest(res, ERROR_MESSAGES.INSUFFICIENT_QUANTITY);
            }
        }

        // Update request status
        request.status = status;
        request.approvedBy = req.user._id;
        await request.save();

        await request.populate([
            { path: "userId", select: "name email role" },
            { path: "equipmentId", select: "name category condition quantity availability" },
            { path: "approvedBy", select: "name email" }
        ]);

        return ApiResponse.success(res, request, SUCCESS_MESSAGES.REQUEST_UPDATED);
    } catch (error) {
        next(error);
    }
};

/**
 * Mark Item as Returned
 * @route PUT /api/borrow/mark-returned
 */
export const markAsReturned = async (req, res, next) => {
    try {
        const { requestId } = req.body;

        const request = await BorrowRequest.findById(requestId);
        if (!request) {
            return ApiResponse.notFound(res, "Request not found");
        }

        if (request.status !== BORROW_REQUEST_STATUS.APPROVED) {
            return ApiResponse.badRequest(res, "Only approved requests can be marked as returned");
        }

        request.status = BORROW_REQUEST_STATUS.RETURNED;
        await request.save();

        await request.populate([
            { path: "userId", select: "name email role" },
            { path: "equipmentId", select: "name category condition quantity availability" },
            { path: "approvedBy", select: "name email" }
        ]);

        return ApiResponse.success(res, request, SUCCESS_MESSAGES.ITEM_RETURNED);
    } catch (error) {
        next(error);
    }
};

/**
 * Get Borrow Requests
 * @route GET /api/borrow/requests
 */
export const getRequests = async (req, res, next) => {
    try {
        const { status } = req.query;
        const filter = {};
        const userRole = req.user.role;

        // Filter by status if provided
        if (status && Object.values(BORROW_REQUEST_STATUS).includes(status)) {
            filter.status = status;
        }

        // If user is student, only show their own requests
        if (userRole === USER_ROLES.STUDENT) {
            filter.userId = req.user._id;
        }

        // Fetch requests with populated data
        const requests = await BorrowRequest.find(filter)
            .populate("userId", "name email role")
            .populate("equipmentId", "name category condition quantity availability")
            .populate("approvedBy", "name email")
            .sort({ createdAt: -1 });

        return ApiResponse.success(res, { requests }, "Requests retrieved successfully");
    } catch (error) {
        next(error);
    }
};