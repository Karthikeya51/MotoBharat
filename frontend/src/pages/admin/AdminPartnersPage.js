import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
export const AdminPartnersPage = () => {
    const [partners, setPartners] = useState([]);
    useEffect(() => {
        adminService.getPartners().then(setPartners);
    }, []);
    return (_jsxs("div", { className: "container-fluid py-2", children: [_jsx("div", { className: "d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom border-secondary border-opacity-25", children: _jsxs("div", { children: [_jsx("h3", { className: "fw-bolder text-white mb-1", children: "Brand Alliances & Sponsorships" }), _jsx("p", { className: "text-muted-custom small mb-0", children: "Manage partner logos, member discount agreements, and safety conclave co-sponsors." })] }) }), _jsx("div", { className: "row g-3", children: partners.map(p => (_jsx("div", { className: "col-md-6 col-12", children: _jsxs("div", { className: "card p-4 bg-card-custom border-secondary border-opacity-25 h-100", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-2", children: [_jsx("span", { className: "badge bg-secondary text-light font-monospace small", children: p.category }), _jsx("span", { className: "text-muted-custom small", children: p.location })] }), _jsx("h5", { className: "fw-bold text-white mb-2", children: p.name }), _jsxs("div", { className: "p-3 my-2 rounded bg-surface border border-secondary border-opacity-15 font-monospace text-secondary small text-center", children: ["[", p.logoPlaceholder, "]"] }), _jsxs("p", { className: "text-light small mt-2 mb-0", children: [_jsx("strong", { children: "Member Benefit:" }), " ", p.discountOrBenefit] })] }) }, p.id))) })] }));
};
