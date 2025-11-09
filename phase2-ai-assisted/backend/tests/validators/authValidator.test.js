import { describe, it, expect } from '@jest/globals';
import { signupValidator, loginValidator, logoutValidator } from '../../src/validators/authValidator.js';
import { validationResult } from 'express-validator';
import { USER_ROLES } from '../../src/constants/index.js';

describe('Auth Validators', () => {
    describe('signupValidator', () => {
        it('should pass validation with valid data', async () => {
            const req = {
                body: {
                    name: 'John Doe',
                    email: 'john@example.com',
                    password: 'Password123',
                    role: 'student',
                },
            };

            for (const validator of signupValidator) {
                await validator.run(req);
            }

            const errors = validationResult(req);
            expect(errors.isEmpty()).toBe(true);
        });

        it('should fail validation with invalid email', async () => {
            const req = {
                body: {
                    name: 'John Doe',
                    email: 'invalid-email',
                    password: 'Password123',
                },
            };

            for (const validator of signupValidator) {
                await validator.run(req);
            }

            const errors = validationResult(req);
            expect(errors.isEmpty()).toBe(false);
            expect(errors.array()[0].msg).toContain('valid email');
        });

        it('should fail validation with short password', async () => {
            const req = {
                body: {
                    name: 'John Doe',
                    email: 'john@example.com',
                    password: '12345',
                },
            };

            for (const validator of signupValidator) {
                await validator.run(req);
            }

            const errors = validationResult(req);
            expect(errors.isEmpty()).toBe(false);
            expect(errors.array().some(e => e.msg.includes('6 characters'))).toBe(true);
        });

        it('should fail validation with weak password', async () => {
            const req = {
                body: {
                    name: 'John Doe',
                    email: 'john@example.com',
                    password: 'password',
                },
            };

            for (const validator of signupValidator) {
                await validator.run(req);
            }

            const errors = validationResult(req);
            expect(errors.isEmpty()).toBe(false);
        });

        it('should fail validation with invalid role', async () => {
            const req = {
                body: {
                    name: 'John Doe',
                    email: 'john@example.com',
                    password: 'Password123',
                    role: 'invalid-role',
                },
            };

            for (const validator of signupValidator) {
                await validator.run(req);
            }

            const errors = validationResult(req);
            expect(errors.isEmpty()).toBe(false);
        });
    });

    describe('loginValidator', () => {
        it('should pass validation with valid data', async () => {
            const req = {
                body: {
                    email: 'john@example.com',
                    password: 'Password123',
                },
            };

            for (const validator of loginValidator) {
                await validator.run(req);
            }

            const errors = validationResult(req);
            expect(errors.isEmpty()).toBe(true);
        });

        it('should fail validation with missing email', async () => {
            const req = {
                body: {
                    password: 'Password123',
                },
            };

            for (const validator of loginValidator) {
                await validator.run(req);
            }

            const errors = validationResult(req);
            expect(errors.isEmpty()).toBe(false);
        });

        it('should fail validation with missing password', async () => {
            const req = {
                body: {
                    email: 'john@example.com',
                },
            };

            for (const validator of loginValidator) {
                await validator.run(req);
            }

            const errors = validationResult(req);
            expect(errors.isEmpty()).toBe(false);
        });
    });

    describe('logoutValidator', () => {
        it('should pass validation with valid token', async () => {
            const req = {
                body: {
                    token: 'valid-token-123',
                },
            };

            for (const validator of logoutValidator) {
                await validator.run(req);
            }

            const errors = validationResult(req);
            expect(errors.isEmpty()).toBe(true);
        });

        it('should fail validation with missing token', async () => {
            const req = {
                body: {},
            };

            for (const validator of logoutValidator) {
                await validator.run(req);
            }

            const errors = validationResult(req);
            expect(errors.isEmpty()).toBe(false);
        });
    });
});

