import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import { rideService } from '../../services/rideService';
import { useToast } from '../../context/ToastContext';
import { StatCard } from '../../components/ui/StatCard';
import { ClipboardCheck, CheckCircle2, XCircle, QrCode, Camera, Users, Sparkles } from 'lucide-react';
export const AdminAttendancePage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const { showToast } = useToast();
    const [rides, setRides] = useState([]);
    const [selectedRideId, setSelectedRideId] = useState('');
    const [attendanceData, setAttendanceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qrScanning, setQrScanning] = useState(false);
    useEffect(() => {
        async function loadRides() {
            try {
                const res = await rideService.getRides({ limit: 30 });
                setRides(res.rides);
                const queryRideId = searchParams.get('rideId');
                const initialId = queryRideId || res.rides[0]?.id || 'ride-1';
                setSelectedRideId(initialId);
            }
            finally {
                setLoading(false);
            }
        }
        loadRides();
    }, []);
    useEffect(() => {
        async function loadAttendance() {
            if (!selectedRideId)
                return;
            const data = await adminService.getAttendanceForRide(selectedRideId);
            setAttendanceData(data);
        }
        loadAttendance();
    }, [selectedRideId]);
    const handleToggleStatus = async (riderId, currentStatus) => {
        const nextStatus = currentStatus === 'present' ? 'absent' : 'present';
        await adminService.updateAttendanceStatus(selectedRideId, riderId, nextStatus);
        // Refresh local
        const data = await adminService.getAttendanceForRide(selectedRideId);
        setAttendanceData(data);
        showToast(`Rider marked as ${nextStatus.toUpperCase()}`, 'success');
    };
    const handleSimulateQrScan = () => {
        setQrScanning(true);
        setTimeout(() => {
            setQrScanning(false);
            showToast('QR Code Verified: Karthikeya Gaddam (MB-2024-0188) checked in!', 'success');
        }, 1500);
    };
    return (_jsxs("div", { className: "container-fluid py-2", children: [_jsxs("div", { className: "d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4 pb-3 border-bottom border-secondary border-opacity-25", children: [_jsxs("div", { children: [_jsx("h3", { className: "fw-bolder text-white mb-1", children: "Ride Check-in & Attendance Roster" }), _jsx("p", { className: "text-muted-custom small mb-0", children: "Verify rider documents and check-in pack members at morning assembly." })] }), _jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx("label", { className: "text-light small fw-semibold text-nowrap", children: "Select Ride:" }), _jsx("select", { className: "form-select form-select-sm", style: { minWidth: '260px' }, value: selectedRideId, onChange: e => {
                                    setSelectedRideId(e.target.value);
                                    setSearchParams({ rideId: e.target.value });
                                }, children: rides.map(r => (_jsxs("option", { value: r.id, children: [r.title, " (", r.date, ")"] }, r.id))) })] })] }), attendanceData && (_jsxs(_Fragment, { children: [_jsxs("div", { className: "row g-3 mb-4", children: [_jsx("div", { className: "col-6 col-md-3", children: _jsx(StatCard, { label: "Total Registered", value: attendanceData.totalRegistered, icon: _jsx(Users, { size: 20 }), subtext: "Confirmed ride passes" }) }), _jsx("div", { className: "col-6 col-md-3", children: _jsx(StatCard, { label: "Riders Present", value: attendanceData.presentCount, icon: _jsx(CheckCircle2, { size: 20, className: "text-success" }), subtext: "Passed safety check", accent: true }) }), _jsx("div", { className: "col-6 col-md-3", children: _jsx(StatCard, { label: "Marked Absent", value: attendanceData.absentCount, icon: _jsx(XCircle, { size: 20, className: "text-danger" }), subtext: "Did not flag off" }) }), _jsx("div", { className: "col-6 col-md-3", children: _jsx(StatCard, { label: "Turnout Rate", value: `${Math.round((attendanceData.presentCount / (attendanceData.totalRegistered || 1)) * 100)}%`, icon: _jsx(ClipboardCheck, { size: 20 }), subtext: "Pack participation" }) })] }), _jsxs("div", { className: "row g-4 mb-4", children: [_jsx("div", { className: "col-lg-8", children: _jsxs("div", { className: "card bg-card-custom border-secondary border-opacity-25 overflow-hidden", children: [_jsx("div", { className: "p-3 border-bottom border-secondary border-opacity-25 d-flex justify-content-between align-items-center", children: _jsxs("h5", { className: "fw-bold text-white mb-0 small text-uppercase font-monospace", children: ["Checked-in Roster (", attendanceData.roster.length, " registered)"] }) }), _jsx("div", { className: "table-responsive", children: _jsxs("table", { className: "table table-custom mb-0", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Rider" }), _jsx("th", { children: "Motorcycle" }), _jsx("th", { children: "Registered At" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "Action" })] }) }), _jsx("tbody", { children: attendanceData.roster.map((r) => (_jsxs("tr", { children: [_jsx("td", { children: _jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx("img", { src: r.avatar, alt: r.name, className: "rounded-circle", style: { width: '32px', height: '32px', objectFit: 'cover' } }), _jsx("span", { className: "fw-semibold text-white small", children: r.name })] }) }), _jsx("td", { className: "small text-light", children: r.bike }), _jsx("td", { className: "small text-secondary font-monospace", children: new Date(r.registeredAt).toLocaleDateString() }), _jsx("td", { children: _jsx("span", { className: `badge ${r.attendanceStatus === 'present'
                                                                            ? 'bg-success bg-opacity-25 text-success border border-success border-opacity-25'
                                                                            : r.attendanceStatus === 'absent'
                                                                                ? 'bg-danger bg-opacity-25 text-danger border border-danger border-opacity-25'
                                                                                : 'bg-warning bg-opacity-25 text-warning'}`, children: r.attendanceStatus ? r.attendanceStatus.toUpperCase() : 'REGISTERED' }) }), _jsx("td", { children: _jsx("button", { className: `btn btn-sm ${r.attendanceStatus === 'present' ? 'btn-outline-danger' : 'btn-outline-success'} py-0 px-2`, style: { fontSize: '0.72rem' }, onClick: () => handleToggleStatus(r.id, r.attendanceStatus), children: r.attendanceStatus === 'present' ? 'Mark Absent' : 'Mark Present' }) })] }, r.id))) })] }) })] }) }), _jsx("div", { className: "col-lg-4", children: _jsxs("div", { className: "card p-4 bg-card-custom border-secondary border-opacity-25 text-center", children: [_jsxs("div", { className: "d-flex align-items-center justify-content-center gap-2 text-accent fw-bold small text-uppercase font-monospace mb-3", children: [_jsx(QrCode, { size: 18 }), _jsx("span", { children: "Road Marshal QR Check-in" })] }), _jsxs("div", { className: "rounded-4 p-4 mb-3 border border-secondary border-opacity-30 d-flex flex-column align-items-center justify-content-center", style: { backgroundColor: '#0a0d14', minHeight: '220px' }, children: [_jsx(Camera, { size: 44, className: "text-secondary mb-2 opacity-50" }), _jsx("p", { className: "text-muted-custom small mb-0", style: { fontSize: '0.75rem' }, children: "Camera viewfinder will scan rider digital boarding pass QR codes during flag-off." })] }), _jsxs("button", { className: "btn btn-primary w-100 py-2 d-flex align-items-center justify-content-center gap-2 fw-semibold", onClick: handleSimulateQrScan, disabled: qrScanning, children: [_jsx(Sparkles, { size: 16 }), _jsx("span", { children: qrScanning ? 'Scanning Camera Feed...' : 'Simulate Rider QR Scan' })] }), _jsx("p", { className: "text-muted-custom small font-monospace mt-3 mb-0", style: { fontSize: '0.7rem' }, children: "Future mobile app will sync scans in offline mode across cellular dead zones." })] }) })] })] }))] }));
};
