import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';

export default function Dashboard({ currentUser, pins, onDelete, onUpdate }) {
  const [editingPin, setEditingPin] = useState(null);

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const myPins = pins.filter((pin) => pin.createdByEmail === currentUser.email);

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (editingPin && onUpdate) {
      onUpdate(editingPin);
      setEditingPin(null);
    }
  };

  return (
    <div>
      {/* User Profile Banner */}
      <div className="card border-0 bg-white shadow-sm rounded-4 p-4 mb-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <span className="badge bg-success-subtle text-success border border-success-subtle mb-2">
              Verified Member Dashboard
            </span>
            <h3 className="fw-bold mb-1">Welcome, {currentUser.name} 👋</h3>
            <p className="text-muted small mb-0">
              Logged in as: <strong>{currentUser.email}</strong>
            </p>
          </div>
          <Link to="/create" className="btn btn-success px-4">
            + Create New Pin
          </Link>
        </div>
      </div>

      {/* Summary Stats Row */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
            <span className="text-muted small">My Registered Pins</span>
            <h2 className="fw-bold text-success mb-0">{myPins.length}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
            <span className="text-muted small">Total Public Landmarks</span>
            <h2 className="fw-bold text-dark mb-0">{pins.length}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
            <span className="text-muted small">Account Status</span>
            <h5 className="fw-bold text-primary mb-0 mt-1">Active (Email Verified)</h5>
          </div>
        </div>
      </div>

      {/* Inline Edit Panel when user clicks Edit */}
      {editingPin && (
        <div className="card border-2 border-warning shadow-sm rounded-4 p-4 mb-4 bg-white">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">✏️ Edit Pin: {editingPin.pinId}</h5>
            <button
              type="button"
              className="btn-close"
              onClick={() => setEditingPin(null)}
            ></button>
          </div>
          <form onSubmit={handleSaveEdit}>
            <div className="row g-2 mb-2">
              <div className="col-md-6">
                <label className="form-label small fw-semibold">House / Landmark Title</label>
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={editingPin.houseTitle}
                  onChange={(e) =>
                    setEditingPin({ ...editingPin, houseTitle: e.target.value })
                  }
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small fw-semibold">Mobile Number</label>
                <input
                  type="tel"
                  className="form-control form-control-sm"
                  pattern="[0-9]{10}"
                  value={editingPin.phone}
                  onChange={(e) =>
                    setEditingPin({ ...editingPin, phone: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <div className="mb-2">
              <label className="form-label small fw-semibold">Village / Area</label>
              <input
                type="text"
                className="form-control form-control-sm"
                value={editingPin.village}
                onChange={(e) =>
                  setEditingPin({ ...editingPin, village: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Landmark Instructions</label>
              <textarea
                className="form-control form-control-sm"
                rows="2"
                value={editingPin.landmarkNotes}
                onChange={(e) =>
                  setEditingPin({ ...editingPin, landmarkNotes: e.target.value })
                }
                required
              ></textarea>
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-success btn-sm px-3">
                Save Changes
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={() => setEditingPin(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* User's Created Pins List */}
      <h5 className="fw-bold mb-3">Your Doorstep Pins</h5>
      {myPins.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4 p-4 text-center bg-white">
          <p className="text-muted mb-3">
            You haven't created any doorstep pins under this email yet.
          </p>
          <div>
            <Link to="/create" className="btn btn-outline-success">
              Create Your First Pin →
            </Link>
          </div>
        </div>
      ) : (
        <div className="list-group shadow-sm rounded-4">
          {myPins.map((pin) => (
            <div
              key={pin.pinId}
              className="list-group-item d-flex flex-column flex-md-row justify-content-between align-items-md-center p-3 gap-2"
            >
              <div>
                <span className="badge bg-success me-2">{pin.pinId}</span>
                <strong>{pin.houseTitle}</strong>
                <div className="small text-muted">
                  {pin.village} • Contact: {pin.phone}
                </div>
              </div>
              <div className="d-flex gap-2">
                <Link to={`/pin/${pin.pinId}`} className="btn btn-sm btn-outline-primary">
                  View QR &amp; Map
                </Link>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-warning text-dark"
                  onClick={() => setEditingPin(pin)}
                >
                  Edit
                </button>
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
      )}
    </div>
  );
}
