import { Link } from 'react-router-dom';

export default function Footer({ totalPins = 0 }) {
  return (
    <footer className="pp-footer pt-5 pb-4 mt-5 d-print-none">
      <div className="container">
        <div className="row g-4 pb-4 pp-footer-divider">
          {/* Column 1: Custom SVG Logo, Motto & Active Counter */}
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-3 mb-3">
              {/* Custom PanchayatPin Vector Logo */}
              <div className="pp-logo-badge">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://w3.org"
                >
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
              <div>
                <h4 className="fw-bold text-white mb-0">PanchayatPin</h4>
                <span className="pp-motto-tag">
                  “Every Doorstep Found. Every Mile Connected.”
                </span>
              </div>
            </div>

            <p className="pp-footer-text small mb-3">
              Bridging the last-mile navigation gap in rural villages, panchayats, and growing
              colonies with GPS-pinned landmarks and scannable QR gate stickers.
            </p>

            <span className="badge bg-warning text-dark fw-bold px-3 py-2 rounded-pill shadow-sm">
              ✨ {totalPins} Active Community Pins
            </span>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h6 className="pp-footer-heading">Quick Links</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
              <li><Link to="/" className="footer-link">🏠 Home Directory</Link></li>
              <li><Link to="/map" className="footer-link">🗺️ Live Landmark Map</Link></li>
              <li><Link to="/create" className="footer-link">📍 + Create Doorstep Pin</Link></li>
              <li><Link to="/scan" className="footer-link">📷 Scan QR Code</Link></li>
              <li><Link to="/dashboard" className="footer-link">👤 Member Dashboard</Link></li>
            </ul>
          </div>

          {/* Column 3: Emergency Quick-Dial */}
          <div className="col-lg-3 col-md-6">
            <h6 className="pp-footer-heading">Emergency Quick-Dial</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
              <li className="pp-footer-text">
                🚑 Ambulance:{' '}
                <a href="tel:108" className="pp-helpline-pill">108</a>
              </li>
              <li className="pp-footer-text">
                🚓 Police / National SOS:{' '}
                <a href="tel:112" className="pp-helpline-pill">112</a>
              </li>
              <li className="pp-footer-text">
                🚒 Fire &amp; Rescue:{' '}
                <a href="tel:101" className="pp-helpline-pill">101</a>
              </li>
              <li className="pp-footer-text">
                👩 Women Helpline:{' '}
                <a href="tel:181" className="pp-helpline-pill">181</a>
              </li>
            </ul>
          </div>

          {/* Column 4: 3-Step Guide */}
          <div className="col-lg-3 col-md-6">
            <h6 className="pp-footer-heading">How It Works</h6>
            <div className="d-flex flex-column gap-2 small pp-footer-text">
              <div className="pp-guide-step">
                <span className="pp-step-num">1</span>
                <span>Pin your doorstep via GPS or Map.</span>
              </div>
              <div className="pp-guide-step">
                <span className="pp-step-num">2</span>
                <span>Download or print your Gate QR Sticker.</span>
              </div>
              <div className="pp-guide-step">
                <span className="pp-step-num">3</span>
                <span>Anyone scans to open Google Maps &amp; call.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Tech Stack Bar */}
        <div className="pt-3 d-flex flex-column flex-md-row justify-content-between align-items-center small pp-footer-bottom gap-2">
          <span>
            © {new Date().getFullYear()} <strong className="text-white">PanchayatPin</strong> — Smart Civic Addressing Initiative
          </span>
          <span>
            Built with <strong className="text-warning">React</strong>, <strong className="text-warning">Bootstrap 5</strong>, <strong className="text-warning">Leaflet Maps</strong> &amp; <strong className="text-warning">QR Tech</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}
