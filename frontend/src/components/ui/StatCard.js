import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const StatCard = ({ label, value, icon, subtext, accent = false }) => {
    return (_jsxs("div", { className: `card p-3 p-md-4 h-100 ${accent ? 'border-warning border-opacity-50' : ''}`, style: {
            background: accent ? 'linear-gradient(145deg, #182030, #141b29)' : 'var(--mb-bg-card)',
            borderRadius: '12px'
        }, children: [_jsxs("div", { className: "d-flex align-items-center justify-content-between mb-2", children: [_jsx("span", { className: "small text-muted-custom fw-semibold text-uppercase tracking-wider", children: label }), icon && (_jsx("div", { className: "p-2 rounded-3 text-accent d-flex align-items-center justify-content-center", style: { backgroundColor: 'rgba(255, 106, 0, 0.1)' }, children: icon }))] }), _jsx("div", { className: "fs-2 fw-bold text-white mb-1 tracking-tight", children: value }), subtext && (_jsx("div", { className: "small text-muted-custom mt-auto", style: { fontSize: '0.8rem' }, children: subtext }))] }));
};
