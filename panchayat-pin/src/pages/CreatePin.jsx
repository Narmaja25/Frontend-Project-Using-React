import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MapPicker from '../components/MapPicker';

export default function CreatePin({ onAddPin }) {
  const navigate = useNavigate();

  const [coords, setCoords] = useState({ lat: 18.3595, lng: 83.7925 });
  const [locationInput, setLocationInput] = useState('');
  const [houseTitle, setHouseTitle] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [village, setVillage] = useState('');
  const [landmarkNotes, setLandmarkNotes] = useState('');
  const [landmarkImage, setLandmarkImage] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
  const [fetchingAddress, setFetchingAddress] = useState(false);

  const fetchAddressDetails = async (lat, lng) => {
    try {
      const reverseUrl = new URL(`https://${'nominatim'}.openstreetmap.org/reverse`);
      reverseUrl.searchParams.set('format', 'json');
      reverseUrl.searchParams.set('lat', String(lat));
      reverseUrl.searchParams.set('lon', String(lng));

      const res = await fetch(reverseUrl.toString());
      const data = await res.json();

      if (data && data.address) {
        const addr = data.address;
        const areaName =
          addr.suburb ||
          addr.neighbourhood ||
          addr.village ||
          addr.town ||
          addr.city ||
          'Local Area';
        const districtName = addr.state_district || addr.county || addr.state || '';
        const pincode = addr.postcode ? ` ${addr.postcode}` : '';
        const roadOrSpot =
          addr.road || addr.amenity || addr.building || `${areaName} Main Road`;

        return {
          title: `${roadOrSpot} Landmark`,
          villageText: districtName
            ? `${areaName}, ${districtName}${pincode}`
            : `${areaName}${pincode}`,
          notesText: data.display_name || `Pinned at ${roadOrSpot}, ${areaName}.`,
        };
      }
    } catch {
      // Fallback if offline
    }
    return {
      title: `GPS House Pin (${lat}, ${lng})`,
      villageText: 'Pinned Location',
      notesText: `Exact GPS coordinates pinned at ${lat}, ${lng}.`,
    };
  };

  const resolveLocationInput = async () => {
    const raw = locationInput.trim();
    if (!raw) return null;

    const coordMatch =
      raw.match(/[@?](?:q=|query=|ll=)?(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/) ||
      raw.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) ||
      raw.match(/^(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)$/);

    if (coordMatch) {
      const lat = Number(parseFloat(coordMatch[1]).toFixed(6));
      const lng = Number(parseFloat(coordMatch[2]).toFixed(6));
      const details = await fetchAddressDetails(lat, lng);
      return { lat, lng, ...details };
    }

    const searchUrl = new URL(`https://${'nominatim'}.openstreetmap.org/search`);
    searchUrl.searchParams.set('format', 'json');
    searchUrl.searchParams.set('q', raw);
    searchUrl.searchParams.set('limit', '1');

    const res = await fetch(searchUrl.toString());
    const results = await res.json();

    if (results && results.length > 0) {
      const lat = Number(parseFloat(results[0].lat).toFixed(6));
      const lng = Number(parseFloat(results[0].lon).toFixed(6));
      const details = await fetchAddressDetails(lat, lng);
      return { lat, lng, ...details };
    }

    return null;
  };

  const handleDetectPreview = async () => {
    if (!locationInput.trim()) {
      alert('Please paste a Google Maps location link or enter a town/pincode.');
      return;
    }
    setFetchingAddress(true);
    try {
      const resolved = await resolveLocationInput();
      if (resolved) {
        setCoords({ lat: resolved.lat, lng: resolved.lng });
        setHouseTitle(resolved.title);
        setVillage(resolved.villageText);
        setLandmarkNotes(resolved.notesText);
      } else {
        alert(
          'Could not detect location. Please paste a full Maps URL with coordinates or type "Repalle, Andhra Pradesh 522265".'
        );
      }
    } finally {
      setFetchingAddress(false);
    }
  };

  const handleAutoCreateFromLink = async () => {
   if (!ownerName.trim()) {
  alert('Please enter Contact Person Name first.');
  return;
}
if (phone.trim() && !/^[0-9]{10}$/.test(phone.trim())) {
  alert('Please enter a valid 10-digit Mobile Number or leave it blank.');
  return;
}

    
    if (!locationInput.trim()) {
      alert('Please paste a Google Maps location link or enter a place/pincode.');
      return;
    }

    setFetchingAddress(true);
    try {
      const resolved = await resolveLocationInput();
      if (!resolved) {
        alert('Could not detect coordinates from that link. Try pasting the full Maps URL.');
        return;
      }

      const prefix =
        resolved.villageText
          .replace(/[^a-zA-Z]/g, '')
          .slice(0, 3)
          .toUpperCase() || 'PIN';
      const newPinId = `${prefix}-${Math.floor(100 + Math.random() * 900)}`;

      const autoPin = {
        pinId: newPinId,
        houseTitle: resolved.title,
        ownerName: ownerName.trim(),
        phone: phone.trim(),
        village: resolved.villageText,
        landmarkNotes: resolved.notesText,
        image: landmarkImage,
        lat: resolved.lat,
        lng: resolved.lng,
        createdAt: new Date().toISOString().split('T')[0],
      };

      onAddPin(autoPin);
      navigate(`/pin/${newPinId}`);
    } finally {
      setFetchingAddress(false);
    }
  };

  const handleMapSelect = async (newCoords) => {
    setCoords(newCoords);
    setFetchingAddress(true);
    const details = await fetchAddressDetails(newCoords.lat, newCoords.lng);
    setHouseTitle(details.title);
    setVillage(details.villageText);
    setLandmarkNotes(details.notesText);
    setFetchingAddress(false);
  };

  const handleUseCurrentGps = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = Number(position.coords.latitude.toFixed(6));
        const lng = Number(position.coords.longitude.toFixed(6));
        setCoords({ lat, lng });
        const details = await fetchAddressDetails(lat, lng);
        setHouseTitle(details.title);
        setVillage(details.villageText);
        setLandmarkNotes(details.notesText);
        setGpsLoading(false);
      },
      () => {
        alert('Unable to fetch GPS. Please allow location access in your browser.');
        setGpsLoading(false);
      },
      { enableHighAccuracy: true }
    );
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxWidth = 600;
        const scale = Math.min(1, maxWidth / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        setLandmarkImage(canvas.toDataURL('image/jpeg', 0.75));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();

    const prefix =
      village
        .replace(/[^a-zA-Z]/g, '')
        .slice(0, 3)
        .toUpperCase() || 'PIN';
    const newPinId = `${prefix}-${Math.floor(100 + Math.random() * 900)}`;

    const newPin = {
      pinId: newPinId,
      houseTitle: houseTitle.trim() || `House Landmark (${coords.lat}, ${coords.lng})`,
      ownerName: ownerName.trim(),
      phone: phone.trim(),
      village: village.trim() || 'Pinned Location',
      landmarkNotes: landmarkNotes.trim() || `Pinned at ${coords.lat}, ${coords.lng}`,
      image: landmarkImage,
      lat: coords.lat,
      lng: coords.lng,
      createdAt: new Date().toISOString().split('T')[0],
    };

    onAddPin(newPin);
    navigate(`/pin/${newPinId}`);
  };

  return (
    <div className="row g-4">
      <div className="col-lg-6">
        <div className="card border-0 shadow-sm rounded-4 p-3 p-md-4 h-100">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 className="fw-bold mb-0">1. Location Link, GPS or Map Tap</h5>
            <button
              type="button"
              className="btn btn-outline-success btn-sm fw-semibold"
              onClick={handleUseCurrentGps}
              disabled={gpsLoading || fetchingAddress}
            >
              {gpsLoading ? 'Locating...' : '🎯 Use Current GPS'}
            </button>
          </div>

          <label className="form-label small text-muted mb-1">
            Paste a Current Location Link or Type Place / Pincode:
          </label>
          <div className="input-group input-group-sm mb-2">
            <input
              type="text"
              className="form-control"
              placeholder="Paste Maps link or type Repalle, Andhra Pradesh 522265"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-dark fw-semibold"
              onClick={handleDetectPreview}
              disabled={fetchingAddress}
            >
              {fetchingAddress ? 'Detecting...' : '🔍 Detect'}
            </button>
          </div>

          <p className="small text-muted mb-2">
            Or tap anywhere on the map below to set your pin manually:
          </p>

          <MapPicker coords={coords} setCoords={handleMapSelect} />

          <div className="mt-3 p-2 bg-light rounded-3 d-flex justify-content-between small text-secondary">
            <span><strong>Lat:</strong> {coords.lat}</span>
            <span><strong>Lng:</strong> {coords.lng}</span>
            </div>
        </div>
      </div>

      {/* Right Column: Contact Info + Auto-Create OR Manual Edit */}
      <div className="col-lg-6">
        <div className="card border-0 shadow-sm rounded-4 p-3 p-md-4">
          <h5 className="fw-bold mb-3">2. Resident Details (Auto or Manual)</h5>

          <form onSubmit={handleManualSubmit}>
            <div className="row g-2 mb-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Contact Person Name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Mobile Number (Optinal) </label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="e.g. 9876543210 (Optinal)"
                  pattern="[0-9]{10}"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary w-100 fw-semibold mb-3"
              onClick={handleAutoCreateFromLink}
              disabled={fetchingAddress}
            >
              {fetchingAddress
                ? 'Detecting & Creating Pin...'
                : '⚡ Auto-Create Pin Directly from Pasted Link'}
            </button>

            <hr className="my-3" />
            <p className="small fw-bold text-success mb-2">
              ✏️ Or Edit / Enter House Address Manually Below:
            </p>

            <div className="mb-2">
              <label className="form-label small text-muted mb-1">House / Landmark Title *</label>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="e.g. Sri Lakshmi Nilayam / Main Road"
                value={houseTitle}
                onChange={(e) => setHouseTitle(e.target.value)}
                required
              />
            </div>

            <div className="mb-2">
              <label className="form-label small text-muted mb-1">Village / Town / Pincode *</label>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="e.g. Repalle, Andhra Pradesh 522265"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label small text-muted mb-1">Landmark Instructions *</label>
              <textarea
                className="form-control form-control-sm"
                rows="2"
                placeholder="Enter custom street/gate notes or use auto-detected address"
                value={landmarkNotes}
                onChange={(e) => setLandmarkNotes(e.target.value)}
                required
              ></textarea>
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold mb-1">
                📷 Gate / Landmark Photo (Optional)
              </label>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                className="form-control form-control-sm"
                onChange={handleImageUpload}
              />
              {landmarkImage && (
                <div className="mt-2 position-relative d-inline-block">
                  <img
                    src={landmarkImage}
                    alt="Landmark preview"
                    className="rounded-3 border"
                    style={{ maxHeight: '110px', objectFit: 'cover' }}
                  />
                  <button
                    type="button"
                    className="btn btn-sm btn-danger position-absolute top-0 end-0 m-1 py-0 px-2"
                    onClick={() => setLandmarkImage('')}
                  >
                    ×
                  </button>
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-success btn-lg w-100 fw-semibold">
              Save Manual Details &amp; Generate QR →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}