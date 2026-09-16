import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { MainLayout } from './layouts/MainLayout';
import { AdminLayout } from './layouts/AdminLayout';
// Pages
import { HomePage } from './pages/HomePage';
import { RidesPage } from './pages/RidesPage';
import { RideDetailPage } from './pages/RideDetailPage';
import { RideRegistrationPage } from './pages/RideRegistrationPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { MemberDashboardPage } from './pages/MemberDashboardPage';
import { RiderProfilePage } from './pages/RiderProfilePage';
import { CommunityPage } from './pages/CommunityPage';
import { ChaptersPage } from './pages/ChaptersPage';
import { ChapterDetailPage } from './pages/ChapterDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { SafetyPage } from './pages/SafetyPage';
import { AboutPage } from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';
// Admin Pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminMembersPage } from './pages/admin/AdminMembersPage';
import { AdminRidesPage } from './pages/admin/AdminRidesPage';
import { AdminAttendancePage } from './pages/admin/AdminAttendancePage';
import { AdminModerationPage } from './pages/admin/AdminModerationPage';
import { AdminAnalyticsPage } from './pages/admin/AdminAnalyticsPage';
import { AdminPartnersPage } from './pages/admin/AdminPartnersPage';
export const App = () => {
    return (_jsx(BrowserRouter, { children: _jsx(AuthProvider, { children: _jsx(ToastProvider, { children: _jsxs(Routes, { children: [_jsxs(Route, { element: _jsx(MainLayout, {}), children: [_jsx(Route, { path: "/", element: _jsx(HomePage, {}) }), _jsx(Route, { path: "/rides", element: _jsx(RidesPage, {}) }), _jsx(Route, { path: "/rides/:slug", element: _jsx(RideDetailPage, {}) }), _jsx(Route, { path: "/rides/:slug/register", element: _jsx(RideRegistrationPage, {}) }), _jsx(Route, { path: "/community", element: _jsx(CommunityPage, {}) }), _jsx(Route, { path: "/chapters", element: _jsx(ChaptersPage, {}) }), _jsx(Route, { path: "/chapters/:slug", element: _jsx(ChapterDetailPage, {}) }), _jsx(Route, { path: "/gallery", element: _jsx(GalleryPage, {}) }), _jsx(Route, { path: "/achievements", element: _jsx(AchievementsPage, {}) }), _jsx(Route, { path: "/safety", element: _jsx(SafetyPage, {}) }), _jsx(Route, { path: "/about", element: _jsx(AboutPage, {}) }), _jsx(Route, { path: "/dashboard", element: _jsx(MemberDashboardPage, {}) }), _jsx(Route, { path: "/profile", element: _jsx(RiderProfilePage, {}) }), _jsx(Route, { path: "/profile/:id", element: _jsx(RiderProfilePage, {}) }), _jsx(Route, { path: "/login", element: _jsx(LoginPage, {}) }), _jsx(Route, { path: "/register", element: _jsx(RegisterPage, {}) })] }), _jsxs(Route, { path: "/admin", element: _jsx(AdminLayout, {}), children: [_jsx(Route, { index: true, element: _jsx(AdminDashboardPage, {}) }), _jsx(Route, { path: "members", element: _jsx(AdminMembersPage, {}) }), _jsx(Route, { path: "rides", element: _jsx(AdminRidesPage, {}) }), _jsx(Route, { path: "attendance", element: _jsx(AdminAttendancePage, {}) }), _jsx(Route, { path: "moderation", element: _jsx(AdminModerationPage, {}) }), _jsx(Route, { path: "analytics", element: _jsx(AdminAnalyticsPage, {}) }), _jsx(Route, { path: "partners", element: _jsx(AdminPartnersPage, {}) })] }), _jsx(Route, { path: "*", element: _jsx(NotFoundPage, {}) })] }) }) }) }));
};
export default App;
