import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
const ToastContext = createContext(undefined);
export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);
    const showToast = (message, type = 'success') => {
        const id = `toast-${Date.now()}-${Math.random()}`;
        const newToast = { id, message, type };
        setToasts(prev => [...prev, newToast]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 4500);
    };
    const removeToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };
    return (_jsxs(ToastContext.Provider, { value: { showToast }, children: [children, _jsx("div", { className: "toast-container position-fixed top-0 end-0 p-3", style: { zIndex: 9999, maxWidth: '380px' }, children: toasts.map(t => (_jsx("div", { className: "toast show align-items-center mb-2 animate-fade-in", role: "alert", "aria-live": "assertive", "aria-atomic": "true", style: {
                        background: '#151c2a',
                        color: '#f8fafc',
                        border: `1px solid ${t.type === 'success' ? '#22c55e' : t.type === 'error' ? '#ef4444' : '#3b82f6'}`,
                        boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
                        borderRadius: '8px'
                    }, children: _jsxs("div", { className: "d-flex p-2 align-items-center", children: [_jsxs("div", { className: "me-2 d-flex align-items-center", children: [t.type === 'success' && _jsx(CheckCircle2, { size: 20, className: "text-success" }), t.type === 'error' && _jsx(AlertCircle, { size: 20, className: "text-danger" }), t.type === 'info' && _jsx(Info, { size: 20, className: "text-primary" })] }), _jsx("div", { className: "toast-body flex-grow-1 p-1 small", style: { color: '#f8fafc' }, children: t.message }), _jsx("button", { type: "button", className: "btn btn-sm text-secondary p-1", onClick: () => removeToast(t.id), "aria-label": "Close", children: _jsx(X, { size: 16 }) })] }) }, t.id))) })] }));
};
export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};
