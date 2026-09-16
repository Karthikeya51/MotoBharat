import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { rideService } from '../services/rideService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { RouteMapTimeline } from '../components/rides/RouteMapTimeline';
import { ItineraryView } from '../components/rides/ItineraryView';
import { CapacityBar } from '../components/rides/CapacityBar';
import { RideTypeBadge, DifficultyBadge, RideStatusBadge } from '../components/ui/Badge';
import { Calendar, Clock, MapPin, Navigation, ShieldCheck, CheckCircle2, ArrowLeft, Share2, Bike, FileCheck } from 'lucide-react';
export const RideDetailPage = () => {
    const { slug } = useParams();
    const { user, isAuthenticated } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [ride, setRide] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isRegistered, setIsRegistered] = useState(false);
    const [cancelling, setCancelling] = useState(false);
    useEffect(() => {
        async function fetchRide() {
            if (!slug)
                return;
            try {
                const data = await rideService.getRideBySlug(slug);
                setRide(data);
                if (data && user) {
                    const registered = await rideService.isUserRegistered(data.id, user.id);
                    setIsRegistered(registered);
                }
            }
            finally {
                setLoading(false);
            }
        }
        fetchRide();
    }, [slug, user]);
    const handleCancelRegistration = async () => {
        if (!ride || !user)
            return;
        const confirm = window.confirm('Are you sure you wish to cancel your ride registration?');
        if (!confirm)
            return;
        setCancelling(true);
        try {
            await rideService.cancelRegistration(ride.id, user.id);
            setIsRegistered(false);
            setRide(prev => prev ? { ...prev, registeredCount: Math.max(0, prev.registeredCount - 1) } : null);
            showToast('Ride registration cancelled.', 'info');
        }
        catch {
            showToast('Could not cancel registration.', 'error');
        }
        finally {
            setCancelling(false);
        }
    };
    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: ride?.title,
                text: `Join the MotoBharat pack: ${ride?.title}`,
                url: window.location.href
            }).catch(() => { });
        }
        else {
            navigator.clipboard.writeText(window.location.href);
            showToast('Ride link copied to clipboard!', 'success');
        }
    };
    if (loading) {
        return (_jsxs("div", { className: "container-xl py-5 text-center", children: [_jsx("div", { className: "spinner-border text-accent", role: "status" }), _jsx("p", { className: "text-secondary mt-3 small", children: "Loading ride details..." })] }));
    }
    if (!ride) {
        return (_jsxs("div", { className: "container-xl py-5 text-center", children: [_jsx("h3", { className: "fw-bold text-white mb-3", children: "Ride Not Found" }), _jsx("p", { className: "text-muted-custom mb-4", children: "The requested ride may have expired or changed URL." }), _jsx(Link, { to: "/rides", className: "btn btn-primary", children: "Back to Rides Directory" })] }));
    }
    const formattedDate = new Date(ride.date).toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    const isFull = ride.registeredCount >= ride.capacity;
    return (_jsxs("div", { className: "pb-5", children: [_jsx("div", { className: "position-relative py-5 px-3", style: {
                    background: `linear-gradient(180deg, rgba(10, 13, 19, 0.4) 0%, rgba(10, 13, 19, 0.95) 100%), url("${ride.coverImage}") center/cover no-repeat`,
                    minHeight: '380px',
                    display: 'flex',
                    alignItems: 'flex-end'
                }, children: _jsxs("div", { className: "container-xl position-relative", style: { zIndex: 10 }, children: [_jsxs(Link, { to: "/rides", className: "text-secondary text-decoration-none d-inline-flex align-items-center gap-1 mb-3 small", children: [_jsx(ArrowLeft, { size: 16 }), _jsx("span", { children: "Back to All Rides" })] }), _jsxs("div", { className: "d-flex flex-wrap gap-2 mb-2", children: [_jsx(RideTypeBadge, { type: ride.rideType }), _jsx(DifficultyBadge, { difficulty: ride.difficulty }), _jsx(RideStatusBadge, { status: ride.status })] }), _jsx("h1", { className: "display-6 fw-bolder text-white mb-2", children: ride.title }), _jsxs("div", { className: "d-flex flex-wrap gap-4 text-light small my-3", children: [_jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx(Calendar, { size: 16, className: "text-accent" }), _jsx("span", { children: formattedDate })] }), _jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx(Clock, { size: 16, className: "text-accent" }), _jsxs("span", { children: [ride.startTime, " Roll-out"] })] }), _jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx(Navigation, { size: 16, className: "text-accent" }), _jsxs("span", { children: [ride.distanceKm, " KM (", ride.estimatedDuration, ")"] })] }), _jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx(MapPin, { size: 16, className: "text-accent" }), _jsxs("span", { children: [ride.chapterCity, " Chapter"] })] })] })] }) }), _jsx("div", { className: "container-xl mt-4", children: _jsxs("div", { className: "row g-4", children: [_jsxs("div", { className: "col-lg-8", children: [_jsxs("div", { className: "card p-4 mb-4 bg-card-custom", children: [_jsx("h5", { className: "fw-bold text-white mb-3", children: "About This Ride" }), _jsx("p", { className: "text-light lh-base mb-4", style: { whiteSpace: 'pre-line' }, children: ride.description }), _jsxs("div", { className: "row g-3 p-3 rounded-3 bg-surface border border-secondary border-opacity-15", children: [_jsxs("div", { className: "col-sm-6", children: [_jsx("span", { className: "text-muted-custom small d-block", children: "Start Location / Meeting Point" }), _jsx("span", { className: "fw-semibold text-white", children: ride.meetingPoint })] }), _jsxs("div", { className: "col-sm-6", children: [_jsx("span", { className: "text-muted-custom small d-block", children: "Final Destination" }), _jsx("span", { className: "fw-semibold text-white", children: ride.destination })] })] })] }), _jsx("div", { className: "mb-4", children: _jsx(RouteMapTimeline, { waypoints: ride.routeWaypoints || [], startLocation: ride.startLocation, destination: ride.destination, distanceKm: ride.distanceKm }) }), _jsx("div", { className: "mb-4", children: _jsx(ItineraryView, { items: ride.itinerary || [] }) }), _jsxs("div", { className: "card p-4 mb-4 bg-card-custom border-warning border-opacity-25", children: [_jsxs("div", { className: "d-flex align-items-center gap-2 text-warning fw-bold mb-3", children: [_jsx(ShieldCheck, { size: 20 }), _jsx("span", { children: "Mandatory Ride Safety Guidelines" })] }), _jsx("ul", { className: "list-unstyled d-flex flex-column gap-2 mb-0 small text-light", children: (ride.safetyGuidelines || []).map((guide, idx) => (_jsxs("li", { className: "d-flex align-items-start gap-2", children: [_jsx(CheckCircle2, { size: 16, className: "text-accent flex-shrink-0 mt-1" }), _jsx("span", { children: guide })] }, idx))) })] })] }), _jsx("div", { className: "col-lg-4", children: _jsxs("div", { className: "sticky-top", style: { top: '80px', zIndex: 10 }, children: [_jsxs("div", { className: "card p-4 mb-4 bg-card-custom shadow-lg border-secondary border-opacity-30", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-3", children: [_jsx("span", { className: "fw-bold text-white small text-uppercase font-monospace tracking-wider", children: "Registration Status" }), _jsx("button", { className: "btn btn-sm btn-outline-secondary p-1 px-2 text-secondary", onClick: handleShare, "aria-label": "Share ride", children: _jsx(Share2, { size: 16 }) })] }), _jsx("div", { className: "mb-4", children: _jsx(CapacityBar, { registered: ride.registeredCount, capacity: ride.capacity }) }), isRegistered ? (_jsxs("div", { className: "d-flex flex-column gap-2", children: [_jsxs("div", { className: "p-3 rounded bg-success bg-opacity-15 border border-success border-opacity-30 text-center text-success", children: [_jsxs("div", { className: "d-flex align-items-center justify-content-center gap-2 fw-bold mb-1", children: [_jsx(CheckCircle2, { size: 18 }), _jsx("span", { children: "YOU ARE REGISTERED \u2713" })] }), _jsx("div", { className: "small text-secondary", style: { fontSize: '0.78rem' }, children: "Your slot in the pack is confirmed." })] }), _jsxs(Link, { to: `/rides/${ride.slug}/register?status=confirmed`, className: "btn btn-secondary w-100 d-flex align-items-center justify-content-center gap-2", children: [_jsx(FileCheck, { size: 16, className: "text-accent" }), _jsx("span", { children: "View Digital Ride Pass" })] }), _jsx("button", { className: "btn btn-sm btn-link text-danger text-decoration-none mt-1", onClick: handleCancelRegistration, disabled: cancelling, children: cancelling ? 'Cancelling...' : 'Cancel Registration' })] })) : isFull ? (_jsxs("div", { className: "p-3 rounded bg-danger bg-opacity-15 border border-danger border-opacity-30 text-center text-danger", children: [_jsx("div", { className: "fw-bold mb-1", children: "RIDE AT MAXIMUM CAPACITY" }), _jsxs("div", { className: "small text-secondary", children: ["This ride has reached its limit of ", ride.capacity, " riders. Check upcoming weekend rides."] })] })) : !isAuthenticated ? (_jsxs("div", { className: "d-flex flex-column gap-2", children: [_jsx(Link, { to: `/login?redirect=/rides/${ride.slug}`, className: "btn btn-primary w-100 py-3 fw-bold", children: "LOGIN TO REGISTER" }), _jsxs("div", { className: "text-center text-muted-custom small", children: ["Don't have an account? ", _jsx(Link, { to: "/register", className: "text-accent", children: "Join MotoBharat" })] })] })) : (_jsxs(Link, { to: `/rides/${ride.slug}/register`, className: "btn btn-primary w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2", children: [_jsx(Bike, { size: 18 }), _jsx("span", { children: "REGISTER FOR THIS RIDE" })] })), _jsxs("div", { className: "border-top border-secondary border-opacity-15 mt-4 pt-3 small text-muted-custom", children: [_jsxs("div", { className: "d-flex align-items-center gap-2 mb-1 text-light", children: [_jsx(ShieldCheck, { size: 14, className: "text-success" }), _jsx("span", { children: "Free Community Registration" })] }), _jsxs("div", { className: "d-flex align-items-center gap-2 text-light", children: [_jsx(CheckCircle2, { size: 14, className: "text-success" }), _jsx("span", { children: "Certified Marshal Accompaniment" })] })] })] }), _jsxs("div", { className: "card p-4 bg-card-custom border-secondary border-opacity-25", children: [_jsx("span", { className: "small text-muted-custom text-uppercase fw-bold font-monospace mb-2 d-block", children: "Designated Ride Leader" }), _jsxs("div", { className: "d-flex align-items-center gap-3 mb-3", children: [_jsx("img", { src: ride.leaderAvatar, alt: ride.leaderName, className: "rounded-circle border border-accent", style: { width: '52px', height: '52px', objectFit: 'cover' } }), _jsxs("div", { children: [_jsx("h6", { className: "fw-bold text-white mb-0", children: ride.leaderName }), _jsx("span", { className: "text-accent small font-monospace", children: "Lead Road Captain" })] })] }), _jsx("p", { className: "text-muted-custom small mb-0", style: { fontSize: '0.8rem' }, children: "Responsible for the pre-ride T-CLOCS safety inspection, setting formation pace, and liaising with local emergency checkpoints." })] })] }) })] }) })] }));
};
