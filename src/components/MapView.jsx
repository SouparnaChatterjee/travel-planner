import React, { useState } from 'react';

const MapView = () => {
  const destinations = [
    { 
      id: 1, 
      name: 'Paris', 
      country: 'France', 
      image: '🗼', 
      description: 'City of Light',
      lat: 48.8566,
      lng: 2.3522
    },
    { 
      id: 2, 
      name: 'Tokyo', 
      country: 'Japan', 
      image: '🏯', 
      description: 'Modern metropolis',
      lat: 35.6762,
      lng: 139.6503
    },
    { 
      id: 3, 
      name: 'New York', 
      country: 'USA', 
      image: '🗽', 
      description: 'The Big Apple',
      lat: 40.7128,
      lng: -74.0060
    }
  ];

  const [selectedDestination, setSelectedDestination] = useState(null);

  const openMap = (dest) => {
    const url = 'https://www.openstreetmap.org/?mlat=' + dest.lat + '&mlon=' + dest.lng + '#map=12/' + dest.lat + '/' + dest.lng;
    window.open(url, '_blank');
  };

  return (
    <div style={{ padding: '20px', minHeight: '100vh', background: '#f8fafc' }}>
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h1>🗺️ Explore Destinations</h1>
        <p>Discover amazing places around the world with interactive maps</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '20px',
        marginTop: '30px' 
      }}>
        {destinations.map(dest => (
          <div key={dest.id} style={{ 
            background: 'white', 
            padding: '20px', 
            borderRadius: '10px', 
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            textAlign: 'center',
            transition: 'transform 0.2s',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0px)'}
          >
            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>{dest.image}</div>
            <h3 style={{ margin: '10px 0', color: '#1f2937' }}>{dest.name}</h3>
            <p style={{ color: '#6b7280', fontWeight: '500' }}>{dest.country}</p>
            <p style={{ color: '#9ca3af', margin: '10px 0' }}>{dest.description}</p>
            <p style={{ color: '#9ca3af', fontSize: '0.9em', marginBottom: '15px' }}>
              📍 {dest.lat.toFixed(2)}, {dest.lng.toFixed(2)}
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button 
                onClick={() => setSelectedDestination(dest)}
                style={{ 
                  background: '#3b82f6', 
                  color: 'white', 
                  border: 'none', 
                  padding: '10px 16px', 
                  borderRadius: '6px', 
                  cursor: 'pointer',
                  fontWeight: '500',
                  fontSize: '0.9em'
                }}
              >
                🗺️ View Map
              </button>
              <button 
                onClick={() => openMap(dest)}
                style={{ 
                  background: '#10b981', 
                  color: 'white', 
                  border: 'none', 
                  padding: '10px 16px', 
                  borderRadius: '6px', 
                  cursor: 'pointer',
                  fontWeight: '500',
                  fontSize: '0.9em'
                }}
              >
                🌍 Open in Map
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {selectedDestination && (
        <div style={{ 
          marginTop: '40px', 
          background: 'white', 
          padding: '20px', 
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)' 
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 style={{ margin: 0, color: '#1f2937' }}>
              🗺️ Map: {selectedDestination.image} {selectedDestination.name}, {selectedDestination.country}
            </h3>
            <button 
              onClick={() => setSelectedDestination(null)}
              style={{
                background: '#ef4444',
                color: 'white',
                border: 'none',
                padding: '5px 10px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.8em'
              }}
            >
              ✕ Close
            </button>
          </div>
          
          <iframe
            width="100%"
            height="400"
            frameBorder="0"
            scrolling="no"
            marginHeight="0"
            marginWidth="0"
            src={'https://www.openstreetmap.org/export/embed.html?bbox=' + (selectedDestination.lng-0.01) + ',' + (selectedDestination.lat-0.01) + ',' + (selectedDestination.lng+0.01) + ',' + (selectedDestination.lat+0.01) + '&layer=mapnik&marker=' + selectedDestination.lat + ',' + selectedDestination.lng}
            style={{ border: '1px solid #ccc', borderRadius: '8px' }}
          ></iframe>
          
          <div style={{ marginTop: '15px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => openMap(selectedDestination)}
              style={{
                background: '#10b981',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.9em'
              }}
            >
              🌍 Open Full Map
            </button>
            <button 
              onClick={() => {
                const googleUrl = 'https://www.google.com/maps/search/?api=1&query=' + selectedDestination.lat + ',' + selectedDestination.lng;
                window.open(googleUrl, '_blank');
              }}
              style={{
                background: '#f59e0b',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.9em'
              }}
            >
              📍 Google Maps
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;
