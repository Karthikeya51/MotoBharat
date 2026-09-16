import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { rideService } from '../../services/rideService';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../context/ToastContext';
import { PlusCircle } from 'lucide-react';
export const AdminRidesPage = () => {
    const { showToast } = useToast();
    const [rides, setRides] = useState([]);
    const [loading, setLoading] = useState(true);
    // Modal Create Ride
    const [createOpen, setCreateOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [rideType, setRideType] = useState('Sunday Ride');
    const [date, setDate] = useState('2026-10-15');
    const [startTime, setStartTime] = useState('05:30 AM');
    const [meetingPoint, setMeetingPoint] = useState('');
    const [destination, setDestination] = useState('');
    const [distanceKm, setDistanceKm] = useState(160);
    const [capacity, setCapacity] = useState(50);
    const [difficulty, setDifficulty] = useState('Easy');
    const [leaderName, setLeaderName] = useState('Vikramaditya Rao');
    const [chapterCity, setChapterCity] = useState('Warangal');
    const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200&auto=format&fit=crop&q=80');
    const fetchRides = async () => {
        try {
            setLoading(true);
            const res = await rideService.getRides({ limit: 50 });
            setRides(res.rides);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchRides();
    }, []);
    const handleCreateRide = async (e) => {
        e.preventDefault();
        try {
            await rideService.createRide({
                title,
                description,
                rideType,
                date,
                startTime,
                meetingPoint,
                startLocation: meetingPoint,
                destination,
                distanceKm,
                capacity,
                difficulty,
                leaderName,
                chapterCity,
                coverImage
            });
            showToast('New ride published successfully!', 'success');
            setCreateOpen(false);
            fetchRides();
        }
        catch {
            showToast('Failed to create ride.', 'error');
        }
    };
    const handleCancelRide = async (id) => {
        const confirm = window.confirm('Are you sure you want to mark this ride as cancelled?');
        if (!confirm)
            return;
        await rideService.cancelRide(id);
        showToast('Ride marked as cancelled.', 'info');
        fetchRides();
    };
    return (_jsxs("div", { className: "container-fluid py-2", children: [_jsxs("div", { className: "d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom border-secondary border-opacity-25", children: [_jsxs("div", { children: [_jsx("h3", { className: "fw-bolder text-white mb-1", children: "Ride Management & Dispatch" }), _jsx("p", { className: "text-muted-custom small mb-0", children: "Create, edit, cancel, and manage attendance for community rides." })] }), _jsxs("button", { className: "btn btn-primary btn-sm d-flex align-items-center gap-2 px-3", onClick: () => setCreateOpen(true), children: [_jsx(PlusCircle, { size: 16 }), _jsx("span", { children: "Create Official Ride" })] })] }), _jsx("div", { className: "card bg-card-custom border-secondary border-opacity-25 overflow-hidden", children: _jsx("div", { className: "table-responsive", children: _jsxs("table", { className: "table table-custom mb-0", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Title & Route" }), _jsx("th", { children: "Type" }), _jsx("th", { children: "Chapter" }), _jsx("th", { children: "Date & Roll-out" }), _jsx("th", { children: "Capacity / Reg" }), _jsx("th", { children: "Leader" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "Actions" })] }) }), _jsx("tbody", { children: rides.map(r => (_jsxs("tr", { children: [_jsxs("td", { children: [_jsx("div", { className: "fw-semibold text-white small", children: r.title }), _jsxs("div", { className: "text-muted-custom", style: { fontSize: '0.72rem' }, children: [r.startLocation, " \u2192 ", r.destination, " (", r.distanceKm, " KM)"] })] }), _jsx("td", { children: _jsx("span", { className: "badge bg-secondary text-light font-monospace small", children: r.rideType }) }), _jsx("td", { children: r.chapterCity }), _jsxs("td", { className: "small text-secondary", children: [r.date, " \u2022 ", r.startTime] }), _jsx("td", { children: _jsxs("span", { className: "font-monospace text-light small", children: [r.registeredCount, " / ", r.capacity] }) }), _jsx("td", { className: "small text-light", children: r.leaderName }), _jsx("td", { children: _jsx("span", { className: `badge ${r.status === 'upcoming' ? 'bg-warning bg-opacity-20 text-warning' :
                                                    r.status === 'completed' ? 'bg-success bg-opacity-20 text-success' :
                                                        'bg-danger bg-opacity-20 text-danger'}`, children: r.status }) }), _jsx("td", { children: _jsxs("div", { className: "d-flex gap-2", children: [_jsx(Link, { to: `/admin/attendance?rideId=${r.id}`, className: "btn btn-sm btn-outline-primary py-0 px-2", style: { fontSize: '0.72rem' }, children: "Attendance" }), r.status === 'upcoming' && (_jsx("button", { className: "btn btn-sm btn-outline-danger py-0 px-2", style: { fontSize: '0.72rem' }, onClick: () => handleCancelRide(r.id), children: "Cancel" }))] }) })] }, r.id))) })] }) }) }), _jsx(Modal, { isOpen: createOpen, onClose: () => setCreateOpen(false), title: "Create Official Community Ride", maxWidth: "700px", children: _jsxs("form", { onSubmit: handleCreateRide, className: "d-flex flex-column gap-3", children: [_jsxs("div", { className: "row g-3", children: [_jsxs("div", { className: "col-12", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Ride Title" }), _jsx("input", { type: "text", className: "form-control", placeholder: "e.g. Sunday Dawn Ride: Warangal \u2192 Laknavaram Lake", required: true, value: title, onChange: e => setTitle(e.target.value) })] }), _jsxs("div", { className: "col-12", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Ride Description" }), _jsx("textarea", { className: "form-control", rows: 3, placeholder: "Detail the road conditions, scenery, breakfast plans, and pace...", required: true, value: description, onChange: e => setDescription(e.target.value) })] }), _jsxs("div", { className: "col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Ride Type" }), _jsxs("select", { className: "form-select", value: rideType, onChange: e => setRideType(e.target.value), children: [_jsx("option", { value: "Sunday Ride", children: "Sunday Ride" }), _jsx("option", { value: "Weekend Ride", children: "Weekend Ride" }), _jsx("option", { value: "Long Ride", children: "Long Ride" }), _jsx("option", { value: "Promotional Ride", children: "Promotional Ride" }), _jsx("option", { value: "Event", children: "Special Event" })] })] }), _jsxs("div", { className: "col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Chapter City" }), _jsxs("select", { className: "form-select", value: chapterCity, onChange: e => setChapterCity(e.target.value), children: [_jsx("option", { value: "Warangal", children: "Warangal" }), _jsx("option", { value: "Hyderabad", children: "Hyderabad" }), _jsx("option", { value: "Karimnagar", children: "Karimnagar" }), _jsx("option", { value: "Vijayawada", children: "Vijayawada" }), _jsx("option", { value: "Bengaluru", children: "Bengaluru" }), _jsx("option", { value: "Chennai", children: "Chennai" })] })] }), _jsxs("div", { className: "col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Date" }), _jsx("input", { type: "date", className: "form-control", required: true, value: date, onChange: e => setDate(e.target.value) })] }), _jsxs("div", { className: "col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Roll-out Start Time" }), _jsx("input", { type: "text", className: "form-control", placeholder: "05:30 AM", required: true, value: startTime, onChange: e => setStartTime(e.target.value) })] }), _jsxs("div", { className: "col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Assembly / Meeting Point" }), _jsx("input", { type: "text", className: "form-control", placeholder: "e.g. Kazipet Nandi Circle", required: true, value: meetingPoint, onChange: e => setMeetingPoint(e.target.value) })] }), _jsxs("div", { className: "col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Final Destination" }), _jsx("input", { type: "text", className: "form-control", placeholder: "e.g. Laknavaram Lake, Mulugu", required: true, value: destination, onChange: e => setDestination(e.target.value) })] }), _jsxs("div", { className: "col-md-4", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Distance (KM)" }), _jsx("input", { type: "number", className: "form-control", required: true, value: distanceKm, onChange: e => setDistanceKm(Number(e.target.value)) })] }), _jsxs("div", { className: "col-md-4", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Rider Capacity" }), _jsx("input", { type: "number", className: "form-control", required: true, value: capacity, onChange: e => setCapacity(Number(e.target.value)) })] }), _jsxs("div", { className: "col-md-4", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Difficulty" }), _jsxs("select", { className: "form-select", value: difficulty, onChange: e => setDifficulty(e.target.value), children: [_jsx("option", { value: "Easy", children: "Easy" }), _jsx("option", { value: "Moderate", children: "Moderate" }), _jsx("option", { value: "Challenging", children: "Challenging" }), _jsx("option", { value: "Endurance", children: "Endurance" })] })] }), _jsxs("div", { className: "col-12", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Assigned Road Captain" }), _jsx("input", { type: "text", className: "form-control", required: true, value: leaderName, onChange: e => setLeaderName(e.target.value) })] })] }), _jsxs("div", { className: "d-flex justify-content-end gap-2 mt-3 pt-3 border-top border-secondary border-opacity-25", children: [_jsx("button", { type: "button", className: "btn btn-secondary px-3", onClick: () => setCreateOpen(false), children: "Cancel" }), _jsx("button", { type: "submit", className: "btn btn-primary px-4", children: "Publish Ride" })] })] }) })] }));
};
