import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import {
    createBorrowRequest,
    updateRequestStatus,
    markAsReturned,
    getRequests,
} from '../../src/controllers/borrowController.js';
import Equipment from '../../src/models/Equipment.js';
import BorrowRequest from '../../src/models/BorrowRequest.js';
import { ApiResponse } from '../../src/utils/responseHandler.js';
import { BORROW_REQUEST_STATUS, USER_ROLES } from '../../src/constants/index.js';

// Mock dependencies
jest.mock('../../src/models/Equipment.js');
jest.mock('../../src/models/BorrowRequest.js');
jest.mock('../../src/utils/responseHandler.js');

describe('Borrow Controller', () => {
    let mockReq, mockRes, mockNext;

    beforeEach(() => {
        mockReq = {
            body: {},
            user: { _id: 'user123', role: USER_ROLES.STUDENT },
        };
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
        };
        mockNext = jest.fn();
        jest.clearAllMocks();
    });

    describe('createBorrowRequest', () => {
        it('should create borrow request successfully', async () => {
            mockReq.body = {
                equipmentId: 'equipment123',
                quantity: 2,
                startDate: '2024-12-01',
                endDate: '2024-12-05',
            };

            const mockEquipment = {
                _id: 'equipment123',
                name: 'Camera',
                quantity: 10,
                availability: true,
            };

            Equipment.findById = jest.fn().mockResolvedValue(mockEquipment);
            BorrowRequest.find = jest.fn().mockResolvedValue([]);
            
            const mockBorrowRequest = {
                _id: 'request123',
                ...mockReq.body,
                userId: mockReq.user._id,
                populate: jest.fn().mockResolvedValue(true),
            };
            BorrowRequest.create = jest.fn().mockResolvedValue(mockBorrowRequest);
            ApiResponse.created = jest.fn().mockReturnValue(mockRes);

            await createBorrowRequest(mockReq, mockRes, mockNext);

            expect(Equipment.findById).toHaveBeenCalledWith('equipment123');
            expect(BorrowRequest.create).toHaveBeenCalled();
            expect(ApiResponse.created).toHaveBeenCalled();
        });

        it('should return not found if equipment does not exist', async () => {
            mockReq.body = {
                equipmentId: 'nonexistent',
                quantity: 2,
                startDate: '2024-12-01',
                endDate: '2024-12-05',
            };

            Equipment.findById = jest.fn().mockResolvedValue(null);
            ApiResponse.notFound = jest.fn().mockReturnValue(mockRes);

            await createBorrowRequest(mockReq, mockRes, mockNext);

            expect(ApiResponse.notFound).toHaveBeenCalled();
        });

        it('should return bad request if insufficient quantity', async () => {
            mockReq.body = {
                equipmentId: 'equipment123',
                quantity: 15,
                startDate: '2024-12-01',
                endDate: '2024-12-05',
            };

            const mockEquipment = {
                _id: 'equipment123',
                name: 'Camera',
                quantity: 10,
                availability: true,
            };

            Equipment.findById = jest.fn().mockResolvedValue(mockEquipment);
            BorrowRequest.find = jest.fn().mockResolvedValue([]);
            ApiResponse.badRequest = jest.fn().mockReturnValue(mockRes);

            await createBorrowRequest(mockReq, mockRes, mockNext);

            expect(ApiResponse.badRequest).toHaveBeenCalled();
        });
    });

    describe('updateRequestStatus', () => {
        it('should approve request successfully', async () => {
            mockReq.body = {
                requestId: 'request123',
                status: BORROW_REQUEST_STATUS.APPROVED,
            };

            const mockRequest = {
                _id: 'request123',
                status: BORROW_REQUEST_STATUS.PENDING,
                equipmentId: 'equipment123',
                quantity: 2,
                startDate: new Date('2024-12-01'),
                endDate: new Date('2024-12-05'),
                approvedBy: null,
                save: jest.fn().mockResolvedValue(true),
                populate: jest.fn().mockResolvedValue(true),
            };

            const mockEquipment = {
                _id: 'equipment123',
                quantity: 10,
            };

            BorrowRequest.findById = jest.fn().mockResolvedValue(mockRequest);
            Equipment.findById = jest.fn().mockResolvedValue(mockEquipment);
            BorrowRequest.find = jest.fn().mockResolvedValue([]);
            ApiResponse.success = jest.fn().mockReturnValue(mockRes);

            await updateRequestStatus(mockReq, mockRes, mockNext);

            expect(mockRequest.status).toBe(BORROW_REQUEST_STATUS.APPROVED);
            expect(mockRequest.approvedBy).toBe(mockReq.user._id);
            expect(mockRequest.save).toHaveBeenCalled();
        });

        it('should return not found if request does not exist', async () => {
            mockReq.body = {
                requestId: 'nonexistent',
                status: BORROW_REQUEST_STATUS.APPROVED,
            };

            BorrowRequest.findById = jest.fn().mockResolvedValue(null);
            ApiResponse.notFound = jest.fn().mockReturnValue(mockRes);

            await updateRequestStatus(mockReq, mockRes, mockNext);

            expect(ApiResponse.notFound).toHaveBeenCalled();
        });
    });

    describe('markAsReturned', () => {
        it('should mark request as returned successfully', async () => {
            mockReq.body = { requestId: 'request123' };

            const mockRequest = {
                _id: 'request123',
                status: BORROW_REQUEST_STATUS.APPROVED,
                save: jest.fn().mockResolvedValue(true),
                populate: jest.fn().mockResolvedValue(true),
            };

            BorrowRequest.findById = jest.fn().mockResolvedValue(mockRequest);
            ApiResponse.success = jest.fn().mockReturnValue(mockRes);

            await markAsReturned(mockReq, mockRes, mockNext);

            expect(mockRequest.status).toBe(BORROW_REQUEST_STATUS.RETURNED);
            expect(mockRequest.save).toHaveBeenCalled();
        });

        it('should return bad request if request is not approved', async () => {
            mockReq.body = { requestId: 'request123' };

            const mockRequest = {
                _id: 'request123',
                status: BORROW_REQUEST_STATUS.PENDING,
            };

            BorrowRequest.findById = jest.fn().mockResolvedValue(mockRequest);
            ApiResponse.badRequest = jest.fn().mockReturnValue(mockRes);

            await markAsReturned(mockReq, mockRes, mockNext);

            expect(ApiResponse.badRequest).toHaveBeenCalled();
        });
    });

    describe('getRequests', () => {
        it('should return requests for student', async () => {
            mockReq.user.role = USER_ROLES.STUDENT;
            mockReq.query = {};

            const mockRequests = [
                {
                    _id: 'request1',
                    userId: { _id: 'user123', name: 'John' },
                    equipmentId: { name: 'Camera' },
                },
            ];

            BorrowRequest.find = jest.fn().mockReturnValue({
                populate: jest.fn().mockReturnValue({
                    sort: jest.fn().mockResolvedValue(mockRequests),
                }),
            });

            ApiResponse.success = jest.fn().mockReturnValue(mockRes);

            await getRequests(mockReq, mockRes, mockNext);

            expect(BorrowRequest.find).toHaveBeenCalledWith(
                expect.objectContaining({ userId: 'user123' })
            );
            expect(ApiResponse.success).toHaveBeenCalled();
        });

        it('should return all requests for admin', async () => {
            mockReq.user.role = USER_ROLES.ADMIN;
            mockReq.query = {};

            const mockRequests = [
                {
                    _id: 'request1',
                    userId: { _id: 'user123', name: 'John' },
                    equipmentId: { name: 'Camera' },
                },
            ];

            BorrowRequest.find = jest.fn().mockReturnValue({
                populate: jest.fn().mockReturnValue({
                    sort: jest.fn().mockResolvedValue(mockRequests),
                }),
            });

            ApiResponse.success = jest.fn().mockReturnValue(mockRes);

            await getRequests(mockReq, mockRes, mockNext);

            expect(BorrowRequest.find).toHaveBeenCalledWith({});
            expect(ApiResponse.success).toHaveBeenCalled();
        });
    });
});

