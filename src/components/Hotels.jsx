import React, { useState } from 'react';

const Hotels = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [hotels] = useState([
    { id: 1, name: 'Grand Plaza Hotel', location: 'New York', price: '', rating: 4.5, image: '🏨' },
    { id: 2, name: 'Ocean View Resort', location: 'Miami', price: '', rating: 4.2, image: '🏖️' },
    { id: 3, name: 'Mountain Lodge', location: 'Colorado', price: '', rating: 4.7, image: '🏔️' }
  ]);

  const cardStyle = {
    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(240, 248, 255, 0.9) 100%)',
    borderRadius: '15px',
    overflow: 'hidden',
    border: '1px solid rgba(33, 150, 243, 0.1)',
    boxShadow: '0 8px 30px rgba(13, 71, 161, 0.08)',
    transition: 'all 0.3s ease'
  };

  const bookButtonStyle = {
    background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '25px',
    cursor: 'pointer',
    fontWeight: '600',
    width: '100%',
    marginTop: '15px',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(33, 150, 243, 0.3)'
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ color: '#0d47a1', marginBottom: '10px' }}>🏨 Find Hotels</h1>
      <p style={{ color: '#1976d2', marginBottom: '30px' }}>Search for accommodations</p>
      
      <div style={{ marginBottom: '30px' }}>
        <input
          type="text"
          placeholder="Search hotels by location..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            padding: '15px 20px',
            border: '2px solid rgba(33, 150, 243, 0.2)',
            borderRadius: '25px',
            fontSize: '16px',
            background: 'rgba(255, 255, 255, 0.9)',
            color: '#0d47a1',
            transition: 'all 0.3s ease'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#2196f3';
            e.target.style.boxShadow = '0 0 20px rgba(33, 150, 243, 0.2)';
            e.target.style.background = 'white';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(33, 150, 243, 0.2)';
            e.target.style.boxShadow = 'none';
            e.target.style.background = 'rgba(255, 255, 255, 0.9)';
          }}
        />
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '25px' }}>
        {hotels.map(hotel => (
          <div 
            key={hotel.id} 
            style={cardStyle}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(13, 71, 161, 0.15)';
              e.currentTarget.style.borderColor = 'rgba(33, 150, 243, 0.3)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(13, 71, 161, 0.08)';
              e.currentTarget.style.borderColor = 'rgba(33, 150, 243, 0.1)';
            }}
          >
            <div style={{ 
              height: '200px', 
              background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '4rem'
            }}>
              {hotel.image}
            </div>
            <div style={{ padding: '20px' }}>
              <h3 style={{ color: '#0d47a1', margin: '0 0 8px 0', fontSize: '1.3rem' }}>
                {hotel.name}
              </h3>
              <p style={{ color: '#1976d2', margin: '0 0 8px 0' }}>📍 {hotel.location}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '15px 0' }}>
                <span style={{ color: '#ff9800', fontWeight: 'bold' }}>
                  ⭐ {hotel.rating}
                </span>
                <span style={{ color: '#2e7d32', fontWeight: 'bold', fontSize: '1.4rem' }}>
                  {hotel.price}/night
                </span>
              </div>
              <button 
                style={bookButtonStyle}
                onMouseOver={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)';
                  e.target.style.color = '#0d47a1';
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(33, 150, 243, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)';
                  e.target.style.color = 'white';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(33, 150, 243, 0.3)';
                }}
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hotels;
