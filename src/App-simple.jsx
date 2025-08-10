import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Simple test component
const Dashboard = () => {
  return (
    <div>
      <h1>Dashboard Works!</h1>
      <p>This is a test to see if React is working.</p>
    </div>
  );
};

const Navbar = ({ onMenuClick, onLogout }) => {
  return (
    <nav style={{
      background: '#2c5aa0',
      color: 'white',
      padding: '1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button 
          onClick={onMenuClick}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '1.2rem',
            marginRight: '1rem',
            cursor: 'pointer'
          }}
        >
          ☰
        </button>
        <h1 style={{ margin: 0 }}>TravelPlanner</h1>
      </div>
      <button 
        onClick={onLogout}
        style={{
          background: '#1a4480',
          color: 'white',
          border: 'none',
          padding: '0.5rem 1rem',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Logout
      </button>
    </nav>
  );
};

const Sidebar = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '250px',
      height: '100vh',
      background: 'white',
      boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
      zIndex: 999,
      paddingTop: '80px'
    }}>
      <div style={{ padding: '1rem' }}>
        <p>Sidebar content</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="app">
        <Navbar
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
          onLogout={() => setIsAuthenticated(false)}
        />

        <div className="app-body">
          <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
