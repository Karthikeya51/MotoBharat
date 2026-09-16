import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ChevronLeft, ChevronRight } from 'lucide-react';
export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1)
        return null;
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
    }
    return (_jsxs("nav", { className: "d-flex justify-content-center align-items-center gap-2 mt-4", "aria-label": "Page navigation", children: [_jsx("button", { className: "btn btn-sm btn-secondary d-flex align-items-center justify-content-center", onClick: () => onPageChange(currentPage - 1), disabled: currentPage === 1, style: { width: '36px', height: '36px' }, "aria-label": "Previous page", children: _jsx(ChevronLeft, { size: 16 }) }), pages.map(p => (_jsx("button", { className: `btn btn-sm d-flex align-items-center justify-content-center fw-semibold ${p === currentPage ? 'btn-primary' : 'btn-secondary'}`, onClick: () => onPageChange(p), style: { width: '36px', height: '36px' }, children: p }, p))), _jsx("button", { className: "btn btn-sm btn-secondary d-flex align-items-center justify-content-center", onClick: () => onPageChange(currentPage + 1), disabled: currentPage === totalPages, style: { width: '36px', height: '36px' }, "aria-label": "Next page", children: _jsx(ChevronRight, { size: 16 }) })] }));
};
