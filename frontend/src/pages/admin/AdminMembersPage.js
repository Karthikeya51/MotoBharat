import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { userService } from '../../services/userService';
import { adminService } from '../../services/adminService';
import { Pagination } from '../../components/ui/Pagination';
import { LoadingSkeleton } from '../../components/ui/LoadingSkeleton';
import { useToast } from '../../context/ToastContext';
import { Search } from 'lucide-react';
export const AdminMembersPage = () => {
    const { showToast } = useToast();
    const [users, setUsers] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [search, setSearch] = useState('');
    const [city, setCity] = useState('All');
    const [status, setStatus] = useState('All');
    const [role, setRole] = useState('All');
    const [loading, setLoading] = useState(true);
    const fetchUsers = async () => {
        try {
            setLoading(true);
            const res = await userService.getUsers({
                search,
                city,
                status,
                role,
                page: currentPage,
                limit: 10
            });
            setUsers(res.users);
            setTotalCount(res.total);
            setTotalPages(res.totalPages);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchUsers();
    }, [search, city, status, role, currentPage]);
    const handleRoleChange = async (userId, newRole) => {
        await adminService.updateUserRoleOrStatus(userId, newRole, undefined);
        showToast(`User role updated to ${newRole.toUpperCase()}`, 'success');
        fetchUsers();
    };
    const handleStatusChange = async (userId, newStatus) => {
        await adminService.updateUserRoleOrStatus(userId, undefined, newStatus);
        showToast(`User status updated to ${newStatus.toUpperCase()}`, 'info');
        fetchUsers();
    };
    return (_jsxs("div", { className: "container-fluid py-2", children: [_jsx("div", { className: "d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom border-secondary border-opacity-25", children: _jsxs("div", { children: [_jsx("h3", { className: "fw-bolder text-white mb-1", children: "Member Directory & Access Management" }), _jsxs("p", { className: "text-muted-custom small mb-0", children: ["Total of ", totalCount, " riders registered in MotoBharat database."] })] }) }), _jsx("div", { className: "card p-3 mb-4 bg-card-custom border-secondary border-opacity-25", children: _jsxs("div", { className: "row g-2 align-items-center", children: [_jsx("div", { className: "col-12 col-md-4", children: _jsxs("div", { className: "position-relative", children: [_jsx("input", { type: "text", className: "form-control form-control-sm ps-5", placeholder: "Search name, member ID, bike...", value: search, onChange: e => { setSearch(e.target.value); setCurrentPage(1); } }), _jsx(Search, { size: 16, className: "position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary" })] }) }), _jsx("div", { className: "col-4 col-md-2", children: _jsxs("select", { className: "form-select form-select-sm", value: city, onChange: e => { setCity(e.target.value); setCurrentPage(1); }, children: [_jsx("option", { value: "All", children: "All Cities" }), _jsx("option", { value: "Warangal", children: "Warangal" }), _jsx("option", { value: "Hyderabad", children: "Hyderabad" }), _jsx("option", { value: "Karimnagar", children: "Karimnagar" }), _jsx("option", { value: "Vijayawada", children: "Vijayawada" }), _jsx("option", { value: "Bengaluru", children: "Bengaluru" }), _jsx("option", { value: "Chennai", children: "Chennai" })] }) }), _jsx("div", { className: "col-4 col-md-2", children: _jsxs("select", { className: "form-select form-select-sm", value: role, onChange: e => { setRole(e.target.value); setCurrentPage(1); }, children: [_jsx("option", { value: "All", children: "All Roles" }), _jsx("option", { value: "rider", children: "Rider" }), _jsx("option", { value: "lead", children: "Chapter Lead" }), _jsx("option", { value: "admin", children: "Administrator" })] }) }), _jsx("div", { className: "col-4 col-md-2", children: _jsxs("select", { className: "form-select form-select-sm", value: status, onChange: e => { setStatus(e.target.value); setCurrentPage(1); }, children: [_jsx("option", { value: "All", children: "All Statuses" }), _jsx("option", { value: "active", children: "Active" }), _jsx("option", { value: "pending", children: "Pending" }), _jsx("option", { value: "suspended", children: "Suspended" })] }) }), _jsx("div", { className: "col-12 col-md-2 text-md-end", children: _jsx("button", { className: "btn btn-sm btn-outline-secondary w-100", onClick: () => {
                                    setSearch('');
                                    setCity('All');
                                    setRole('All');
                                    setStatus('All');
                                }, children: "Reset Filters" }) })] }) }), loading ? (_jsx(LoadingSkeleton, { count: 5, height: "60px", type: "row" })) : (_jsxs("div", { className: "card bg-card-custom border-secondary border-opacity-25 overflow-hidden", children: [_jsx("div", { className: "table-responsive", children: _jsxs("table", { className: "table table-custom mb-0", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Rider" }), _jsx("th", { children: "Member ID" }), _jsx("th", { children: "Chapter City" }), _jsx("th", { children: "Primary Motorcycle" }), _jsx("th", { children: "Joined" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "Role" }), _jsx("th", { children: "Management Actions" })] }) }), _jsx("tbody", { children: users.map(u => (_jsxs("tr", { children: [_jsx("td", { children: _jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx("img", { src: u.avatar, alt: u.name, className: "rounded-circle", style: { width: '32px', height: '32px', objectFit: 'cover' } }), _jsxs("div", { children: [_jsx("div", { className: "fw-semibold text-white small", children: u.name }), _jsx("div", { className: "text-muted-custom", style: { fontSize: '0.7rem' }, children: u.email })] })] }) }), _jsx("td", { className: "font-monospace text-accent small", children: u.memberId }), _jsx("td", { children: u.city }), _jsx("td", { className: "small text-light", children: u.bike }), _jsx("td", { className: "small text-secondary", children: u.joinedYear }), _jsx("td", { children: _jsx("span", { className: `badge ${u.status === 'active' ? 'bg-success bg-opacity-20 text-success' :
                                                        u.status === 'suspended' ? 'bg-danger bg-opacity-20 text-danger' :
                                                            'bg-warning bg-opacity-20 text-warning'}`, children: u.status }) }), _jsx("td", { children: _jsxs("select", { className: "form-select form-select-sm py-0 px-2 small bg-surface text-light border-secondary", style: { fontSize: '0.75rem', width: '120px' }, value: u.role, onChange: e => handleRoleChange(u.id, e.target.value), children: [_jsx("option", { value: "rider", children: "Rider" }), _jsx("option", { value: "lead", children: "Chapter Lead" }), _jsx("option", { value: "admin", children: "Admin" })] }) }), _jsx("td", { children: _jsx("div", { className: "d-flex gap-1", children: u.status === 'active' ? (_jsx("button", { className: "btn btn-sm btn-outline-danger py-0 px-2", style: { fontSize: '0.72rem' }, onClick: () => handleStatusChange(u.id, 'suspended'), children: "Suspend" })) : (_jsx("button", { className: "btn btn-sm btn-outline-success py-0 px-2", style: { fontSize: '0.72rem' }, onClick: () => handleStatusChange(u.id, 'active'), children: "Activate" })) }) })] }, u.id))) })] }) }), _jsx("div", { className: "p-3 border-top border-secondary border-opacity-25", children: _jsx(Pagination, { currentPage: currentPage, totalPages: totalPages, onPageChange: p => setCurrentPage(p) }) })] }))] }));
};
