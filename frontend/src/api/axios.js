// src/api/axios.js (Phase 5 spec)
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000/api', // Pointing to your Node Server (port 3000, not 5000)
});

// Middleware: Attach Token to every request if we have one
api.interceptors.request.use((config) => {
    console.log('📡 [API]', config.method.toUpperCase(), config.url)
    
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
        console.log('📡 [API] Token attached')
    }
    
    return config;
});

// Add response interceptor for debugging
api.interceptors.response.use(
    (response) => {
        console.log('📡 [API] Response:', response.status, '|', response.config.url)
        return response;
    },
    (error) => {
        console.error('📡 [API] Error:', error.message)
        if (error.response) {
            console.error('📡 [API] Status:', error.response.status, '| Data:', error.response.data)
        }
        return Promise.reject(error);
    }
);

export default api;
