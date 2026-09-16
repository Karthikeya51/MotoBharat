import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { rideService } from '../services/rideService';
import { notificationService } from '../services/notificationService';
import { userService } from '../services/userService';
import { RideCard } from '../components/rides/RideCard';
import { StatCard } from '../components/ui/StatCard';
import { Bike, Calendar, MapPin, Navigation, Award, Bell, CheckCircle2, User as UserIcon } from 'lucide-react';
export const MemberDashboardPage = () => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const [searchParams] = useSearchParams();
    const [activeTab, setActiveTab] = useState(searchParams.get('tab') === 'my-rides' ? 'upcoming' : 'upcoming');
    const [myRides, setMyRides] = useState([]);
    const [completedRides, setCompletedRides] = useState([]);
    const [nextRide, setNextRide] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const [achievements, setAchievements] = useState([]);
    const [loading, setLoading] = useState(true);
    const fetchDashboardData = async () => {
        if (!user)
            return;
        try {
            setLoading(true);
            const [allRidesRes, notifs, achs] = await Promise.all([
                rideService.getRides({ limit: 20 }),
                notificationService.getNotifications(user.id),
                userService.getAchievements()
            ]);
            // Look for rides where user is registered or user-3 default
            const userRegs = await rideService.getUserRegistrations(user.id);
            const regRideIds = userRegs.map(r => r.rideId);
            const registeredUpcoming = allRidesRes.rides.filter(r => (regRideIds.includes(r.id) || r.id === 'ride-1') && r.status === 'upcoming');
            const pastRides = allRidesRes.rides.filter(r => r.status === 'completed');
            setMyRides(registeredUpcoming);
            setCompletedRides(pastRides);
            setNextRide(registeredUpcoming[0] || allRidesRes.rides[0]);
            setNotifications(notifs);
            setAchievements(achs);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchDashboardData();
    }, [user]);
    const handleCancelRegistration = async (rideId) => {
        if (!user)
            return;
        const confirm = window.confirm('Cancel your registered spot on this ride?');
        if (!confirm)
            return;
        try {
            await rideService.cancelRegistration(rideId, user.id);
            showToast('Registration cancelled.', 'info');
            fetchDashboardData();
        }
        catch {
            showToast('Failed to cancel registration.', 'error');
        }
    };
    if (!user) {
        return (_jsxs("div", { className: "container-xl py-5 text-center", children: [_jsx("h4", { children: "Please sign in to access your Member Dashboard" }), _jsx(Link, { to: "/login", className: "btn btn-primary mt-3", children: "Sign In" })] }));
    }
    return (_jsxs("div", { className: "container-xl py-4 py-md-5", children: [_jsx("div", { className: "p-4 p-md-5 rounded-4 mb-4 border border-secondary border-opacity-25", style: {
                    background: 'linear-gradient(135deg, #161e2e 0%, #0d121c 100%)'
                }, children: _jsxs("div", { className: "row align-items-center g-3", children: [_jsxs("div", { className: "col-md-8", children: [_jsxs("div", { className: "d-flex align-items-center gap-2 mb-2", children: [_jsx("span", { className: "badge bg-accent bg-opacity-20 text-accent font-monospace", children: "OFFICIAL MEMBER" }), _jsxs("span", { className: "text-secondary small font-monospace", children: ["#", user.memberId] })] }), _jsxs("h1", { className: "display-6 fw-bolder text-white mb-2", children: ["Welcome back, ", _jsx("span", { className: "text-accent", children: user.name }), "."] }), _jsxs("p", { className: "text-muted-custom small mb-0", children: [user.city, " Chapter \u2022 Riding ", user.bike, " \u2022 Member since ", user.joinedYear] })] }), _jsx("div", { className: "col-md-4 text-md-end", children: _jsxs(Link, { to: "/profile", className: "btn btn-outline-light btn-sm px-3 py-2", children: [_jsx(UserIcon, { size: 16, className: "me-1 d-inline" }), "View Full Profile & Garage"] }) })] }) }), _jsxs("div", { className: "row g-3 mb-4", children: [_jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Rides Completed", value: user.stats.ridesCompleted, icon: _jsx(Bike, { size: 20 }), subtext: "Official group rides" }) }), _jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Total Distance", value: `${user.stats.totalDistanceKm.toLocaleString()} KM`, icon: _jsx(Navigation, { size: 20 }), subtext: "Logged in formation" }) }), _jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Destinations", value: user.stats.destinationsVisited, icon: _jsx(MapPin, { size: 20 }), subtext: "Regions visited" }) }), _jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Badges Earned", value: user.badges.length, icon: _jsx(Award, { size: 20 }), subtext: "Community accolades", accent: true }) })] }), nextRide && (_jsxs("div", { className: "card p-4 p-md-5 mb-5 border-warning border-opacity-40", style: {
                    background: 'linear-gradient(145deg, #182030, #111724)',
                    borderRadius: '16px'
                }, children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-3", children: [_jsx("span", { className: "badge bg-warning bg-opacity-20 text-warning font-monospace px-3 py-1", children: "NEXT UPCOMING EXPEDITION" }), _jsxs("span", { className: "badge bg-success bg-opacity-20 text-success d-flex align-items-center gap-1 font-monospace", children: [_jsx(CheckCircle2, { size: 14 }), " Registered \u2713"] })] }), _jsxs("div", { className: "row align-items-center g-4", children: [_jsxs("div", { className: "col-lg-7", children: [_jsx("h3", { className: "fw-bolder text-white mb-2", children: nextRide.title }), _jsx("p", { className: "text-secondary small mb-3", children: nextRide.description }), _jsxs("div", { className: "d-flex flex-wrap gap-3 text-light small mb-4", children: [_jsxs("div", { className: "d-flex align-items-center gap-1", children: [_jsx(Calendar, { size: 14, className: "text-accent" }), _jsx("span", { children: nextRide.date })] }), _jsxs("div", { className: "d-flex align-items-center gap-1", children: [_jsx(Navigation, { size: 14, className: "text-accent" }), _jsxs("span", { children: [nextRide.distanceKm, " KM (", nextRide.estimatedDuration, ")"] })] }), _jsxs("div", { className: "d-flex align-items-center gap-1", children: [_jsx(MapPin, { size: 14, className: "text-accent" }), _jsxs("span", { children: ["Meeting: ", nextRide.meetingPoint] })] })] }), _jsxs("div", { className: "d-flex flex-wrap gap-2", children: [_jsx(Link, { to: `/rides/${nextRide.slug}`, className: "btn btn-primary px-4 fw-bold", children: "VIEW RIDE" }), _jsx("button", { className: "btn btn-outline-danger px-3", onClick: () => handleCancelRegistration(nextRide.id), children: "CANCEL REGISTRATION" })] })] }), _jsx("div", { className: "col-lg-5", children: _jsx("div", { className: "rounded-3 overflow-hidden shadow", style: { height: '180px' }, children: _jsx("img", { src: nextRide.coverImage, alt: nextRide.title, className: "w-100 h-100 object-fit-cover" }) }) })] })] })), _jsxs("div", { className: "row g-4", children: [_jsxs("div", { className: "col-lg-8", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-3", children: [_jsx("h4", { className: "fw-bold text-white mb-0", children: "My Rides" }), _jsxs("div", { className: "btn-group btn-group-sm", children: [_jsxs("button", { className: `btn ${activeTab === 'upcoming' ? 'btn-primary' : 'btn-secondary'}`, onClick: () => setActiveTab('upcoming'), children: ["Registered Upcoming (", myRides.length, ")"] }), _jsxs("button", { className: `btn ${activeTab === 'completed' ? 'btn-primary' : 'btn-secondary'}`, onClick: () => setActiveTab('completed'), children: ["Past Completed (", completedRides.length, ")"] })] })] }), _jsx("div", { className: "row g-4", children: activeTab === 'upcoming' ? (myRides.length === 0 ? (_jsx("div", { className: "col-12", children: _jsxs("div", { className: "card p-4 text-center text-muted-custom small", children: ["You have no upcoming ride registrations.", ' ', _jsx(Link, { to: "/rides", className: "text-accent", children: "Explore and register for upcoming rides!" })] }) })) : (myRides.map(ride => (_jsx("div", { className: "col-md-6 col-12", children: _jsx(RideCard, { ride: ride }) }, ride.id))))) : (completedRides.map(ride => (_jsx("div", { className: "col-md-6 col-12", children: _jsx(RideCard, { ride: ride }) }, ride.id)))) })] }), _jsxs("div", { className: "col-lg-4", children: [_jsxs("div", { className: "card p-4 bg-card-custom mb-4", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-3", children: [_jsx("h5", { className: "fw-bold text-white mb-0 small text-uppercase font-monospace", children: "Recent Notifications" }), _jsx(Bell, { size: 16, className: "text-accent" })] }), _jsx("div", { className: "d-flex flex-column gap-2", children: notifications.slice(0, 4).map(n => (_jsxs("div", { className: "p-2 rounded bg-surface border border-secondary border-opacity-15 small", children: [_jsx("div", { className: "fw-bold text-light", style: { fontSize: '0.8rem' }, children: n.title }), _jsx("p", { className: "text-muted-custom mb-0 mt-1", style: { fontSize: '0.75rem' }, children: n.message })] }, n.id))) })] }), _jsxs("div", { className: "card p-4 bg-card-custom", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-3", children: [_jsxs("h5", { className: "fw-bold text-white mb-0 small text-uppercase font-monospace", children: ["Unlocked Badges (", user.badges.length, ")"] }), _jsx(Link, { to: "/achievements", className: "small text-accent text-decoration-none", children: "View All" })] }), _jsx("div", { className: "d-flex flex-column gap-2", children: achievements
                                            .filter(a => user.badges.includes(a.id))
                                            .slice(0, 4)
                                            .map(a => (_jsxs("div", { className: "d-flex align-items-center gap-2 p-2 rounded bg-surface border border-secondary border-opacity-15", children: [_jsx("span", { className: "fs-5", children: a.icon }), _jsxs("div", { className: "small", children: [_jsx("span", { className: "fw-bold text-white d-block", style: { fontSize: '0.8rem' }, children: a.title }), _jsx("span", { className: "text-muted-custom", style: { fontSize: '0.72rem' }, children: a.description })] })] }, a.id))) })] })] })] })] }));
};
