"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_js_1 = require("./config/db.js");
const api_js_1 = require("./routes/api.js");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5001;
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
// Security & Middlewares
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({ origin: frontendUrl }));
app.use(express_1.default.json());
// Health Check
app.get('/health', (_req, res) => {
    res.json({
        status: 'online',
        service: 'MotoBharat API',
        stack: 'MERN',
        timestamp: new Date().toISOString()
    });
});
// Mount API Routes
app.use('/api', api_js_1.router);
// Global Error Handler
app.use((err, _req, res, _next) => {
    console.error('Unhandled API Error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
});
// Connect to MongoDB then start server
(0, db_js_1.connectDB)().then(() => {
    app.listen(PORT, () => {
        console.log(`🏍️  MotoBharat Backend API running on port ${PORT}`);
    });
});
exports.default = app;
