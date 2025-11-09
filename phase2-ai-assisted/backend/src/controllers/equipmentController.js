import Equipment from '../models/Equipment.js';
import { ApiResponse } from '../utils/responseHandler.js';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '../constants/index.js';

/**
 * Get All Equipment
 * @route GET /api/equipment
 */
export const getAllEquipments = async (req, res, next) => {
    try {
        const equipments = await Equipment.find()
            .populate('addedBy', 'name email')
            .sort({ createdAt: -1 });
        
        return ApiResponse.success(res, equipments, "Equipment retrieved successfully");
    } catch (err) {
        next(err);
    }
};

/**
 * Get Equipment by ID
 * @route GET /api/equipment/:id
 */
export const getEquipmentById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const equipment = await Equipment.findById(id).populate('addedBy', 'name email');
        
        if (!equipment) {
            return ApiResponse.notFound(res, ERROR_MESSAGES.EQUIPMENT_NOT_FOUND);
        }
        
        return ApiResponse.success(res, equipment, "Equipment retrieved successfully");
    } catch (err) {
        next(err);
    }
};

/**
 * Create Equipment
 * @route POST /api/equipment
 */
export const createEquipment = async (req, res, next) => {
    try {
        const equipmentData = {
            ...req.body,
            addedBy: req.user._id,
        };
        
        const newEquipment = new Equipment(equipmentData);
        const savedEquipment = await newEquipment.save();
        
        await savedEquipment.populate('addedBy', 'name email');
        
        return ApiResponse.created(res, savedEquipment, SUCCESS_MESSAGES.EQUIPMENT_CREATED);
    } catch (err) {
        next(err);
    }
};

/**
 * Update Equipment
 * @route PUT /api/equipment/:id
 */
export const updateEquipment = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        
        const updatedEquipment = await Equipment.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        ).populate('addedBy', 'name email');
        
        if (!updatedEquipment) {
            return ApiResponse.notFound(res, ERROR_MESSAGES.EQUIPMENT_NOT_FOUND);
        }
        
        return ApiResponse.success(res, updatedEquipment, SUCCESS_MESSAGES.EQUIPMENT_UPDATED);
    } catch (err) {
        next(err);
    }
};

/**
 * Delete Equipment
 * @route DELETE /api/equipment/:id
 */
export const deleteEquipment = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedEquipment = await Equipment.findByIdAndDelete(id);
        
        if (!deletedEquipment) {
            return ApiResponse.notFound(res, ERROR_MESSAGES.EQUIPMENT_NOT_FOUND);
        }
        
        return ApiResponse.success(res, null, SUCCESS_MESSAGES.EQUIPMENT_DELETED);
    } catch (err) {
        next(err);
    }
};
