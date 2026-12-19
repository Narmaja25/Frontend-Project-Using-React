import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Signup({ onLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || '/dashboard';

  const handleSignup = (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please enter the exact same password in both fields.');
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem('panchayat_users')) || [];
    const normalizedEmail = email.trim().toLowerCase();

    if (existingUsers.some((u) => u.email === normalizedEmail)) {
      setError('An account with this email already exists. Please log in.');
      return;
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: normalizedEmail,
      password,
    };

    localStorage.setItem('panchayat_users', JSON.stringify([...existingUsers, newUser]));
    onLogin(newUser);
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card border-0 shadow-sm rounded-4 p-4">
          <h3 className="fw-bold text-center mb-1">Create Account</h3>
          <p className="text-muted text-center small mb-4">
            Register with your email to create &amp; manage your PanchayatPins
          </p>

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <form onSubmit={handleSignup}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name *</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email Address *</label>
              <input
                type="email"
                className="form-control"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Password *</label>
              <div className="input-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Create a password (min 6 chars)"
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary px-3"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Confirm Password *</label>
              <div className="input-group">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Re-enter your password"
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary px-3"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  title={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-success w-100 fw-semibold py-2">
              Sign Up &amp; Continue
            </button>
          </form>

          <p className="text-center small text-muted mt-3 mb-0">
            Already registered?{' '}
            <Link
              to="/login"
              state={{ from: redirectTo }}
              className="text-success fw-semibold"
            >
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}