import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MapPin } from 'lucide-react';
export const AdminAnalyticsPage = () => {
    // Monthly Member Growth Data
    const monthlyGrowth = [
        { month: 'Apr 2026', count: 180 },
        { month: 'May 2026', count: 320 },
        { month: 'Jun 2026', count: 540 },
        { month: 'Jul 2026', count: 780 },
        { month: 'Aug 2026', count: 1020 },
        { month: 'Sep 2026', count: 1240 }
    ];
    // Chapter Distribution Data
    const chapterBreakdown = [
        { city: 'Hyderabad', members: 356, percentage: 35 },
        { city: 'Bengaluru', members: 294, percentage: 29 },
        { city: 'Warangal', members: 184, percentage: 18 },
        { city: 'Chennai', members: 172, percentage: 17 },
        { city: 'Vijayawada', members: 135, percentage: 13 },
        { city: 'Karimnagar', members: 118, percentage: 11 }
    ];
    // Popular Destinations
    const popularDestinations = [
        { name: 'Laknavaram Lake & Mulugu Forests', rides: 14, riders: 540 },
        { name: 'Ananthagiri Hills & Vikarabad', rides: 12, riders: 620 },
        { name: 'Mahabalipuram & East Coast Road', rides: 10, riders: 480 },
        { name: 'Lepakshi Temple & Nandi Complex', rides: 9, riders: 410 },
        { name: 'Maredumilli & Eastern Ghats', rides: 6, riders: 210 },
        { name: 'Hampi Heritage Monoliths', rides: 5, riders: 190 }
    ];
    const maxMembers = Math.max(...monthlyGrowth.map(m => m.count));
    return (_jsxs("div", { className: "container-fluid py-2", children: [_jsx("div", { className: "d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom border-secondary border-opacity-25", children: _jsxs("div", { children: [_jsx("h3", { className: "fw-bolder text-white mb-1", children: "Platform Analytics & Growth Telemetry" }), _jsx("p", { className: "text-muted-custom small mb-0", children: "Insights on rider acquisition, chapter expansion, and route popularity across India." })] }) }), _jsxs("div", { className: "row g-4 mb-4", children: [_jsx("div", { className: "col-lg-7", children: _jsxs("div", { className: "card p-4 bg-card-custom border-secondary border-opacity-25 h-100", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-4", children: [_jsxs("div", { children: [_jsx("h5", { className: "fw-bold text-white mb-0", children: "Monthly Member Growth" }), _jsx("span", { className: "text-muted-custom small", children: "Cumulative registered riders" })] }), _jsx("span", { className: "badge bg-success bg-opacity-20 text-success font-monospace", children: "+21.4% MoM" })] }), _jsx("div", { className: "d-flex align-items-end justify-content-between pt-4 pb-2", style: { height: '240px' }, children: monthlyGrowth.map((item, idx) => {
                                        const heightPercent = Math.round((item.count / maxMembers) * 100);
                                        return (_jsxs("div", { className: "d-flex flex-column align-items-center flex-grow-1 px-2", children: [_jsx("span", { className: "small text-accent font-monospace mb-2 fw-semibold", style: { fontSize: '0.75rem' }, children: item.count }), _jsx("div", { className: "w-100 rounded-top", style: {
                                                        height: `${heightPercent}%`,
                                                        backgroundColor: idx === monthlyGrowth.length - 1 ? 'var(--mb-accent)' : '#1e283b',
                                                        boxShadow: idx === monthlyGrowth.length - 1 ? '0 0 16px rgba(255, 106, 0, 0.4)' : 'none',
                                                        transition: 'height 0.5s ease'
                                                    } }), _jsx("span", { className: "text-muted-custom small mt-2 text-nowrap", style: { fontSize: '0.7rem' }, children: item.month })] }, idx));
                                    }) })] }) }), _jsx("div", { className: "col-lg-5", children: _jsxs("div", { className: "card p-4 bg-card-custom border-secondary border-opacity-25 h-100", children: [_jsx("h5", { className: "fw-bold text-white mb-1", children: "Rider Distribution by Chapter" }), _jsx("p", { className: "text-muted-custom small mb-4", children: "Concentration across metropolitan centers" }), _jsx("div", { className: "d-flex flex-column gap-3", children: chapterBreakdown.map(ch => (_jsxs("div", { children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-1 small", children: [_jsxs("span", { className: "fw-semibold text-white", children: [ch.city, " Chapter"] }), _jsxs("span", { className: "text-accent font-monospace", children: [ch.members, " members"] })] }), _jsx("div", { className: "progress", style: { height: '8px', backgroundColor: '#10141d' }, children: _jsx("div", { className: "progress-bar bg-accent", style: { width: `${ch.percentage * 2.2}%` } }) })] }, ch.city))) })] }) })] }), _jsxs("div", { className: "card p-4 bg-card-custom border-secondary border-opacity-25", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-3", children: [_jsx("h5", { className: "fw-bold text-white mb-0", children: "Most Popular Riding Destinations" }), _jsx("span", { className: "text-muted-custom small", children: "Ranked by total rider footfall" })] }), _jsx("div", { className: "table-responsive", children: _jsxs("table", { className: "table table-custom mb-0", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Destination Region" }), _jsx("th", { children: "Rides Organized" }), _jsx("th", { children: "Total Riders Participated" }), _jsx("th", { children: "Avg Pack Size" })] }) }), _jsx("tbody", { children: popularDestinations.map((d, i) => (_jsxs("tr", { children: [_jsxs("td", { className: "fw-semibold text-white", children: [_jsx(MapPin, { size: 14, className: "text-accent d-inline me-2" }), d.name] }), _jsxs("td", { className: "font-monospace text-light", children: [d.rides, " rides"] }), _jsxs("td", { className: "font-monospace text-accent fw-bold", children: [d.riders, " riders"] }), _jsxs("td", { className: "font-monospace text-secondary", children: [Math.round(d.riders / d.rides), " riders / ride"] })] }, i))) })] }) })] })] }));
};
