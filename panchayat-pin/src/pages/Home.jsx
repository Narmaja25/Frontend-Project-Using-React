import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Home({ pins, onDelete }) {
  const [searchId, setSearchId] = useState('');
  const [filterText, setFilterText] = useState('');
  const navigate = useNavigate();

  const handleQuickLookup = (e) => {
    e.preventDefault();
    const cleaned = searchId.trim().toUpperCase();
    if (cleaned) {
      navigate(`/pin/${cleaned}`);
    }
  };

  const filteredPins = pins.filter(
    (pin) =>
      pin.houseTitle.toLowerCase().includes(filterText.toLowerCase()) ||
      pin.village.toLowerCase().includes(filterText.toLowerCase()) ||
      pin.pinId.toLowerCase().includes(filterText.toLowerCase())
  );

  const uniqueVillages = new Set(pins.map((p) => p.village.trim().toLowerCase())).size;

  const buildWhatsAppLink = (pin) => {
    const cleanPhone = String(pin.phone || '').replace(/\D/g, '').slice(-10);
    const mapsUrl = new URL('https://google.com');
    mapsUrl.searchParams.set('api', '1');
    mapsUrl.searchParams.set('query', `${pin.lat},${pin.lng}`);

    const text = `Hello ${pin.ownerName}, I am navigating to ${pin.houseTitle} (${pin.pinId}): ${mapsUrl.toString()}`;
    const waUrl = new URL('https://whatsapp.com');
    waUrl.searchParams.set('phone', `91${cleanPhone}`);
    waUrl.searchParams.set('text', text);
    return waUrl.toString();
  };

  return (
    <div>
      {/* Hero Banner & Quick Pin Code Lookup */}
      <div className="p-4 p-md-5 mb-4 bg-white rounded-4 shadow-sm border">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <span className="badge bg-success-subtle text-success border border-success-subtle mb-2">
              Smart Rural &amp; Colony Addressing
            </span>
            <h1 className="display-6 fw-bold text-dark">
              Never Struggle to Explain Your House Address Again
            </h1>
            <p className="text-muted mb-4">
              Drop an exact GPS pin on the map, add local landmarks, and generate a scannable QR
              sticker for deliveries, guests, and emergency services.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Link to="/create" className="btn btn-success btn-lg px-4">
                + Create Doorstep Pin
              </Link>
              <Link to="/map" className="btn btn-primary btn-lg px-4">
                🗺️ Live Map
              </Link>
              <Link to="/scan" className="btn btn-outline-dark btn-lg px-4">
                📷 Scan QR
              </Link>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card border-0 bg-light p-4 rounded-4">
              <h5 className="fw-bold mb-2" style={{ color: '#063729' }}>Quick Pin Lookup</h5>
              <p className="small mb-3" style={{ color: '#063729', fontWeight: '500' }}>
                Have a PanchayatPin code? Enter it below (try <strong style={{ color: '#0f7655' }}>PND-101</strong>).
              </p>
              <form onSubmit={handleQuickLookup} className="d-flex gap-2">
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="e.g. PND-101"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-dark px-4">
                  Find
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Metrics & 3-Step Feature Strip */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 rounded-4 p-3 h-100 feature-step-card">
            <div className="d-flex align-items-center gap-3">
              <div className="step-icon-box">📍</div>
              <div>
                <h6 className="fw-bold mb-0">1. Pin Exact Gate</h6>
                <small className="text-muted">
                  {pins.length} verified locations mapped with GPS precision
                </small>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 rounded-4 p-3 h-100 feature-step-card">
            <div className="d-flex align-items-center gap-3">
              <div className="step-icon-box">🖨️</div>
              <div>
                <h6 className="fw-bold mb-0">2. Print QR Sticker</h6>
                <small className="text-muted">
                  Covering {uniqueVillages} villages &amp; residential colonies
                </small>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 rounded-4 p-3 h-100 feature-step-card">
            <div className="d-flex align-items-center gap-3">
              <div className="step-icon-box">🚑</div>
              <div>
                <h6 className="fw-bold mb-0">3. Instant Navigation</h6>
                <small className="text-muted">
                  1-scan Google Maps routing, Call &amp; SOS alerts
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Directory Search & Recent Pins Grid */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
        <h4 className="fw-bold mb-0">Verified Landmark Pins ({filteredPins.length})</h4>
        <input
          type="text"
          className="form-control w-auto"
          style={{ minWidth: '260px' }}
          placeholder="Filter by village, house, or ID..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
        />
      </div>

      {filteredPins.length === 0 ? (
        <div className="alert alert-warning">
          No matching landmark pins found. Try clearing your filter or create a new pin!
        </div>
      ) : (
        <div className="row g-3">
          {filteredPins.map((pin) => {
            const cleanPhone = String(pin.phone).replace(/\D/g, '').slice(-10);
            return (
              <div className="col-md-6 col-lg-4" key={pin.pinId}>
                <div className="card h-100 border-0 shadow-sm rounded-4 pin-card overflow-hidden">
                  {pin.image && (
                    <img
                      src={pin.image}
                      alt={pin.houseTitle}
                      className="card-img-top"
                      style={{ height: '160px', objectFit: 'cover' }}
                    />
                  )}
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-success">{pin.pinId}</span>
                      <small className="text-muted">{pin.village}</small>
                    </div>
                    <h5 className="card-title fw-bold">{pin.houseTitle}</h5>
                    <p className="card-text text-muted small flex-grow-1">
                      {pin.landmarkNotes}
                    </p>

                    <div className="pt-2 border-top d-flex flex-column gap-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="small fw-semibold text-secondary text-truncate">
                          👤 {pin.ownerName}
                        </span>
                        <div className="d-flex gap-1">
                          <a
                            href={`tel:${cleanPhone}`}
                            className="btn btn-sm btn-success"
                            title="Call Resident"
                          >
                            📞 Call
                          </a>
                          <a
                            href={buildWhatsAppLink(pin)}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-sm btn-outline-success"
                            title="Message on WhatsApp"
                          >
                            💬 WhatsApp
                          </a>
                        </div>
                      </div>
                      <div className="d-flex gap-1">
                        <Link
                          to={`/pin/${pin.pinId}`}
                          className="btn btn-sm btn-outline-primary flex-fill"
                        >
                          Open QR &amp; Map →
                        </Link>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => onDelete(pin.pinId)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}