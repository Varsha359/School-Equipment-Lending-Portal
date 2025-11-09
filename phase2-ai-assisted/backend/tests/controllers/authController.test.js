import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';
import { signup, login, logout } from '../../src/controllers/authController.js';
import User from '../../src/models/User.js';
import { ApiResponse } from '../../src/utils/responseHandler.js';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '../../src/constants/index.js';

// Mock dependencies
jest.mock('../../src/models/User.js');
jest.mock('../../src/utils/responseHandler.js');

describe('Auth Controller', () => {
    let mockReq, mockRes, mockNext;

    beforeEach(() => {
        mockReq = {
            body: {},
        };
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
        };
        mockNext = jest.fn();
        jest.clearAllMocks();
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('signup', () => {
        it('should create a new user successfully', async () => {
            mockReq.body = {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'Password123',
                role: 'student',
            };

            User.findOne = jest.fn().mockResolvedValue(null);
            const mockUser = {
                _id: 'user123',
                name: 'John Doe',
                email: 'john@example.com',
                role: 'student',
                save: jest.fn().mockResolvedValue(true),
            };
            User.mockImplementation(() => mockUser);

            ApiResponse.created = jest.fn().mockReturnValue(mockRes);

            await signup(mockReq, mockRes, mockNext);

            expect(User.findOne).toHaveBeenCalledWith({ email: 'john@example.com' });
            expect(ApiResponse.created).toHaveBeenCalledWith(
                mockRes,
                {
                    id: 'user123',
                    name: 'John Doe',
                    email: 'john@example.com',
                    role: 'student',
                },
                SUCCESS_MESSAGES.USER_CREATED
            );
        });

        it('should return conflict if user already exists', async () => {
            mockReq.body = {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'Password123',
            };

            const existingUser = { email: 'john@example.com' };
            User.findOne = jest.fn().mockResolvedValue(existingUser);
            ApiResponse.conflict = jest.fn().mockReturnValue(mockRes);

            await signup(mockReq, mockRes, mockNext);

            expect(ApiResponse.conflict).toHaveBeenCalledWith(mockRes, ERROR_MESSAGES.USER_EXISTS);
            expect(mockNext).not.toHaveBeenCalled();
        });

        it('should call next with error on database failure', async () => {
            mockReq.body = {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'Password123',
            };

            User.findOne = jest.fn().mockRejectedValue(new Error('Database error'));

            await signup(mockReq, mockRes, mockNext);

            expect(mockNext).toHaveBeenCalledWith(expect.any(Error));
        });
    });

    describe('login', () => {
        it('should login user successfully', async () => {
            mockReq.body = {
                email: 'john@example.com',
                password: 'Password123',
            };

            const mockUser = {
                _id: 'user123',
                email: 'john@example.com',
                role: 'student',
                name: 'John Doe',
                token: null,
                matchPassword: jest.fn().mockResolvedValue(true),
                save: jest.fn().mockResolvedValue(true),
            };

            User.findOne = jest.fn().mockResolvedValue(mockUser);
            ApiResponse.success = jest.fn().mockReturnValue(mockRes);

            await login(mockReq, mockRes, mockNext);

            expect(User.findOne).toHaveBeenCalledWith({ email: 'john@example.com' });
            expect(mockUser.matchPassword).toHaveBeenCalledWith('Password123');
            expect(mockUser.save).toHaveBeenCalled();
            expect(ApiResponse.success).toHaveBeenCalled();
        });

        it('should return bad request if user not found', async () => {
            mockReq.body = {
                email: 'john@example.com',
                password: 'Password123',
            };

            User.findOne = jest.fn().mockResolvedValue(null);
            ApiResponse.badRequest = jest.fn().mockReturnValue(mockRes);

            await login(mockReq, mockRes, mockNext);

            expect(ApiResponse.badRequest).toHaveBeenCalledWith(mockRes, ERROR_MESSAGES.INVALID_CREDENTIALS);
        });

        it('should return bad request if password is incorrect', async () => {
            mockReq.body = {
                email: 'john@example.com',
                password: 'WrongPassword',
            };

            const mockUser = {
                matchPassword: jest.fn().mockResolvedValue(false),
            };

            User.findOne = jest.fn().mockResolvedValue(mockUser);
            ApiResponse.badRequest = jest.fn().mockReturnValue(mockRes);

            await login(mockReq, mockRes, mockNext);

            expect(ApiResponse.badRequest).toHaveBeenCalledWith(mockRes, ERROR_MESSAGES.INVALID_CREDENTIALS);
        });
    });

    describe('logout', () => {
        it('should logout user successfully', async () => {
            mockReq.body = { token: 'valid-token' };

            const mockUser = {
                token: 'valid-token',
                save: jest.fn().mockResolvedValue(true),
            };

            User.findOne = jest.fn().mockResolvedValue(mockUser);
            ApiResponse.success = jest.fn().mockReturnValue(mockRes);

            await logout(mockReq, mockRes, mockNext);

            expect(User.findOne).toHaveBeenCalledWith({ token: 'valid-token' });
            expect(mockUser.token).toBeNull();
            expect(mockUser.save).toHaveBeenCalled();
            expect(ApiResponse.success).toHaveBeenCalled();
        });

        it('should return bad request if token is invalid', async () => {
            mockReq.body = { token: 'invalid-token' };

            User.findOne = jest.fn().mockResolvedValue(null);
            ApiResponse.badRequest = jest.fn().mockReturnValue(mockRes);

            await logout(mockReq, mockRes, mockNext);

            expect(ApiResponse.badRequest).toHaveBeenCalledWith(mockRes, 'Invalid token');
        });
    });
});

