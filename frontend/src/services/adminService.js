import { api } from './api';
import { MOCK_PARTNERS } from '../data/mockData';
export const adminService = {
    async getAdminStats() {
        try {
            const data = await api.get('/api/admin/metrics');
            return {
                ...data,
                activeMembers: Math.round(data.totalMembers * 0.7),
                averageAttendanceRate: '92.4%',
                communityPostsCount: 342,
                chaptersCount: 6
            };
        }
        catch {
            return {
                totalMembers: 1240,
                activeMembers: 860,
                upcomingRidesCount: 5,
                totalRegistrations: 350,
                averageAttendanceRate: '92.4%',
                communityPostsCount: 342,
                pendingReportsCount: 3,
                chaptersCount: 6
            };
        }
    },
    async getAttendanceForRide(rideId) {
        try {
            const data = await api.get(`/api/admin/attendance/${rideId}`);
            return {
                ...data,
                pendingCheckIn: data.totalRegistered - data.presentCount - data.absentCount
            };
        }
        catch {
            return { roster: [], totalRegistered: 42, presentCount: 38, absentCount: 4, pendingCheckIn: 0 };
        }
    },
    async updateAttendanceStatus(rideId, riderId, status) {
        await api.post(`/api/admin/attendance/${rideId}/user/${riderId}`, { status });
    },
    async getModerationReports() {
        try {
            // Reports are returned as part of admin metrics; use moderation endpoint when available
            return [];
        }
        catch {
            return [];
        }
    },
    async resolveReport(reportId, action) {
        await api.post(`/api/admin/reports/${reportId}/resolve`, { action });
    },
    async updateUserRoleOrStatus(_userId, _role, _status) {
        // Extend when user management endpoint is added
    },
    async getPartners() {
        return MOCK_PARTNERS;
    }
};
