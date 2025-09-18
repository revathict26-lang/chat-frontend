/**
 * Axios Configuration
 * 
 * This file configures axios for API calls with proper error handling,
 * request/response interceptors, and base configuration.
 * 
 * Learning Objectives:
 * - Understanding axios configuration
 * - Request/response interceptors
 * - Error handling with axios
 * - Base URL configuration
 * - Token management
 */

import axios from 'axios';

// Base URL for API calls
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3200';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor
 * 
 * This interceptor runs before every request is sent.
 * It automatically adds the authorization token if available.
 */
apiClient.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem('token');
    
    // Add token to headers if available
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('🔑 Token added to request:', token.substring(0, 20) + '...');
      console.log('🔑 Full token being sent:', token);
      console.log('🔑 Token length:', token.length);
      console.log('🔑 Token parts:', token.split('.').length);
    } else {
      console.log('⚠️ No token found in localStorage');
    }
    
    // Log request for debugging (only in development)
    if (process.env.NODE_ENV === 'development') {
      console.log('🚀 API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        data: config.data,
        headers: {
          ...config.headers,
          Authorization: config.headers.Authorization ? 
            `${config.headers.Authorization.substring(0, 20)}...` : 
            'No Authorization header'
        }
      });
    }
    
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * 
 * This interceptor runs after every response is received.
 * It handles common response patterns and errors.
 */
apiClient.interceptors.response.use(
  (response) => {
    // Log response for debugging (only in development)
    if (process.env.NODE_ENV === 'development') {
      console.log('✅ API Response:', {
        status: response.status,
        url: response.config.url,
        data: response.data
      });
    }
    
    return response;
  },
  (error) => {
    // Handle different types of errors
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      console.error('❌ API Error Response:', {
        status,
        url: error.config?.url,
        message: data?.message || 'Unknown error',
        data
      });
      
      // Handle specific error cases
      if (status === 401) {
        // Unauthorized - clear token and redirect to login
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        
        // Only redirect if we're not already on login page
        if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
          window.location.href = '/login';
        }
      }
      
      // Return a more user-friendly error
      return Promise.reject({
        message: data?.message || `Request failed with status ${status}`,
        status,
        data: data
      });
      
    } else if (error.request) {
      // Network error - no response received
      console.error('❌ Network Error:', error.message);
      
      return Promise.reject({
        message: 'Network error - please check your connection',
        status: 0,
        isNetworkError: true
      });
      
    } else {
      // Something else happened
      console.error('❌ Request Setup Error:', error.message);
      
      return Promise.reject({
        message: error.message || 'An unexpected error occurred',
        status: 0
      });
    }
  }
);

/**
 * API Methods
 * 
 * These methods provide a clean interface for making API calls
 * with proper error handling and response formatting.
 */

/**
 * Make a GET request
 * @param {string} url - The endpoint URL
 * @param {object} params - Query parameters
 * @returns {Promise} - API response
 */
export const get = async (url, params = {}) => {
  try {
    const response = await apiClient.get(url, { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Make a POST request
 * @param {string} url - The endpoint URL
 * @param {object} data - Request body data
 * @returns {Promise} - API response
 */
export const post = async (url, data = {}) => {
  try {
    const response = await apiClient.post(url, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Make a PUT request
 * @param {string} url - The endpoint URL
 * @param {object} data - Request body data
 * @returns {Promise} - API response
 */
export const put = async (url, data = {}) => {
  try {
    const response = await apiClient.put(url, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Make a DELETE request
 * @param {string} url - The endpoint URL
 * @returns {Promise} - API response
 */
export const del = async (url) => {
  try {
    const response = await apiClient.delete(url);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Health Check
 * 
 * Check if the API server is accessible
 * @returns {Promise} - Health status
 */
export const healthCheck = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Export the configured axios instance for advanced usage
export default apiClient;
