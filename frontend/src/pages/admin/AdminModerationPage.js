import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
export const AdminModerationPage = () => {
    const { showToast } = useToast();
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const fetchReports = async () => {
        try {
            setLoading(true);
            const data = await adminService.getModerationReports();
            setReports(data);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchReports();
    }, []);
    const handleResolve = async (id, action) => {
        await adminService.resolveReport(id, action);
        showToast(`Report action taken: ${action.toUpperCase()}`, 'info');
        fetchReports();
    };
    return (_jsxs("div", { className: "container-fluid py-2", children: [_jsx("div", { className: "d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom border-secondary border-opacity-25", children: _jsxs("div", { children: [_jsx("h3", { className: "fw-bolder text-white mb-1", children: "Content Moderation & Safety Queue" }), _jsx("p", { className: "text-muted-custom small mb-0", children: "Review reported posts, illegal racing clips, spam, and member guideline infractions." })] }) }), _jsx("div", { className: "card bg-card-custom border-secondary border-opacity-25 overflow-hidden", children: _jsx("div", { className: "table-responsive", children: _jsxs("table", { className: "table table-custom mb-0", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Reported Entity" }), _jsx("th", { children: "Violation Reason" }), _jsx("th", { children: "Reported By" }), _jsx("th", { children: "Details" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "Moderation Actions" })] }) }), _jsx("tbody", { children: reports.map(rep => (_jsxs("tr", { children: [_jsxs("td", { children: [_jsxs("div", { className: "fw-semibold text-white small font-monospace", children: ["[", rep.targetType.toUpperCase(), "]"] }), _jsx("div", { className: "small text-secondary text-truncate", style: { maxWidth: '240px' }, children: rep.targetPreview })] }), _jsx("td", { children: _jsx("span", { className: "badge bg-danger bg-opacity-20 text-danger text-uppercase font-monospace small", children: rep.reason.replace('_', ' ') }) }), _jsx("td", { children: _jsx("span", { className: "small text-light", children: rep.reportedByName }) }), _jsx("td", { className: "small text-muted-custom", style: { maxWidth: '280px' }, children: rep.description || 'No additional comment provided.' }), _jsx("td", { children: _jsx("span", { className: `badge ${rep.status === 'pending'
                                                    ? 'bg-warning bg-opacity-20 text-warning'
                                                    : 'bg-success bg-opacity-20 text-success'}`, children: rep.status === 'pending' ? 'PENDING REVIEW' : `ACTION: ${rep.actionTaken?.toUpperCase()}` }) }), _jsx("td", { children: rep.status === 'pending' ? (_jsxs("div", { className: "d-flex gap-1 flex-wrap", children: [_jsx("button", { className: "btn btn-sm btn-outline-secondary py-0 px-2 small", style: { fontSize: '0.7rem' }, onClick: () => handleResolve(rep.id, 'dismissed'), children: "Dismiss" }), _jsx("button", { className: "btn btn-sm btn-outline-warning py-0 px-2 small", style: { fontSize: '0.7rem' }, onClick: () => handleResolve(rep.id, 'warned'), children: "Warn" }), _jsx("button", { className: "btn btn-sm btn-outline-danger py-0 px-2 small", style: { fontSize: '0.7rem' }, onClick: () => handleResolve(rep.id, 'removed'), children: "Remove Post" }), _jsx("button", { className: "btn btn-sm btn-danger py-0 px-2 small", style: { fontSize: '0.7rem' }, onClick: () => handleResolve(rep.id, 'suspended'), children: "Suspend User" })] })) : (_jsx("span", { className: "small text-muted-custom font-monospace", children: "Resolved" })) })] }, rep.id))) })] }) }) })] }));
};
