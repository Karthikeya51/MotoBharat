import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { X } from 'lucide-react';
export const Modal = ({ isOpen, onClose, title, children, maxWidth = '600px' }) => {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape')
                onClose();
        };
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);
    if (!isOpen)
        return null;
    return (_jsx("div", { className: "position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3 animate-fade-in", style: {
            backgroundColor: 'rgba(5, 8, 14, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 1060
        }, onClick: onClose, children: _jsxs("div", { className: "card shadow-lg w-100 border-secondary border-opacity-25", style: {
                maxWidth,
                backgroundColor: '#121722',
                borderRadius: '16px',
                maxHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden'
            }, onClick: e => e.stopPropagation(), children: [_jsxs("div", { className: "d-flex align-items-center justify-content-between p-3 px-md-4 border-bottom border-secondary border-opacity-25", children: [_jsx("h5", { className: "modal-title fw-bold text-white mb-0", children: title }), _jsx("button", { type: "button", className: "btn btn-sm btn-link text-secondary p-1", onClick: onClose, "aria-label": "Close", children: _jsx(X, { size: 20 }) })] }), _jsx("div", { className: "p-3 px-md-4 overflow-auto flex-grow-1", style: { maxHeight: 'calc(90vh - 70px)' }, children: children })] }) }));
};
