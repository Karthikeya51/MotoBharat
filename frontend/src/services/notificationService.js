import { MOCK_NOTIFICATIONS } from '../data/mockData';
const NOTIFS_STORAGE_KEY = 'motobharat_notifications_list';
function getStoredNotifications() {
    try {
        const raw = localStorage.getItem(NOTIFS_STORAGE_KEY);
        if (raw)
            return JSON.parse(raw);
    }
    catch {
        // fallback
    }
    localStorage.setItem(NOTIFS_STORAGE_KEY, JSON.stringify(MOCK_NOTIFICATIONS));
    return MOCK_NOTIFICATIONS;
}
export const notificationService = {
    async getNotifications(_userId) {
        return getStoredNotifications();
    },
    async markAsRead(id) {
        const notifs = getStoredNotifications();
        const target = notifs.find(n => n.id === id);
        if (target) {
            target.isRead = true;
            localStorage.setItem(NOTIFS_STORAGE_KEY, JSON.stringify(notifs));
        }
    },
    async markAllAsRead(_userId) {
        const notifs = getStoredNotifications();
        notifs.forEach(n => { n.isRead = true; });
        localStorage.setItem(NOTIFS_STORAGE_KEY, JSON.stringify(notifs));
    }
};
