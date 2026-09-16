import { api } from './api';
import { MOCK_USERS } from '../data/mockData';
const CURRENT_USER_KEY = 'motobharat_current_user';
const TOKEN_KEY = 'motobharat_token';

function normalizeUser(user) {
    if (!user)
        return null;
    return {
        ...user,
        id: user.id || user._id?.toString(),
        stats: {
            ridesCompleted: user.stats?.ridesCompleted || 0,
            totalDistanceKm: user.stats?.totalDistanceKm || 0,
            destinationsVisited: user.stats?.destinationsVisited || 0
        },
        badges: Array.isArray(user.badges) ? user.badges : []
    };
}

export const authService = {
    async getCurrentUser() {
        const token = localStorage.getItem(TOKEN_KEY);
        if (!token)
            return null;
        try {
            const data = await api.get('/api/auth/me');
            const user = normalizeUser(data.user);
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
            return user;
        }
        catch {
            // Token invalid or backend unavailable — fall back to cached user
            const raw = localStorage.getItem(CURRENT_USER_KEY);
            return raw ? normalizeUser(JSON.parse(raw)) : null;
        }
    },
    async login(email, password) {
        const data = await api.post('/api/auth/login', { email, password });
        localStorage.setItem(TOKEN_KEY, data.token);
        const user = normalizeUser(data.user);
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
        return user;
    },
    async register(payload) {
        const data = await api.post('/api/auth/register', payload);
        localStorage.setItem(TOKEN_KEY, data.token);
        const user = normalizeUser(data.user);
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
        return user;
    },
    async logout() {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(CURRENT_USER_KEY);
    },
    // Helper for effortless review testing between roles (uses mock data in demo mode)
    async switchUser(role) {
        if (role === 'guest') {
            localStorage.removeItem(TOKEN_KEY);
            localStorage.removeItem(CURRENT_USER_KEY);
            return null;
        }
        const target = MOCK_USERS.find(u => u.role === role) || MOCK_USERS[0];
        localStorage.removeItem(TOKEN_KEY); // demo mode — no real token
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(target));
        return target;
    }
};
