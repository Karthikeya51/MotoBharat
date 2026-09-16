import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, Camera, MapPin, Calendar } from 'lucide-react';
import { galleryService } from '../../services/galleryService';
import { useToast } from '../../context/ToastContext';
export const LightboxModal = ({ photos, currentIndex, isOpen, onClose, onNavigate }) => {
    const { showToast } = useToast();
    const currentPhoto = photos[currentIndex];
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isOpen)
                return;
            if (e.key === 'Escape')
                onClose();
            if (e.key === 'ArrowLeft') {
                onNavigate((currentIndex - 1 + photos.length) % photos.length);
            }
            if (e.key === 'ArrowRight') {
                onNavigate((currentIndex + 1) % photos.length);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);
    if (!isOpen || !currentPhoto)
        return null;
    const handleLike = async () => {
        const newCount = await galleryService.likePhoto(currentPhoto.id);
        currentPhoto.likesCount = newCount;
        showToast('Liked photo!', 'success');
    };
    return (_jsx("div", { className: "lightbox-overlay p-2 p-md-4 animate-fade-in", onClick: onClose, children: _jsxs("div", { className: "position-relative d-flex flex-column rounded-3 overflow-hidden shadow-lg", style: {
                maxWidth: '1000px',
                maxHeight: '94vh',
                backgroundColor: '#0e131d',
                border: '1px solid var(--mb-border-subtle)',
                width: '100%'
            }, onClick: e => e.stopPropagation(), children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center p-3 border-bottom border-secondary border-opacity-25 bg-surface", children: [_jsxs("div", { children: [_jsx("span", { className: "fw-bold text-white small", children: currentPhoto.title }), _jsxs("span", { className: "text-muted-custom font-monospace ms-2 small", style: { fontSize: '0.75rem' }, children: ["(", currentIndex + 1, " of ", photos.length, ")"] })] }), _jsx("button", { className: "btn btn-sm btn-link text-secondary p-1", onClick: onClose, "aria-label": "Close Lightbox", children: _jsx(X, { size: 24 }) })] }), _jsxs("div", { className: "position-relative flex-grow-1 d-flex align-items-center justify-content-center bg-black overflow-hidden", style: { minHeight: '360px', maxHeight: '65vh' }, children: [_jsx("img", { src: currentPhoto.imageUrl, alt: currentPhoto.title, className: "w-100 h-100 object-fit-contain" }), _jsx("button", { className: "btn btn-dark position-absolute start-0 top-50 translate-middle-y ms-2 rounded-circle p-2 bg-opacity-75 border-0 text-white", onClick: () => onNavigate((currentIndex - 1 + photos.length) % photos.length), "aria-label": "Previous image", children: _jsx(ChevronLeft, { size: 24 }) }), _jsx("button", { className: "btn btn-dark position-absolute end-0 top-50 translate-middle-y me-2 rounded-circle p-2 bg-opacity-75 border-0 text-white", onClick: () => onNavigate((currentIndex + 1) % photos.length), "aria-label": "Next image", children: _jsx(ChevronRight, { size: 24 }) })] }), _jsxs("div", { className: "p-3 bg-surface border-top border-secondary border-opacity-25", children: [_jsx("p", { className: "text-light small mb-2", children: currentPhoto.caption }), _jsxs("div", { className: "d-flex flex-wrap justify-content-between align-items-center gap-2 text-muted-custom small", children: [_jsxs("div", { className: "d-flex flex-wrap align-items-center gap-3", children: [_jsxs("span", { className: "d-flex align-items-center gap-1", children: [_jsx(Camera, { size: 14, className: "text-accent" }), _jsxs("span", { children: ["Photo: ", currentPhoto.photographerName] })] }), _jsxs("span", { className: "d-flex align-items-center gap-1", children: [_jsx(MapPin, { size: 14, className: "text-accent" }), _jsxs("span", { children: [currentPhoto.chapterCity, " Chapter"] })] }), _jsxs("span", { className: "d-flex align-items-center gap-1", children: [_jsx(Calendar, { size: 14, className: "text-accent" }), _jsxs("span", { children: [currentPhoto.month, " ", currentPhoto.year] })] })] }), _jsxs("button", { className: "btn btn-sm btn-outline-secondary d-flex align-items-center gap-1 text-light py-1 px-2", onClick: handleLike, children: [_jsx(Heart, { size: 14, className: "text-danger", fill: "currentColor" }), _jsx("span", { children: currentPhoto.likesCount })] })] })] })] }) }));
};
