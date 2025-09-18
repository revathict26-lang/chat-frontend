// API utility functions for chat backend integration using axios

import { post, get } from './axios.js';

// Authentication API calls
export const authAPI = {
  login: async (email, password) => {
    try {
      const response = await post('/auth/login', { email, password });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  },

  signup: async (name, email, password) => {
    try {
      const response = await post('/auth/signup', { name, email, password });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Signup failed');
    }
  },

  logout: async () => {
    try {
      const response = await post('/auth/logout');
      return response;
    } catch (error) {
      throw new Error(error.message || 'Logout failed');
    }
  },

  getProfile: async () => {
    try {
      const response = await get('/auth/profile');
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get profile');
    }
  },

  verifyToken: async () => {
    try {
      const response = await get('/auth/verify');
      return response;
    } catch (error) {
      throw new Error(error.message || 'Token verification failed');
    }
  },
};

// Chat API calls
export const chatAPI = {
  sendMessage: async (message, chatId = null) => {
    try {
      const response = await post('/chat/message', { message, chatId });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to send message');
    }
  },

  getChatHistory: async (limit = 20, page = 1) => {
    try {
      const response = await get('/chat/history', { limit, page });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to fetch chat history');
    }
  },

  getChat: async (chatId, limit = 50) => {
    try {
      const response = await get(`/chat/${chatId}`, { limit });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to fetch chat');
    }
  },

  createNewChat: async (title = 'New Chat') => {
    try {
      const response = await post('/chat/new', { title });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to create new chat');
    }
  },

  deleteChat: async (chatId) => {
    try {
      const response = await del(`/chat/${chatId}`);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to delete chat');
    }
  },

  updateChatTitle: async (chatId, title) => {
    try {
      const response = await put(`/chat/${chatId}/title`, { title });
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to update chat title');
    }
  },
};

// Utility function to handle API errors
export const handleAPIError = (error) => {
  console.error('API Error:', error);
  return {
    success: false,
    error: error.message || 'An unexpected error occurred',
  };
};
