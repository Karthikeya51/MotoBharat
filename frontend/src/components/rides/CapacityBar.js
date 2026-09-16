import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Users } from 'lucide-react';
export const CapacityBar = ({ registered, capacity, showLabels = true }) => {
    const percentage = Math.min(100, Math.round((registered / capacity) * 100)) || 0;
    const seatsLeft = Math.max(0, capacity - registered);
    let barColor = 'bg-success';
    if (percentage >= 90) {
        barColor = 'bg-danger';
    }
    else if (percentage >= 70) {
        barColor = 'bg-warning';
    }
    return (_jsxs("div", { className: "w-100", children: [showLabels && (_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-1 small", children: [_jsxs("div", { className: "d-flex align-items-center gap-1 text-light", children: [_jsx(Users, { size: 14, className: "text-accent" }), _jsxs("span", { children: [_jsx("strong", { children: registered }), " / ", capacity, " Riders"] })] }), _jsx("span", { className: "text-muted-custom", style: { fontSize: '0.75rem' }, children: seatsLeft > 0 ? `${seatsLeft} spots open` : 'Fully Booked' })] })), _jsx("div", { className: "progress", style: { height: '6px', backgroundColor: '#1c2436', borderRadius: '4px' }, role: "progressbar", "aria-valuenow": percentage, "aria-valuemin": 0, "aria-valuemax": 100, children: _jsx("div", { className: `progress-bar ${barColor}`, style: { width: `${percentage}%`, transition: 'width 0.4s ease' } }) })] }));
};
