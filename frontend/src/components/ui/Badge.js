import { jsx as _jsx } from "react/jsx-runtime";
export const RideTypeBadge = ({ type }) => {
    return (_jsx("span", { className: "badge badge-ride-type", children: type }));
};
export const DifficultyBadge = ({ difficulty }) => {
    const getStyleClass = () => {
        switch (difficulty) {
            case 'Easy':
                return 'badge-difficulty-easy';
            case 'Moderate':
                return 'badge-difficulty-moderate';
            case 'Challenging':
                return 'badge-difficulty-challenging';
            case 'Endurance':
                return 'badge-difficulty-endurance';
            default:
                return 'badge-difficulty-easy';
        }
    };
    return (_jsx("span", { className: `badge ${getStyleClass()} rounded-pill px-2 py-1`, children: difficulty }));
};
export const RideStatusBadge = ({ status }) => {
    if (status === 'completed') {
        return _jsx("span", { className: "badge bg-success bg-opacity-25 text-success border border-success border-opacity-25", children: "Completed" });
    }
    if (status === 'cancelled') {
        return _jsx("span", { className: "badge bg-danger bg-opacity-25 text-danger border border-danger border-opacity-25", children: "Cancelled" });
    }
    return _jsx("span", { className: "badge bg-warning bg-opacity-25 text-warning border border-warning border-opacity-25", children: "Upcoming" });
};
export const UserRoleBadge = ({ role }) => {
    if (role === 'admin') {
        return _jsx("span", { className: "badge bg-danger bg-opacity-20 text-danger border border-danger border-opacity-25", children: "Admin" });
    }
    if (role === 'lead') {
        return _jsx("span", { className: "badge bg-warning bg-opacity-20 text-warning border border-warning border-opacity-25", children: "Chapter Lead" });
    }
    return _jsx("span", { className: "badge bg-secondary bg-opacity-25 text-light", children: "Rider" });
};
export const UserStatusBadge = ({ status }) => {
    if (status === 'active') {
        return _jsx("span", { className: "badge bg-success bg-opacity-20 text-success", children: "Active" });
    }
    if (status === 'suspended') {
        return _jsx("span", { className: "badge bg-danger bg-opacity-20 text-danger", children: "Suspended" });
    }
    return _jsx("span", { className: "badge bg-warning bg-opacity-20 text-warning", children: "Pending" });
};
