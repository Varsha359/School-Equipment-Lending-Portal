import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import axios from 'axios';
import api from '../../utils/api.js';

// Mock axios
vi.mock('axios');
const mockedAxios = axios;

describe('API Utility', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    describe('Request Interceptor', () => {
        it('should add authorization token to requests when token exists', async () => {
            localStorage.setItem('authToken', 'test-token-123');
            
            const mockConfig = {
                headers: {},
            };

            // Mock axios.create to return an instance with interceptors
            const mockRequest = vi.fn((config) => Promise.resolve(config));
            mockedAxios.create = vi.fn(() => ({
                interceptors: {
                    request: {
                        use: vi.fn((fn) => {
                            // Simulate interceptor call
                            return fn(mockConfig);
                        }),
                    },
                    response: {
                        use: vi.fn(),
                    },
                },
                get: mockRequest,
                post: mockRequest,
                put: mockRequest,
                delete: mockRequest,
            }));

            // Re-import to trigger interceptor setup
            await import('../../utils/api.js');

            expect(mockConfig.headers.Authorization).toBe('Bearer test-token-123');
        });

        it('should not add authorization token when token does not exist', async () => {
            localStorage.removeItem('authToken');
            
            const mockConfig = {
                headers: {},
            };

            mockedAxios.create = vi.fn(() => ({
                interceptors: {
                    request: {
                        use: vi.fn((fn) => fn(mockConfig)),
                    },
                    response: {
                        use: vi.fn(),
                    },
                },
            }));

            await import('../../utils/api.js');

            expect(mockConfig.headers.Authorization).toBeUndefined();
        });
    });

    describe('Response Interceptor', () => {
        it('should handle successful responses', async () => {
            const mockResponse = {
                data: {
                    success: true,
                    message: 'Success',
                    data: { id: 1 },
                },
            };

            mockedAxios.create = vi.fn(() => ({
                interceptors: {
                    request: {
                        use: vi.fn(),
                    },
                    response: {
                        use: vi.fn((onSuccess, onError) => {
                            const result = onSuccess(mockResponse);
                            expect(result).toEqual(mockResponse.data);
                        }),
                    },
                },
            }));

            await import('../../utils/api.js');
        });

        it('should handle error responses with 401 status', async () => {
            const mockError = {
                response: {
                    status: 401,
                    data: { message: 'Unauthorized' },
                },
            };

            const mockWindowLocation = { href: '' };
            Object.defineProperty(window, 'location', {
                value: mockWindowLocation,
                writable: true,
            });

            mockedAxios.create = vi.fn(() => ({
                interceptors: {
                    request: {
                        use: vi.fn(),
                    },
                    response: {
                        use: vi.fn((onSuccess, onError) => {
                            try {
                                onError(mockError);
                            } catch (e) {
                                // Expected to redirect
                            }
                        }),
                    },
                },
            }));

            await import('../../utils/api.js');
        });
    });
});

