import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Bike, UserPlus, ShieldCheck } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Warangal');
  const [bike, setBike] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }
    if (!agreed) {
      showToast('Please agree to the MotoBharat Code of Conduct.', 'error');
      return;
    }

    setLoading(true);
    try {
      await register({
        name,
        email,
        password,
        phone,
        city,
        bike
      });
      showToast('Welcome to the brotherhood! Your MotoBharat membership is active.', 'success');
      navigate('/dashboard');
    } catch (err: any) {
      showToast(err.message || 'Registration failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-xl py-5 d-flex align-items-center justify-content-center">
      <div className="row justify-content-center w-100">
        <div className="col-12 col-md-9 col-lg-6">
          <div className="card p-4 p-md-5 bg-card-custom shadow-lg">
            {/* Header */}
            <div className="text-center mb-4">
              <Link to="/" className="d-inline-flex align-items-center gap-2 text-decoration-none mb-3">
                <div
                  className="d-flex align-items-center justify-content-center rounded-3 bg-accent text-white"
                  style={{ width: '42px', height: '42px' }}
                >
                  <Bike size={24} strokeWidth={2.5} />
                </div>
              </Link>
              <h3 className="fw-bolder text-white mb-1">Join MotoBharat</h3>
              <p className="text-muted-custom small mb-0">
                Become part of India's premier motorcycle community. RIDE. CONNECT. EXPLORE.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-bold text-light">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Rahul Sharma"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-bold text-light">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="rahul@example.com"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-bold text-light">Phone Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="+91 98765 43210"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-bold text-light">Home Chapter / City</label>
                  <select
                    className="form-select"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                  >
                    <option value="Warangal">Warangal</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Karimnagar">Karimnagar</option>
                    <option value="Vijayawada">Vijayawada</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Chennai">Chennai</option>
                  </select>
                </div>

                <div className="col-12">
                  <label className="form-label small fw-bold text-light">Primary Motorcycle (Make & Model)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Royal Enfield Himalayan 450, KTM 390 Adventure, Interceptor 650..."
                    required
                    value={bike}
                    onChange={e => setBike(e.target.value)}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-bold text-light">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Create strong password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                </div>

                <div className="col-12 col-sm-6">
                  <label className="form-label small fw-bold text-light">Confirm Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Re-enter password"
                    required
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-check mt-2">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="agreePledge"
                  required
                  checked={agreed}
                  onChange={e => setAgreed(e.target.checked)}
                />
                <label className="form-check-label small text-secondary" htmlFor="agreePledge">
                  I agree to ride responsibly, abide by applicable traffic rules, wear certified riding gear, and support fellow riders with positivity.
                </label>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 py-3 fw-bold d-flex align-items-center justify-content-center gap-2 mt-3"
                disabled={loading}
              >
                <UserPlus size={18} />
                <span>{loading ? 'Creating Member Account...' : 'Join MotoBharat Pack'}</span>
              </button>
            </form>

            <div className="text-center mt-4 pt-3 border-top border-secondary border-opacity-15 small text-secondary">
              Already a MotoBharat member?{' '}
              <Link to="/login" className="text-accent fw-bold text-decoration-none">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
