import { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

export default function QrStickerCard({ pin }) {
  const qrWrapperRef = useRef(null);

  const mapsUrl = new URL('https://www.google.com');
  mapsUrl.pathname = '/maps';
  mapsUrl.searchParams.set('q', `${pin.lat},${pin.lng}`);
  const googleMapsDirectUrl = mapsUrl.toString();

  const handleDownloadQr = () => {
    const sourceCanvas = qrWrapperRef.current?.querySelector('canvas');
    if (!sourceCanvas) return;

    const padding = 24;
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = sourceCanvas.width + padding * 2;
    exportCanvas.height = sourceCanvas.height + padding * 2;
    const ctx = exportCanvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    ctx.drawImage(sourceCanvas, padding, padding);

    const pngUrl = exportCanvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `${pin.pinId}-QR.png`;
    link.click();
  };

  return (
    <div
      id="printable-sticker"
      className="card border-2 border-success rounded-4 p-3 p-md-4 text-center bg-white shadow-sm"
    >
      <span className="badge bg-success mx-auto mb-2 px-3 py-2 fs-6">
        📍 PanchayatPin: {pin.pinId}
      </span>
      <h5 className="fw-bold mb-1">{pin.houseTitle}</h5>
      <p className="small text-muted mb-3">{pin.village}</p>

      <div
        ref={qrWrapperRef}
        className="p-3 bg-white rounded-3 d-inline-block mx-auto mb-3 border"
      >
        <QRCodeCanvas value={googleMapsDirectUrl} size={200} level="M" marginSize={3} />
      </div>

      <p className="small text-break text-primary fw-semibold mb-2" style={{ fontSize: '12px' }}>
        {googleMapsDirectUrl}
      </p>

      <p className="small fw-semibold text-dark mb-1">
        Scan with Phone Camera to Open Google Maps
      </p>
      <p className="small text-muted mb-3">
        Contact: <strong>{pin.ownerName} ({pin.phone})</strong>
      </p>

      <div className="d-grid gap-2 d-print-none">
        <button
          type="button"
          className="btn btn-success fw-semibold"
          onClick={handleDownloadQr}
        >
          ⬇️ Download QR Image (PNG)
        </button>
        <button
          type="button"
          className="btn btn-outline-dark"
          onClick={() => window.print()}
        >
          🖨️ Print Gate QR Sticker
        </button>
      </div>
    </div>
  );
}