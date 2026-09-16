import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { userService } from '../services/userService';
import { Modal } from '../components/ui/Modal';
import { StatCard } from '../components/ui/StatCard';
import { Bike, MapPin, Calendar, Award, Navigation, ShieldCheck, Edit3, Wrench } from 'lucide-react';
export const RiderProfilePage = () => {
    const { id } = useParams();
    const { user: currentUser } = useAuth();
    const { showToast } = useToast();
    const [profileUser, setProfileUser] = useState(null);
    const [achievements, setAchievements] = useState([]);
    const [loading, setLoading] = useState(true);
    // Edit modal
    const [editOpen, setEditOpen] = useState(false);
    const [bio, setBio] = useState('');
    const [bike, setBike] = useState('');
    const [city, setCity] = useState('');
    const [phone, setPhone] = useState('');
    const [saving, setSaving] = useState(false);
    useEffect(() => {
        async function fetchProfile() {
            try {
                setLoading(true);
                const achs = await userService.getAchievements();
                setAchievements(achs);
                if (id) {
                    const found = await userService.getUserById(id);
                    setProfileUser(found || currentUser);
                }
                else {
                    setProfileUser(currentUser);
                }
            }
            finally {
                setLoading(false);
            }
        }
        fetchProfile();
    }, [id, currentUser]);
    useEffect(() => {
        if (profileUser) {
            setBio(profileUser.bio || '');
            setBike(profileUser.bike || '');
            setCity(profileUser.city || '');
            setPhone(profileUser.phone || '');
        }
    }, [profileUser]);
    const handleSaveProfile = async (e) => {
        e.preventDefault();
        if (!profileUser)
            return;
        setSaving(true);
        try {
            const updated = await userService.updateUser(profileUser.id, {
                bio,
                bike,
                city,
                phone
            });
            setProfileUser(updated);
            setEditOpen(false);
            showToast('Profile updated successfully!', 'success');
        }
        catch {
            showToast('Failed to update profile.', 'error');
        }
        finally {
            setSaving(false);
        }
    };
    if (loading) {
        return (_jsx("div", { className: "container-xl py-5 text-center", children: _jsx("div", { className: "spinner-border text-accent", role: "status" }) }));
    }
    if (!profileUser) {
        return (_jsxs("div", { className: "container-xl py-5 text-center", children: [_jsx("h3", { children: "User not found" }), _jsx(Link, { to: "/", className: "btn btn-primary mt-3", children: "Back to Home" })] }));
    }
    const isOwnProfile = currentUser?.id === profileUser.id;
    return (_jsxs("div", { className: "container-xl py-4 py-md-5", children: [_jsx("div", { className: "card p-4 p-md-5 mb-4 position-relative overflow-hidden border-secondary border-opacity-25", style: {
                    background: 'linear-gradient(135deg, #161e2e 0%, #0d121c 100%)',
                    borderRadius: '16px'
                }, children: _jsxs("div", { className: "row align-items-center g-4", children: [_jsx("div", { className: "col-auto", children: _jsxs("div", { className: "position-relative", children: [_jsx("img", { src: profileUser.avatar, alt: profileUser.name, className: "rounded-circle border border-3 border-warning shadow-lg", style: { width: '110px', height: '110px', objectFit: 'cover' } }), _jsx("span", { className: "position-absolute bottom-0 end-0 p-2 rounded-circle bg-accent text-white shadow", title: "Verified MotoBharat Member", children: _jsx(ShieldCheck, { size: 16 }) })] }) }), _jsxs("div", { className: "col", children: [_jsxs("div", { className: "d-flex flex-wrap align-items-center gap-2 mb-1", children: [_jsx("h2", { className: "fw-bolder text-white mb-0", children: profileUser.name }), _jsx("span", { className: "badge bg-secondary font-monospace text-accent px-2 py-1", children: profileUser.memberId }), _jsx("span", { className: "badge bg-surface text-light text-uppercase font-monospace small", children: profileUser.role === 'admin' ? 'National Admin' : profileUser.role === 'lead' ? 'Chapter Lead' : 'Rider' })] }), _jsxs("div", { className: "d-flex flex-wrap gap-3 text-secondary small my-2", children: [_jsxs("span", { className: "d-flex align-items-center gap-1", children: [_jsx(MapPin, { size: 14, className: "text-accent" }), profileUser.city, " Chapter"] }), _jsxs("span", { className: "d-flex align-items-center gap-1", children: [_jsx(Bike, { size: 14, className: "text-accent" }), profileUser.bike] }), _jsxs("span", { className: "d-flex align-items-center gap-1", children: [_jsx(Calendar, { size: 14, className: "text-accent" }), "Joined ", profileUser.joinedYear] })] }), _jsx("p", { className: "text-light small mb-0 mt-2", style: { maxWidth: '650px', lineHeight: '1.5' }, children: profileUser.bio })] }), isOwnProfile && (_jsx("div", { className: "col-12 col-md-auto text-md-end", children: _jsxs("button", { className: "btn btn-outline-secondary btn-sm d-flex align-items-center gap-1", onClick: () => setEditOpen(true), children: [_jsx(Edit3, { size: 14 }), _jsx("span", { children: "Edit Profile" })] }) }))] }) }), _jsxs("div", { className: "row g-3 mb-4", children: [_jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Rides Completed", value: profileUser.stats.ridesCompleted, icon: _jsx(Bike, { size: 20 }), subtext: "Zero incident record" }) }), _jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Total Distance", value: `${profileUser.stats.totalDistanceKm.toLocaleString()} KM`, icon: _jsx(Navigation, { size: 20 }), subtext: "Disciplined touring" }) }), _jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Destinations", value: profileUser.stats.destinationsVisited, icon: _jsx(MapPin, { size: 20 }), subtext: "District regions" }) }), _jsx("div", { className: "col-6 col-lg-3", children: _jsx(StatCard, { label: "Achievements", value: profileUser.badges.length, icon: _jsx(Award, { size: 20 }), subtext: "Community badges", accent: true }) })] }), _jsxs("div", { className: "row g-4", children: [_jsx("div", { className: "col-lg-8", children: _jsxs("div", { className: "card p-4 bg-card-custom mb-4", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-4 border-bottom border-secondary border-opacity-25 pb-3", children: [_jsxs("div", { children: [_jsx("h5", { className: "fw-bold text-white mb-1", children: "Earned Accolades & Badges" }), _jsx("div", { className: "text-muted-custom small", children: "Recognizing safety, camaraderie, volunteering, and distance milestones." })] }), _jsx(Link, { to: "/achievements", className: "btn btn-sm btn-outline-primary", children: "View All Badges" })] }), _jsx("div", { className: "row g-3", children: achievements.map(badge => {
                                        const isUnlocked = profileUser.badges.includes(badge.id);
                                        return (_jsx("div", { className: "col-sm-6 col-12", children: _jsx("div", { className: `p-3 rounded-3 h-100 border transition-all ${isUnlocked
                                                    ? 'bg-surface border-warning border-opacity-40 shadow-sm'
                                                    : 'bg-dark bg-opacity-25 border-secondary border-opacity-15 opacity-50'}`, children: _jsxs("div", { className: "d-flex align-items-center gap-3", children: [_jsx("span", { className: "fs-3", children: badge.icon }), _jsxs("div", { children: [_jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx("span", { className: "fw-bold text-white small", children: badge.title }), isUnlocked && (_jsx("span", { className: "badge bg-success bg-opacity-25 text-success", style: { fontSize: '0.65rem' }, children: "UNLOCKED" }))] }), _jsx("p", { className: "text-muted-custom small mb-0 mt-1", style: { fontSize: '0.75rem' }, children: badge.description })] })] }) }) }, badge.id));
                                    }) })] }) }), _jsx("div", { className: "col-lg-4", children: _jsxs("div", { className: "card p-4 bg-card-custom mb-4", children: [_jsxs("div", { className: "d-flex align-items-center gap-2 mb-3 border-bottom border-secondary border-opacity-25 pb-2", children: [_jsx(Wrench, { size: 18, className: "text-accent" }), _jsx("h5", { className: "fw-bold text-white mb-0 small text-uppercase font-monospace", children: "The Rider Garage" })] }), _jsxs("div", { className: "p-3 rounded-3 bg-surface border border-secondary border-opacity-20 mb-3", children: [_jsx("div", { className: "text-muted-custom small font-monospace", children: "PRIMARY MOTORCYCLE" }), _jsx("h6", { className: "fw-bold text-white mb-2", children: profileUser.bike }), _jsxs("div", { className: "d-flex flex-column gap-1 small text-secondary", children: [_jsxs("div", { className: "d-flex justify-content-between", children: [_jsx("span", { children: "Safety Gear:" }), _jsx("span", { className: "text-success fw-semibold", children: "ECE 22.06 Full Suit" })] }), _jsxs("div", { className: "d-flex justify-content-between", children: [_jsx("span", { children: "Luggage System:" }), _jsx("span", { className: "text-light", children: "Soft Waterproof Panniers" })] }), _jsxs("div", { className: "d-flex justify-content-between", children: [_jsx("span", { children: "Emergency Toolkit:" }), _jsx("span", { className: "text-light", children: "Tire Inflator + Tubeless Kit" })] })] })] }), _jsxs("div", { className: "p-3 rounded-3 bg-surface border border-secondary border-opacity-20", children: [_jsx("div", { className: "fw-semibold text-white small mb-1", children: "Riding Philosophy" }), _jsx("p", { className: "text-muted-custom small mb-0", style: { fontSize: '0.78rem' }, children: "\"Enjoy the journey, protect the pack, return with stories.\"" })] })] }) })] }), isOwnProfile && (_jsx(Modal, { isOpen: editOpen, onClose: () => setEditOpen(false), title: "Edit Rider Profile", children: _jsxs("form", { onSubmit: handleSaveProfile, className: "d-flex flex-column gap-3", children: [_jsxs("div", { children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Home Chapter / City" }), _jsxs("select", { className: "form-select", value: city, onChange: e => setCity(e.target.value), children: [_jsx("option", { value: "Warangal", children: "Warangal" }), _jsx("option", { value: "Hyderabad", children: "Hyderabad" }), _jsx("option", { value: "Karimnagar", children: "Karimnagar" }), _jsx("option", { value: "Vijayawada", children: "Vijayawada" }), _jsx("option", { value: "Bengaluru", children: "Bengaluru" }), _jsx("option", { value: "Chennai", children: "Chennai" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Current Motorcycle" }), _jsx("input", { type: "text", className: "form-control", required: true, value: bike, onChange: e => setBike(e.target.value) })] }), _jsxs("div", { children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Phone / WhatsApp" }), _jsx("input", { type: "text", className: "form-control", value: phone, onChange: e => setPhone(e.target.value) })] }), _jsxs("div", { children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Rider Bio" }), _jsx("textarea", { className: "form-control", rows: 3, value: bio, onChange: e => setBio(e.target.value) })] }), _jsxs("div", { className: "d-flex justify-content-end gap-2 mt-2 pt-2 border-top border-secondary border-opacity-25", children: [_jsx("button", { type: "button", className: "btn btn-secondary px-3", onClick: () => setEditOpen(false), children: "Cancel" }), _jsx("button", { type: "submit", className: "btn btn-primary px-4", disabled: saving, children: saving ? 'Saving...' : 'Save Profile' })] })] }) }))] }));
};
