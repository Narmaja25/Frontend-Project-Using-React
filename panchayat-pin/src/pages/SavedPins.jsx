import { Link } from 'react-router-dom';

export default function SavedPins({ pins, onDelete }) {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold mb-0">My Saved Doorstep Pins ({pins.length})</h4>
        <Link to="/create" className="btn btn-success btn-sm">
          + Add New Pin
        </Link>
      </div>

      <div className="list-group shadow-sm rounded-4">
        {pins.map((pin) => (
          <div
            key={pin.pinId}
            className="list-group-item d-flex flex-column flex-md-row justify-content-between align-items-md-center p-3 gap-2"
          >
            <div>
              <span className="badge bg-success me-2">{pin.pinId}</span>
              <strong className="fs-6">{pin.houseTitle}</strong>
              <div className="small text-muted">
                {pin.village} • Contact: {pin.ownerName} ({pin.phone})
              </div>
            </div>
            <div className="d-flex gap-2">
              <Link to={`/pin/${pin.pinId}`} className="btn btn-sm btn-outline-primary">
                View QR &amp; Map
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
        ))}
      </div>
    </div>
  );
}