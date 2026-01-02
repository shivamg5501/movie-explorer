/**
 * API Service - Handles all API calls to the backend
 * Uses axios for HTTP requests
 */

import axios from 'axios';

// Base URL for API - can be configured via environment variable
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Create axios instance with default config
const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

/**
 * Movie API calls
 */
export const movieAPI = {
  // Get all movies with optional filters
  getMovies: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.genre) params.append('genre', filters.genre);
    if (filters.director) params.append('director', filters.director);
    if (filters.actor) params.append('actor', filters.actor);
    if (filters.year) params.append('year', filters.year);
    
    const response = await api.get(`/movies?${params.toString()}`);
    return response.data;
  },

  // Get movie details by ID
  getMovieDetail: async (id) => {
    const response = await api.get(`/movies/${id}`);
    return response.data;
  },
};

/**
 * Actor API calls
 */
export const actorAPI = {
  // Get all actors with optional filters
  getActors: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.movie) params.append('movie', filters.movie);
    if (filters.genre) params.append('genre', filters.genre);
    
    const response = await api.get(`/actors?${params.toString()}`);
    return response.data;
  },

  // Get actor details by ID
  getActorDetail: async (id) => {
    const response = await api.get(`/actors/${id}`);
    return response.data;
  },
};

/**
 * Director API calls
 */
export const directorAPI = {
  // Get all directors
  getDirectors: async () => {
    const response = await api.get('/directors');
    return response.data;
  },

  // Get director details by ID
  getDirectorDetail: async (id) => {
    const response = await api.get(`/directors/${id}`);
    return response.data;
  },
};

/**
 * Genre API calls
 */
export const genreAPI = {
  // Get all genres
  getGenres: async () => {
    const response = await api.get('/genres');
    return response.data;
  },

  // Get genre details by ID
  getGenreDetail: async (id) => {
    const response = await api.get(`/genres/${id}`);
    return response.data;
  },
};

/**
 * Health check
 */
export const healthCheck = async () => {
  const response = await api.get('/health');
  return response.data;
};

export default api;
