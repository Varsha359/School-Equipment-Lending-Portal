import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { ApiResponse } from '../../src/utils/responseHandler.js';
import { HTTP_STATUS } from '../../src/constants/index.js';

describe('ApiResponse', () => {
    let mockRes;

    beforeEach(() => {
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
        };
    });

    describe('success', () => {
        it('should return success response with default values', () => {
            ApiResponse.success(mockRes);

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                success: true,
                message: 'Success',
                data: null,
            });
        });

        it('should return success response with custom data and message', () => {
            const data = { id: 1, name: 'Test' };
            const message = 'Operation successful';

            ApiResponse.success(mockRes, data, message);

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                success: true,
                message,
                data,
            });
        });

        it('should return success response with custom status code', () => {
            ApiResponse.success(mockRes, null, 'Success', HTTP_STATUS.CREATED);

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.CREATED);
        });
    });

    describe('error', () => {
        it('should return error response with default values', () => {
            ApiResponse.error(mockRes);

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.INTERNAL_SERVER_ERROR);
            expect(mockRes.json).toHaveBeenCalledWith({
                success: false,
                message: 'An error occurred',
            });
        });

        it('should return error response with custom message and errors', () => {
            const errors = [{ field: 'email', message: 'Invalid email' }];
            const message = 'Validation failed';

            ApiResponse.error(mockRes, message, HTTP_STATUS.BAD_REQUEST, errors);

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
            expect(mockRes.json).toHaveBeenCalledWith({
                success: false,
                message,
                errors,
            });
        });
    });

    describe('created', () => {
        it('should return created response', () => {
            const data = { id: 1 };
            ApiResponse.created(mockRes, data);

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.CREATED);
            expect(mockRes.json).toHaveBeenCalledWith({
                success: true,
                message: 'Resource created successfully',
                data,
            });
        });
    });

    describe('badRequest', () => {
        it('should return bad request response', () => {
            ApiResponse.badRequest(mockRes, 'Invalid input');

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
            expect(mockRes.json).toHaveBeenCalledWith({
                success: false,
                message: 'Invalid input',
            });
        });
    });

    describe('unauthorized', () => {
        it('should return unauthorized response', () => {
            ApiResponse.unauthorized(mockRes);

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.UNAUTHORIZED);
        });
    });

    describe('forbidden', () => {
        it('should return forbidden response', () => {
            ApiResponse.forbidden(mockRes);

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.FORBIDDEN);
        });
    });

    describe('notFound', () => {
        it('should return not found response', () => {
            ApiResponse.notFound(mockRes, 'Resource not found');

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.NOT_FOUND);
        });
    });

    describe('conflict', () => {
        it('should return conflict response', () => {
            ApiResponse.conflict(mockRes, 'Duplicate entry');

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.CONFLICT);
        });
    });

    describe('internalError', () => {
        it('should return internal error response', () => {
            ApiResponse.internalError(mockRes);

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.INTERNAL_SERVER_ERROR);
        });
    });
});

