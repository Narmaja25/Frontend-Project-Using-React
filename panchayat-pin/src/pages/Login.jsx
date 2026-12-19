import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const redirectMessage = location.state?.message || '';
  const redirectTo = location.state?.from || '/dashboard';

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const existingUsers = JSON.parse(localStorage.getItem('panchayat_users')) || [];
    const normalizedEmail = email.trim().toLowerCase();

    const matchedUser = existingUsers.find(
      (u) => u.email === normalizedEmail && u.password === password
    );

    if (!matchedUser) {
      setError('Invalid email or password. Please check your credentials or sign up.');
      return;
    }

    onLogin(matchedUser);
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card border-0 shadow-sm rounded-4 p-4">
          <h3 className="fw-bold text-center mb-1">Sign In Required</h3>
          <p className="text-muted text-center small mb-3">
            Log in with your email to access Live Map, Create Pin &amp; Dashboard
          </p>

          {redirectMessage && (
            <div className="alert alert-warning py-2 small">
              🔒 {redirectMessage}
            </div>
          )}

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <form onSubmit={handleLogin}>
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

            <div className="mb-4">
              <label className="form-label fw-semibold">Password *</label>
              <div className="input-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Enter your password"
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

            <button type="submit" className="btn btn-success w-100 fw-semibold py-2">
              Log In &amp; Continue
            </button>
          </form>

          <p className="text-center small text-muted mt-3 mb-0">
            New to PanchayatPin?{' '}
            <Link
              to="/signup"
              state={{ from: redirectTo }}
              className="text-success fw-semibold"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}