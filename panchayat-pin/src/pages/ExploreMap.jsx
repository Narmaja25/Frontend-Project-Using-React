import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

export default function ExploreMap({ pins }) {
  const defaultCenter = pins.length > 0 ? [pins[0].lat, pins[0].lng] : [18.3595, 83.7925];

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
        <div>
          <h3 className="fw-bold mb-1">🗺️ Live Community Landmark Map</h3>
          <p className="text-muted small mb-0">
            Click any map marker to view house landmarks, gate photos, and QR codes ({pins.length} pins active).
          </p>
        </div>
        <Link to="/create" className="btn btn-success">
          + Add Your House Pin
        </Link>
      </div>

      <div className="card border-0 shadow-sm rounded-4 p-2 overflow-hidden">
        <div style={{ height: '480px', width: '100%' }}>
          <MapContainer center={defaultCenter} zoom={12} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {pins.map((pin) => (
              <Marker key={pin.pinId} position={[pin.lat, pin.lng]}>
                <Popup>
                  <div style={{ minWidth: '180px' }}>
                    <span className="badge bg-success mb-1">{pin.pinId}</span>
                    <h6 className="fw-bold mb-1">{pin.houseTitle}</h6>
                    <p className="small text-muted mb-2">{pin.village}</p>
                    <Link to={`/pin/${pin.pinId}`} className="btn btn-sm btn-success w-100 text-white">
                      Open QR &amp; Details →
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
