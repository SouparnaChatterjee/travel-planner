import React, { useState } from 'react';

const Transport = () => {
  const [transportType, setTransportType] = useState('flights');
  const [options] = useState({
    flights: [
      { id: 1, airline: 'Delta Airlines', route: 'NYC → LA', price: '', duration: '5h 30m' },
      { id: 2, airline: 'American Airlines', route: 'NYC → Miami', price: '', duration: '3h 15m' }
    ],
    rentals: [
      { id: 1, company: 'Hertz', car: 'Economy Car', price: '/day', location: 'NYC Airport' },
      { id: 2, company: 'Avis', car: 'SUV', price: '/day', location: 'Downtown' }
    ]
  });

  const buttonStyle = (isActive) => ({
    padding: '12px 24px',
    margin: '0 8px 20px 0',
    border: '2px solid #2196f3',
    background: isActive ? '#e3f2fd' : '#2196f3',
    color: isActive ? '#0d47a1' : 'white',
    borderRadius: '25px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    boxShadow: isActive ? '0 4px 15px rgba(33, 150, 243, 0.2)' : '0 4px 15px rgba(33, 150, 243, 0.3)'
  });

  const cardStyle = {
    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(240, 248, 255, 0.9) 100%)',
    padding: '20px',
    borderRadius: '15px',
    marginBottom: '15px',
    border: '1px solid rgba(33, 150, 243, 0.1)',
    boxShadow: '0 8px 30px rgba(13, 71, 161, 0.08)',
    transition: 'all 0.3s ease'
  };

  const bookButtonStyle = {
    background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: '600',
    width: '100%',
    marginTop: '10px',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(33, 150, 243, 0.3)'
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ color: '#0d47a1', marginBottom: '10px' }}>🚗✈️ Book Transport</h1>
      <p style={{ color: '#1976d2', marginBottom: '30px' }}>Find flights and rentals</p>
      
      <div style={{ marginBottom: '30px' }}>
        <button 
          style={buttonStyle(transportType === 'flights')}
          onClick={() => setTransportType('flights')}
          onMouseOver={(e) => {
            if (transportType !== 'flights') {
              e.target.style.background = '#42a5f5';
              e.target.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseOut={(e) => {
            if (transportType !== 'flights') {
              e.target.style.background = '#2196f3';
              e.target.style.transform = 'translateY(0)';
            }
          }}
        >
          ✈️ Flights
        </button>
        <button 
          style={buttonStyle(transportType === 'rentals')}
          onClick={() => setTransportType('rentals')}
          onMouseOver={(e) => {
            if (transportType !== 'rentals') {
              e.target.style.background = '#42a5f5';
              e.target.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseOut={(e) => {
            if (transportType !== 'rentals') {
              e.target.style.background = '#2196f3';
              e.target.style.transform = 'translateY(0)';
            }
          }}
        >
          🚗 Car Rentals
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {options[transportType].map(option => (
          <div 
            key={option.id} 
            style={cardStyle}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(13, 71, 161, 0.15)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(13, 71, 161, 0.08)';
            }}
          >
            <h3 style={{ color: '#0d47a1', margin: '0 0 10px 0' }}>
              {option.airline || option.company}
            </h3>
            <p style={{ color: '#1976d2', margin: '5px 0' }}>
              {option.route || option.car}
            </p>
            <p style={{ color: '#424242', margin: '5px 0' }}>
              {option.duration || option.location}
            </p>
            <p style={{ color: '#2e7d32', fontWeight: 'bold', fontSize: '1.2rem', margin: '10px 0' }}>
              {option.price}
            </p>
            <button 
              style={bookButtonStyle}
              onMouseOver={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #42a5f5 0%, #2196f3 100%)';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px rgba(33, 150, 243, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(33, 150, 243, 0.3)';
              }}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Transport;
