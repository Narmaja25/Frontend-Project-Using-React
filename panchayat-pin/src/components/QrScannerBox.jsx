import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import jsQRModule from 'jsqr';

const runJsQR = typeof jsQRModule === 'function' ? jsQRModule : jsQRModule?.default;

export default function QrScannerBox({ onScanSuccess }) {
  const qrInstanceRef = useRef(null);
  const [isCameraRunning, setIsCameraRunning] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [scanningFile, setScanningFile] = useState(false);
  const [uploadedPreview, setUploadedPreview] = useState('');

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
          onScanSuccess(decodedText);
        },
        () => {}
      );
      setIsCameraRunning(true);
    } catch {
      setErrorMsg('Unable to access webcam. Please allow camera permission or upload a QR image below.');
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
            'No QR code square was found in this image. Please upload an image that clearly shows a QR code.'
          )
        );
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Could not open the selected image file.'));
      };

      img.src = objectUrl;
    });

  const handleImageFileScan = async (e) => {
    const file = e.target.files?.[0];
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
            onScanSuccess(codes[0].rawValue);
            return;
          }
        } catch {
          // Continue to jsQR decoder
        }
      }

      const decodedText = await decodeQrFromImageFile(file);
      onScanSuccess(decodedText);
    } catch (err) {
      setErrorMsg(err.message || 'Unable to read QR code from this image.');
    } finally {
      setScanningFile(false);
      e.target.value = '';
    }
  };

  useEffect(() => {
    return () => {
      stopWebcam();
    };
  }, []);

  return (
    <div>
      {errorMsg && <div className="alert alert-danger py-2 small">{errorMsg}</div>}

      <div
        id="qr-reader-box"
        className="rounded-3 overflow-hidden border bg-light mx-auto mb-3"
        style={{ width: '100%', minHeight: isCameraRunning ? '260px' : '20px' }}
      ></div>

      {uploadedPreview && !isCameraRunning && (
        <div className="mb-3">
          <p className="small text-muted mb-1">Selected Image Preview:</p>
          <img
            src={uploadedPreview}
            alt="Selected QR"
            className="rounded-3 border"
            style={{ maxHeight: '160px', objectFit: 'contain' }}
          />
        </div>
      )}

      <div className="d-grid gap-2 mb-3">
        {!isCameraRunning ? (
          <button
            type="button"
            className="btn btn-success fw-semibold"
            onClick={startWebcam}
          >
            🎥 Start Webcam Scanner
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-danger fw-semibold"
            onClick={stopWebcam}
          >
            ⏹ Stop Webcam
          </button>
        )}
      </div>

      <div className="border-top pt-3">
        <label className="form-label small fw-semibold d-block mb-2">
          {scanningFile ? '⏳ Reading QR Image...' : '📁 Or Choose a Saved QR Image File:'}
        </label>
        <input
          type="file"
          accept="image/*"
          className="form-control form-control-sm"
          onChange={handleImageFileScan}
          disabled={scanningFile}
        />
      </div>
    </div>
  );
}
