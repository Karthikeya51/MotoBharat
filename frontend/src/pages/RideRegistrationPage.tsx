import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link, useSearchParams } from 'react-router-dom';
import { rideService } from '../services/rideService';
import { Ride, RideRegistration } from '../types';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { 
  Bike, 
  CheckCircle2, 
  ShieldAlert, 
  Calendar, 
  Clock, 
  MapPin, 
  ArrowLeft, 
  Download, 
  Share2, 
  QrCode,
  Sparkles
} from 'lucide-react';

export const RideRegistrationPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [ride, setRide] = useState<Ride | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [registration, setRegistration] = useState<RideRegistration | null>(null);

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
      if (!slug) return;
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
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug, user, searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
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

    if (!ride) return;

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
    } catch (err: any) {
      showToast(err.message || 'Registration failed. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container-xl py-5 text-center">
        <div className="spinner-border text-accent" role="status" />
      </div>
    );
  }

  if (!ride) {
    return (
      <div className="container-xl py-5 text-center">
        <h3>Ride not found</h3>
        <Link to="/rides" className="btn btn-primary mt-3">Back to Rides</Link>
      </div>
    );
  }

  return (
    <div className="container-xl py-4 py-md-5">
      <Link
        to={`/rides/${ride.slug}`}
        className="text-secondary text-decoration-none d-inline-flex align-items-center gap-1 mb-4 small"
      >
        <ArrowLeft size={16} />
        <span>Back to Ride Details</span>
      </Link>

      {!isSubmitted ? (
        /* Registration Form */
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card p-4 p-md-5 bg-card-custom shadow-lg">
              <div className="mb-4 pb-3 border-bottom border-secondary border-opacity-25">
                <span className="badge bg-accent bg-opacity-20 text-accent font-monospace mb-2">
                  OFFICIAL RIDE REGISTRATION
                </span>
                <h2 className="fw-bolder text-white mb-1">{ride.title}</h2>
                <div className="text-secondary small">
                  {ride.date} • {ride.startTime} Roll-out • {ride.distanceKm} KM
                </div>
              </div>

              <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">
                {/* 1. Rider Details */}
                <div>
                  <h6 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
                    <span className="badge bg-secondary">1</span>
                    <span>Rider & Machine Information</span>
                  </h6>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-bold text-light">Full Name</label>
                      <input
                        type="text"
                        className="form-control"
                        required
                        value={name}
                        onChange={e => setName(e.target.value)}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-bold text-light">Email Address</label>
                      <input
                        type="email"
                        className="form-control"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-bold text-light">Phone / WhatsApp</label>
                      <input
                        type="text"
                        className="form-control"
                        required
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-bold text-light">Resident City</label>
                      <input
                        type="text"
                        className="form-control"
                        required
                        value={city}
                        onChange={e => setCity(e.target.value)}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-bold text-light">Motorcycle Make & Model</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. KTM 390 Adventure, Himalayan 450..."
                        required
                        value={bike}
                        onChange={e => setBike(e.target.value)}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-bold text-light">Riding Experience</label>
                      <select
                        className="form-select"
                        value={ridingExperience}
                        onChange={e => setRidingExperience(e.target.value)}
                      >
                        <option value="1-2 Years">1 - 2 Years</option>
                        <option value="3-5 Years">3 - 5 Years</option>
                        <option value="5-10 Years">5 - 10 Years</option>
                        <option value="10+ Years Veteran">10+ Years Veteran</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 2. Emergency & Health Contacts */}
                <div className="pt-2 border-top border-secondary border-opacity-15">
                  <h6 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
                    <span className="badge bg-secondary">2</span>
                    <span>Emergency Contact & Medical Details</span>
                  </h6>

                  <div className="row g-3">
                    <div className="col-md-4">
                      <label className="form-label small fw-bold text-light">Emergency Contact Person</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Name of contact"
                        required
                        value={emergencyContactName}
                        onChange={e => setEmergencyContactName(e.target.value)}
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label small fw-bold text-light">Emergency Contact Phone</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="+91..."
                        required
                        value={emergencyContactPhone}
                        onChange={e => setEmergencyContactPhone(e.target.value)}
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label small fw-bold text-light">Relationship</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Parent / Spouse / Sibling"
                        required
                        value={emergencyContactRelation}
                        onChange={e => setEmergencyContactRelation(e.target.value)}
                      />
                    </div>

                    <div className="col-md-4">
                      <label className="form-label small fw-bold text-light">Blood Group (Optional)</label>
                      <select
                        className="form-select"
                        value={bloodGroup}
                        onChange={e => setBloodGroup(e.target.value)}
                      >
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 3. Mandatory Checkboxes */}
                <div className="pt-2 border-top border-secondary border-opacity-15">
                  <h6 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
                    <span className="badge bg-secondary">3</span>
                    <span>Safety & Community Declarations</span>
                  </h6>

                  <div className="d-flex flex-column gap-3 p-3 rounded-3 bg-surface border border-secondary border-opacity-20">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="agreeGuidelinesCheck"
                        required
                        checked={agreedGuidelines}
                        onChange={e => setAgreedGuidelines(e.target.checked)}
                      />
                      <label className="form-check-label small text-light" htmlFor="agreeGuidelinesCheck">
                        <strong>"I agree to the MotoBharat community and ride guidelines."</strong> I will attend the pre-ride safety briefing, follow the designated lead road captain, and respect staggered formation rules.
                      </label>
                    </div>

                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="agreeSafetyCheck"
                        required
                        checked={agreedSafety}
                        onChange={e => setAgreedSafety(e.target.checked)}
                      />
                      <label className="form-check-label small text-light" htmlFor="agreeSafetyCheck">
                        <strong>"I understand that I must follow applicable traffic laws and ride responsibly."</strong> I certify that I hold a valid motorcycle driving licence, current vehicle insurance/PUC, and will wear a certified helmet and full riding gear.
                      </label>
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <div className="pt-3 border-top border-secondary border-opacity-25">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 fw-bold py-3 d-flex align-items-center justify-content-center gap-2"
                    disabled={submitting}
                  >
                    <Bike size={20} />
                    <span>{submitting ? 'Confirming Your Slot...' : 'CONFIRM REGISTRATION'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : (
        /* Confirmation Card & Digital Pass */
        <div className="row justify-content-center animate-fade-in">
          <div className="col-lg-7">
            {/* Header banner */}
            <div className="text-center mb-4">
              <div className="p-3 rounded-circle bg-success bg-opacity-20 text-success d-inline-flex mb-3 shadow">
                <CheckCircle2 size={42} />
              </div>
              <h2 className="display-6 fw-bolder text-white mb-1">YOU'RE IN. SEE YOU ON THE ROAD. 🏍️</h2>
              <p className="text-muted-custom small">
                Your registration has been confirmed. Below is your official MotoBharat Digital Ride Pass.
              </p>
            </div>

            {/* Digital Pass Card */}
            <div
              className="card overflow-hidden shadow-lg border-warning border-opacity-50 mb-4"
              style={{
                background: 'linear-gradient(145deg, #131926 0%, #0d121c 100%)',
                borderRadius: '16px'
              }}
            >
              {/* Pass Header */}
              <div className="p-4 border-bottom border-secondary border-opacity-25 d-flex justify-content-between align-items-center bg-surface">
                <div className="d-flex align-items-center gap-2">
                  <div className="p-2 rounded bg-accent text-white">
                    <Bike size={20} />
                  </div>
                  <div>
                    <div className="fw-bold text-white lh-1">MOTOBHARAT</div>
                    <span className="text-accent font-monospace small" style={{ fontSize: '0.65rem' }}>
                      OFFICIAL BOARDING PASS
                    </span>
                  </div>
                </div>

                <span className="badge bg-success bg-opacity-20 text-success border border-success border-opacity-25 font-monospace">
                  CONFIRMED
                </span>
              </div>

              {/* Pass Body */}
              <div className="p-4">
                <div className="row g-4 align-items-center">
                  <div className="col-sm-8">
                    <span className="text-muted-custom small text-uppercase font-monospace">Ride Name</span>
                    <h5 className="fw-bold text-white mb-3">{ride.title}</h5>

                    <div className="row g-2 small text-light">
                      <div className="col-6">
                        <span className="text-muted-custom d-block">Rider</span>
                        <strong>{registration?.name}</strong>
                      </div>
                      <div className="col-6">
                        <span className="text-muted-custom d-block">Reg ID</span>
                        <strong className="text-accent font-monospace">{registration?.registrationNumber}</strong>
                      </div>
                      <div className="col-6 mt-2">
                        <span className="text-muted-custom d-block">Motorcycle</span>
                        <span>{registration?.bike}</span>
                      </div>
                      <div className="col-6 mt-2">
                        <span className="text-muted-custom d-block">Date & Time</span>
                        <span>{ride.date} • {ride.startTime}</span>
                      </div>
                      <div className="col-12 mt-2">
                        <span className="text-muted-custom d-block">Assembly Point</span>
                        <span>{ride.meetingPoint}</span>
                      </div>
                    </div>
                  </div>

                  {/* Simulated QR Check-in Code */}
                  <div className="col-sm-4 text-center">
                    <div className="p-3 rounded-3 bg-white text-dark d-inline-block shadow">
                      <QrCode size={96} />
                    </div>
                    <div className="text-muted-custom font-monospace small mt-2" style={{ fontSize: '0.7rem' }}>
                      Scan at flag-off
                    </div>
                  </div>
                </div>
              </div>

              {/* Pass Footer */}
              <div className="p-3 bg-surface border-top border-secondary border-opacity-25 d-flex justify-content-between align-items-center text-muted-custom small">
                <span>Chapter: {ride.chapterCity}</span>
                <span>Emergency: 112</span>
              </div>
            </div>

            {/* Post actions */}
            <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
              <Link to="/dashboard" className="btn btn-primary px-4 py-2 fw-semibold">
                Go to My Dashboard
              </Link>
              <Link to="/rides" className="btn btn-outline-secondary px-4 py-2">
                Discover More Rides
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
