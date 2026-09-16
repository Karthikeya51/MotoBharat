import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { ShieldAlert } from 'lucide-react';
import { communityService } from '../../services/communityService';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
export const ReportModal = ({ isOpen, onClose, targetId, targetPreview }) => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const [reason, setReason] = useState('reckless_riding');
    const [description, setDescription] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            showToast('Please log in to report content.', 'error');
            return;
        }
        setIsSubmitting(true);
        try {
            await communityService.reportPost({
                targetId,
                targetPreview,
                reportedBy: user.id,
                reportedByName: user.name,
                reason,
                description
            });
            showToast('Report submitted for administrative review. Thank you for protecting our community standards.', 'success');
            onClose();
        }
        catch {
            showToast('Failed to submit report. Please try again.', 'error');
        }
        finally {
            setIsSubmitting(false);
        }
    };
    return (_jsx(Modal, { isOpen: isOpen, onClose: onClose, title: "Report to Moderation Team", maxWidth: "500px", children: _jsxs("form", { onSubmit: handleSubmit, className: "d-flex flex-column gap-3", children: [_jsxs("div", { className: "p-3 rounded-2 bg-card-custom border border-warning border-opacity-25 small text-secondary", children: [_jsxs("div", { className: "d-flex align-items-center gap-2 text-warning fw-bold mb-1", children: [_jsx(ShieldAlert, { size: 16 }), _jsx("span", { children: "Community Safety Standard" })] }), "MotoBharat takes road discipline seriously. We do not tolerate posts promoting illegal street racing, reckless stunts on public roads, or abusive behavior."] }), _jsxs("div", { children: [_jsx("label", { className: "form-label small fw-bold text-white", children: "Reporting content:" }), _jsx("div", { className: "p-2 rounded bg-surface border border-secondary border-opacity-25 small text-muted-custom font-monospace text-truncate", children: targetPreview })] }), _jsxs("div", { children: [_jsx("label", { className: "form-label small fw-bold text-white", children: "Violation Category" }), _jsxs("select", { className: "form-select", value: reason, onChange: e => setReason(e.target.value), children: [_jsx("option", { value: "reckless_riding", children: "Reckless Riding / Street Racing / Dangerous Stunts" }), _jsx("option", { value: "spam", children: "Commercial Spam / Unverified Products" }), _jsx("option", { value: "inappropriate", children: "Inappropriate / Offensive Language or Imagery" }), _jsx("option", { value: "harassment", children: "Harassment / Bullying of Community Members" }), _jsx("option", { value: "other", children: "Other Violation of Community Guidelines" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "form-label small fw-bold text-white", children: "Details & Context (Optional)" }), _jsx("textarea", { className: "form-control", rows: 3, placeholder: "Provide any additional details to help the moderation team investigate...", value: description, onChange: e => setDescription(e.target.value) })] }), _jsxs("div", { className: "d-flex justify-content-end gap-2 mt-2 pt-2 border-top border-secondary border-opacity-25", children: [_jsx("button", { type: "button", className: "btn btn-secondary px-3", onClick: onClose, disabled: isSubmitting, children: "Cancel" }), _jsx("button", { type: "submit", className: "btn btn-danger px-4", disabled: isSubmitting, children: isSubmitting ? 'Submitting...' : 'Submit Report' })] })] }) }));
};
