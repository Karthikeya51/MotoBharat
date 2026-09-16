import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { communityService } from '../../services/communityService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ReportModal } from './ReportModal';
import { Heart, MessageCircle, MoreVertical, Send, ShieldAlert, Bike, MapPin } from 'lucide-react';
export const PostCard = ({ post, onPostUpdated }) => {
    const { user, isAuthenticated } = useAuth();
    const { showToast } = useToast();
    const [likesCount, setLikesCount] = useState(post.likesCount);
    const [hasLiked, setHasLiked] = useState(post.hasLiked || false);
    const [comments, setComments] = useState(post.comments || []);
    const [showComments, setShowComments] = useState(false);
    const [newCommentText, setNewCommentText] = useState('');
    const [showReportModal, setShowReportModal] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const handleLike = async () => {
        if (!isAuthenticated) {
            showToast('Please log in to like community posts.', 'info');
            return;
        }
        try {
            const res = await communityService.toggleLike(post.id);
            setLikesCount(res.likesCount);
            setHasLiked(res.hasLiked);
        }
        catch {
            showToast('Failed to update like.', 'error');
        }
    };
    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!isAuthenticated || !user) {
            showToast('Please log in to join the discussion.', 'info');
            return;
        }
        if (!newCommentText.trim())
            return;
        try {
            const updatedPost = await communityService.addComment(post.id, {
                authorId: user.id,
                authorName: user.name,
                authorAvatar: user.avatar,
                content: newCommentText.trim()
            });
            setComments(updatedPost.comments);
            setNewCommentText('');
            showToast('Comment added!', 'success');
            if (onPostUpdated)
                onPostUpdated();
        }
        catch {
            showToast('Could not post comment.', 'error');
        }
    };
    const getPostTypeBadge = (type) => {
        switch (type) {
            case 'Announcement':
                return _jsx("span", { className: "badge bg-danger bg-opacity-20 text-danger border border-danger border-opacity-25", children: "Official Announcement" });
            case 'Ride Story':
                return _jsx("span", { className: "badge bg-accent bg-opacity-20 text-accent border border-accent border-opacity-25", children: "Ride Story" });
            case 'Achievement':
                return _jsx("span", { className: "badge bg-warning bg-opacity-20 text-warning border border-warning border-opacity-25", children: "Achievement" });
            case 'Bike':
                return _jsx("span", { className: "badge bg-info bg-opacity-20 text-info border border-info border-opacity-25", children: "Garage / Bike" });
            case 'Travel':
                return _jsx("span", { className: "badge bg-success bg-opacity-20 text-success border border-success border-opacity-25", children: "Travel Diary" });
            case 'Question':
                return _jsx("span", { className: "badge bg-secondary text-light", children: "Question" });
            default:
                return _jsx("span", { className: "badge bg-secondary text-light", children: type });
        }
    };
    const timeAgo = (dateStr) => {
        const diff = Date.now() - new Date(dateStr).getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        if (hours < 1)
            return 'Just now';
        if (hours < 24)
            return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        return `${days}d ago`;
    };
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "card mb-4", style: {
                    backgroundColor: 'var(--mb-bg-card)',
                    border: '1px solid var(--mb-border-subtle)',
                    borderRadius: '14px'
                }, children: [_jsxs("div", { className: "card-header bg-transparent border-0 p-3 pb-0 d-flex justify-content-between align-items-center", children: [_jsxs("div", { className: "d-flex align-items-center gap-3", children: [_jsx("img", { src: post.authorAvatar, alt: post.authorName, className: "rounded-circle border border-secondary border-opacity-50", style: { width: '44px', height: '44px', objectFit: 'cover' } }), _jsxs("div", { children: [_jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx("span", { className: "fw-bold text-white fs-6", children: post.authorName }), _jsx("span", { className: "badge bg-surface text-secondary font-monospace", style: { fontSize: '0.65rem' }, children: post.authorMemberId })] }), _jsxs("div", { className: "d-flex align-items-center gap-2 text-muted-custom small", style: { fontSize: '0.75rem' }, children: [_jsxs("span", { className: "d-flex align-items-center gap-1", children: [_jsx(Bike, { size: 12, className: "text-accent" }), post.authorBike] }), _jsx("span", { children: "\u2022" }), _jsx("span", { children: timeAgo(post.createdAt) })] })] })] }), _jsxs("div", { className: "d-flex align-items-center gap-2 position-relative", children: [getPostTypeBadge(post.postType), _jsx("button", { className: "btn btn-sm btn-link text-secondary p-1", onClick: () => setMenuOpen(!menuOpen), "aria-label": "Options", children: _jsx(MoreVertical, { size: 18 }) }), menuOpen && (_jsx("div", { className: "dropdown-menu dropdown-menu-end show position-absolute end-0 top-100 shadow", style: {
                                            backgroundColor: '#161e2c',
                                            border: '1px solid var(--mb-border-subtle)',
                                            zIndex: 10
                                        }, children: _jsxs("button", { className: "dropdown-item text-danger small d-flex align-items-center gap-2 py-2", onClick: () => {
                                                setMenuOpen(false);
                                                setShowReportModal(true);
                                            }, children: [_jsx(ShieldAlert, { size: 16 }), _jsx("span", { children: "Report Post" })] }) }))] })] }), _jsxs("div", { className: "card-body p-3", children: [post.title && (_jsx("h6", { className: "fw-bold text-white mb-2 fs-6", children: post.title })), _jsx("p", { className: "text-light small mb-3 lh-base", style: { whiteSpace: 'pre-line' }, children: post.content }), post.image && (_jsx("div", { className: "rounded-3 overflow-hidden mb-3", style: { maxHeight: '420px' }, children: _jsx("img", { src: post.image, alt: "Post attachment", className: "w-100 h-100 object-fit-cover", loading: "lazy" }) })), (post.chapterCity || post.rideName) && (_jsxs("div", { className: "d-flex align-items-center gap-2 mb-2 text-muted-custom small", children: [post.chapterCity && (_jsxs("span", { className: "badge bg-surface text-secondary border border-secondary border-opacity-25 d-flex align-items-center gap-1", children: [_jsx(MapPin, { size: 12, className: "text-accent" }), post.chapterCity, " Chapter"] })), post.rideName && (_jsx("span", { className: "badge bg-surface text-accent border border-accent border-opacity-25", children: post.rideName }))] })), _jsxs("div", { className: "d-flex align-items-center gap-4 pt-2 border-top border-secondary border-opacity-15", children: [_jsxs("button", { className: `btn btn-sm btn-link text-decoration-none d-flex align-items-center gap-2 p-0 ${hasLiked ? 'text-danger' : 'text-secondary'}`, onClick: handleLike, children: [_jsx(Heart, { size: 18, fill: hasLiked ? 'currentColor' : 'none' }), _jsxs("span", { className: "small fw-semibold", children: [likesCount, " likes"] })] }), _jsxs("button", { className: "btn btn-sm btn-link text-decoration-none text-secondary d-flex align-items-center gap-2 p-0", onClick: () => setShowComments(!showComments), children: [_jsx(MessageCircle, { size: 18 }), _jsxs("span", { className: "small fw-semibold", children: [comments.length, " comments"] })] })] })] }), showComments && (_jsxs("div", { className: "card-footer bg-surface border-top border-secondary border-opacity-15 p-3", children: [_jsx("div", { className: "d-flex flex-column gap-2 mb-3", children: comments.length === 0 ? (_jsx("div", { className: "text-muted-custom small text-center py-2", children: "No comments yet. Start the conversation!" })) : (comments.map(c => (_jsxs("div", { className: "p-2 rounded bg-card-custom d-flex align-items-start gap-2", children: [_jsx("img", { src: c.authorAvatar, alt: c.authorName, className: "rounded-circle mt-1", style: { width: '28px', height: '28px', objectFit: 'cover' } }), _jsxs("div", { className: "flex-grow-1", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center", children: [_jsx("span", { className: "fw-bold text-white small", style: { fontSize: '0.8rem' }, children: c.authorName }), _jsx("span", { className: "text-muted-custom font-monospace", style: { fontSize: '0.65rem' }, children: timeAgo(c.createdAt) })] }), _jsx("p", { className: "text-light small mb-0 mt-1", style: { fontSize: '0.82rem' }, children: c.content })] })] }, c.id)))) }), _jsxs("form", { onSubmit: handleAddComment, className: "d-flex gap-2", children: [_jsx("input", { type: "text", className: "form-control form-control-sm", placeholder: isAuthenticated ? 'Write a friendly reply...' : 'Login to comment', disabled: !isAuthenticated, value: newCommentText, onChange: e => setNewCommentText(e.target.value) }), _jsx("button", { type: "submit", className: "btn btn-sm btn-primary d-flex align-items-center justify-content-center px-3", disabled: !isAuthenticated || !newCommentText.trim(), "aria-label": "Send comment", children: _jsx(Send, { size: 14 }) })] })] }))] }), _jsx(ReportModal, { isOpen: showReportModal, onClose: () => setShowReportModal(false), targetId: post.id, targetPreview: post.title || post.content.substring(0, 80) })] }));
};
