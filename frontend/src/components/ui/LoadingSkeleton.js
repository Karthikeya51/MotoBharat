import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const LoadingSkeleton = ({ count = 3, height = '220px', type = 'card' }) => {
    return (_jsx("div", { className: "row g-4 w-100", children: Array.from({ length: count }).map((_, idx) => (_jsx("div", { className: type === 'card' ? 'col-lg-4 col-md-6 col-12' : 'col-12', children: _jsxs("div", { className: "card p-3 placeholder-glow h-100", style: {
                    minHeight: height,
                    backgroundColor: 'var(--mb-bg-card)',
                    borderColor: 'var(--mb-border-subtle)'
                }, children: [_jsx("div", { className: "placeholder col-12 rounded-2 mb-3", style: { height: '140px', backgroundColor: '#1e2638' } }), _jsx("div", { className: "placeholder col-8 rounded-1 mb-2", style: { height: '20px', backgroundColor: '#1e2638' } }), _jsx("div", { className: "placeholder col-5 rounded-1 mb-3", style: { height: '14px', backgroundColor: '#1e2638' } }), _jsxs("div", { className: "d-flex justify-content-between align-items-center mt-auto", children: [_jsx("div", { className: "placeholder col-3 rounded-1", style: { height: '16px', backgroundColor: '#1e2638' } }), _jsx("div", { className: "placeholder col-4 rounded-1", style: { height: '32px', backgroundColor: '#1e2638' } })] })] }) }, idx))) }));
};
