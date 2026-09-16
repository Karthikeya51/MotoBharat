import { api } from './api';
import { MOCK_RIDES } from '../data/mockData';
/** Apply client-side-only filters (distance, difficulty, openSeats) that the API doesn't support */
function applyLocalFilters(rides, params) {
    let filtered = [...rides];
    if (params.difficulty && params.difficulty !== 'All') {
        filtered = filtered.filter(r => r.difficulty === params.difficulty);
    }
    if (params.distanceRange && params.distanceRange !== 'All') {
        switch (params.distanceRange) {
            case '< 150 KM':
                filtered = filtered.filter(r => r.distanceKm < 150);
                break;
            case '150-300 KM':
                filtered = filtered.filter(r => r.distanceKm >= 150 && r.distanceKm <= 300);
                break;
            case '300-600 KM':
                filtered = filtered.filter(r => r.distanceKm > 300 && r.distanceKm <= 600);
                break;
            case '600+ KM':
                filtered = filtered.filter(r => r.distanceKm > 600);
                break;
        }
    }
    if (params.openSeatsOnly) {
        filtered = filtered.filter(r => (r.registeredCount ?? 0) < r.capacity);
    }
    return filtered;
}
export const rideService = {
    async getRides(params = {}) {
        try {
            const query = new URLSearchParams();
            if (params.status)
                query.set('status', params.status);
            if (params.type && params.type !== 'All')
                query.set('type', params.type);
            if (params.city && params.city !== 'All')
                query.set('city', params.city);
            if (params.search)
                query.set('search', params.search);
            query.set('page', String(params.page || 1));
            query.set('limit', String(params.limit || 9));
            const data = await api.get(`/api/rides?${query}`);
            const filtered = applyLocalFilters(data.rides, params);
            return { rides: filtered, total: filtered.length, totalPages: Math.ceil(filtered.length / (params.limit || 9)) || 1 };
        }
        catch {
            // Fallback to mock data if backend is unreachable
            const all = MOCK_RIDES.filter(r => !params.status || r.status === params.status);
            const filtered = applyLocalFilters(all, params);
            const page = params.page || 1;
            const limit = params.limit || 9;
            return {
                rides: filtered.slice((page - 1) * limit, page * limit),
                total: filtered.length,
                totalPages: Math.ceil(filtered.length / limit) || 1
            };
        }
    },
    async getUpcomingRides(limit = 4) {
        try {
            const data = await api.get(`/api/rides?status=upcoming&limit=${limit}`);
            return data.rides;
        }
        catch {
            return MOCK_RIDES.filter(r => r.status === 'upcoming').slice(0, limit);
        }
    },
    async getRideBySlug(slug) {
        try {
            const data = await api.get(`/api/rides/${slug}`);
            return data.ride;
        }
        catch {
            return MOCK_RIDES.find(r => r.slug === slug || r.id === slug) || null;
        }
    },
    async isUserRegistered(_rideId, _userId) {
        // Checked via the registration flow; placeholder for local state
        return false;
    },
    async getUserRegistrations(_userId) {
        return [];
    },
    async registerForRide(data) {
        const { rideId, ...body } = data;
        const result = await api.post(`/api/rides/${rideId}/register`, body);
        return result.registration;
    },
    async cancelRegistration(rideId, _userId) {
        await api.delete(`/api/rides/${rideId}/register`);
    },
    async createRide(rideData) {
        // Admin operation — extend when admin ride-creation endpoint is added
        throw new Error('createRide via API not yet implemented');
    },
    async updateRide(id, updates) {
        throw new Error('updateRide via API not yet implemented');
    },
    async cancelRide(id) {
        throw new Error('cancelRide via API not yet implemented');
    }
};
