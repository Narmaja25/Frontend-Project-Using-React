import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import QrStickerCard from '../components/QrStickerCard';

export default function PinDetail({ pins }) {
  const { pinId } = useParams();
  const [copied, setCopied] = useState(false);

  const pin = pins.find((item) => item.pinId.toLowerCase() === pinId.toLowerCase());

  if (!pin) {
    return (
      <div className="text-center py-5">
        <h3 className="fw-bold text-danger">Pin Not Found ({pinId})</h3>
        <p className="text-muted">Check the Pin ID or create a new doorstep pin.</p>
        <Link to="/" className="btn btn-success mt-2">
          Back to Home
        </Link>
      </div>
    );
  }

  const cleanPhone = String(pin.phone || '').replace(/\D/g, '').slice(-10);

  const mapsUrl = new URL('https://google.com');
  mapsUrl.pathname = '/maps';
  mapsUrl.searchParams.set('q', `${pin.lat},${pin.lng}`);
  const directMapsLink = mapsUrl.toString();

  const openGoogleMaps = () => {
    window.open(directMapsLink, '_blank', 'noopener,noreferrer');
  };

  const openWhatsApp = () => {
    const message = `Hello ${pin.ownerName}, I am navigating to your PanchayatPin (${pin.pinId} - ${pin.houseTitle}): ${directMapsLink}`;
    const waUrl = new URL('https://whatsapp.com');
    waUrl.pathname = '/send';
    waUrl.searchParams.set('phone', `91${cleanPhone}`);
    waUrl.searchParams.set('text', message);
    window.open(waUrl.toString(), '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = () => {
    const shareText = `PanchayatPin (${pin.pinId}): ${pin.houseTitle}, ${pin.village}. Exact Google Maps: ${directMapsLink}`;
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const sosSmsHref = `sms:?body=${encodeURIComponent(
    `EMERGENCY ALERT! Reach ${pin.houseTitle} (${pin.village}) immediately. Exact GPS Location: ${directMapsLink}`
  )}`;

  return (
    <div>
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/map">Live Map</Link></li>
          <li className="breadcrumb-item active">{pin.pinId}</li>
        </ol>
      </nav>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
            <div className="d-flex justify-content-between align-items-start mb-2">
              <div>
                <span className="badge bg-success-subtle text-success border border-success-subtle mb-2">
                  Verified Landmark Pin
                </span>
                <h2 className="fw-bold mb-1">{pin.houseTitle}</h2>
                <p className="text-muted mb-0">📍 {pin.village}</p>
              </div>
              <div className="d-flex flex-column align-items-end gap-2">
                <span className="badge bg-dark fs-6">{pin.pinId}</span>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="btn btn-sm btn-outline-secondary"
                >
                  {copied ? '✅ Copied!' : '📋 Copy Address Link'}
                </button>
              </div>
            </div>

            {pin.image && (
              <div className="my-3">
                <img
                  src={pin.image}
                  alt={pin.houseTitle}
                  className="img-fluid rounded-4 border w-100"
                  style={{ maxHeight: '230px', objectFit: 'cover' }}
                />
              </div>
            )}

            <div className="alert alert-light border my-3">
              <strong className="d-block mb-1">🧭 Landmark Instructions:</strong>
              <span>{pin.landmarkNotes}</span>
            </div>

            <div className="rounded-4 overflow-hidden border mb-3" style={{ height: '240px' }}>
              <MapContainer center={[pin.lat, pin.lng]} zoom={16} style={{ height: '100%' }}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={[pin.lat, pin.lng]}>
                  <Popup>{pin.houseTitle}</Popup>
                </Marker>
              </MapContainer>
            </div>

           <div className="d-grid gap-2 d-md-flex mt-auto">
              <button
                type="button"
                onClick={openGoogleMaps}
                className="btn btn-primary flex-fill fw-semibold"
              >
                🗺️ Google Maps
              </button>

              {cleanPhone.length === 10 && (
                <>
                  <a href={`tel:${cleanPhone}`} className="btn btn-success flex-fill fw-semibold">
                    📞 Call {pin.ownerName}
                  </a>
                  <button
                    type="button"
                    onClick={openWhatsApp}
                    className="btn btn-outline-success flex-fill fw-semibold"
                  >
                    💬 WhatsApp
                  </button>
                </>
              )}

              <a href={sosSmsHref} className="btn btn-outline-danger fw-semibold">
                🚨 SOS Alert
              </a>
              <button
                type="button"
                onClick={openGoogleMaps}
                className="btn btn-primary flex-fill fw-semibold"
              >
                🗺️ Google Maps
              </button>
              <a href={`tel:${cleanPhone}`} className="btn btn-success flex-fill fw-semibold">
                📞 Call {pin.ownerName}
              </a>
              <button
                type="button"
                onClick={openWhatsApp}
                className="btn btn-outline-success flex-fill fw-semibold"
              >
                💬 WhatsApp
              </button>
              <a href={sosSmsHref} className="btn btn-outline-danger fw-semibold">
                🚨 SOS Alert
              </a>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <QrStickerCard pin={pin} />
        </div>
      </div>
    </div>
  );
}