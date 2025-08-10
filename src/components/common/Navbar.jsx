import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Home, 
  Map, 
  Calendar, 
  DollarSign, 
  User, 
  Settings,
  LogOut,
  Menu,
  X,
  Globe
} from 'lucide-react';
import './Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  };

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/itinerary', label: 'Itinerary', icon: Calendar },
    { path: '/map', label: 'Map View', icon: Map },
    { path: '/budget', label: 'Budget', icon: DollarSign },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <Globe size={28} />
          <span>TravelPlanner</span>
        </Link>

        <div className={
avbar-menu ${isOpen ? 'active' : ''}}>
          <div className="navbar-nav">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={
av-item ${isActive(path) ? 'active' : ''}}
                onClick={() => setIsOpen(false)}
              >
                <Icon size={20} />
                <span>{label}</span>
              </Link>
            ))}
          </div>

          <div className="navbar-actions">
            <div className="user-info">
              <div className="user-avatar">
                {currentUser?.photoURL ? (
                  <img src={currentUser.photoURL} alt="Profile" />
                ) : (
                  <User size={20} />
                )}
              </div>
              <div className="user-details">
                <span className="user-name">
                  {currentUser?.displayName || 'User'}
                </span>
                <span className="user-email">{currentUser?.email}</span>
              </div>
            </div>

            <div className="action-buttons">
              <Link to="/settings" className="action-btn">
                <Settings size={18} />
              </Link>
              <button onClick={handleLogout} className="action-btn logout">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>

        <button 
          className="navbar-toggle"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
