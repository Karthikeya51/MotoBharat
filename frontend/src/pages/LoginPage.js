import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Bike, LogIn, Sparkles } from 'lucide-react';
export const LoginPage = () => {
    const { login, switchRole } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const redirect = searchParams.get('redirect') || '/dashboard';
    const [email, setEmail] = useState('karthikeya@motobharat.org');
    const [password, setPassword] = useState('motobharat123');
    const [rememberMe, setRememberMe] = useState(true);
    const [loading, setLoading] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(email, password);
            showToast('Welcome back to MotoBharat!', 'success');
            navigate(redirect);
        }
        catch (err) {
            showToast(err.message || 'Login failed. Please check credentials.', 'error');
        }
        finally {
            setLoading(false);
        }
    };
    const handleQuickDemo = async (role) => {
        await switchRole(role);
        showToast(`Logged in with demo persona: ${role.toUpperCase()}`, 'success');
        navigate(role === 'admin' ? '/admin' : redirect);
    };
    return (_jsx("div", { className: "container-xl py-5 d-flex align-items-center justify-content-center min-vh-75", children: _jsx("div", { className: "row justify-content-center w-100", children: _jsx("div", { className: "col-12 col-md-8 col-lg-5", children: _jsxs("div", { className: "card p-4 p-md-5 bg-card-custom shadow-lg", children: [_jsxs("div", { className: "text-center mb-4", children: [_jsx(Link, { to: "/", className: "d-inline-flex align-items-center gap-2 text-decoration-none mb-3", children: _jsx("div", { className: "d-flex align-items-center justify-content-center rounded-3 bg-accent text-white", style: { width: '42px', height: '42px' }, children: _jsx(Bike, { size: 24, strokeWidth: 2.5 }) }) }), _jsx("h3", { className: "fw-bolder text-white mb-1", children: "Rider Sign In" }), _jsx("p", { className: "text-muted-custom small mb-0", children: "Welcome back to MotoBharat. \"The road is better together.\"" })] }), _jsxs("div", { className: "p-3 mb-4 rounded-3 bg-surface border border-secondary border-opacity-25", children: [_jsxs("div", { className: "d-flex align-items-center gap-1 text-accent small fw-bold mb-2 font-monospace", children: [_jsx(Sparkles, { size: 14 }), _jsx("span", { children: "EVALUATOR QUICK-LOGIN (1-CLICK)" })] }), _jsxs("div", { className: "d-flex flex-wrap gap-2", children: [_jsx("button", { type: "button", className: "btn btn-sm btn-outline-secondary flex-grow-1 small py-1", onClick: () => handleQuickDemo('rider'), children: "Rider (Karthikeya)" }), _jsx("button", { type: "button", className: "btn btn-sm btn-outline-secondary flex-grow-1 small py-1", onClick: () => handleQuickDemo('lead'), children: "Lead (Vikram)" }), _jsx("button", { type: "button", className: "btn btn-sm btn-outline-warning flex-grow-1 small py-1", onClick: () => handleQuickDemo('admin'), children: "Admin (Rajesh)" })] })] }), _jsxs("form", { onSubmit: handleSubmit, className: "d-flex flex-column gap-3", children: [_jsxs("div", { children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Email Address" }), _jsx("input", { type: "email", className: "form-control", placeholder: "rider@motobharat.org", required: true, value: email, onChange: e => setEmail(e.target.value) })] }), _jsxs("div", { children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-1", children: [_jsx("label", { className: "form-label small fw-bold text-light mb-0", children: "Password" }), _jsx("a", { href: "#forgot", className: "small text-accent text-decoration-none", onClick: e => {
                                                        e.preventDefault();
                                                        showToast('Password reset link simulated. Check your inbox.', 'info');
                                                    }, children: "Forgot password?" })] }), _jsx("input", { type: "password", className: "form-control", required: true, value: password, onChange: e => setPassword(e.target.value) })] }), _jsxs("div", { className: "form-check", children: [_jsx("input", { className: "form-check-input", type: "checkbox", id: "rememberCheck", checked: rememberMe, onChange: e => setRememberMe(e.target.checked) }), _jsx("label", { className: "form-check-label small text-secondary", htmlFor: "rememberCheck", children: "Remember my session on this device" })] }), _jsxs("button", { type: "submit", className: "btn btn-primary w-100 py-2 fw-bold d-flex align-items-center justify-content-center gap-2 mt-2", disabled: loading, children: [_jsx(LogIn, { size: 18 }), _jsx("span", { children: loading ? 'Authenticating...' : 'Sign In' })] })] }), _jsxs("div", { className: "position-relative my-4 text-center", children: [_jsx("hr", { className: "border-secondary border-opacity-25" }), _jsx("span", { className: "position-absolute top-50 start-50 translate-middle bg-surface px-3 small text-muted-custom font-monospace", children: "OR" })] }), _jsxs("button", { type: "button", className: "btn btn-outline-secondary w-100 py-2 d-flex align-items-center justify-content-center gap-2 text-light", onClick: () => showToast('Google OAuth authentication is ready for future backend integration.', 'info'), children: [_jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", children: [_jsx("path", { fill: "#EA4335", d: "M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.9C6.2 7.3 8.9 5 12 5z" }), _jsx("path", { fill: "#4285F4", d: "M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z" }), _jsx("path", { fill: "#FBBC05", d: "M5.3 14.7c-.2-.7-.4-1.5-.4-2.7s.2-2 .4-2.7L1.6 6.4C.6 8.3 0 10.6 0 12s.6 3.7 1.6 5.6l3.7-2.9z" }), _jsx("path", { fill: "#34A853", d: "M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.3-6.7-5.3L1.6 16C3.5 19.8 7.4 23 12 23z" })] }), _jsxs("span", { children: ["Continue with Google ", _jsx("small", { className: "text-muted-custom", children: "(Future ready)" })] })] }), _jsxs("div", { className: "text-center mt-4 pt-3 border-top border-secondary border-opacity-15 small text-secondary", children: ["New to the community?", ' ', _jsx(Link, { to: "/register", className: "text-accent fw-bold text-decoration-none", children: "Join MotoBharat" })] })] }) }) }) }));
};
