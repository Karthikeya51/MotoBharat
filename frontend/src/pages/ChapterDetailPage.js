import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { chapterService } from '../services/chapterService';
import { rideService } from '../services/rideService';
import { galleryService } from '../services/galleryService';
import { RideCard } from '../components/rides/RideCard';
import { LightboxModal } from '../components/gallery/LightboxModal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { MapPin, Users, Bike, ArrowLeft, CheckCircle2 } from 'lucide-react';
export const ChapterDetailPage = () => {
    const { slug } = useParams();
    const { isAuthenticated } = useAuth();
    const { showToast } = useToast();
    const [chapter, setChapter] = useState(null);
    const [upcomingRides, setUpcomingRides] = useState([]);
    const [pastRides, setPastRides] = useState([]);
    const [photos, setPhotos] = useState([]);
    const [lightboxIndex, setLightboxIndex] = useState(null);
    const [hasJoined, setHasJoined] = useState(false);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function load() {
            if (!slug)
                return;
            try {
                setLoading(true);
                const chap = await chapterService.getChapterBySlug(slug);
                setChapter(chap);
                if (chap) {
                    const [allRidesRes, allPhotos] = await Promise.all([
                        rideService.getRides({ city: chap.city, limit: 12 }),
                        galleryService.getPhotos({ city: chap.city })
                    ]);
                    setUpcomingRides(allRidesRes.rides.filter(r => r.status === 'upcoming'));
                    setPastRides(allRidesRes.rides.filter(r => r.status === 'completed'));
                    setPhotos(allPhotos);
                }
            }
            finally {
                setLoading(false);
            }
        }
        load();
    }, [slug]);
    const handleJoinChapter = () => {
        if (!isAuthenticated) {
            showToast('Please login to join this chapter.', 'info');
            return;
        }
        setHasJoined(true);
        showToast(`You have joined the MotoBharat ${chapter?.city} Chapter!`, 'success');
    };
    if (loading) {
        return (_jsx("div", { className: "container-xl py-5 text-center", children: _jsx("div", { className: "spinner-border text-accent", role: "status" }) }));
    }
    if (!chapter) {
        return (_jsxs("div", { className: "container-xl py-5 text-center", children: [_jsx("h3", { children: "Chapter not found" }), _jsx(Link, { to: "/chapters", className: "btn btn-primary mt-3", children: "Back to Chapters" })] }));
    }
    return (_jsxs("div", { className: "pb-5", children: [_jsx("div", { className: "position-relative py-5 px-3", style: {
                    background: `linear-gradient(180deg, rgba(10, 13, 19, 0.4) 0%, rgba(10, 13, 19, 0.95) 100%), url("${chapter.coverImage}") center/cover no-repeat`,
                    minHeight: '340px',
                    display: 'flex',
                    alignItems: 'flex-end'
                }, children: _jsxs("div", { className: "container-xl position-relative", style: { zIndex: 10 }, children: [_jsxs(Link, { to: "/chapters", className: "text-secondary text-decoration-none d-inline-flex align-items-center gap-1 mb-3 small", children: [_jsx(ArrowLeft, { size: 16 }), _jsx("span", { children: "Back to All Chapters" })] }), _jsxs("div", { className: "d-flex align-items-center gap-2 mb-2", children: [_jsx("span", { className: "badge bg-accent bg-opacity-20 text-accent font-monospace", children: "OFFICIAL REGIONAL CHAPTER" }), _jsxs("span", { className: "text-secondary small font-monospace", children: ["Est. ", chapter.foundedYear] })] }), _jsxs("h1", { className: "display-5 fw-bolder text-white mb-2", children: ["MotoBharat ", chapter.city] }), _jsxs("p", { className: "lead text-light mb-3 font-italic", style: { fontSize: '1.1rem' }, children: ["\"", chapter.tagline, "\""] }), _jsxs("div", { className: "d-flex flex-wrap gap-4 text-light small my-2", children: [_jsxs("span", { className: "d-flex align-items-center gap-1", children: [_jsx(MapPin, { size: 16, className: "text-accent" }), _jsxs("span", { children: [chapter.city, ", ", chapter.state] })] }), _jsxs("span", { className: "d-flex align-items-center gap-1", children: [_jsx(Users, { size: 16, className: "text-accent" }), _jsxs("span", { children: [chapter.memberCount, " Registered Members"] })] }), _jsxs("span", { className: "d-flex align-items-center gap-1", children: [_jsx(Bike, { size: 16, className: "text-accent" }), _jsxs("span", { children: [chapter.ridesCount, " Official Rides"] })] })] })] }) }), _jsx("div", { className: "container-xl mt-4", children: _jsxs("div", { className: "row g-4", children: [_jsxs("div", { className: "col-lg-8", children: [_jsxs("div", { className: "card p-4 bg-card-custom mb-4", children: [_jsx("h5", { className: "fw-bold text-white mb-3", children: "About The Chapter" }), _jsx("p", { className: "text-light lh-base mb-3", children: chapter.description }), _jsxs("div", { className: "p-3 rounded-3 bg-surface border border-secondary border-opacity-15 small", children: [_jsx("span", { className: "text-muted-custom d-block font-monospace mb-1", children: "REGULAR DAWN ASSEMBLY SPOT" }), _jsx("span", { className: "fw-semibold text-white", children: chapter.meetingSpot })] })] }), _jsxs("div", { className: "mb-4", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-3", children: [_jsx("h4", { className: "fw-bold text-white mb-0", children: "Upcoming Chapter Rides" }), _jsx(Link, { to: "/rides", className: "text-accent small text-decoration-none", children: "Discover All Rides" })] }), upcomingRides.length === 0 ? (_jsx("div", { className: "card p-4 text-center text-muted-custom small", children: "No upcoming rides currently posted for this chapter. Stay tuned or check back soon!" })) : (_jsx("div", { className: "row g-3", children: upcomingRides.map(ride => (_jsx("div", { className: "col-md-6 col-12", children: _jsx(RideCard, { ride: ride }) }, ride.id))) }))] }), pastRides.length > 0 && (_jsxs("div", { className: "mb-4", children: [_jsx("h4", { className: "fw-bold text-white mb-3", children: "Past Completed Chapter Rides" }), _jsx("div", { className: "row g-3", children: pastRides.map(ride => (_jsx("div", { className: "col-md-6 col-12", children: _jsx(RideCard, { ride: ride }) }, ride.id))) })] })), photos.length > 0 && (_jsxs("div", { className: "card p-4 bg-card-custom mb-4", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-3", children: [_jsx("h5", { className: "fw-bold text-white mb-0", children: "Chapter Photo Memories" }), _jsx(Link, { to: "/gallery", className: "text-accent small text-decoration-none", children: "View Full Gallery" })] }), _jsx("div", { className: "row g-2", children: photos.slice(0, 4).map((p, idx) => (_jsx("div", { className: "col-6 col-md-3", children: _jsx("div", { className: "rounded-3 overflow-hidden position-relative", style: { height: '110px', cursor: 'pointer' }, onClick: () => setLightboxIndex(idx), children: _jsx("img", { src: p.imageUrl, alt: p.title, className: "w-100 h-100 object-fit-cover" }) }) }, p.id))) })] }))] }), _jsx("div", { className: "col-lg-4", children: _jsxs("div", { className: "card p-4 bg-card-custom mb-4 shadow-lg border-secondary border-opacity-25", children: [_jsx("span", { className: "small text-muted-custom text-uppercase font-monospace mb-2 d-block", children: "Chapter Lead & Road Captain" }), _jsxs("div", { className: "d-flex align-items-center gap-3 mb-3", children: [_jsx("img", { src: chapter.leader.avatar, alt: chapter.leader.name, className: "rounded-circle border border-accent", style: { width: '60px', height: '60px', objectFit: 'cover' } }), _jsxs("div", { children: [_jsx("h5", { className: "fw-bold text-white mb-0", children: chapter.leader.name }), _jsx("span", { className: "text-accent small font-monospace", children: chapter.leader.role })] })] }), _jsxs("div", { className: "small text-secondary mb-3", children: [_jsxs("div", { className: "d-flex align-items-center gap-1 mb-1", children: [_jsx(Bike, { size: 14, className: "text-accent" }), _jsxs("span", { children: ["Riding: ", chapter.leader.bike] })] }), _jsx("p", { className: "text-muted-custom mt-2 mb-0", style: { fontSize: '0.8rem' }, children: chapter.leader.bio })] }), hasJoined ? (_jsxs("div", { className: "p-3 rounded bg-success bg-opacity-15 border border-success border-opacity-30 text-center text-success small fw-bold", children: [_jsx(CheckCircle2, { size: 16, className: "d-inline me-1" }), "YOU ARE A CHAPTER MEMBER"] })) : (_jsxs("button", { className: "btn btn-primary w-100 py-2 fw-bold d-flex align-items-center justify-content-center gap-2", onClick: handleJoinChapter, children: [_jsx(Users, { size: 18 }), _jsxs("span", { children: ["Join ", chapter.city, " Chapter"] })] }))] }) })] }) }), lightboxIndex !== null && (_jsx(LightboxModal, { photos: photos, currentIndex: lightboxIndex, isOpen: true, onClose: () => setLightboxIndex(null), onNavigate: setLightboxIndex }))] }));
};
