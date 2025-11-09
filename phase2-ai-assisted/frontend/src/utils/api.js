import axios from "axios";
import toast from "react-hot-toast";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

/**
 * Create Axios instance with default configuration
 */
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

/**
 * Request Interceptor - Add auth token to requests
 */
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("authToken");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * Response Interceptor - Handle errors globally
 */
api.interceptors.response.use(
    (response) => {
        // Handle standardized API response format
        // Backend returns { success: true, message: "...", data: {...} }
        if (response.data && typeof response.data === 'object') {
            return response.data;
        }
        return response;
    },
    (error) => {
        // Handle error responses
        if (error.response) {
            const { status, data } = error.response;

            // Handle 401 Unauthorized - Clear auth and redirect to login
            if (status === 401) {
                localStorage.removeItem("authToken");
                localStorage.removeItem("userRole");
                localStorage.removeItem("userId");
                window.location.href = "/login";
                toast.error("Session expired. Please login again.");
                return Promise.reject(error);
            }

            // Handle validation errors
            if (status === 400 && data.errors) {
                const errorMessages = data.errors.map((err) => err.message || err.msg).join(", ");
                toast.error(errorMessages || data.message || "Validation failed");
                return Promise.reject(error);
            }

            // Handle other errors
            const errorMessage = data?.message || error.message || "An error occurred";
            if (status !== 401) {
                toast.error(errorMessage);
            }
        } else if (error.request) {
            toast.error("Network error. Please check your connection.");
        } else {
            toast.error("An unexpected error occurred");
        }

        return Promise.reject(error);
    }
);

export default api;

