# Testing Guide

This document provides information about running tests for the School Equipment Lending Portal.

## Backend Tests

### Setup
1. Install dependencies:
```bash
cd backend
npm install
```

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Structure
- `tests/utils/` - Utility function tests
- `tests/controllers/` - Controller tests
- `tests/middleware/` - Middleware tests
- `tests/validators/` - Validator tests

### Test Coverage
The backend tests cover:
- API response handlers
- Authentication controllers
- Equipment controllers
- Borrow request controllers
- Validation middleware
- Error handling middleware
- Input validators

## Frontend Tests

### Setup
1. Install dependencies:
```bash
cd frontend
npm install
```

### Running Tests
```bash
# Run all tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

### Test Structure
- `src/tests/utils/` - Utility function tests
- `src/tests/components/` - Component tests

### Test Coverage
The frontend tests cover:
- Validation utilities (email, password, name, dates, quantity)
- API utility functions
- React components (search, filters)

## Writing New Tests

### Backend Test Example
```javascript
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

describe('MyController', () => {
    let mockReq, mockRes, mockNext;

    beforeEach(() => {
        mockReq = { body: {} };
        mockRes = { status: jest.fn().mockReturnThis(), json: jest.fn() };
        mockNext = jest.fn();
    });

    it('should handle request successfully', async () => {
        // Test implementation
    });
});
```

### Frontend Test Example
```javascript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

describe('MyComponent', () => {
    it('should render correctly', () => {
        render(<MyComponent />);
        expect(screen.getByText('Hello')).toBeInTheDocument();
    });
});
```

## Best Practices

1. **Isolation**: Each test should be independent
2. **Mocking**: Mock external dependencies (database, APIs)
3. **Coverage**: Aim for >80% code coverage
4. **Naming**: Use descriptive test names
5. **Arrange-Act-Assert**: Structure tests clearly

## Continuous Integration

Tests should be run automatically in CI/CD pipelines:
- On pull requests
- Before merging to main
- On deployment

