import { Link, useLocation } from 'react-router-dom';

export default function PageNotFound() {
  const location = useLocation();

  return (
    <div className="row justify-content-center py-5">
      <div className="col-md-7 col-lg-6">
        <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 text-center">
          <div className="display-1 fw-bold text-success mb-1">404</div>
          <span className="badge bg-warning text-dark mx-auto mb-3 px-3 py-2">
            📍 Unmapped Route: {location.pathname}
          </span>
          <h3 className="fw-bold mb-2">Page Not Found</h3>
          <p className="text-muted mb-4">
            Looks like this address hasn't been pinned on <strong>PanchayatPin</strong> yet. Check
            the URL or head back to the home directory.
          </p>
          <div className="d-flex justify-content-center gap-2 flex-wrap">
            <Link to="/" className="btn btn-success px-4 fw-semibold">
              🏠 Back to Home
            </Link>
            <Link to="/create" className="btn btn-outline-dark px-4 fw-semibold">
              + Create Doorstep Pin
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
