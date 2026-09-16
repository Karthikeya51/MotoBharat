import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import { rideService } from '../../services/rideService';
import { StatCard } from '../../components/ui/StatCard';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';
import { Users, Bike, ClipboardCheck, ShieldAlert, MessageSquare, TrendingUp, PlusCircle, MapPin } from 'lucide-react';
export const AdminDashboardPage = () => {
    const [stats, setStats] = useState(null);
    const [rides, setRides] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function load() {
            try {
                setLoading(true);
                const [statsData, ridesRes] = await Promise.all([
                    adminService.getAdminStats(),
                    rideService.getRides({ limit: 5 })
                ]);
                setStats(statsData);
                setRides(ridesRes.rides);
            }
            finally {
                setLoading(false);
            }
        }
        load();
    }, []);
    if (loading || !stats) {
        return (_jsx("div", { className: "container-fluid py-4", children: _jsx(LoadingSkeleton, { count: 4, height: "120px" }) }));
    }
    return (_jsxs("div", { className: "container-fluid py-2", children: [_jsxs("div", { className: "d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4 pb-3 border-bottom border-secondary border-opacity-25", children: [_jsxs("div", { children: [_jsx("h2", { className: "fw-bolder text-white mb-1", children: "National Operations Console" }), _jsx("p", { className: "text-muted-custom small mb-0", children: "Real-time telemetry and management across 6 chapters and 1,000+ community riders." })] }), _jsxs("div", { className: "d-flex gap-2", children: [_jsxs(Link, { to: "/admin/rides", className: "btn btn-primary btn-sm d-flex align-items-center gap-1", children: [_jsx(PlusCircle, { size: 16 }), _jsx("span", { children: "Create New Ride" })] }), _jsx(Link, { to: "/admin/members", className: "btn btn-secondary btn-sm", children: "Manage Members" })] })] }), _jsxs("div", { className: "row g-3 mb-4", children: [_jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Total Registered Members", value: stats.totalMembers.toLocaleString(), icon: _jsx(Users, { size: 20 }), subtext: "Across 6 city chapters", accent: true }) }), _jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Active Riders This Month", value: stats.activeMembers, icon: _jsx(TrendingUp, { size: 20 }), subtext: "Participating in rides/feed" }) }), _jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Upcoming Chapter Rides", value: stats.upcomingRidesCount, icon: _jsx(Bike, { size: 20 }), subtext: "Active registration open" }) }), _jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Average Attendance Rate", value: stats.averageAttendanceRate, icon: _jsx(ClipboardCheck, { size: 20 }), subtext: "Roster check-in turnout" }) })] }), _jsxs("div", { className: "row g-4 mb-4", children: [_jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Total Registrations", value: stats.totalRegistrations, icon: _jsx(ClipboardCheck, { size: 20 }), subtext: "Confirmed ride slots" }) }), _jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Community Stories", value: stats.communityPostsCount, icon: _jsx(MessageSquare, { size: 20 }), subtext: "User stories & comments" }) }), _jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Active City Chapters", value: stats.chaptersCount, icon: _jsx(MapPin, { size: 20 }), subtext: "Warangal, Hyd, Blr, etc." }) }), _jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Moderation Queue", value: stats.pendingReportsCount, icon: _jsx(ShieldAlert, { size: 20 }), subtext: "Pending safety reviews" }) })] }), _jsxs("div", { className: "card p-4 bg-card-custom mb-4 border-secondary border-opacity-25", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-3", children: [_jsx("h5", { className: "fw-bold text-white mb-0", children: "Upcoming Ride Operations" }), _jsx(Link, { to: "/admin/rides", className: "text-accent small text-decoration-none", children: "View All Rides" })] }), _jsx("div", { className: "table-responsive", children: _jsxs("table", { className: "table table-custom mb-0", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Ride Title" }), _jsx("th", { children: "Chapter" }), _jsx("th", { children: "Date & Roll-out" }), _jsx("th", { children: "Capacity / Reg" }), _jsx("th", { children: "Assigned Leader" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "Actions" })] }) }), _jsx("tbody", { children: rides.map(r => (_jsxs("tr", { children: [_jsx("td", { className: "fw-semibold text-white", children: r.title }), _jsx("td", { children: r.chapterCity }), _jsxs("td", { children: [r.date, " \u2022 ", r.startTime] }), _jsx("td", { children: _jsxs("span", { className: "font-monospace text-light", children: [r.registeredCount, " / ", r.capacity] }) }), _jsx("td", { children: r.leaderName }), _jsx("td", { children: _jsx("span", { className: `badge ${r.status === 'upcoming' ? 'bg-warning bg-opacity-20 text-warning' : 'bg-success bg-opacity-20 text-success'}`, children: r.status }) }), _jsxs("td", { children: [_jsx(Link, { to: `/admin/attendance?rideId=${r.id}`, className: "btn btn-sm btn-outline-primary py-0 px-2 me-2", style: { fontSize: '0.75rem' }, children: "Attendance" }), _jsx(Link, { to: `/rides/${r.slug}`, className: "btn btn-sm btn-outline-secondary py-0 px-2", style: { fontSize: '0.75rem' }, children: "Inspect" })] })] }, r.id))) })] }) })] })] }));
};
