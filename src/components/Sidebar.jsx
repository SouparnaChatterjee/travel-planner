import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  DollarSign, 
  MapPin, 
  User, 
  X 
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose, currentUser }) => {
  const location = useLocation();

  const menuItems = [
    { 
      path: '/dashboard', 
      icon: LayoutDashboard, 
      label: 'Dashboard',
      description: 'Overview & stats'
    },
    { 
      path: '/itinerary', 
      icon: Calendar, 
      label: 'Itinerary Builder',
      description: 'Plan your trips'
    },
    { 
      path: '/budget', 
      icon: DollarSign, 
      label: 'Budget Tracker',
      description: 'Track expenses'
    },
    { 
      path: '/map', 
      icon: MapPin, 
      label: 'Map View',
      description: 'Explore locations'
    },
    { 
      path: '/profile', 
      icon: User, 
      label: 'Profile',
      description: 'Account settings'
    }
  ];

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 998,
            backdropFilter: 'blur(2px)'
          }}
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: isOpen ? 0 : '-320px',
        width: '320px',
        height: '100vh',
        background: 'linear-gradient(180deg, #2c5aa0 0%, #1a4480 100%)',
        boxShadow: '4px 0 20px rgba(0,0,0,0.15)',
        transition: 'left 0.3s ease',
        zIndex: 999,
        display: 'flex',
        flexDirection: 'column',
        color: 'white'
      }}>
        {/* Header */}
        <div style={{
          padding: '2rem 1.5rem 1.5rem',
          borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <span style={{ fontSize: '1.5rem' }}>✈️</span>
              <h2 style={{
                margin: 0,
                fontSize: '1.3rem',
                fontWeight: '700'
              }}>
                TravelPlanner
              </h2>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: 'white',
                padding: '0.5rem',
                borderRadius: '6px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.1)';
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* User Info */}
          {currentUser && (
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '1rem',
              borderRadius: '12px',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: 'rgba(255,255,255,0.2)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem'
                }}>
                  <User size={20} />
                </div>
                <div>
                  <h4 style={{
                    margin: '0 0 0.25rem 0',
                    fontSize: '1rem',
                    fontWeight: '600'
                  }}>
                    {currentUser.name || 'User'}
                  </h4>
                  <p style={{
                    margin: 0,
                    fontSize: '0.8rem',
                    opacity: 0.8
                  }}>
                    {currentUser.email}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav style={{
          flex: 1,
          padding: '1.5rem 0',
          overflowY: 'auto'
        }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1rem 1.5rem',
                  textDecoration: 'none',
                  color: 'white',
                  transition: 'all 0.2s ease',
                  background: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
                  borderLeft: isActive ? '4px solid white' : '4px solid transparent',
                  marginBottom: '0.25rem'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.target.style.background = 'rgba(255,255,255,0.1)';
                    e.target.style.transform = 'translateX(5px)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateX(0)';
                  }
                }}
              >
                <div style={{
                  padding: '0.5rem',
                  background: isActive ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Icon size={18} />
                </div>
                <div>
                  <div style={{
                    fontWeight: isActive ? '600' : '500',
                    fontSize: '0.95rem',
                    marginBottom: '0.125rem'
                  }}>
                    {item.label}
                  </div>
                  <div style={{
                    fontSize: '0.75rem',
                    opacity: 0.8
                  }}>
                    {item.description}
                  </div>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{
          padding: '1.5rem',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          background: 'rgba(0,0,0,0.1)'
        }}>
          <p style={{
            margin: 0,
            fontSize: '0.8rem',
            opacity: 0.7,
            textAlign: 'center'
          }}>
            © 2024 TravelPlanner
          </p>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
