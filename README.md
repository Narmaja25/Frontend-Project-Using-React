📍 PanchayatPin — QR & Map Landmark Address Bridge

“Every Doorstep Found. Every Mile Connected.”
PanchayatPin is a responsive, civic-tech web application built with React, Bootstrap 5, Leaflet Maps, and QR Code technologies to solve last-mile navigation challenges in rural villages, gram panchayats, and unnumbered residential colonies across India.
Instead of relying on lengthy phone explanations or temporary live-location links that require the homeowner to stay online, residents drop an exact GPS pin at their doorstep, attach visual landmark cues and a front-gate photo, and generate a permanent, scannable QR Gate Sticker that opens Google Maps, one-tap Call, WhatsApp, and Emergency SOS alerts on any smartphone.

🌐 Live Deployment & Repository

• Live Application: https://panchayat-pin.vercel.app
• GitHub Repository: https://github.com/Narmaja25/panchayat-pin-address-bridge

🎯 Why PanchayatPin? (Problem vs. Solution)


Challenge with Standard Map Links	How PanchayatPin Solves It
Requires Owner to Be Online: Standard WhatsApp location shares fail if an elder is home alone or the resident's phone is off.
	24/7 QR Gate Sticker: A printed QR badge on the front gate works anytime for couriers, guests, and ambulances.
Last-100m Confusion: Raw map dots don't show which gate or house belongs to the family in unnumbered lanes.
	Visual + Written Cues: Displays a real front-gate photo alongside local landmark notes ("Beside the panchayat water tank").
Long Unreadable URLs: Hard to dictate over a phone call.
	Short Human Pin ID: Clean codes (e.g., REP-235) for instant lookup in the Quick Pin Search.
Privacy Concerns: Sharing personal numbers publicly isn't always desirable.
	Auth-Gated & Optional Phone: Pins are hidden until login, and adding a mobile number is completely optional.

🎯 Why PanchayatPin? (Problem vs. Solution)Export to Sheets

✨ Key Features


1. Privacy-First Authentication & Protected Routes (/login, /signup, /dashboard)

• Auth-Gated Directory: Verified landmark pins, gate photos, and resident details remain hidden on the landing page until a user registers or logs in.
• Secure Registration UX: Features email duplicate validation, Confirm Password matching, and icon-only 👁️ / 🙈 password visibility toggles.
• Protected Member Dashboard: Logged-in users can view personal pin statistics and create, inline-edit, or delete their doorstep pins.

2. Three-Way Location Detection & Photo Compression (/create)

• Interactive Leaflet Map (react-leaflet): Tap anywhere on OpenStreetMap, capture live device GPS coordinates, or paste a Google Maps URL / pincode.
• Automatic Reverse Geocoding: Uses OpenStreetMap's Nominatim API to auto-fill street, village/colony, district, and pincode details.
• Client-Side Gate Photo Compression: Resizes and compresses uploaded gate photos via an offscreen HTML5 <canvas> (600px max width, JPEG 0.75) so they store efficiently in localStorage.

3. Printable & Downloadable QR Gate Stickers (/pin/:pinId)

• Direct Google Maps Encoding (qrcode.react): Generates a high-contrast QR code with a quiet-zone white border for 100% reliable scanning.
• Export & Print Ready: Includes a Download QR Image (PNG) exporter and a custom @media print stylesheet that prints only the clean doorstep badge.
• Smart Optional Contacts: Displays one-tap 🗺️ Google Maps, 📋 Copy Address Link, and 🚨 SOS Alert buttons on every pin, plus 📞 Call and 💬 WhatsApp buttons whenever a 10-digit mobile number is provided.

4. Webcam-Free & Live Camera QR Scanner (/scan)

• Works on Every Device: Scan QR codes via drag-and-drop, file picker, clipboard paste (Ctrl + V), or live webcam.
• Multi-Angle Pixel Decoding: Combines the browser's hardware-accelerated BarcodeDetector API with jsQR across multiple scales and 90° rotations.

5. Live Community Landmark Map & Custom 404 (/map, *)

• Interactive Multi-Marker Map: View all registered village landmarks on a single map with clickable popups.
• Custom 404 Page (PageNotFound.jsx): Gracefully handles unmapped routes alongside vercel.json SPA rewrites.

🛠️ Tech Stack

• Frontend: React 18 (Vite), React Router DOM v6
• UI & Styling: HTML5, CSS3 (Custom Civic Emerald & Marigold Theme), Bootstrap 5
• Maps & Geocoding: Leaflet, react-leaflet, OpenStreetMap, Nominatim Reverse Geocoding API
• QR Generation & Decoding: qrcode.react, jsqr, html5-qrcode, Browser BarcodeDetector API
• Persistence & Hosting: Browser localStorage, Vercel Continuous Deployment (vercel.json)

📂 Project Structure

Show Code

⚙️ Local Installation & Setup

1. Clone the repository:bash
git clone https://github.com/Narmaja25/panchayat-pin-address-bridge.git
cd panchayat-pin-address-bridge
Use code with caution.
2. Install dependencies:bash
npm install
Use code with caution.
3. Start the development server:bash
npm run dev
Use code with caution.
4. Open http://localhost:5173 in your browser.

👩‍💻 Author

• Narmaja Medarametla — Batch: PFS-ONR-005
• GitHub: @Narmaja25
• Live Demo: panchayat-pin.vercel.app
