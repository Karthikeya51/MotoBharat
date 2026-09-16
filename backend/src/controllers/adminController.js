"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminController = void 0;
const User_js_1 = require("../models/User.js");
const Ride_js_1 = require("../models/Ride.js");
const RideRegistration_js_1 = require("../models/RideRegistration.js");
const ModerationReport_js_1 = require("../models/ModerationReport.js");
exports.adminController = {
    async getMetrics(req, res) {
        try {
            const [userCount, upcomingRideCount, regCount, pendingReportCount] = await Promise.all([
                User_js_1.User.countDocuments(),
                Ride_js_1.Ride.countDocuments({ status: 'upcoming' }),
                RideRegistration_js_1.RideRegistration.countDocuments(),
                ModerationReport_js_1.ModerationReport.countDocuments({ status: 'pending' })
            ]);
            return res.json({
                totalMembers: 1000 + userCount,
                upcomingRidesCount: upcomingRideCount,
                totalRegistrations: regCount,
                pendingReportsCount: pendingReportCount
            });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    },
    async getAttendance(req, res) {
        try {
            const { rideId } = req.params;
            const roster = await RideRegistration_js_1.RideRegistration.find({ rideId })
                .populate('userId', 'avatarUrl bike');
            const presentCount = roster.filter(r => r.attendanceStatus === 'present').length;
            const absentCount = roster.filter(r => r.attendanceStatus === 'absent').length;
            return res.json({
                roster,
                totalRegistered: roster.length,
                presentCount,
                absentCount
            });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    },
    async updateAttendance(req, res) {
        try {
            const { rideId, userId } = req.params;
            const { status } = req.body;
            await RideRegistration_js_1.RideRegistration.findOneAndUpdate({ rideId, userId }, { attendanceStatus: status });
            return res.json({ message: 'Attendance updated' });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    },
    async handleReport(req, res) {
        try {
            const { reportId } = req.params;
            const { action } = req.body;
            await ModerationReport_js_1.ModerationReport.findByIdAndUpdate(reportId, {
                status: 'action_taken',
                actionTaken: action
            });
            return res.json({ message: 'Report resolved' });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    }
};
