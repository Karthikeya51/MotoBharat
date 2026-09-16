import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Bike, UserPlus } from 'lucide-react';
export const RegisterPage = () => {
    const { register } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [city, setCity] = useState('Warangal');
    const [bike, setBike] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [agreed, setAgreed] = useState(false);
    const [loading, setLoading] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            showToast('Passwords do not match.', 'error');
            return;
        }
        if (!agreed) {
            showToast('Please agree to the MotoBharat Code of Conduct.', 'error');
            return;
        }
        setLoading(true);
        try {
            await register({
                name,
                email,
                password,
                phone,
                city,
                bike
            });
            showToast('Welcome to the brotherhood! Your MotoBharat membership is active.', 'success');
            navigate('/dashboard');
        }
        catch (err) {
            showToast(err.message || 'Registration failed.', 'error');
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: "container-xl py-5 d-flex align-items-center justify-content-center", children: _jsx("div", { className: "row justify-content-center w-100", children: _jsx("div", { className: "col-12 col-md-9 col-lg-6", children: _jsxs("div", { className: "card p-4 p-md-5 bg-card-custom shadow-lg", children: [_jsxs("div", { className: "text-center mb-4", children: [_jsx(Link, { to: "/", className: "d-inline-flex align-items-center gap-2 text-decoration-none mb-3", children: _jsx("div", { className: "d-flex align-items-center justify-content-center rounded-3 bg-accent text-white", style: { width: '42px', height: '42px' }, children: _jsx(Bike, { size: 24, strokeWidth: 2.5 }) }) }), _jsx("h3", { className: "fw-bolder text-white mb-1", children: "Join MotoBharat" }), _jsx("p", { className: "text-muted-custom small mb-0", children: "Become part of India's premier motorcycle community. RIDE. CONNECT. EXPLORE." })] }), _jsxs("form", { onSubmit: handleSubmit, className: "d-flex flex-column gap-3", children: [_jsxs("div", { className: "row g-3", children: [_jsxs("div", { className: "col-12 col-sm-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Full Name" }), _jsx("input", { type: "text", className: "form-control", placeholder: "e.g. Rahul Sharma", required: true, value: name, onChange: e => setName(e.target.value) })] }), _jsxs("div", { className: "col-12 col-sm-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Email Address" }), _jsx("input", { type: "email", className: "form-control", placeholder: "rahul@example.com", required: true, value: email, onChange: e => setEmail(e.target.value) })] }), _jsxs("div", { className: "col-12 col-sm-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Phone Number" }), _jsx("input", { type: "tel", className: "form-control", placeholder: "+91 98765 43210", required: true, value: phone, onChange: e => setPhone(e.target.value) })] }), _jsxs("div", { className: "col-12 col-sm-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Home Chapter / City" }), _jsxs("select", { className: "form-select", value: city, onChange: e => setCity(e.target.value), children: [_jsx("option", { value: "Warangal", children: "Warangal" }), _jsx("option", { value: "Hyderabad", children: "Hyderabad" }), _jsx("option", { value: "Karimnagar", children: "Karimnagar" }), _jsx("option", { value: "Vijayawada", children: "Vijayawada" }), _jsx("option", { value: "Bengaluru", children: "Bengaluru" }), _jsx("option", { value: "Chennai", children: "Chennai" })] })] }), _jsxs("div", { className: "col-12", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Primary Motorcycle (Make & Model)" }), _jsx("input", { type: "text", className: "form-control", placeholder: "e.g. Royal Enfield Himalayan 450, KTM 390 Adventure, Interceptor 650...", required: true, value: bike, onChange: e => setBike(e.target.value) })] }), _jsxs("div", { className: "col-12 col-sm-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Password" }), _jsx("input", { type: "password", className: "form-control", placeholder: "Create strong password", required: true, value: password, onChange: e => setPassword(e.target.value) })] }), _jsxs("div", { className: "col-12 col-sm-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Confirm Password" }), _jsx("input", { type: "password", className: "form-control", placeholder: "Re-enter password", required: true, value: confirmPassword, onChange: e => setConfirmPassword(e.target.value) })] })] }), _jsxs("div", { className: "form-check mt-2", children: [_jsx("input", { className: "form-check-input", type: "checkbox", id: "agreePledge", required: true, checked: agreed, onChange: e => setAgreed(e.target.checked) }), _jsx("label", { className: "form-check-label small text-secondary", htmlFor: "agreePledge", children: "I agree to ride responsibly, abide by applicable traffic rules, wear certified riding gear, and support fellow riders with positivity." })] }), _jsxs("button", { type: "submit", className: "btn btn-primary w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2 mt-3", disabled: loading, children: [_jsx(UserPlus, { size: 18 }), _jsx("span", { children: loading ? 'Creating Member Account...' : 'Join MotoBharat Pack' })] })] }), _jsxs("div", { className: "text-center mt-4 pt-3 border-top border-secondary border-opacity-15 small text-secondary", children: ["Already a MotoBharat member?", ' ', _jsx(Link, { to: "/login", className: "text-accent fw-bold text-decoration-none", children: "Sign In" })] })] }) }) }) }));
};
