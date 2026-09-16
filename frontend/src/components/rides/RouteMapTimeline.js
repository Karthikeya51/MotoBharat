import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { MapPin, Coffee, Utensils, Flag, Compass, CheckCircle2, ArrowRight } from 'lucide-react';
export const RouteMapTimeline = ({ waypoints, startLocation, destination, distanceKm }) => {
    const [activeTab, setActiveTab] = useState('timeline');
    const getWaypointIcon = (type) => {
        switch (type) {
            case 'start':
                return _jsx(Flag, { size: 16, className: "text-success" });
            case 'breakfast':
                return _jsx(Coffee, { size: 16, className: "text-warning" });
            case 'rest':
                return _jsx(Utensils, { size: 16, className: "text-info" });
            case 'destination':
                return _jsx(CheckCircle2, { size: 16, className: "text-accent" });
            case 'return':
                return _jsx(Flag, { size: 16, className: "text-light" });
            default:
                return _jsx(MapPin, { size: 16, className: "text-accent" });
        }
    };
    return (_jsxs("div", { className: "card p-3 p-md-4", style: {
            backgroundColor: 'var(--mb-bg-card)',
            border: '1px solid var(--mb-border-subtle)',
            borderRadius: '14px'
        }, children: [_jsxs("div", { className: "d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-4 border-bottom border-secondary border-opacity-25 pb-3", children: [_jsxs("div", { children: [_jsx("h5", { className: "fw-bold text-white mb-1", children: "Route & Navigation Plan" }), _jsxs("div", { className: "text-muted-custom small", children: [startLocation, " ", _jsx(ArrowRight, { size: 14, className: "text-accent d-inline mx-1" }), " ", destination, " \u2022 ", distanceKm, " KM total"] })] }), _jsxs("div", { className: "btn-group btn-group-sm", role: "group", children: [_jsx("button", { type: "button", className: `btn ${activeTab === 'timeline' ? 'btn-primary' : 'btn-secondary'}`, onClick: () => setActiveTab('timeline'), children: "Waypoints List" }), _jsx("button", { type: "button", className: `btn ${activeTab === 'map' ? 'btn-primary' : 'btn-secondary'}`, onClick: () => setActiveTab('map'), children: "GPS Route Map" })] })] }), activeTab === 'timeline' ? (_jsxs("div", { className: "position-relative ps-3 my-2", children: [_jsx("div", { className: "position-absolute start-0 top-0 bottom-0 ms-4", style: {
                            width: '2px',
                            backgroundColor: 'var(--mb-border-subtle)',
                            zIndex: 1
                        } }), _jsx("div", { className: "d-flex flex-column gap-4", children: waypoints.map((wp, index) => (_jsxs("div", { className: "position-relative d-flex align-items-start gap-3", style: { zIndex: 2 }, children: [_jsx("div", { className: "rounded-circle d-flex align-items-center justify-content-center p-2 shadow", style: {
                                        width: '36px',
                                        height: '36px',
                                        backgroundColor: '#172030',
                                        border: '2px solid var(--mb-border-subtle)'
                                    }, children: getWaypointIcon(wp.type) }), _jsxs("div", { className: "flex-grow-1 bg-surface p-3 rounded-3 border border-secondary border-opacity-15", children: [_jsxs("div", { className: "d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-1 mb-1", children: [_jsx("span", { className: "fw-bold text-white fs-6", children: wp.name }), _jsxs("span", { className: "badge bg-secondary text-light font-monospace", style: { fontSize: '0.75rem' }, children: [wp.estimatedTime, " \u2022 +", wp.distanceFromStartKm, " KM"] })] }), wp.description && (_jsx("div", { className: "text-muted-custom small", children: wp.description }))] })] }, wp.id))) })] })) : (_jsxs("div", { className: "rounded-3 position-relative overflow-hidden p-4 text-center d-flex flex-column align-items-center justify-content-center", style: {
                    height: '340px',
                    backgroundColor: '#0c1017',
                    border: '1px dashed var(--mb-border-subtle)'
                }, children: [_jsx("div", { className: "position-absolute top-0 start-0 w-100 h-100 opacity-25", style: {
                            backgroundImage: 'radial-gradient(#26344d 1px, transparent 1px)',
                            backgroundSize: '24px 24px'
                        } }), _jsxs("svg", { className: "position-absolute top-0 start-0 w-100 h-100", viewBox: "0 0 600 300", preserveAspectRatio: "none", style: { pointerEvents: 'none' }, children: [_jsx("path", { d: "M 50,220 Q 200,60 350,180 T 550,80", fill: "none", stroke: "#ff6a00", strokeWidth: "3", strokeDasharray: "6 4" }), _jsx("circle", { cx: "50", cy: "220", r: "7", fill: "#22c55e", stroke: "#ffffff", strokeWidth: "2" }), _jsx("circle", { cx: "210", cy: "115", r: "6", fill: "#f59e0b", stroke: "#ffffff", strokeWidth: "2" }), _jsx("circle", { cx: "350", cy: "180", r: "6", fill: "#38bdf8", stroke: "#ffffff", strokeWidth: "2" }), _jsx("circle", { cx: "550", cy: "80", r: "8", fill: "#ff6a00", stroke: "#ffffff", strokeWidth: "2" })] }), _jsxs("div", { className: "position-relative", style: { zIndex: 10 }, children: [_jsx("div", { className: "p-3 rounded-circle text-accent mb-3 mx-auto d-flex align-items-center justify-content-center shadow", style: { width: '56px', height: '56px', backgroundColor: 'rgba(255, 106, 0, 0.15)' }, children: _jsx(Compass, { size: 28 }) }), _jsx("h6", { className: "fw-bold text-white mb-1", children: "OpenStreetMap & GPX Route Overlay" }), _jsx("p", { className: "text-muted-custom small mb-3", style: { maxWidth: '380px' }, children: "Interactive Mapbox/OSM tile integration is mapped to coordinate points. Offline GPX files will be provided to registered riders." }), _jsxs("div", { className: "d-flex justify-content-center gap-2", children: [_jsx("span", { className: "badge bg-secondary text-light", children: "Elevation: 420m" }), _jsxs("span", { className: "badge bg-secondary text-light", children: ["Waypoints: ", waypoints.length] }), _jsx("span", { className: "badge bg-secondary text-light", children: "Surface: 92% Paved Tarmac" })] })] })] }))] }));
};
