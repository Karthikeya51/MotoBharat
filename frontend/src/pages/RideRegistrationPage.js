import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link, useSearchParams } from 'react-router-dom';
import { rideService } from '../services/rideService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Bike, CheckCircle2, ArrowLeft, QrCode } from 'lucide-react';
export const RideRegistrationPage = () => {
    const { slug } = useParams();
    const [searchParams] = useSearchParams();
    const { user, isAuthenticated } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [ride, setRide] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [registration, setRegistration] = useState(null);
    // Form Fields pre-filled from authenticated user
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [city, setCity] = useState('');
    const [bike, setBike] = useState('');
    const [ridingExperience, setRidingExperience] = useState('3 Years');
    const [emergencyContactName, setEmergencyContactName] = useState('');
    const [emergencyContactPhone, setEmergencyContactPhone] = useState('');
    const [emergencyContactRelation, setEmergencyContactRelation] = useState('Family');
    const [bloodGroup, setBloodGroup] = useState('O+');
    // Mandatory Agreements
    const [agreedGuidelines, setAgreedGuidelines] = useState(false);
    const [agreedSafety, setAgreedSafety] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    useEffect(() => {
        async function load() {
            if (!slug)
                return;
            try {
                const found = await rideService.getRideBySlug(slug);
                setRide(found);
                if (user) {
                    setName(user.name || '');
                    setEmail(user.email || '');
                    setPhone(user.phone || '+91 97000 54321');
                    setCity(user.city || found?.chapterCity || 'Warangal');
                    setBike(user.bike || 'Royal Enfield Himalayan 450');
                    setEmergencyContactName(user.emergencyContact?.name || 'Emergency Contact');
                    setEmergencyContactPhone(user.emergencyContact?.phone || '+91 98480 00000');
                    setEmergencyContactRelation(user.emergencyContact?.relationship || 'Family');
                    setBloodGroup(user.bloodGroup || 'O+');
                    // Check if already registered
                    if (found) {
                        const already = await rideService.isUserRegistered(found.id, user.id);
                        if (already || searchParams.get('status') === 'confirmed') {
                            setIsSubmitted(true);
                            setRegistration({
                                id: 'reg-active',
                                rideId: found.id,
                                userId: user.id,
                                registrationNumber: 'MB-REG-2026-98421',
                                name: user.name,
                                email: user.email,
                                phone: user.phone || '+91 97000 54321',
                                city: user.city,
                                bike: user.bike,
                                ridingExperience: '4 Years',
                                emergencyContactName: user.emergencyContact?.name || 'Contact',
                                emergencyContactPhone: user.emergencyContact?.phone || '+91 98000 00000',
                                emergencyContactRelation: 'Family',
                                bloodGroup: user.bloodGroup || 'O+',
                                agreedToGuidelines: true,
                                agreedToSafety: true,
                                registeredAt: new Date().toISOString(),
                                status: 'confirmed'
                            });
                        }
                    }
                }
            }
            finally {
                setLoading(false);
            }
        }
        load();
    }, [slug, user, searchParams]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isAuthenticated || !user) {
            showToast('Please login to complete ride registration.', 'error');
            navigate(`/login?redirect=/rides/${slug}/register`);
            return;
        }
        if (!agreedGuidelines || !agreedSafety) {
            showToast('You must acknowledge all mandatory safety and community guidelines.', 'error');
            return;
        }
        if (!ride)
            return;
        setSubmitting(true);
        try {
            const reg = await rideService.registerForRide({
                rideId: ride.id,
                name,
                email,
                phone,
                city,
                bike,
                ridingExperience,
                emergencyContactName,
                emergencyContactPhone,
                emergencyContactRelation,
                bloodGroup,
                agreedToGuidelines: agreedGuidelines,
                agreedToSafety: agreedSafety
            });
            setRegistration(reg);
            setIsSubmitted(true);
            showToast("You're in! See you on the road.", 'success');
        }
        catch (err) {
            showToast(err.message || 'Registration failed. Please try again.', 'error');
        }
        finally {
            setSubmitting(false);
        }
    };
    if (loading) {
        return (_jsx("div", { className: "container-xl py-5 text-center", children: _jsx("div", { className: "spinner-border text-accent", role: "status" }) }));
    }
    if (!ride) {
        return (_jsxs("div", { className: "container-xl py-5 text-center", children: [_jsx("h3", { children: "Ride not found" }), _jsx(Link, { to: "/rides", className: "btn btn-primary mt-3", children: "Back to Rides" })] }));
    }
    return (_jsxs("div", { className: "container-xl py-4 py-md-5", children: [_jsxs(Link, { to: `/rides/${ride.slug}`, className: "text-secondary text-decoration-none d-inline-flex align-items-center gap-1 mb-4 small", children: [_jsx(ArrowLeft, { size: 16 }), _jsx("span", { children: "Back to Ride Details" })] }), !isSubmitted ? (_jsx("div", { className: "row justify-content-center", children: _jsx("div", { className: "col-lg-8", children: _jsxs("div", { className: "card p-4 p-md-5 bg-card-custom shadow-lg", children: [_jsxs("div", { className: "mb-4 pb-3 border-bottom border-secondary border-opacity-25", children: [_jsx("span", { className: "badge bg-accent bg-opacity-20 text-accent font-monospace mb-2", children: "OFFICIAL RIDE REGISTRATION" }), _jsx("h2", { className: "fw-bolder text-white mb-1", children: ride.title }), _jsxs("div", { className: "text-secondary small", children: [ride.date, " \u2022 ", ride.startTime, " Roll-out \u2022 ", ride.distanceKm, " KM"] })] }), _jsxs("form", { onSubmit: handleSubmit, className: "d-flex flex-column gap-4", children: [_jsxs("div", { children: [_jsxs("h6", { className: "fw-bold text-white mb-3 d-flex align-items-center gap-2", children: [_jsx("span", { className: "badge bg-secondary", children: "1" }), _jsx("span", { children: "Rider & Machine Information" })] }), _jsxs("div", { className: "row g-3", children: [_jsxs("div", { className: "col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Full Name" }), _jsx("input", { type: "text", className: "form-control", required: true, value: name, onChange: e => setName(e.target.value) })] }), _jsxs("div", { className: "col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Email Address" }), _jsx("input", { type: "email", className: "form-control", required: true, value: email, onChange: e => setEmail(e.target.value) })] }), _jsxs("div", { className: "col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Phone / WhatsApp" }), _jsx("input", { type: "text", className: "form-control", required: true, value: phone, onChange: e => setPhone(e.target.value) })] }), _jsxs("div", { className: "col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Resident City" }), _jsx("input", { type: "text", className: "form-control", required: true, value: city, onChange: e => setCity(e.target.value) })] }), _jsxs("div", { className: "col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Motorcycle Make & Model" }), _jsx("input", { type: "text", className: "form-control", placeholder: "e.g. KTM 390 Adventure, Himalayan 450...", required: true, value: bike, onChange: e => setBike(e.target.value) })] }), _jsxs("div", { className: "col-md-6", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Riding Experience" }), _jsxs("select", { className: "form-select", value: ridingExperience, onChange: e => setRidingExperience(e.target.value), children: [_jsx("option", { value: "1-2 Years", children: "1 - 2 Years" }), _jsx("option", { value: "3-5 Years", children: "3 - 5 Years" }), _jsx("option", { value: "5-10 Years", children: "5 - 10 Years" }), _jsx("option", { value: "10+ Years Veteran", children: "10+ Years Veteran" })] })] })] })] }), _jsxs("div", { className: "pt-2 border-top border-secondary border-opacity-15", children: [_jsxs("h6", { className: "fw-bold text-white mb-3 d-flex align-items-center gap-2", children: [_jsx("span", { className: "badge bg-secondary", children: "2" }), _jsx("span", { children: "Emergency Contact & Medical Details" })] }), _jsxs("div", { className: "row g-3", children: [_jsxs("div", { className: "col-md-4", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Emergency Contact Person" }), _jsx("input", { type: "text", className: "form-control", placeholder: "Name of contact", required: true, value: emergencyContactName, onChange: e => setEmergencyContactName(e.target.value) })] }), _jsxs("div", { className: "col-md-4", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Emergency Contact Phone" }), _jsx("input", { type: "text", className: "form-control", placeholder: "+91...", required: true, value: emergencyContactPhone, onChange: e => setEmergencyContactPhone(e.target.value) })] }), _jsxs("div", { className: "col-md-4", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Relationship" }), _jsx("input", { type: "text", className: "form-control", placeholder: "Parent / Spouse / Sibling", required: true, value: emergencyContactRelation, onChange: e => setEmergencyContactRelation(e.target.value) })] }), _jsxs("div", { className: "col-md-4", children: [_jsx("label", { className: "form-label small fw-bold text-light", children: "Blood Group (Optional)" }), _jsxs("select", { className: "form-select", value: bloodGroup, onChange: e => setBloodGroup(e.target.value), children: [_jsx("option", { value: "A+", children: "A+" }), _jsx("option", { value: "A-", children: "A-" }), _jsx("option", { value: "B+", children: "B+" }), _jsx("option", { value: "B-", children: "B-" }), _jsx("option", { value: "O+", children: "O+" }), _jsx("option", { value: "O-", children: "O-" }), _jsx("option", { value: "AB+", children: "AB+" }), _jsx("option", { value: "AB-", children: "AB-" })] })] })] })] }), _jsxs("div", { className: "pt-2 border-top border-secondary border-opacity-15", children: [_jsxs("h6", { className: "fw-bold text-white mb-3 d-flex align-items-center gap-2", children: [_jsx("span", { className: "badge bg-secondary", children: "3" }), _jsx("span", { children: "Safety & Community Declarations" })] }), _jsxs("div", { className: "d-flex flex-column gap-3 p-3 rounded-3 bg-surface border border-secondary border-opacity-20", children: [_jsxs("div", { className: "form-check", children: [_jsx("input", { className: "form-check-input", type: "checkbox", id: "agreeGuidelinesCheck", required: true, checked: agreedGuidelines, onChange: e => setAgreedGuidelines(e.target.checked) }), _jsxs("label", { className: "form-check-label small text-light", htmlFor: "agreeGuidelinesCheck", children: [_jsx("strong", { children: "\"I agree to the MotoBharat community and ride guidelines.\"" }), " I will attend the pre-ride safety briefing, follow the designated lead road captain, and respect staggered formation rules."] })] }), _jsxs("div", { className: "form-check", children: [_jsx("input", { className: "form-check-input", type: "checkbox", id: "agreeSafetyCheck", required: true, checked: agreedSafety, onChange: e => setAgreedSafety(e.target.checked) }), _jsxs("label", { className: "form-check-label small text-light", htmlFor: "agreeSafetyCheck", children: [_jsx("strong", { children: "\"I understand that I must follow applicable traffic laws and ride responsibly.\"" }), " I certify that I hold a valid motorcycle driving licence, current vehicle insurance/PUC, and will wear a certified helmet and full riding gear."] })] })] })] }), _jsx("div", { className: "pt-3 border-top border-secondary border-opacity-25", children: _jsxs("button", { type: "submit", className: "btn btn-primary btn-lg w-100 fw-bold py-3 d-flex align-items-center justify-content-center gap-2", disabled: submitting, children: [_jsx(Bike, { size: 20 }), _jsx("span", { children: submitting ? 'Confirming Your Slot...' : 'CONFIRM REGISTRATION' })] }) })] })] }) }) })) : (_jsx("div", { className: "row justify-content-center animate-fade-in", children: _jsxs("div", { className: "col-lg-7", children: [_jsxs("div", { className: "text-center mb-4", children: [_jsx("div", { className: "p-3 rounded-circle bg-success bg-opacity-20 text-success d-inline-flex mb-3 shadow", children: _jsx(CheckCircle2, { size: 42 }) }), _jsx("h2", { className: "display-6 fw-bolder text-white mb-1", children: "YOU'RE IN. SEE YOU ON THE ROAD. \uD83C\uDFCD\uFE0F" }), _jsx("p", { className: "text-muted-custom small", children: "Your registration has been confirmed. Below is your official MotoBharat Digital Ride Pass." })] }), _jsxs("div", { className: "card overflow-hidden shadow-lg border-warning border-opacity-50 mb-4", style: {
                                background: 'linear-gradient(145deg, #131926 0%, #0d121c 100%)',
                                borderRadius: '16px'
                            }, children: [_jsxs("div", { className: "p-4 border-bottom border-secondary border-opacity-25 d-flex justify-content-between align-items-center bg-surface", children: [_jsxs("div", { className: "d-flex align-items-center gap-2", children: [_jsx("div", { className: "p-2 rounded bg-accent text-white", children: _jsx(Bike, { size: 20 }) }), _jsxs("div", { children: [_jsx("div", { className: "fw-bold text-white lh-1", children: "MOTOBHARAT" }), _jsx("span", { className: "text-accent font-monospace small", style: { fontSize: '0.65rem' }, children: "OFFICIAL BOARDING PASS" })] })] }), _jsx("span", { className: "badge bg-success bg-opacity-20 text-success border border-success border-opacity-25 font-monospace", children: "CONFIRMED" })] }), _jsx("div", { className: "p-4", children: _jsxs("div", { className: "row g-4 align-items-center", children: [_jsxs("div", { className: "col-sm-8", children: [_jsx("span", { className: "text-muted-custom small text-uppercase font-monospace", children: "Ride Name" }), _jsx("h5", { className: "fw-bold text-white mb-3", children: ride.title }), _jsxs("div", { className: "row g-2 small text-light", children: [_jsxs("div", { className: "col-6", children: [_jsx("span", { className: "text-muted-custom d-block", children: "Rider" }), _jsx("strong", { children: registration?.name })] }), _jsxs("div", { className: "col-6", children: [_jsx("span", { className: "text-muted-custom d-block", children: "Reg ID" }), _jsx("strong", { className: "text-accent font-monospace", children: registration?.registrationNumber })] }), _jsxs("div", { className: "col-6 mt-2", children: [_jsx("span", { className: "text-muted-custom d-block", children: "Motorcycle" }), _jsx("span", { children: registration?.bike })] }), _jsxs("div", { className: "col-6 mt-2", children: [_jsx("span", { className: "text-muted-custom d-block", children: "Date & Time" }), _jsxs("span", { children: [ride.date, " \u2022 ", ride.startTime] })] }), _jsxs("div", { className: "col-12 mt-2", children: [_jsx("span", { className: "text-muted-custom d-block", children: "Assembly Point" }), _jsx("span", { children: ride.meetingPoint })] })] })] }), _jsxs("div", { className: "col-sm-4 text-center", children: [_jsx("div", { className: "p-3 rounded-3 bg-white text-dark d-inline-block shadow", children: _jsx(QrCode, { size: 96 }) }), _jsx("div", { className: "text-muted-custom font-monospace small mt-2", style: { fontSize: '0.7rem' }, children: "Scan at flag-off" })] })] }) }), _jsxs("div", { className: "p-3 bg-surface border-top border-secondary border-opacity-25 d-flex justify-content-between align-items-center text-muted-custom small", children: [_jsxs("span", { children: ["Chapter: ", ride.chapterCity] }), _jsx("span", { children: "Emergency: 112" })] })] }), _jsxs("div", { className: "d-flex flex-column flex-sm-row justify-content-center gap-3", children: [_jsx(Link, { to: "/dashboard", className: "btn btn-primary px-4 py-2 fw-semibold", children: "Go to My Dashboard" }), _jsx(Link, { to: "/rides", className: "btn btn-outline-secondary px-4 py-2", children: "Discover More Rides" })] })] }) }))] }));
};
