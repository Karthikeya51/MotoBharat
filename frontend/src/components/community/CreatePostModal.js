import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { communityService } from '../../services/communityService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Image as ImageIcon, Send } from 'lucide-react';
export const CreatePostModal = ({ isOpen, onClose, onPostCreated }) => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const [postType, setPostType] = useState('Ride Story');
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [chapterCity, setChapterCity] = useState(user?.city || 'Warangal');
    const [isSubmitting, setIsSubmitting] = useState(false);
    // Preset scenic motorcycle images for realistic convenience
    const sampleImages = [
        { label: 'Forest Route', url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1000&auto=format&fit=crop&q=80' },
        { label: 'Sunset Highway', url: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1000&auto=format&fit=crop&q=80' },
        { label: 'Coastal Highway', url: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=1000&auto=format&fit=crop&q=80' },
        { label: 'Mountain Trail', url: 'https://images.unsplash.com/photo-1558981420-87aa9dad1c89?w=1000&auto=format&fit=crop&q=80' }
    ];
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            showToast('Please log in to publish a community post.', 'error');
            return;
        }
        if (!content.trim()) {
            showToast('Please enter post content.', 'error');
            return;
        }
        setIsSubmitting(true);
        try {
            await communityService.createPost({
                authorId: user.id,
                authorName: user.name,
                authorAvatar: user.avatar,
                authorBike: user.bike,
                authorMemberId: user.memberId,
                postType,
                title: title.trim() || undefined,
                content: content.trim(),
                image: imageUrl.trim() || undefined,
                chapterCity
            });
            showToast('Post shared with MotoBharat community!', 'success');
            setTitle('');
            setContent('');
            setImageUrl('');
            onClose();
            onPostCreated();
        }
        catch {
            showToast('Failed to create post. Try again.', 'error');
        }
        finally {
            setIsSubmitting(false);
        }
    };
    return (_jsx(Modal, { isOpen: isOpen, onClose: onClose, title: "Create Community Post", maxWidth: "620px", children: _jsxs("form", { onSubmit: handleSubmit, className: "d-flex flex-column gap-3", children: [user && (_jsxs("div", { className: "d-flex align-items-center gap-2 p-2 rounded bg-surface border border-secondary border-opacity-25", children: [_jsx("img", { src: user.avatar, alt: user.name, className: "rounded-circle", style: { width: '36px', height: '36px', objectFit: 'cover' } }), _jsxs("div", { className: "small", children: [_jsx("span", { className: "fw-bold text-white d-block", children: user.name }), _jsxs("span", { className: "text-muted-custom font-monospace", style: { fontSize: '0.7rem' }, children: ["Posting as ", user.role === 'admin' ? 'Admin' : user.role === 'lead' ? 'Chapter Lead' : 'Rider', " (", user.bike, ")"] })] })] })), _jsxs("div", { className: "row g-3", children: [_jsxs("div", { className: "col-12 col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-white", children: "Post Category" }), _jsxs("select", { className: "form-select", value: postType, onChange: e => setPostType(e.target.value), children: [_jsx("option", { value: "Ride Story", children: "Ride Story" }), _jsx("option", { value: "Achievement", children: "Achievement" }), _jsx("option", { value: "Bike", children: "Bike / Garage Mod" }), _jsx("option", { value: "Travel", children: "Travel & Route Discovery" }), _jsx("option", { value: "Question", children: "Rider Question & Tech Advice" }), (user?.role === 'admin' || user?.role === 'lead') && (_jsx("option", { value: "Announcement", children: "Official Chapter Announcement" }))] })] }), _jsxs("div", { className: "col-12 col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-white", children: "Associated Chapter" }), _jsxs("select", { className: "form-select", value: chapterCity, onChange: e => setChapterCity(e.target.value), children: [_jsx("option", { value: "Warangal", children: "Warangal Chapter" }), _jsx("option", { value: "Hyderabad", children: "Hyderabad Chapter" }), _jsx("option", { value: "Karimnagar", children: "Karimnagar Chapter" }), _jsx("option", { value: "Vijayawada", children: "Vijayawada Chapter" }), _jsx("option", { value: "Bengaluru", children: "Bengaluru Chapter" }), _jsx("option", { value: "Chennai", children: "Chennai Chapter" })] })] })] }), _jsxs("div", { children: [_jsx("label", { className: "form-label small fw-bold text-white", children: "Title (Optional)" }), _jsx("input", { type: "text", className: "form-control", placeholder: "Give your story or question a catchy headline...", value: title, onChange: e => setTitle(e.target.value) })] }), _jsxs("div", { children: [_jsx("label", { className: "form-label small fw-bold text-white", children: "Your Story or Thoughts" }), _jsx("textarea", { className: "form-control", rows: 4, placeholder: "Share your ride experiences, road conditions, route advice or gear recommendations...", required: true, value: content, onChange: e => setContent(e.target.value) })] }), _jsxs("div", { children: [_jsxs("label", { className: "form-label small fw-bold text-white d-flex align-items-center gap-1", children: [_jsx(ImageIcon, { size: 16, className: "text-accent" }), _jsx("span", { children: "Attach Motorcycle / Scenic Photo (URL)" })] }), _jsx("input", { type: "url", className: "form-control mb-2", placeholder: "https://images.unsplash.com/...", value: imageUrl, onChange: e => setImageUrl(e.target.value) }), _jsxs("div", { className: "d-flex align-items-center gap-2 flex-wrap", children: [_jsx("span", { className: "small text-muted-custom", style: { fontSize: '0.75rem' }, children: "Quick presets:" }), sampleImages.map(s => (_jsx("button", { type: "button", className: "btn btn-sm btn-outline-secondary py-0 px-2 small", style: { fontSize: '0.7rem' }, onClick: () => setImageUrl(s.url), children: s.label }, s.label)))] })] }), _jsxs("div", { className: "d-flex justify-content-end gap-2 mt-3 pt-3 border-top border-secondary border-opacity-25", children: [_jsx("button", { type: "button", className: "btn btn-secondary px-3", onClick: onClose, disabled: isSubmitting, children: "Cancel" }), _jsxs("button", { type: "submit", className: "btn btn-primary px-4 d-flex align-items-center gap-2", disabled: isSubmitting, children: [_jsx(Send, { size: 16 }), _jsx("span", { children: isSubmitting ? 'Posting...' : 'Share Post' })] })] })] }) }));
};
