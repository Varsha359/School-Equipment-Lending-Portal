import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import {
    getAllEquipments,
    getEquipmentById,
    createEquipment,
    updateEquipment,
    deleteEquipment,
} from '../../src/controllers/equipmentController.js';
import Equipment from '../../src/models/Equipment.js';
import { ApiResponse } from '../../src/utils/responseHandler.js';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '../../src/constants/index.js';

// Mock dependencies
jest.mock('../../src/models/Equipment.js');
jest.mock('../../src/utils/responseHandler.js');

describe('Equipment Controller', () => {
    let mockReq, mockRes, mockNext;

    beforeEach(() => {
        mockReq = {
            params: {},
            body: {},
            user: { _id: 'admin123' },
        };
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
        };
        mockNext = jest.fn();
        jest.clearAllMocks();
    });

    describe('getAllEquipments', () => {
        it('should return all equipment successfully', async () => {
            const mockEquipments = [
                { _id: '1', name: 'Camera', category: 'Electronics' },
                { _id: '2', name: 'Microscope', category: 'Lab' },
            ];

            Equipment.find = jest.fn().mockReturnValue({
                populate: jest.fn().mockReturnValue({
                    sort: jest.fn().mockResolvedValue(mockEquipments),
                }),
            });

            ApiResponse.success = jest.fn().mockReturnValue(mockRes);

            await getAllEquipments(mockReq, mockRes, mockNext);

            expect(Equipment.find).toHaveBeenCalled();
            expect(ApiResponse.success).toHaveBeenCalled();
        });
    });

    describe('getEquipmentById', () => {
        it('should return equipment by id successfully', async () => {
            mockReq.params.id = 'equipment123';
            const mockEquipment = {
                _id: 'equipment123',
                name: 'Camera',
                category: 'Electronics',
            };

            Equipment.findById = jest.fn().mockReturnValue({
                populate: jest.fn().mockResolvedValue(mockEquipment),
            });

            ApiResponse.success = jest.fn().mockReturnValue(mockRes);

            await getEquipmentById(mockReq, mockRes, mockNext);

            expect(Equipment.findById).toHaveBeenCalledWith('equipment123');
            expect(ApiResponse.success).toHaveBeenCalled();
        });

        it('should return not found if equipment does not exist', async () => {
            mockReq.params.id = 'nonexistent';

            Equipment.findById = jest.fn().mockReturnValue({
                populate: jest.fn().mockResolvedValue(null),
            });

            ApiResponse.notFound = jest.fn().mockReturnValue(mockRes);

            await getEquipmentById(mockReq, mockRes, mockNext);

            expect(ApiResponse.notFound).toHaveBeenCalledWith(mockRes, ERROR_MESSAGES.EQUIPMENT_NOT_FOUND);
        });
    });

    describe('createEquipment', () => {
        it('should create equipment successfully', async () => {
            mockReq.body = {
                name: 'New Camera',
                category: 'Electronics',
                condition: 'Good',
                quantity: 5,
            };

            const mockEquipment = {
                _id: 'new123',
                ...mockReq.body,
                save: jest.fn().mockResolvedValue(true),
                populate: jest.fn().mockResolvedValue(true),
            };

            Equipment.mockImplementation(() => mockEquipment);
            ApiResponse.created = jest.fn().mockReturnValue(mockRes);

            await createEquipment(mockReq, mockRes, mockNext);

            expect(mockEquipment.save).toHaveBeenCalled();
            expect(ApiResponse.created).toHaveBeenCalled();
        });
    });

    describe('updateEquipment', () => {
        it('should update equipment successfully', async () => {
            mockReq.params.id = 'equipment123';
            mockReq.body = {
                name: 'Updated Camera',
                quantity: 10,
            };

            const mockEquipment = {
                _id: 'equipment123',
                name: 'Updated Camera',
                quantity: 10,
            };

            Equipment.findByIdAndUpdate = jest.fn().mockReturnValue({
                populate: jest.fn().mockResolvedValue(mockEquipment),
            });

            ApiResponse.success = jest.fn().mockReturnValue(mockRes);

            await updateEquipment(mockReq, mockRes, mockNext);

            expect(Equipment.findByIdAndUpdate).toHaveBeenCalledWith(
                'equipment123',
                mockReq.body,
                { new: true, runValidators: true }
            );
            expect(ApiResponse.success).toHaveBeenCalled();
        });

        it('should return not found if equipment does not exist', async () => {
            mockReq.params.id = 'nonexistent';

            Equipment.findByIdAndUpdate = jest.fn().mockReturnValue({
                populate: jest.fn().mockResolvedValue(null),
            });

            ApiResponse.notFound = jest.fn().mockReturnValue(mockRes);

            await updateEquipment(mockReq, mockRes, mockNext);

            expect(ApiResponse.notFound).toHaveBeenCalledWith(mockRes, ERROR_MESSAGES.EQUIPMENT_NOT_FOUND);
        });
    });

    describe('deleteEquipment', () => {
        it('should delete equipment successfully', async () => {
            mockReq.params.id = 'equipment123';
            const mockEquipment = { _id: 'equipment123', name: 'Camera' };

            Equipment.findByIdAndDelete = jest.fn().mockResolvedValue(mockEquipment);
            ApiResponse.success = jest.fn().mockReturnValue(mockRes);

            await deleteEquipment(mockReq, mockRes, mockNext);

            expect(Equipment.findByIdAndDelete).toHaveBeenCalledWith('equipment123');
            expect(ApiResponse.success).toHaveBeenCalled();
        });

        it('should return not found if equipment does not exist', async () => {
            mockReq.params.id = 'nonexistent';

            Equipment.findByIdAndDelete = jest.fn().mockResolvedValue(null);
            ApiResponse.notFound = jest.fn().mockReturnValue(mockRes);

            await deleteEquipment(mockReq, mockRes, mockNext);

            expect(ApiResponse.notFound).toHaveBeenCalledWith(mockRes, ERROR_MESSAGES.EQUIPMENT_NOT_FOUND);
        });
    });
});

