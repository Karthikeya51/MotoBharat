import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { chapterService } from '../services/chapterService';
import { ChapterCard } from '../components/chapters/ChapterCard';
import { LoadingSkeleton } from '../components/ui/LoadingSkeleton';
import { MapPin } from 'lucide-react';
export const ChaptersPage = () => {
    const [chapters, setChapters] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function load() {
            try {
                const data = await chapterService.getChapters();
                setChapters(data);
            }
            finally {
                setLoading(false);
            }
        }
        load();
    }, []);
    return (_jsxs("div", { className: "container-xl py-4 py-md-5", children: [_jsxs("div", { className: "mb-5 text-center", children: [_jsx("span", { className: "badge bg-accent bg-opacity-20 text-accent font-monospace mb-2 px-3 py-1", children: "REGIONAL HUBS ACROSS INDIA" }), _jsx("h1", { className: "display-5 fw-bolder text-white mb-2", children: "MOTOBHARAT CHAPTERS" }), _jsx("p", { className: "lead text-muted-custom mx-auto small mb-0", style: { maxWidth: '640px' }, children: "Connect with local riders in your city. Each chapter is led by certified road marshals organizing regular Sunday dawn rides, safety clinics, and regional expeditions." })] }), loading ? (_jsx(LoadingSkeleton, { count: 6 })) : (_jsx("div", { className: "row g-4", children: chapters.map(chap => (_jsx("div", { className: "col-lg-4 col-md-6 col-12", children: _jsx(ChapterCard, { chapter: chap }) }, chap.id))) })), _jsxs("div", { className: "card p-4 p-md-5 mt-5 text-center rounded-4 border-secondary border-opacity-25", style: { backgroundColor: '#131926' }, children: [_jsx("div", { className: "p-3 rounded-circle bg-accent bg-opacity-10 text-accent d-inline-flex mb-3", children: _jsx(MapPin, { size: 28 }) }), _jsx("h4", { className: "fw-bold text-white mb-2", children: "Don't see your city listed?" }), _jsx("p", { className: "text-muted-custom small mx-auto mb-4", style: { maxWidth: '540px' }, children: "MotoBharat is expanding nationwide. If you have active touring experience, respect safety protocols, and want to pioneer a chapter in Pune, Kochi, Visakhapatnam, or Nagpur, let's talk." }), _jsx("div", { children: _jsx("a", { href: "mailto:chapters@motobharat.org", className: "btn btn-outline-primary px-4", children: "Express Interest in Founding a Chapter" }) })] })] }));
};
