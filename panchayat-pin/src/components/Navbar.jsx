import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function Navbar({ currentUser, onLogout }) {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
          <div
            className="d-flex align-items-center justify-content-center rounded-3"
            style={{
              width: '36px',
              height: '36px',
              background: 'rgba(255, 255, 255, 0.14)',
              border: '1.5px solid #F59E0B',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z"
                fill="#F59E0B"
              />
              <rect x="8.5" y="6.5" width="3" height="3" rx="0.5" fill="#063729" />
              <rect x="12.5" y="6.5" width="3" height="3" rx="0.5" fill="#063729" />
              <rect x="8.5" y="10.5" width="3" height="3" rx="0.5" fill="#063729" />
              <circle cx="14" cy="12" r="1.4" fill="#063729" />
            </svg>
          </div>
          <div className="d-flex flex-column lh-1">
            <span>PanchayatPin</span>
            <small
              className="d-none d-sm-block fw-semibold"
              style={{ fontSize: '10px', color: '#FCD34D', letterSpacing: '0.3px', marginTop: '2px' }}
            >
              Every Doorstep Found. Every Mile Connected.
            </small>
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/map">Live Map</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/create">+ Create Pin</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/scan">Scan QR</NavLink>
            </li>

            {currentUser ? (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link fw-semibold" to="/dashboard">
                    Dashboard ({currentUser.name})
                  </NavLink>
                </li>
                <li className="nav-item">
                  <button
                    type="button"
                    className="btn btn-sm btn-light text-success fw-semibold ms-lg-1"
                    onClick={handleLogoutClick}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login">Login</NavLink>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-sm btn-light text-success fw-semibold ms-lg-1" to="/signup">
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
