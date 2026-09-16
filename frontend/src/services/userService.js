import { MOCK_USERS, MOCK_ACHIEVEMENTS } from '../data/mockData';
const USERS_STORAGE_KEY = 'motobharat_users_list';
function getStoredUsers() {
    try {
        const raw = localStorage.getItem(USERS_STORAGE_KEY);
        if (raw)
            return JSON.parse(raw);
    }
    catch {
        // fallback
    }
    return MOCK_USERS;
}
function saveUsers(users) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}
export const userService = {
    async getUsers(params = {}) {
        const all = getStoredUsers();
        let filtered = [...all];
        if (params.search && params.search.trim() !== '') {
            const q = params.search.toLowerCase().trim();
            filtered = filtered.filter(u => u.name.toLowerCase().includes(q) ||
                u.email.toLowerCase().includes(q) ||
                u.city.toLowerCase().includes(q) ||
                u.bike.toLowerCase().includes(q) ||
                u.memberId.toLowerCase().includes(q));
        }
        if (params.city && params.city !== 'All') {
            filtered = filtered.filter(u => u.city.toLowerCase() === params.city?.toLowerCase());
        }
        if (params.status && params.status !== 'All') {
            filtered = filtered.filter(u => u.status === params.status);
        }
        if (params.role && params.role !== 'All') {
            filtered = filtered.filter(u => u.role === params.role);
        }
        const total = filtered.length;
        const page = params.page || 1;
        const limit = params.limit || 10;
        const totalPages = Math.ceil(total / limit) || 1;
        const paginated = filtered.slice((page - 1) * limit, page * limit);
        return { users: paginated, total, totalPages };
    },
    async getUserById(id) {
        const users = getStoredUsers();
        return users.find(u => u.id === id || u.memberId === id) || null;
    },
    async updateUser(id, updates) {
        const users = getStoredUsers();
        const idx = users.findIndex(u => u.id === id);
        if (idx === -1)
            throw new Error('User not found');
        users[idx] = { ...users[idx], ...updates };
        saveUsers(users);
        // If current user, update session
        try {
            const currentRaw = localStorage.getItem('motobharat_current_user');
            if (currentRaw) {
                const cur = JSON.parse(currentRaw);
                if (cur.id === id) {
                    localStorage.setItem('motobharat_current_user', JSON.stringify(users[idx]));
                }
            }
        }
        catch {
            // ignore
        }
        return users[idx];
    },
    async getAchievements() {
        return MOCK_ACHIEVEMENTS;
    }
};
