"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.RideRegistration = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const RideRegistrationSchema = new mongoose_1.Schema({
    rideId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Ride', required: true },
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
    registrationNumber: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    bike: { type: String, required: true },
    ridingExperience: { type: String, required: true },
    emergencyContact: {
        name: { type: String, required: true },
        phone: { type: String, required: true },
        relation: { type: String, required: true }
    },
    bloodGroup: { type: String },
    agreedToGuidelines: { type: Boolean, required: true, default: true },
    agreedToSafety: { type: Boolean, required: true, default: true },
    attendanceStatus: { type: String, enum: ['registered', 'present', 'absent'], default: 'registered' },
    registeredAt: { type: Date, default: Date.now }
}, { timestamps: false });
// One user per ride
RideRegistrationSchema.index({ rideId: 1, userId: 1 }, { unique: true });
RideRegistrationSchema.index({ rideId: 1 });
RideRegistrationSchema.index({ userId: 1 });
exports.RideRegistration = mongoose_1.default.model('RideRegistration', RideRegistrationSchema);
