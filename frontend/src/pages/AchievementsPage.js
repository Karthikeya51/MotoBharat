import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { userService } from '../services/userService';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
export const AchievementsPage = () => {
    const { user } = useAuth();
    const [achievements, setAchievements] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function load() {
            try {
                const data = await userService.getAchievements();
                setAchievements(data);
            }
            finally {
                setLoading(false);
            }
        }
        load();
    }, []);
    return (_jsxs("div", { className: "container-xl py-4 py-md-5", children: [_jsxs("div", { className: "text-center mb-5", children: [_jsx("span", { className: "badge bg-accent bg-opacity-20 text-accent font-monospace mb-2 px-3 py-1", children: "REPUTATION & MERIT" }), _jsx("h1", { className: "display-5 fw-bolder text-white mb-2", children: "COMMUNITY BADGES & ACHIEVEMENTS" }), _jsx("p", { className: "lead text-muted-custom small mx-auto", style: { maxWidth: '640px' }, children: "MotoBharat badges recognize safety, volunteering, endurance, and fellowship. We strictly reward discipline and road courtesy\u2014never speed or reckless maneuvers." })] }), _jsx("div", { className: "row g-4", children: achievements.map(ach => {
                    const isUserEarned = user?.badges?.includes(ach.id);
                    return (_jsx("div", { className: "col-lg-6 col-12", children: _jsx("div", { className: `card p-4 h-100 transition-all ${isUserEarned
                                ? 'border-warning border-opacity-40 shadow'
                                : 'border-secondary border-opacity-20'}`, style: {
                                backgroundColor: isUserEarned ? '#151d2c' : 'var(--mb-bg-card)',
                                borderRadius: '16px'
                            }, children: _jsxs("div", { className: "d-flex align-items-start gap-3", children: [_jsx("div", { className: "p-3 rounded-4 fs-1 d-flex align-items-center justify-content-center shadow-sm", style: {
                                            width: '76px',
                                            height: '76px',
                                            backgroundColor: isUserEarned ? 'rgba(255, 106, 0, 0.15)' : '#10141d',
                                            border: '1px solid var(--mb-border-subtle)'
                                        }, children: ach.icon }), _jsxs("div", { className: "flex-grow-1", children: [_jsxs("div", { className: "d-flex flex-wrap justify-content-between align-items-center gap-1 mb-1", children: [_jsx("h4", { className: "fw-bold text-white mb-0 fs-5", children: ach.title }), isUserEarned ? (_jsxs("span", { className: "badge bg-success bg-opacity-20 text-success d-flex align-items-center gap-1 font-monospace", children: [_jsx(CheckCircle2, { size: 14 }), " UNLOCKED BY YOU"] })) : (_jsx("span", { className: "badge bg-secondary text-light font-monospace small", children: "IN PROGRESS" }))] }), _jsx("p", { className: "text-light small mb-3 lh-base", style: { fontSize: '0.85rem' }, children: ach.description }), _jsxs("div", { className: "p-2 rounded bg-surface border border-secondary border-opacity-15 small", children: [_jsx("span", { className: "text-muted-custom fw-bold font-monospace me-1", style: { fontSize: '0.72rem' }, children: "HOW TO EARN:" }), _jsx("span", { className: "text-secondary", style: { fontSize: '0.78rem' }, children: ach.criteria })] }), _jsxs("div", { className: "d-flex justify-content-between align-items-center mt-3 pt-2 border-top border-secondary border-opacity-10 text-muted-custom small", style: { fontSize: '0.75rem' }, children: [_jsxs("span", { children: ["Category: ", _jsx("strong", { className: "text-light text-capitalize", children: ach.category })] }), _jsxs("span", { children: ["Earned by ", ach.unlockedCount, " Riders"] })] })] })] }) }) }, ach.id));
                }) }), _jsxs("div", { className: "card p-4 p-md-5 mt-5 rounded-4 text-center border-secondary border-opacity-25", style: { backgroundColor: '#111622' }, children: [_jsx(ShieldCheck, { size: 36, className: "text-accent mx-auto mb-3" }), _jsx("h4", { className: "fw-bold text-white mb-2", children: "Our Community Safety Philosophy" }), _jsx("p", { className: "text-muted-custom small mx-auto mb-0", style: { maxWidth: '620px' }, children: "\"Speeding is solitary; motorcycling is shared. The greatest rider is the one who rides with humility, keeps their machine in top mechanical order, protects the rider beside them, and ensures everyone arrives home smiling.\"" })] })] }));
};
