/**
 * Keeperlink API Client
 * Handles all communication with the backend
 */

const API_BASE = '/api';

// Store token
let authToken = localStorage.getItem('keeperlink_token');
let currentUser = JSON.parse(localStorage.getItem('keeperlink_user') || 'null');

// Helper for API calls
async function apiCall(endpoint, options = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...(authToken && { 'Authorization': `Bearer ${authToken}` })
    };

    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers: { ...headers, ...options.headers }
        });

        // Check if response is JSON before parsing
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
            // Server returned HTML or other non-JSON (likely an error page)
            const text = await response.text();
            console.error('API returned non-JSON response:', text.substring(0, 200));
            throw new Error('Server error - please check your connection');
        }

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'API Error');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Auth functions
const api = {
    // Auth
    async register(email, password, name) {
        const data = await apiCall('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ email, password, name })
        });
        setAuth(data.token, data.user);
        return data;
    },

    async login(email, password) {
        const data = await apiCall('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
        setAuth(data.token, data.user);
        return data;
    },

    logout() {
        authToken = null;
        currentUser = null;
        localStorage.removeItem('keeperlink_token');
        localStorage.removeItem('keeperlink_user');
    },

    getUser() {
        return currentUser;
    },

    isLoggedIn() {
        return !!authToken;
    },

    // Links
    async getLinks() {
        return apiCall('/links');
    },

    async createLink(url, title, category, reminder = false, folderId = 0) {
        return apiCall('/links', {
            method: 'POST',
            body: JSON.stringify({ url, title, category, reminder, folderId })
        });
    },

    async updateLink(id, updates) {
        return apiCall(`/links/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updates)
        });
    },

    async deleteLink(id) {
        return apiCall(`/links/${id}`, { method: 'DELETE' });
    },

    async importLinks(links) {
        return apiCall('/links/import', {
            method: 'POST',
            body: JSON.stringify({ links })
        });
    },

    async syncLinks(localLinks) {
        return apiCall('/links/sync', {
            method: 'POST',
            body: JSON.stringify({ localLinks })
        });
    },

    // Categories
    async getCategories() {
        return apiCall('/categories');
    },

    async createCategory(name) {
        return apiCall('/categories', {
            method: 'POST',
            body: JSON.stringify({ name })
        });
    },

    async deleteCategory(id) {
        return apiCall(`/categories/${id}`, { method: 'DELETE' });
    },

    // Groups
    async getGroups() {
        return apiCall('/groups');
    },

    async getGroup(id) {
        return apiCall(`/groups/${id}`);
    },

    async createGroup(name) {
        return apiCall('/groups', {
            method: 'POST',
            body: JSON.stringify({ name })
        });
    },

    async joinGroup(inviteCode) {
        return apiCall('/groups/join', {
            method: 'POST',
            body: JSON.stringify({ inviteCode })
        });
    },

    async shareLink(groupId, linkId) {
        return apiCall(`/groups/${groupId}/share`, {
            method: 'POST',
            body: JSON.stringify({ linkId })
        });
    },

    async leaveGroup(id) {
        return apiCall(`/groups/${id}/leave`, { method: 'DELETE' });
    },

    async deleteGroup(id) {
        return apiCall(`/groups/${id}`, { method: 'DELETE' });
    }
};

function setAuth(token, user) {
    authToken = token;
    currentUser = user;
    localStorage.setItem('keeperlink_token', token);
    localStorage.setItem('keeperlink_user', JSON.stringify(user));
}

// Export
window.api = api;
