import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { galleryService } from '../services/galleryService';
import { LightboxModal } from '../components/gallery/LightboxModal';
import { LoadingSkeleton } from '../components/ui/LoadingSkeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { Camera, Heart } from 'lucide-react';
export const GalleryPage = () => {
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState('All');
    const [year, setYear] = useState('All');
    const [city, setCity] = useState('All');
    const [lightboxIndex, setLightboxIndex] = useState(null);
    const categories = ['All', 'Sunday Rides', 'Long Rides', 'Events', 'Community'];
    const years = ['All', 2026, 2025, 2024];
    const cities = ['All', 'Warangal', 'Hyderabad', 'Karimnagar', 'Vijayawada', 'Bengaluru', 'Chennai'];
    useEffect(() => {
        async function loadPhotos() {
            try {
                setLoading(true);
                const data = await galleryService.getPhotos({
                    category,
                    year: year,
                    city
                });
                setPhotos(data);
            }
            finally {
                setLoading(false);
            }
        }
        loadPhotos();
    }, [category, year, city]);
    return (_jsxs("div", { className: "container-xl py-4 py-md-5", children: [_jsxs("div", { className: "mb-4", children: [_jsx("span", { className: "badge bg-accent bg-opacity-20 text-accent font-monospace mb-2 px-3 py-1", children: "RIDE MEMORIES & SIGHTS" }), _jsx("h1", { className: "display-5 fw-bolder text-white mb-2", children: "COMMUNITY GALLERY" }), _jsx("p", { className: "text-muted-custom small mb-0", style: { maxWidth: '620px' }, children: "Immerse yourself in authentic motorcycle photography from chapter runs, highland expeditions, and roadside tea stops. Click any photo to inspect in full resolution." })] }), _jsx("div", { className: "card p-3 p-md-4 mb-4", style: {
                    backgroundColor: 'var(--mb-bg-card)',
                    border: '1px solid var(--mb-border-subtle)',
                    borderRadius: '14px'
                }, children: _jsxs("div", { className: "row g-3 align-items-center", children: [_jsxs("div", { className: "col-12 col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-muted-custom mb-1", children: "RIDE CATEGORY" }), _jsx("div", { className: "d-flex gap-1 flex-wrap", children: categories.map(cat => (_jsx("button", { type: "button", className: `btn btn-sm ${category === cat ? 'btn-primary' : 'btn-secondary'}`, onClick: () => setCategory(cat), children: cat }, cat))) })] }), _jsxs("div", { className: "col-6 col-md-3", children: [_jsx("label", { className: "form-label small fw-bold text-muted-custom mb-1", children: "YEAR" }), _jsx("select", { className: "form-select form-select-sm", value: year, onChange: e => setYear(e.target.value === 'All' ? 'All' : Number(e.target.value)), children: years.map(y => (_jsx("option", { value: y, children: y === 'All' ? 'All Years' : y }, y))) })] }), _jsxs("div", { className: "col-6 col-md-3", children: [_jsx("label", { className: "form-label small fw-bold text-muted-custom mb-1", children: "CHAPTER" }), _jsx("select", { className: "form-select form-select-sm", value: city, onChange: e => setCity(e.target.value), children: cities.map(c => (_jsx("option", { value: c, children: c === 'All' ? 'All Chapters' : `${c} Chapter` }, c))) })] })] }) }), loading ? (_jsx(LoadingSkeleton, { count: 6, height: "240px" })) : photos.length === 0 ? (_jsx(EmptyState, { icon: _jsx(Camera, { size: 32 }), title: "No photos match selected criteria", message: "Try resetting your category or chapter filter to view more photographs.", actionText: "Reset Filters", onAction: () => {
                    setCategory('All');
                    setYear('All');
                    setCity('All');
                } })) : (_jsx("div", { className: "row g-3", children: photos.map((photo, index) => (_jsx("div", { className: "col-lg-4 col-md-6 col-12", children: _jsxs("div", { className: "card h-100 overflow-hidden position-relative rounded-3 card-hover", style: { cursor: 'pointer', height: '260px' }, onClick: () => setLightboxIndex(index), children: [_jsx("img", { src: photo.imageUrl, alt: photo.title, className: "w-100 h-100 object-fit-cover", loading: "lazy" }), _jsxs("div", { className: "position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-between p-3", style: {
                                    background: 'linear-gradient(180deg, rgba(10, 13, 19, 0.4) 0%, transparent 40%, rgba(10, 13, 19, 0.85) 100%)'
                                }, children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center", children: [_jsx("span", { className: "badge bg-dark bg-opacity-75 text-accent font-monospace small", children: photo.category }), _jsxs("span", { className: "badge bg-dark bg-opacity-75 text-light d-flex align-items-center gap-1 small", children: [_jsx(Heart, { size: 12, className: "text-danger", fill: "currentColor" }), photo.likesCount] })] }), _jsxs("div", { children: [_jsx("h6", { className: "fw-bold text-white mb-1 line-clamp-1", children: photo.title }), _jsxs("div", { className: "d-flex justify-content-between align-items-center small text-secondary", children: [_jsxs("span", { children: [photo.chapterCity, " Chapter"] }), _jsxs("span", { children: [photo.month, " ", photo.year] })] })] })] })] }) }, photo.id))) })), lightboxIndex !== null && (_jsx(LightboxModal, { photos: photos, currentIndex: lightboxIndex, isOpen: true, onClose: () => setLightboxIndex(null), onNavigate: setLightboxIndex }))] }));
};
