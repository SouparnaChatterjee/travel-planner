import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Hotels from './components/Hotels';
import Transport from './components/Transport';
import Destinations from './components/Destinations';
import PlanItinerary from './components/PlanItinerary';
import MapView from './components/MapView';
import Profile from './components/Profile';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
  }, []);

  const handleLogin = (user) => setCurrentUser(user);
  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  if (!currentUser) return <Login onLogin={handleLogin} />;

  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-brand">
              <span className="brand-icon">✈️</span>
              <span className="brand-text">TravelPlanner</span>
            </Link>
            
            <div className="nav-center">
              <div className="nav-links">
                <Link to="/" className="nav-link">🏠 Dashboard</Link>
                <Link to="/hotels" className="nav-link">🏨 Hotels</Link>
                <Link to="/transport" className="nav-link">✈️ Transport</Link>
                <Link to="/destinations" className="nav-link">🗺️ Destinations</Link>
                <Link to="/itinerary" className="nav-link">📋 Itinerary</Link>
                <Link to="/map" className="nav-link">🌍 Map</Link>
                <Link to="/profile" className="nav-link">👤 Profile</Link>
              </div>
            </div>
            
            <div className="nav-user">
              <div className="user-info">
                <span className="user-name">👋 {currentUser.name}</span>
              </div>
              <button onClick={handleLogout} className="logout-btn">
                🚪 Logout
              </button>
            </div>

            <button 
              className="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="mobile-menu">
              <div className="mobile-nav-links">
                <Link to="/" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                  🏠 Dashboard
                </Link>
                <Link to="/hotels" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                  🏨 Hotels
                </Link>
                <Link to="/transport" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                  ✈️ Transport
                </Link>
                <Link to="/destinations" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                  🗺️ Destinations
                </Link>
                <Link to="/itinerary" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                  📋 Itinerary
                </Link>
                <Link to="/map" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                  🌍 Map
                </Link>
                <Link to="/profile" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                  👤 Profile
                </Link>
              </div>
              <div className="mobile-user-section">
                <div className="mobile-user-name">👋 {currentUser.name}</div>
                <button onClick={handleLogout} className="mobile-logout-btn">
                  🚪 Logout
                </button>
              </div>
            </div>
          )}
        </nav>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/transport" element={<Transport />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/itinerary" element={<PlanItinerary />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
