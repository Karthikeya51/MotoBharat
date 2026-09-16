import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { rideService } from '../services/rideService';
import { RideCard } from '../components/rides/RideCard';
import { RideFilters } from '../components/rides/RideFilters';
import { Pagination } from '../components/ui/Pagination';
import { LoadingSkeleton } from '../components/ui/LoadingSkeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { Compass } from 'lucide-react';
export const RidesPage = () => {
    const [activeTab, setActiveTab] = useState('upcoming');
    const [search, setSearch] = useState('');
    const [type, setType] = useState('All');
    const [city, setCity] = useState('All');
    const [distanceRange, setDistanceRange] = useState('All');
    const [difficulty, setDifficulty] = useState('All');
    const [openSeatsOnly, setOpenSeatsOnly] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [rides, setRides] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [loading, setLoading] = useState(true);
    // Debounced fetch
    useEffect(() => {
        let isCancelled = false;
        setLoading(true);
        const timer = setTimeout(async () => {
            try {
                const res = await rideService.getRides({
                    search,
                    type,
                    city,
                    distanceRange,
                    difficulty,
                    openSeatsOnly,
                    status: activeTab,
                    page: currentPage,
                    limit: 9
                });
                if (!isCancelled) {
                    setRides(res.rides);
                    setTotalPages(res.totalPages);
                    setTotalCount(res.total);
                }
            }
            finally {
                if (!isCancelled)
                    setLoading(false);
            }
        }, 250);
        return () => {
            isCancelled = true;
            clearTimeout(timer);
        };
    }, [search, type, city, distanceRange, difficulty, openSeatsOnly, activeTab, currentPage]);
    const handleResetFilters = () => {
        setSearch('');
        setType('All');
        setCity('All');
        setDistanceRange('All');
        setDifficulty('All');
        setOpenSeatsOnly(false);
        setCurrentPage(1);
    };
    return (_jsxs("div", { className: "container-xl py-4 py-md-5", children: [_jsxs("div", { className: "mb-4", children: [_jsx("div", { className: "text-accent fw-bold small text-uppercase font-monospace tracking-wider mb-1", children: "EXPEDITIONS & GATHERINGS" }), _jsx("h1", { className: "display-5 fw-bolder text-white mb-2", children: "FIND YOUR NEXT RIDE." }), _jsx("p", { className: "text-muted-custom small mb-0", style: { maxWidth: '620px' }, children: "Discover curated group rides across India. Staggered formations, pre-ride safety drills, and unforgettable routes with certified ride leaders." })] }), _jsxs("div", { className: "d-flex justify-content-between align-items-center mb-4 border-bottom border-secondary border-opacity-25 pb-3", children: [_jsxs("ul", { className: "nav nav-pills gap-2", role: "tablist", children: [_jsx("li", { className: "nav-item", role: "presentation", children: _jsx("button", { className: `nav-link ${activeTab === 'upcoming' ? 'active' : ''}`, onClick: () => {
                                        setActiveTab('upcoming');
                                        setCurrentPage(1);
                                    }, children: "Upcoming Rides" }) }), _jsx("li", { className: "nav-item", role: "presentation", children: _jsx("button", { className: `nav-link ${activeTab === 'completed' ? 'active' : ''}`, onClick: () => {
                                        setActiveTab('completed');
                                        setCurrentPage(1);
                                    }, children: "Past Completed Rides" }) }), _jsx("li", { className: "nav-item", role: "presentation", children: _jsx("button", { className: `nav-link ${activeTab === 'cancelled' ? 'active' : ''}`, onClick: () => {
                                        setActiveTab('cancelled');
                                        setCurrentPage(1);
                                    }, children: "Cancelled / Weather Postponed" }) })] }), _jsxs("div", { className: "d-none d-md-block text-secondary small", children: ["Showing ", _jsx("strong", { children: totalCount }), " rides"] })] }), _jsx(RideFilters, { search: search, onSearchChange: val => {
                    setSearch(val);
                    setCurrentPage(1);
                }, type: type, onTypeChange: val => {
                    setType(val);
                    setCurrentPage(1);
                }, city: city, onCityChange: val => {
                    setCity(val);
                    setCurrentPage(1);
                }, distanceRange: distanceRange, onDistanceChange: val => {
                    setDistanceRange(val);
                    setCurrentPage(1);
                }, difficulty: difficulty, onDifficultyChange: val => {
                    setDifficulty(val);
                    setCurrentPage(1);
                }, openSeatsOnly: openSeatsOnly, onOpenSeatsChange: val => {
                    setOpenSeatsOnly(val);
                    setCurrentPage(1);
                }, onReset: handleResetFilters }), loading ? (_jsx(LoadingSkeleton, { count: 6 })) : rides.length === 0 ? (_jsx(EmptyState, { icon: _jsx(Compass, { size: 32 }), title: "No rides found matching criteria", message: "Try adjusting your filters, clearing search keywords, or switching tabs to discover more community rides.", actionText: "Reset All Filters", onAction: handleResetFilters })) : (_jsxs(_Fragment, { children: [_jsx("div", { className: "row g-4", children: rides.map(ride => (_jsx("div", { className: "col-lg-4 col-md-6 col-12", children: _jsx(RideCard, { ride: ride }) }, ride.id))) }), _jsx(Pagination, { currentPage: currentPage, totalPages: totalPages, onPageChange: p => setCurrentPage(p) })] }))] }));
};
