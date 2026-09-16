"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const authController_js_1 = require("../controllers/authController.js");
const rideController_js_1 = require("../controllers/rideController.js");
const communityController_js_1 = require("../controllers/communityController.js");
const adminController_js_1 = require("../controllers/adminController.js");
const auth_js_1 = require("../middleware/auth.js");
exports.router = (0, express_1.Router)();
// 1. Auth & Profile Routes
exports.router.post('/auth/register', authController_js_1.authController.register);
exports.router.post('/auth/login', authController_js_1.authController.login);
exports.router.get('/auth/me', auth_js_1.authenticateJWT, authController_js_1.authController.me);
// 2. Rides Routes
exports.router.get('/rides', rideController_js_1.rideController.getRides);
exports.router.get('/rides/:slug', rideController_js_1.rideController.getRideBySlug);
exports.router.post('/rides/:rideId/register', auth_js_1.authenticateJWT, rideController_js_1.rideController.registerForRide);
exports.router.delete('/rides/:rideId/register', auth_js_1.authenticateJWT, rideController_js_1.rideController.cancelRegistration);
// 3. Community Feed Routes
exports.router.get('/posts', communityController_js_1.communityController.getPosts);
exports.router.post('/posts', auth_js_1.authenticateJWT, communityController_js_1.communityController.createPost);
exports.router.post('/posts/:postId/like', auth_js_1.authenticateJWT, communityController_js_1.communityController.toggleLike);
exports.router.post('/posts/:postId/report', auth_js_1.authenticateJWT, communityController_js_1.communityController.reportPost);
// 4. Admin Management Routes (Protected by 'admin' role)
exports.router.get('/admin/metrics', auth_js_1.authenticateJWT, (0, auth_js_1.requireRole)(['admin']), adminController_js_1.adminController.getMetrics);
exports.router.get('/admin/attendance/:rideId', auth_js_1.authenticateJWT, (0, auth_js_1.requireRole)(['admin', 'lead']), adminController_js_1.adminController.getAttendance);
exports.router.post('/admin/attendance/:rideId/user/:userId', auth_js_1.authenticateJWT, (0, auth_js_1.requireRole)(['admin', 'lead']), adminController_js_1.adminController.updateAttendance);
exports.router.post('/admin/reports/:reportId/resolve', auth_js_1.authenticateJWT, (0, auth_js_1.requireRole)(['admin']), adminController_js_1.adminController.handleReport);
