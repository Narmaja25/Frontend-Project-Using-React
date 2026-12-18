📍 PanchayatPin — QR & Map Landmark Address Bridge

“Every Doorstep Found. Every Mile Connected.”
PanchayatPin is a responsive web application built with React, Bootstrap 5, Leaflet Maps, and QR Code technologies to solve last-mile navigation challenges in rural villages, panchayats, and unnumbered residential colonies.
Residents can drop an exact GPS pin on an interactive map, attach visual landmarks and a front-gate photo, and generate a scannable, printable QR Gate Sticker that opens turn-by-turn Google Maps navigation and one-tap Call, WhatsApp, and Emergency SOS actions on any smartphone.

✨ Key Features

• Smart GPS & Link Location Detection (/create): Drop an exact marker on OpenStreetMap (React-Leaflet), fetch live device GPS coordinates, or paste a shared location link/pincode for automatic reverse-geocoding via Nominatim.
• Scannable & Printable QR Gate Stickers (/pin/:pinId): Generates high-contrast QR codes (qrcode.react) linked directly to Google Maps coordinates, complete with a Download QR PNG button (with quiet-zone padding) and a print-ready @media print gate badge layout.
• Webcam-Free & Live Camera QR Scanner (/scan): Decode QR stickers via drag-and-drop, file upload, clipboard paste (Ctrl + V), or live webcam powered by jsQR, html5-qrcode, and the browser BarcodeDetector API.
• One-Tap Contact & Emergency Actions: Instant Google Maps routing, Direct Call (tel:), WhatsApp navigation share, Copy Address Link, and Emergency SOS SMS alerts.
• Gate & Landmark Photo Uploads: Client-side HTML5 <canvas> compression lets users capture or upload front-gate photos stored efficiently in localStorage.
• Email Authentication & Protected Member Dashboard (/dashboard): Email registration and login with <ProtectedRoute> guards for Create Pin, Live Community Map, Scan QR, and Member Dashboard, supporting full CRUD (create, inline edit, and delete).
• Live Community Landmark Map (/map): Interactive multi-marker map displaying all verified pins across villages and colonies.

🛠️ Tech Stack

• Frontend: React 18 (Vite), React Router DOM v6
• UI & Styling: HTML5, CSS3 (Custom Civic Emerald & Marigold Theme), Bootstrap 5
• Maps & Geocoding: Leaflet, react-leaflet, OpenStreetMap, Nominatim Reverse Geocoding API
• QR Generation & Decoding: qrcode.react, jsqr, html5-qrcode, BarcodeDetector API
• Storage & Deployment: Browser localStorage, Vercel SPA Routing (vercel.json)

📂 Project Structure

Show Code

⚙️ Run Locally

1. Clone the repository:bash
git clone https://github.com/YOUR_USERNAME/panchayat-pin.git
cd panchayat-pin
Use code with caution.
2. Install dependencies:bash
npm install
Use code with caution.
3. Start the development server:bash
npm run dev
Use code with caution.
4. Open http://localhost:5173 in your browser.

👩‍💻 Author

• Narmaja Medarametla (Batch: PFS-ONR-005)
• GitHub: github.com/YOUR_USERNAME
