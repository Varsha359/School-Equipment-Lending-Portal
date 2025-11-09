import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { errorHandler, notFoundHandler } from '../../src/middleware/errorHandler.js';
import { ApiResponse } from '../../src/utils/responseHandler.js';

jest.mock('../../src/utils/responseHandler.js');

describe('Error Handler Middleware', () => {
    let mockReq, mockRes, mockNext;

    beforeEach(() => {
        mockReq = {
            originalUrl: '/api/test',
            method: 'GET',
        };
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
        };
        mockNext = jest.fn();
        jest.clearAllMocks();
    });

    describe('errorHandler', () => {
        it('should handle ValidationError', () => {
            const error = {
                name: 'ValidationError',
                errors: {
                    email: { path: 'email', message: 'Email is required' },
                },
            };

            ApiResponse.badRequest = jest.fn().mockReturnValue(mockRes);

            errorHandler(error, mockReq, mockRes, mockNext);

            expect(ApiResponse.badRequest).toHaveBeenCalled();
        });

        it('should handle duplicate key error', () => {
            const error = {
                code: 11000,
                keyPattern: { email: 1 },
            };

            ApiResponse.conflict = jest.fn().mockReturnValue(mockRes);

            errorHandler(error, mockReq, mockRes, mockNext);

            expect(ApiResponse.conflict).toHaveBeenCalled();
        });

        it('should handle CastError', () => {
            const error = {
                name: 'CastError',
                kind: 'ObjectId',
            };

            ApiResponse.badRequest = jest.fn().mockReturnValue(mockRes);

            errorHandler(error, mockReq, mockRes, mockNext);

            expect(ApiResponse.badRequest).toHaveBeenCalled();
        });

        it('should handle generic error', () => {
            const error = new Error('Generic error');

            ApiResponse.internalError = jest.fn().mockReturnValue(mockRes);

            errorHandler(error, mockReq, mockRes, mockNext);

            expect(ApiResponse.internalError).toHaveBeenCalled();
        });
    });

    describe('notFoundHandler', () => {
        it('should return 404 response', () => {
            ApiResponse.notFound = jest.fn().mockReturnValue(mockRes);

            notFoundHandler(mockReq, mockRes);

            expect(ApiResponse.notFound).toHaveBeenCalledWith(
                mockRes,
                `Route ${mockReq.originalUrl} not found`
            );
        });
    });
});

