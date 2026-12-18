import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Html5Qrcode } from 'html5-qrcode';
import jsQRModule from 'jsqr';

const runJsQR = typeof jsQRModule === 'function' ? jsQRModule : jsQRModule?.default;

export default function ScanQr() {
  const navigate = useNavigate();
  const qrInstanceRef = useRef(null);
  const fileInputRef = useRef(null);

  const [isCameraRunning, setIsCameraRunning] = useState(false);
  const [showCameraOption, setShowCameraOption] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [scanningFile, setScanningFile] = useState(false);
  const [uploadedPreview, setUploadedPreview] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const handleDecodedResult = (decodedText) => {
    const text = decodedText.trim();

    // 1. Navigate inside app if it's a PanchayatPin route (/pin/XXX)
    const pinMatch = text.match(/\/pin\/([A-Za-z0-9-]+)/);
    if (pinMatch && pinMatch[1]) {
      navigate(`/pin/${pinMatch[1]}`);
      return;
    }

    // 2. Open Google Maps directly for any Google Maps URL or coordinate link
    const coordsMatch = text.match(/google\.com[^0-9-]*(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
    if (coordsMatch) {
      const mapsUrl = new URL('https://google.com');
      mapsUrl.searchParams.set('api', '1');
      mapsUrl.searchParams.set('query', `${coordsMatch[1]},${coordsMatch[2]}`);
      window.location.href = mapsUrl.toString();
      return;
    }

    // 3. Open any other valid URL
    if (text.startsWith('http://') || text.startsWith('https://')) {
      window.location.href = text;
      return;
    }

    // 4. Otherwise treat raw text as a Pin ID
    navigate(`/pin/${text}`);
  };

  const stopWebcam = async () => {
    if (qrInstanceRef.current) {
      try {
        if (qrInstanceRef.current.isScanning) {
          await qrInstanceRef.current.stop();
        }
        qrInstanceRef.current.clear();
      } catch {
        // Ignore cleanup errors
      }
      qrInstanceRef.current = null;
    }
    setIsCameraRunning(false);
  };

  const startWebcam = async () => {
    setErrorMsg('');
    setUploadedPreview('');
    await stopWebcam();

    try {
      const html5QrCode = new Html5Qrcode('qr-reader-box');
      qrInstanceRef.current = html5QrCode;

      await html5QrCode.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        async (decodedText) => {
          await stopWebcam();
          handleDecodedResult(decodedText);
        },
        () => {}
      );
      setIsCameraRunning(true);
    } catch {
      setErrorMsg(
        'No webcam detected or camera permission blocked. Please upload or drop a QR image file above instead.'
      );
      setIsCameraRunning(false);
    }
  };

  const decodeQrFromImageFile = (file) =>
    new Promise((resolve, reject) => {
      if (typeof runJsQR !== 'function') {
        reject(new Error('QR decoder library not loaded. Run "npm install jsqr" inside panchayat-pin.'));
        return;
      }

      const img = new Image();
      const objectUrl = URL.createObjectURL(file);

      img.onload = () => {
        URL.revokeObjectURL(objectUrl);

        const scanCanvas = (canvas) => {
          const ctx = canvas.getContext('2d');
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const result = runJsQR(imgData.data, imgData.width, imgData.height, {
            inversionAttempts: 'attemptBoth',
          });
          return result ? result.data : null;
        };

        const sizes = new Array(1000, 700, 450, 280);
        const angles = new Array(0, 90, 180, 270);

        for (let s = 0; s < sizes.length; s++) {
          const targetMax = sizes[s];
          const scale = Math.min(1, targetMax / Math.max(img.width, img.height));
          const dw = Math.round(img.width * scale);
          const dh = Math.round(img.height * scale);
          const pad = 40;

          for (let a = 0; a < angles.length; a++) {
            const angle = angles[a];
            const isRotated = angle === 90 || angle === 270;
            const canvas = document.createElement('canvas');
            canvas.width = (isRotated ? dh : dw) + pad * 2;
            canvas.height = (isRotated ? dw : dh) + pad * 2;

            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.save();
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate((angle * Math.PI) / 180);
            ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
            ctx.restore();

            const found = scanCanvas(canvas);
            if (found) {
              resolve(found);
              return;
            }
          }
        }

        const minSide = Math.min(img.width, img.height);
        const cropRatios = new Array(0.75, 0.55, 0.4);
        for (let c = 0; c < cropRatios.length; c++) {
          const cropSize = Math.round(minSide * cropRatios[c]);
          const sx = Math.round((img.width - cropSize) / 2);
          const sy = Math.round((img.height - cropSize) / 2);
          const pad = 40;

          const canvas = document.createElement('canvas');
          canvas.width = 500 + pad * 2;
          canvas.height = 500 + pad * 2;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, sx, sy, cropSize, cropSize, pad, pad, 500, 500);

          const foundCrop = scanCanvas(canvas);
          if (foundCrop) {
            resolve(foundCrop);
            return;
          }
        }

        reject(
          new Error(
            'No QR code square was found in this image. Please select a valid "-QR.png" file or screenshot.'
          )
        );
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Could not open the selected image file.'));
      };

      img.src = objectUrl;
    });

  const processQrFile = async (file) => {
    if (!file) return;

    setErrorMsg('');
    setScanningFile(true);
    await stopWebcam();

    const previewReader = new FileReader();
    previewReader.onload = (ev) => setUploadedPreview(ev.target?.result || '');
    previewReader.readAsDataURL(file);

    try {
      if ('BarcodeDetector' in window) {
        try {
          const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
          const bitmap = await createImageBitmap(file);
          const codes = await detector.detect(bitmap);
          if (codes.length > 0 && codes[0].rawValue) {
            handleDecodedResult(codes[0].rawValue);
            return;
          }
        } catch {
          // Continue to jsQR decoder
        }
      }

      const decodedText = await decodeQrFromImageFile(file);
      handleDecodedResult(decodedText);
    } catch (err) {
      setErrorMsg(err.message || 'Unable to read QR code from this image.');
    } finally {
      setScanningFile(false);
    }
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      processQrFile(file);
      e.target.value = '';
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processQrFile(file);
    }
  };

  useEffect(() => {
    const handlePaste = (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) processQrFile(file);
          break;
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => {
      window.removeEventListener('paste', handlePaste);
      stopWebcam();
    };
  }, []);
  return (
    <div className="row justify-content-center">
      <div className="col-md-7 col-lg-6">
        <div className="card border-0 shadow-sm rounded-4 p-4 text-center">
          <span className="badge bg-success-subtle text-success border border-success-subtle mx-auto mb-2">
            No Webcam Required
          </span>
          <h4 className="fw-bold mb-1">📷 Scan PanchayatPin QR</h4>
          <p className="small text-muted mb-3">
            Upload, drag &amp; drop, or paste (<strong>Ctrl + V</strong>) any saved QR image to open its location.
          </p>

          {errorMsg && <div className="alert alert-danger py-2 small">{errorMsg}</div>}

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="rounded-4 p-4 mb-3"
            style={{
              border: `2.5px dashed ${isDragging ? '#f59e0b' : '#0f7655'}`,
              backgroundColor: isDragging ? '#fffbeb' : '#ecfdf5',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <div className="fs-1 mb-2">📁</div>
            <h6 className="fw-bold text-dark mb-1">
              {scanningFile
                ? '⏳ Scanning QR Image...'
                : 'Click to Choose QR Image or Drag & Drop Here'}
            </h6>
            <p className="small text-muted mb-2">
              Supports PNG, JPG, WebP screenshots or downloaded <strong>-QR.png</strong> stickers
            </p>
            <button
              type="button"
              className="btn btn-success btn-sm px-4 fw-semibold"
              disabled={scanningFile}
            >
              Select QR File
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="d-none"
              onChange={handleFileInputChange}
              disabled={scanningFile}
            />
          </div>

          {uploadedPreview && !isCameraRunning && (
            <div className="mb-3">
              <p className="small text-muted mb-1">Scanned Image Preview:</p>
              <img
                src={uploadedPreview}
                alt="Selected QR"
                className="rounded-3 border"
                style={{ maxHeight: '150px', objectFit: 'contain' }}
              />
            </div>
          )}

          <div className="border-top pt-3">
            {!showCameraOption ? (
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={() => setShowCameraOption(true)}
              >
                🎥 Have a Webcam? Use Live Camera Instead
              </button>
            ) : (
              <div>
                <div
                  id="qr-reader-box"
                  className="rounded-3 overflow-hidden border bg-light mx-auto mb-2"
                  style={{ width: '100%', minHeight: isCameraRunning ? '240px' : '10px' }}
                ></div>
                {!isCameraRunning ? (
                  <button
                    type="button"
                    className="btn btn-success btn-sm fw-semibold"
                    onClick={startWebcam}
                  >
                    Start Camera
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-danger btn-sm fw-semibold"
                    onClick={stopWebcam}
                  >
                    Stop Camera
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

   