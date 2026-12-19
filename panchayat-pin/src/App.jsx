import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { initialPins } from './data/samplePins';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CreatePin from './pages/CreatePin';
import PinDetail from './pages/PinDetail';
import ScanQr from './pages/ScanQr';
import SavedPins from './pages/SavedPins';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ExploreMap from './pages/ExploreMap';
import PageNotFound from './pages/PageNotFound';

function ProtectedRoute({ currentUser, children }) {
  const location = useLocation();
  if (!currentUser) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname,
          message:
            'Please log in or sign up with your email to access Verified Pins, Live Map, Create Pin, Scan QR, and Dashboard.',
        }}
      />
    );
  }
  return children;
}

export default function App() {
  const [pins, setPins] = useState(() => {
    const saved = localStorage.getItem('panchayat_pins');
    return saved ? JSON.parse(saved) : initialPins;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('panchayat_current_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem('panchayat_pins', JSON.stringify(pins));
  }, [pins]);

  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem('panchayat_current_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('panchayat_current_user');
  };

  const addNewPin = (newPin) => {
    const pinWithOwner = {
      ...newPin,
      createdByEmail: currentUser ? currentUser.email : 'guest@panchayatpin.in',
    };
    setPins((prev) => [pinWithOwner, ...prev]);
  };

  const updatePin = (updatedPin) => {
    setPins((prev) =>
      prev.map((item) => (item.pinId === updatedPin.pinId ? updatedPin : item))
    );
  };

  const deletePin = (pinId) => {
    setPins((prev) => prev.filter((item) => item.pinId !== pinId));
  };

  return (
    <BrowserRouter>
      <Navbar currentUser={currentUser} onLogout={handleLogout} />
      <main className="container py-4">
        <Routes>
          <Route
            path="/"
            element={<Home pins={pins} onDelete={deletePin} currentUser={currentUser} />}
          />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup onLogin={handleLogin} />} />

          <Route
            path="/pin/:pinId"
            element={
              <ProtectedRoute currentUser={currentUser}>
                <PinDetail pins={pins} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/scan"
            element={
              <ProtectedRoute currentUser={currentUser}>
                <ScanQr />
              </ProtectedRoute>
            }
          />
          <Route
            path="/map"
            element={
              <ProtectedRoute currentUser={currentUser}>
                <ExploreMap pins={pins} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create"
            element={
              <ProtectedRoute currentUser={currentUser}>
                <CreatePin onAddPin={addNewPin} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/saved"
            element={
              <ProtectedRoute currentUser={currentUser}>
                <SavedPins pins={pins} onDelete={deletePin} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute currentUser={currentUser}>
                <Dashboard
                  currentUser={currentUser}
                  pins={pins}
                  onDelete={deletePin}
                  onUpdate={updatePin}
                />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>
      <Footer totalPins={currentUser ? pins.length : 0} />
    </BrowserRouter>
  );
}
