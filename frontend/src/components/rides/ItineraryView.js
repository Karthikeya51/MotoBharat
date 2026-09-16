import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Clock } from 'lucide-react';
export const ItineraryView = ({ items }) => {
    if (!items || items.length === 0) {
        return (_jsx("div", { className: "card p-4 text-center text-muted-custom small", children: "Itinerary timeline being finalized by chapter road captain." }));
    }
    return (_jsxs("div", { className: "card p-3 p-md-4", style: {
            backgroundColor: 'var(--mb-bg-card)',
            border: '1px solid var(--mb-border-subtle)',
            borderRadius: '14px'
        }, children: [_jsxs("div", { className: "d-flex align-items-center gap-2 mb-4 border-bottom border-secondary border-opacity-25 pb-3", children: [_jsx(Clock, { size: 20, className: "text-accent" }), _jsx("h5", { className: "fw-bold text-white mb-0", children: "Ride Schedule & Itinerary" })] }), _jsxs("div", { className: "position-relative ps-3", children: [_jsx("div", { className: "position-absolute start-0 top-0 bottom-0 ms-2", style: {
                            width: '2px',
                            backgroundColor: 'var(--mb-border-subtle)'
                        } }), _jsx("div", { className: "d-flex flex-column gap-3", children: items.map((item, index) => (_jsxs("div", { className: "position-relative d-flex align-items-start gap-3", children: [_jsx("div", { className: "rounded-circle mt-1", style: {
                                        width: '10px',
                                        height: '10px',
                                        backgroundColor: 'var(--mb-accent)',
                                        boxShadow: '0 0 8px var(--mb-accent)',
                                        marginLeft: '-2px'
                                    } }), _jsxs("div", { className: "flex-grow-1", children: [_jsxs("div", { className: "d-flex flex-column flex-sm-row justify-content-between align-items-sm-baseline gap-1", children: [_jsx("span", { className: "fw-bold text-white small", children: item.title }), _jsx("span", { className: "badge bg-secondary text-accent font-monospace", style: { fontSize: '0.72rem' }, children: item.time })] }), _jsx("p", { className: "text-muted-custom small mb-0 mt-1", style: { fontSize: '0.82rem' }, children: item.description })] })] }, index))) })] })] }));
};
