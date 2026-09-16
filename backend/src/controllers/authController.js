"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_js_1 = require("../models/User.js");
const JWT_SECRET = process.env.JWT_SECRET || 'motobharat_jwt_secret_key_2026';
exports.authController = {
    async register(req, res) {
        try {
            const { name, email, password, phone, city, bike } = req.body;
            if (!name || !email || !password || !city || !bike) {
                return res.status(400).json({ error: 'Missing required registration fields' });
            }
            const existing = await User_js_1.User.findOne({ email: email.toLowerCase() });
            if (existing) {
                return res.status(409).json({ error: 'User with this email already exists' });
            }
            const salt = await bcryptjs_1.default.genSalt(10);
            const passwordHash = await bcryptjs_1.default.hash(password, salt);
            const memberId = `MB-2024-${Math.floor(1000 + Math.random() * 9000)}`;
            const user = await User_js_1.User.create({
                memberId,
                name,
                email: email.toLowerCase(),
                passwordHash,
                phone,
                city,
                bike,
                role: 'rider',
                status: 'active'
            });
            const token = jsonwebtoken_1.default.sign({ id: user._id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
            const { passwordHash: _ph, ...safeUser } = user.toObject();
            return res.status(201).json({ user: safeUser, token });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    },
    async login(req, res) {
        try {
            const { email, password } = req.body;
            const user = await User_js_1.User.findOne({ email: email.toLowerCase() });
            if (!user) {
                return res.status(401).json({ error: 'Invalid email or password' });
            }
            const isMatch = await bcryptjs_1.default.compare(password, user.passwordHash);
            if (!isMatch) {
                return res.status(401).json({ error: 'Invalid email or password' });
            }
            if (user.status === 'suspended') {
                return res.status(403).json({ error: 'Account has been suspended by administration' });
            }
            const token = jsonwebtoken_1.default.sign({ id: user._id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
            const { passwordHash: _ph, ...safeUser } = user.toObject();
            return res.json({ user: safeUser, token });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    },
    async me(req, res) {
        try {
            const user = await User_js_1.User.findById(req.user.id).select('-passwordHash');
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }
            return res.json({ user });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    }
};
