"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rideController = void 0;
const Ride_js_1 = require("../models/Ride.js");
const RideRegistration_js_1 = require("../models/RideRegistration.js");
exports.rideController = {
    async getRides(req, res) {
        try {
            const { status, type, city, search, page = 1, limit = 9 } = req.query;
            const skip = (Number(page) - 1) * Number(limit);
            const filter = {};
            if (status)
                filter.status = status;
            if (type && type !== 'All')
                filter.rideType = type;
            if (city && city !== 'All')
                filter.chapterCity = new RegExp(`^${city}$`, 'i');
            if (search) {
                const re = new RegExp(String(search), 'i');
                filter.$or = [{ title: re }, { destination: re }, { startLocation: re }];
            }
            const rides = await Ride_js_1.Ride.find(filter)
                .populate('leaderId', 'name avatarUrl')
                .sort({ date: 1 })
                .skip(skip)
                .limit(Number(limit));
            // Attach registered_count to each ride
            const ridesWithCount = await Promise.all(rides.map(async (ride) => {
                const registeredCount = await RideRegistration_js_1.RideRegistration.countDocuments({
                    rideId: ride._id,
                    attendanceStatus: { $ne: 'absent' }
                });
                return { ...ride.toObject(), registeredCount };
            }));
            return res.json({ rides: ridesWithCount, page: Number(page), limit: Number(limit) });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    },
    async getRideBySlug(req, res) {
        try {
            const { slug } = req.params;
            const ride = await Ride_js_1.Ride.findOne({ slug }).populate('leaderId', 'name avatarUrl phone');
            if (!ride) {
                return res.status(404).json({ error: 'Ride not found' });
            }
            const registeredCount = await RideRegistration_js_1.RideRegistration.countDocuments({
                rideId: ride._id,
                attendanceStatus: { $ne: 'absent' }
            });
            return res.json({ ride: { ...ride.toObject(), registeredCount } });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    },
    async registerForRide(req, res) {
        try {
            const { rideId } = req.params;
            const userId = req.user.id;
            const { name, email, phone, city, bike, ridingExperience, emergencyContactName, emergencyContactPhone, emergencyContactRelation, bloodGroup } = req.body;
            const regNumber = `MB-REG-2026-${Math.floor(10000 + Math.random() * 90000)}`;
            const registration = await RideRegistration_js_1.RideRegistration.create({
                rideId,
                userId,
                registrationNumber: regNumber,
                name, email, phone, city, bike,
                ridingExperience,
                emergencyContact: {
                    name: emergencyContactName,
                    phone: emergencyContactPhone,
                    relation: emergencyContactRelation
                },
                bloodGroup,
                attendanceStatus: 'registered'
            });
            return res.status(201).json({ registration });
        }
        catch (err) {
            if (err.code === 11000) {
                return res.status(409).json({ error: 'Already registered for this ride' });
            }
            return res.status(500).json({ error: err.message });
        }
    },
    async cancelRegistration(req, res) {
        try {
            const { rideId } = req.params;
            const userId = req.user.id;
            await RideRegistration_js_1.RideRegistration.deleteOne({ rideId, userId });
            return res.json({ message: 'Registration cancelled successfully' });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    }
};
