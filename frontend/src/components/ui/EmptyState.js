import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Bike } from 'lucide-react';
export const EmptyState = ({ title, message, icon, actionText, onAction }) => {
    return (_jsxs("div", { className: "card text-center p-5 mx-auto my-4 w-100", style: {
            maxWidth: '520px',
            backgroundColor: 'var(--mb-bg-card)',
            borderColor: 'var(--mb-border-subtle)',
            borderRadius: '16px'
        }, children: [_jsx("div", { className: "mx-auto mb-3 p-3 rounded-circle text-accent d-flex align-items-center justify-content-center", style: { width: '64px', height: '64px', backgroundColor: 'rgba(255, 106, 0, 0.1)' }, children: icon || _jsx(Bike, { size: 32 }) }), _jsx("h4", { className: "fw-bold text-white mb-2", children: title }), _jsx("p", { className: "text-muted-custom small mb-4", children: message }), actionText && onAction && (_jsx("div", { children: _jsx("button", { className: "btn btn-primary px-4", onClick: onAction, children: actionText }) }))] }));
};
