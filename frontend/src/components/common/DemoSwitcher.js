import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ShieldCheck, UserCheck, ShieldAlert, UserX, Sparkles, ChevronUp, ChevronDown, Check } from 'lucide-react';
export const DemoSwitcher = () => {
    const { user, role, switchRole } = useAuth();
    const { showToast } = useToast();
    const [isOpen, setIsOpen] = useState(false);
    const handleSelectRole = async (targetRole) => {
        await switchRole(targetRole);
        setIsOpen(false);
        showToast(targetRole === 'guest'
            ? 'Switched to Guest mode (Logged out view)'
            : `Switched active persona to ${targetRole.toUpperCase()}`, 'info');
    };
    return (_jsxs("div", { className: "position-fixed bottom-0 end-0 m-3 d-none d-md-block", style: { zIndex: 1040 }, children: [isOpen && (_jsxs("div", { className: "card shadow-lg mb-2 p-3 animate-fade-in", style: {
                    width: '320px',
                    backgroundColor: '#111622',
                    border: '1px solid var(--mb-border-subtle)',
                    borderRadius: '12px'
                }, children: [_jsxs("div", { className: "d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom border-secondary border-opacity-25", children: [_jsxs("div", { className: "d-flex align-items-center gap-1 text-white fw-bold small", children: [_jsx(Sparkles, { size: 16, className: "text-accent" }), _jsx("span", { children: "Persona & Role Switcher" })] }), _jsx("span", { className: "badge bg-secondary text-light font-monospace", style: { fontSize: '0.65rem' }, children: "DEMO MODE" })] }), _jsx("p", { className: "small text-muted-custom mb-3", style: { fontSize: '0.75rem' }, children: "Switch roles to test different platform permissions, dashboards, and registration states." }), _jsxs("div", { className: "d-flex flex-column gap-2", children: [_jsxs("button", { className: `btn btn-sm text-start p-2 d-flex align-items-center justify-content-between rounded-2 ${role === 'rider' ? 'btn-primary' : 'btn-secondary'}`, onClick: () => handleSelectRole('rider'), children: [_jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx(UserCheck, { size: 18 }), _jsxs("div", { children: [_jsx("div", { className: "fw-semibold lh-1", children: "Karthikeya (Rider)" }), _jsx("div", { className: "small opacity-75", style: { fontSize: '0.7rem' }, children: "KTM 390 Adv \u2022 Warangal" })] })] }), role === 'rider' && _jsx(Check, { size: 16 })] }), _jsxs("button", { className: `btn btn-sm text-start p-2 d-flex align-items-center justify-content-between rounded-2 ${role === 'lead' ? 'btn-primary' : 'btn-secondary'}`, onClick: () => handleSelectRole('lead'), children: [_jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx(ShieldCheck, { size: 18 }), _jsxs("div", { children: [_jsx("div", { className: "fw-semibold lh-1", children: "Vikramaditya (Lead)" }), _jsx("div", { className: "small opacity-75", style: { fontSize: '0.7rem' }, children: "Chapter Lead \u2022 Himalayan 450" })] })] }), role === 'lead' && _jsx(Check, { size: 16 })] }), _jsxs("button", { className: `btn btn-sm text-start p-2 d-flex align-items-center justify-content-between rounded-2 ${role === 'admin' ? 'btn-primary' : 'btn-secondary'}`, onClick: () => handleSelectRole('admin'), children: [_jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx(ShieldAlert, { size: 18 }), _jsxs("div", { children: [_jsx("div", { className: "fw-semibold lh-1", children: "Rajesh Varma (Admin)" }), _jsx("div", { className: "small opacity-75", style: { fontSize: '0.7rem' }, children: "National Admin & Founder" })] })] }), role === 'admin' && _jsx(Check, { size: 16 })] }), _jsxs("button", { className: `btn btn-sm text-start p-2 d-flex align-items-center justify-content-between rounded-2 ${role === 'guest' ? 'btn-primary' : 'btn-secondary'}`, onClick: () => handleSelectRole('guest'), children: [_jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx(UserX, { size: 18 }), _jsxs("div", { children: [_jsx("div", { className: "fw-semibold lh-1", children: "Guest (Logged Out)" }), _jsx("div", { className: "small opacity-75", style: { fontSize: '0.7rem' }, children: "Public viewer experience" })] })] }), role === 'guest' && _jsx(Check, { size: 16 })] })] })] })), _jsxs("button", { className: "btn btn-sm glass-panel text-white d-flex align-items-center gap-2 px-3 py-2 shadow-lg border-secondary", style: { borderRadius: '24px', backgroundColor: '#131926' }, onClick: () => setIsOpen(!isOpen), children: [_jsx("div", { className: "rounded-circle", style: {
                            width: '8px',
                            height: '8px',
                            backgroundColor: role === 'admin' ? '#eab308' : role === 'guest' ? '#6b7280' : '#ff6a00'
                        } }), _jsxs("span", { className: "small fw-semibold", children: ["Role: ", _jsx("strong", { className: "text-accent text-capitalize", children: role })] }), isOpen ? _jsx(ChevronDown, { size: 14 }) : _jsx(ChevronUp, { size: 14 })] })] }));
};
