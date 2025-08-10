import React, { useState } from 'react';

const Destinations = () => {
  const [destinations] = useState([
    { id: 1, name: 'Paris, France', description: 'City of Light and Love', category: 'City', image: '🗼' },
    { id: 2, name: 'Bali, Indonesia', description: 'Tropical Paradise', category: 'Beach', image: '🏝️' },
    { id: 3, name: 'Swiss Alps', description: 'Mountain Adventure', category: 'Mountain', image: '🏔️' },
    { id: 4, name: 'Tokyo, Japan', description: 'Modern Culture Hub', category: 'City', image: '🏯' },
    { id: 5, name: 'Maldives', description: 'Crystal Clear Waters', category: 'Beach', image: '🏖️' },
    { id: 6, name: 'Himalayas, Nepal', description: 'Roof of the World', category: 'Mountain', image: '⛰️' },
    { id: 7, name: 'New York, USA', description: 'The Big Apple', category: 'City', image: '🗽' },
    { id: 8, name: 'Santorini, Greece', description: 'Blue Domed Paradise', category: 'Beach', image: '🌊' }
  ]);

  const [filter, setFilter] = useState('All');
  const categories = ['All', 'City', 'Beach', 'Mountain'];

  const filteredDestinations = filter === 'All' 
    ? destinations 
    : destinations.filter(dest => dest.category === filter);

  const getButtonStyle = (category) => ({
    padding: '12px 24px',
    margin: '0 8px 20px 0',
    border: '2px solid #2196f3',
    background: filter === category ? '#e3f2fd' : '#2196f3',
    color: filter === category ? '#0d47a1' : 'white',
    borderRadius: '25px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    boxShadow: filter === category 
      ? '0 4px 15px rgba(33, 150, 243, 0.2)' 
      : '0 4px 15px rgba(33, 150, 243, 0.3)',
    fontSize: '14px'
  });

  const cardStyle = {
    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(240, 248, 255, 0.9) 100%)',
    borderRadius: '15px',
    padding: '25px',
    textAlign: 'center',
    border: '1px solid rgba(33, 150, 243, 0.1)',
    boxShadow: '0 8px 30px rgba(13, 71, 161, 0.08)',
    transition: 'all 0.3s ease',
    position: 'relative',
    overflow: 'hidden'
  };

  const exploreButtonStyle = {
    background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '25px',
    cursor: 'pointer',
    fontWeight: '600',
    marginTop: '15px',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(33, 150, 243, 0.3)',
    width: '100%'
  };

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'City': return '🏙️';
      case 'Beach': return '🏖️';
      case 'Mountain': return '🏔️';
      default: return '🌍';
    }
  };

  const getCategoryColor = (category) => {
    switch(category) {
      case 'City': return '#1976d2';
      case 'Beach': return '#0288d1';
      case 'Mountain': return '#0277bd';
      default: return '#2196f3';
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ color: '#0d47a1', marginBottom: '10px' }}>🗺️ Explore Destinations</h1>
      <p style={{ color: '#1976d2', marginBottom: '30px' }}>Discover new places around the world</p>
      
      <div style={{ marginBottom: '40px' }}>
        {categories.map(category => (
          <button 
            key={category}
            style={getButtonStyle(category)}
            onClick={() => setFilter(category)}
            onMouseOver={(e) => {
              if (filter !== category) {
                e.target.style.background = '#42a5f5';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(33, 150, 243, 0.4)';
              }
            }}
            onMouseOut={(e) => {
              if (filter !== category) {
                e.target.style.background = '#2196f3';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(33, 150, 243, 0.3)';
              }
            }}
          >
            {getCategoryIcon(category)} {category}
          </button>
        ))}
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '25px',
        marginBottom: '20px'
      }}>
        <div style={{
          gridColumn: '1 / -1',
          textAlign: 'center',
          padding: '20px',
          background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.1) 0%, rgba(13, 71, 161, 0.05) 100%)',
          borderRadius: '15px',
          border: '1px solid rgba(33, 150, 243, 0.1)'
        }}>
          <h3 style={{ color: '#0d47a1', margin: '0 0 10px 0' }}>
            {filter === 'All' ? '🌍 All Destinations' : getCategoryIcon(filter) + ' ' + filter + ' Destinations'}
          </h3>
          <p style={{ color: '#1976d2', margin: 0, fontSize: '1.1rem' }}>
            Showing {filteredDestinations.length} amazing {filter === 'All' ? 'destinations' : filter.toLowerCase()} destination{filteredDestinations.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px' }}>
        {filteredDestinations.map(dest => (
          <div 
            key={dest.id} 
            style={{
              ...cardStyle,
              borderLeft: '4px solid ' + getCategoryColor(dest.category)
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(13, 71, 161, 0.15)';
              e.currentTarget.style.borderColor = 'rgba(33, 150, 243, 0.3)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(13, 71, 161, 0.08)';
              e.currentTarget.style.borderColor = 'rgba(33, 150, 243, 0.1)';
            }}
          >
            <div style={{ 
              fontSize: '4rem', 
              marginBottom: '15px',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
            }}>
              {dest.image}
            </div>
            
            <h3 style={{ 
              color: '#0d47a1', 
              margin: '0 0 10px 0',
              fontSize: '1.3rem'
            }}>
              {dest.name}
            </h3>
            
            <p style={{ 
              color: '#666', 
              margin: '0 0 15px 0',
              lineHeight: '1.5'
            }}>
              {dest.description}
            </p>
            
            <div style={{
              display: 'inline-block',
              background: getCategoryColor(dest.category),
              color: 'white',
              padding: '6px 16px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              fontWeight: '600',
              marginBottom: '15px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              {getCategoryIcon(dest.category)} {dest.category}
            </div>
            
            <button 
              style={exploreButtonStyle}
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
              Explore {dest.category}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Destinations;
