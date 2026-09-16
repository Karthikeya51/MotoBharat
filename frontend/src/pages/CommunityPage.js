import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { communityService } from '../services/communityService';
import { PostCard } from '../components/community/PostCard';
import { CreatePostModal } from '../components/community/CreatePostModal';
import { LoadingSkeleton } from '../components/ui/LoadingSkeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { useAuth } from '../context/AuthContext';
import { PlusCircle, MessageSquare, Filter, ShieldCheck } from 'lucide-react';
export const CommunityPage = () => {
    const { isAuthenticated } = useAuth();
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedType, setSelectedType] = useState('All');
    const [selectedCity, setSelectedCity] = useState('All');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const categories = [
        'All',
        'Ride Story',
        'Achievement',
        'Bike',
        'Travel',
        'Question',
        'Announcement'
    ];
    const cities = ['All', 'Warangal', 'Hyderabad', 'Karimnagar', 'Vijayawada', 'Bengaluru', 'Chennai'];
    const fetchPosts = async () => {
        try {
            setLoading(true);
            const res = await communityService.getPosts({
                type: selectedType,
                city: selectedCity,
                limit: 20
            });
            setPosts(res.posts);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchPosts();
    }, [selectedType, selectedCity]);
    return (_jsxs("div", { className: "container-xl py-4 py-md-5", children: [_jsxs("div", { className: "d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4 pb-3 border-bottom border-secondary border-opacity-25", children: [_jsxs("div", { children: [_jsx("div", { className: "text-accent fw-bold small text-uppercase font-monospace tracking-wider mb-1", children: "THE RIDER BROTHERHOOD" }), _jsx("h1", { className: "display-5 fw-bolder text-white mb-1", children: "COMMUNITY FEED" }), _jsx("p", { className: "text-muted-custom small mb-0", children: "Share highway stories, ask technical questions, celebrate distance milestones, and connect with riders." })] }), isAuthenticated ? (_jsxs("button", { className: "btn btn-primary px-4 py-2 fw-bold d-flex align-items-center gap-2", onClick: () => setShowCreateModal(true), children: [_jsx(PlusCircle, { size: 18 }), _jsx("span", { children: "Create New Post" })] })) : (_jsx("div", { className: "text-muted-custom small", children: "Sign in to share posts and like stories" }))] }), _jsxs("div", { className: "row g-4", children: [_jsxs("div", { className: "col-lg-8", children: [_jsx("div", { className: "d-flex gap-2 overflow-auto pb-2 mb-4 scrollbar-none", children: categories.map(cat => (_jsx("button", { className: `btn btn-sm text-nowrap rounded-pill px-3 py-1 ${selectedType === cat ? 'btn-primary' : 'btn-secondary'}`, onClick: () => setSelectedType(cat), children: cat === 'All' ? 'All Stories' : cat }, cat))) }), loading ? (_jsx(LoadingSkeleton, { count: 3, height: "280px" })) : posts.length === 0 ? (_jsx(EmptyState, { icon: _jsx(MessageSquare, { size: 32 }), title: "No posts found in this category", message: "Be the first rider to share a story, ask a question, or showcase your machine in this category!", actionText: "Create Post", onAction: () => setShowCreateModal(true) })) : (_jsx("div", { children: posts.map(post => (_jsx(PostCard, { post: post, onPostUpdated: fetchPosts }, post.id))) }))] }), _jsxs("div", { className: "col-lg-4", children: [_jsxs("div", { className: "card p-4 bg-card-custom mb-4", children: [_jsxs("h6", { className: "fw-bold text-white mb-3 small text-uppercase font-monospace d-flex align-items-center gap-2", children: [_jsx(Filter, { size: 16, className: "text-accent" }), _jsx("span", { children: "Filter by Chapter" })] }), _jsx("div", { className: "d-flex flex-wrap gap-2", children: cities.map(c => (_jsx("button", { className: `btn btn-sm ${selectedCity === c ? 'btn-primary' : 'btn-secondary'}`, onClick: () => setSelectedCity(c), children: c }, c))) })] }), _jsxs("div", { className: "card p-4 bg-card-custom mb-4 border-warning border-opacity-25", children: [_jsxs("div", { className: "d-flex align-items-center gap-2 text-warning fw-bold small text-uppercase font-monospace mb-2", children: [_jsx(ShieldCheck, { size: 18 }), _jsx("span", { children: "Community Standards" })] }), _jsx("p", { className: "text-muted-custom small mb-3", style: { fontSize: '0.8rem' }, children: "MotoBharat is built on responsible motorcycling and mutual support." }), _jsxs("ul", { className: "list-unstyled d-flex flex-column gap-2 small text-light mb-0", style: { fontSize: '0.8rem' }, children: [_jsx("li", { children: "\u2713 Share route discoveries and road condition updates" }), _jsx("li", { children: "\u2713 Celebrate riding distance milestones respectfully" }), _jsx("li", { children: "\u2717 No videos of reckless street racing or stunt-riding" }), _jsx("li", { children: "\u2717 No commercial product spam or unverified sales" })] })] }), _jsxs("div", { className: "card p-4 bg-surface text-center", children: [_jsx("span", { className: "text-accent fs-4 mb-2", children: "\uD83C\uDFCD\uFE0F \u2764\uFE0F \uD83C\uDF04" }), _jsx("div", { className: "fw-bold text-white small mb-1", children: "RIDE. CONNECT. EXPLORE." }), _jsx("p", { className: "text-muted-custom small mb-0", style: { fontSize: '0.75rem' }, children: "\"Enjoy the ride. Build connections. Promote positivity.\"" })] })] })] }), _jsx(CreatePostModal, { isOpen: showCreateModal, onClose: () => setShowCreateModal(false), onPostCreated: fetchPosts })] }));
};
