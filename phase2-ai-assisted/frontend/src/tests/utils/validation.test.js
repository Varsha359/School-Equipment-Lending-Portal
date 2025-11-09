import { describe, it, expect } from 'vitest';
import {
    validateEmail,
    validatePassword,
    validateName,
    validateDateRange,
    validateQuantity,
    validateEquipmentName,
} from '../../utils/validation.js';

describe('Validation Utilities', () => {
    describe('validateEmail', () => {
        it('should return true for valid email addresses', () => {
            expect(validateEmail('test@example.com')).toBe(true);
            expect(validateEmail('user.name@domain.co.uk')).toBe(true);
            expect(validateEmail('user+tag@example.com')).toBe(true);
        });

        it('should return false for invalid email addresses', () => {
            expect(validateEmail('invalid-email')).toBe(false);
            expect(validateEmail('@example.com')).toBe(false);
            expect(validateEmail('user@')).toBe(false);
            expect(validateEmail('user@domain')).toBe(false);
            expect(validateEmail('')).toBe(false);
        });
    });

    describe('validatePassword', () => {
        it('should return valid for strong password', () => {
            const result = validatePassword('Password123');
            expect(result.valid).toBe(true);
        });

        it('should return invalid for short password', () => {
            const result = validatePassword('Pass1');
            expect(result.valid).toBe(false);
            expect(result.message).toContain('6 characters');
        });

        it('should return invalid for password without lowercase', () => {
            const result = validatePassword('PASSWORD123');
            expect(result.valid).toBe(false);
            expect(result.message).toContain('lowercase');
        });

        it('should return invalid for password without uppercase', () => {
            const result = validatePassword('password123');
            expect(result.valid).toBe(false);
            expect(result.message).toContain('uppercase');
        });

        it('should return invalid for password without number', () => {
            const result = validatePassword('Password');
            expect(result.valid).toBe(false);
            expect(result.message).toContain('number');
        });
    });

    describe('validateName', () => {
        it('should return valid for proper name', () => {
            const result = validateName('John Doe');
            expect(result.valid).toBe(true);
        });

        it('should return invalid for short name', () => {
            const result = validateName('J');
            expect(result.valid).toBe(false);
            expect(result.message).toContain('2 characters');
        });

        it('should return invalid for long name', () => {
            const longName = 'A'.repeat(51);
            const result = validateName(longName);
            expect(result.valid).toBe(false);
            expect(result.message).toContain('50 characters');
        });

        it('should return invalid for name with numbers', () => {
            const result = validateName('John123');
            expect(result.valid).toBe(false);
            expect(result.message).toContain('letters and spaces');
        });

        it('should return invalid for empty name', () => {
            const result = validateName('');
            expect(result.valid).toBe(false);
        });
    });

    describe('validateDateRange', () => {
        it('should return valid for proper date range', () => {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            const nextWeek = new Date(today);
            nextWeek.setDate(nextWeek.getDate() + 7);

            const result = validateDateRange(
                tomorrow.toISOString().split('T')[0],
                nextWeek.toISOString().split('T')[0]
            );
            expect(result.valid).toBe(true);
        });

        it('should return invalid for missing dates', () => {
            const result = validateDateRange('', '2024-12-31');
            expect(result.valid).toBe(false);
            expect(result.message).toContain('required');
        });

        it('should return invalid for past start date', () => {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const today = new Date();

            const result = validateDateRange(
                yesterday.toISOString().split('T')[0],
                today.toISOString().split('T')[0]
            );
            expect(result.valid).toBe(false);
            expect(result.message).toContain('past');
        });

        it('should return invalid when end date is before start date', () => {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);

            const result = validateDateRange(
                tomorrow.toISOString().split('T')[0],
                today.toISOString().split('T')[0]
            );
            expect(result.valid).toBe(false);
            expect(result.message).toContain('after start date');
        });

        it('should return invalid when end date equals start date', () => {
            const today = new Date();
            const dateStr = today.toISOString().split('T')[0];

            const result = validateDateRange(dateStr, dateStr);
            expect(result.valid).toBe(false);
        });
    });

    describe('validateQuantity', () => {
        it('should return valid for proper quantity', () => {
            const result = validateQuantity(5, 10);
            expect(result.valid).toBe(true);
        });

        it('should return invalid for quantity less than 1', () => {
            const result = validateQuantity(0, 10);
            expect(result.valid).toBe(false);
            expect(result.message).toContain('at least 1');
        });

        it('should return invalid for quantity exceeding max', () => {
            const result = validateQuantity(15, 10);
            expect(result.valid).toBe(false);
            expect(result.message).toContain('exceed');
        });

        it('should return invalid for non-numeric quantity', () => {
            const result = validateQuantity('abc', 10);
            expect(result.valid).toBe(false);
        });
    });

    describe('validateEquipmentName', () => {
        it('should return valid for proper equipment name', () => {
            const result = validateEquipmentName('Digital Camera');
            expect(result.valid).toBe(true);
        });

        it('should return invalid for short name', () => {
            const result = validateEquipmentName('A');
            expect(result.valid).toBe(false);
            expect(result.message).toContain('2 characters');
        });

        it('should return invalid for long name', () => {
            const longName = 'A'.repeat(101);
            const result = validateEquipmentName(longName);
            expect(result.valid).toBe(false);
            expect(result.message).toContain('100 characters');
        });

        it('should return invalid for empty name', () => {
            const result = validateEquipmentName('');
            expect(result.valid).toBe(false);
        });
    });
});

