import axios from 'axios';

const API_BASE_URL = 'https://api.eventradar.com';

export const fetchEvents = async (filters) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/events`, { params: filters });
        return response.data;
    } catch (error) {
        console.error('Error fetching events:', error);
        throw error;
    }
};

export const fetchUserProfile = async (userId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/users/${userId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching user profile:', error);
        throw error;
    }
};

export const updateUserProfile = async (userId, profileData) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/users/${userId}`, profileData);
        return response.data;
    } catch (error) {
        console.error('Error updating user profile:', error);
        throw error;
    }
};

export const createEvent = async (eventData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/events`, eventData);
        return response.data;
    } catch (error) {
        console.error('Error creating event:', error);
        throw error;
    }
};

export const updateEvent = async (eventId, eventData) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/events/${eventId}`, eventData);
        return response.data;
    } catch (error) {
        console.error('Error updating event:', error);
        throw error;
    }
};

export const deleteEvent = async (eventId) => {
    try {
        await axios.delete(`${API_BASE_URL}/events/${eventId}`);
    } catch (error) {
        console.error('Error deleting event:', error);
        throw error;
    }
};