import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { validate } from '../../src/middleware/validation.js';
import { validationResult } from 'express-validator';

// Mock express-validator
jest.mock('express-validator', () => ({
    validationResult: jest.fn(),
}));

describe('validate middleware', () => {
    let mockReq, mockRes, mockNext;

    beforeEach(() => {
        mockReq = {};
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
        };
        mockNext = jest.fn();
    });

    it('should call next() when validation passes', () => {
        validationResult.mockReturnValue({
            isEmpty: () => true,
            array: () => [],
        });

        validate(mockReq, mockRes, mockNext);

        expect(mockNext).toHaveBeenCalled();
        expect(mockRes.status).not.toHaveBeenCalled();
    });

    it('should return bad request when validation fails', () => {
        const errors = [
            { path: 'email', msg: 'Email is required', value: '' },
            { param: 'password', msg: 'Password is required', value: '' },
        ];

        validationResult.mockReturnValue({
            isEmpty: () => false,
            array: () => errors,
        });

        validate(mockReq, mockRes, mockNext);

        expect(mockNext).not.toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({
            success: false,
            message: 'Validation failed',
            errors: [
                { field: 'email', message: 'Email is required', value: '' },
                { field: 'password', message: 'Password is required', value: '' },
            ],
        });
    });
});

