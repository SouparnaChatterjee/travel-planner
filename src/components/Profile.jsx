import React, { useState } from 'react';

const Profile = () => {
  const [user] = useState({
    name: 'John Traveler',
    email: 'john@example.com',
    totalTrips: 12,
    countriesVisited: 8,
    totalSpent: 2850,
    moneySaved: 475,
    milesFlown: 18420,
    favoriteDestination: 'Paris, France'
  });

  const [activeTab, setActiveTab] = useState('overview');

  const [travelStats] = useState({
    yearlyTrips: [
      { year: 2024, trips: 5, spending: 1200 },
      { year: 2023, trips: 4, spending: 980 },
      { year: 2022, trips: 3, spending: 670 }
    ],
    monthlyActivity: [
      { month: 'Jan', trips: 1 }, { month: 'Feb', trips: 0 }, { month: 'Mar', trips: 2 },
      { month: 'Apr', trips: 1 }, { month: 'May', trips: 0 }, { month: 'Jun', trips: 1 },
      { month: 'Jul', trips: 2 }, { month: 'Aug', trips: 1 }, { month: 'Sep', trips: 1 },
      { month: 'Oct', trips: 0 }, { month: 'Nov', trips: 1 }, { month: 'Dec', trips: 2 }
    ],
    topDestinations: [
      { country: 'France', visits: 3, flag: '🇫🇷' },
      { country: 'Japan', visits: 2, flag: '🇯🇵' },
      { country: 'Italy', visits: 2, flag: '🇮🇹' },
      { country: 'USA', visits: 2, flag: '🇺🇸' },
      { country: 'Spain', visits: 1, flag: '🇪🇸' }
    ],
    achievements: [
      { name: 'First Trip', icon: '🎯', completed: true, description: 'Completed your first journey' },
      { name: 'Explorer', icon: '🌍', completed: true, description: 'Visited 5 different countries' },
      { name: 'Budget Master', icon: '💰', completed: true, description: 'Saved over  on bookings' },
      { name: 'Frequent Flyer', icon: '✈️', completed: false, description: 'Fly 25,000 miles (18,420/25,000)' },
      { name: 'Culture Enthusiast', icon: '🏛️', completed: true, description: 'Visit 3 museums in different countries' },
      { name: 'Globetrotter', icon: '🌐', completed: false, description: 'Visit 10 countries (8/10)' }
    ]
  });

  const getTabButtonStyle = (tabName) => ({
    padding: '12px 24px',
    border: 'none',
    borderRadius: '25px',
    background: activeTab === tabName ? '#e3f2fd' : '#2196f3',
    color: activeTab === tabName ? '#0d47a1' : 'white',
    cursor: 'pointer',
    fontWeight: '600',
    marginRight: '10px',
    transition: 'all 0.3s ease',
    boxShadow: activeTab === tabName 
      ? '0 4px 15px rgba(33, 150, 243, 0.2)' 
      : '0 4px 15px rgba(33, 150, 243, 0.3)'
  });

  const cardStyle = {
    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(240, 248, 255, 0.9) 100%)',
    padding: '20px',
    borderRadius: '15px',
    border: '1px solid rgba(33, 150, 243, 0.1)',
    boxShadow: '0 8px 30px rgba(13, 71, 161, 0.08)',
    transition: 'all 0.3s ease',
    marginBottom: '20px'
  };

  const statCardStyle = {
    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(240, 248, 255, 0.9) 100%)',
    padding: '20px',
    borderRadius: '15px',
    textAlign: 'center',
    border: '1px solid rgba(33, 150, 243, 0.1)',
    boxShadow: '0 8px 30px rgba(13, 71, 161, 0.08)',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Profile Header */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(240, 248, 255, 0.9) 100%)',
        borderRadius: '20px', 
        padding: '30px', 
        boxShadow: '0 8px 30px rgba(13, 71, 161, 0.08)',
        marginBottom: '20px',
        border: '1px solid rgba(33, 150, 243, 0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
          <div style={{ 
            width: '100px', 
            height: '100px', 
            borderRadius: '50%', 
            background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem',
            color: 'white',
            boxShadow: '0 8px 20px rgba(33, 150, 243, 0.3)'
          }}>
            👤
          </div>
          <div>
            <h1 style={{ margin: '0 0 10px 0', color: '#0d47a1' }}>{user.name}</h1>
            <p style={{ color: '#1976d2', margin: '0 0 5px 0', fontSize: '1.1rem' }}>{user.email}</p>
            <p style={{ color: '#666', margin: '0', fontSize: '0.95rem' }}>✈️ {user.totalTrips} trips • 🌍 {user.countriesVisited} countries • 💰  spent</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{ marginBottom: '30px' }}>
        <button 
          style={getTabButtonStyle('overview')}
          onClick={() => setActiveTab('overview')}
          onMouseOver={(e) => {
            if (activeTab !== 'overview') {
              e.target.style.background = '#42a5f5';
              e.target.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseOut={(e) => {
            if (activeTab !== 'overview') {
              e.target.style.background = '#2196f3';
              e.target.style.transform = 'translateY(0)';
            }
          }}
        >
          📊 Overview
        </button>
        <button 
          style={getTabButtonStyle('stats')}
          onClick={() => setActiveTab('stats')}
          onMouseOver={(e) => {
            if (activeTab !== 'stats') {
              e.target.style.background = '#42a5f5';
              e.target.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseOut={(e) => {
            if (activeTab !== 'stats') {
              e.target.style.background = '#2196f3';
              e.target.style.transform = 'translateY(0)';
            }
          }}
        >
          📈 Statistics
        </button>
        <button 
          style={getTabButtonStyle('achievements')}
          onClick={() => setActiveTab('achievements')}
          onMouseOver={(e) => {
            if (activeTab !== 'achievements') {
              e.target.style.background = '#42a5f5';
              e.target.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseOut={(e) => {
            if (activeTab !== 'achievements') {
              e.target.style.background = '#2196f3';
              e.target.style.transform = 'translateY(0)';
            }
          }}
        >
          🏆 Achievements
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div style={statCardStyle}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🌍</div>
              <h3 style={{ color: '#0d47a1', margin: '0 0 5px 0' }}>{user.totalTrips}</h3>
              <p style={{ color: '#666', margin: 0 }}>Total Trips</p>
            </div>
            <div style={statCardStyle}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🏁</div>
              <h3 style={{ color: '#0d47a1', margin: '0 0 5px 0' }}>{user.countriesVisited}</h3>
              <p style={{ color: '#666', margin: 0 }}>Countries Visited</p>
            </div>
            <div style={statCardStyle}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>✈️</div>
              <h3 style={{ color: '#0d47a1', margin: '0 0 5px 0' }}>{user.milesFlown.toLocaleString()}</h3>
              <p style={{ color: '#666', margin: 0 }}>Miles Flown</p>
            </div>
            <div style={statCardStyle}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>💰</div>
              <h3 style={{ color: '#0d47a1', margin: '0 0 5px 0' }}></h3>
              <p style={{ color: '#666', margin: 0 }}>Money Saved</p>
            </div>
          </div>

          <div style={cardStyle}>
            <h3 style={{ color: '#0d47a1', marginBottom: '20px' }}>🌟 Quick Facts</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
              <div>
                <p style={{ margin: '0 0 5px 0', color: '#666' }}>💖 Favorite Destination</p>
                <p style={{ margin: 0, color: '#0d47a1', fontWeight: 'bold' }}>{user.favoriteDestination}</p>
              </div>
              <div>
                <p style={{ margin: '0 0 5px 0', color: '#666' }}>📈 Average Trip Cost</p>
                <p style={{ margin: 0, color: '#0d47a1', fontWeight: 'bold' }}></p>
              </div>
              <div>
                <p style={{ margin: '0 0 5px 0', color: '#666' }}>🎯 Next Milestone</p>
                <p style={{ margin: 0, color: '#0d47a1', fontWeight: 'bold' }}>Visit 10 Countries</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'stats' && (
        <div>
          <div style={cardStyle}>
            <h3 style={{ color: '#0d47a1', marginBottom: '20px' }}>📈 Travel Statistics</h3>
            
            <div style={{ marginBottom: '30px' }}>
              <h4 style={{ color: '#1976d2', marginBottom: '15px' }}>🗓️ Yearly Activity</h4>
              {travelStats.yearlyTrips.map(year => (
                <div key={year.year} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(33, 150, 243, 0.1)'
                }}>
                  <span style={{ fontWeight: 'bold', color: '#0d47a1' }}>{year.year}</span>
                  <div style={{ display: 'flex', gap: '20px' }}>
                    <span style={{ color: '#666' }}>{year.trips} trips</span>
                    <span style={{ color: '#2e7d32', fontWeight: 'bold' }}></span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: '30px' }}>
              <h4 style={{ color: '#1976d2', marginBottom: '15px' }}>🌍 Top Destinations</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                {travelStats.topDestinations.map(dest => (
                  <div key={dest.country} style={{
                    background: 'rgba(33, 150, 243, 0.05)',
                    padding: '15px',
                    borderRadius: '10px',
                    textAlign: 'center',
                    border: '1px solid rgba(33, 150, 243, 0.1)'
                  }}>
                    <div style={{ fontSize: '2rem', marginBottom: '5px' }}>{dest.flag}</div>
                    <div style={{ fontWeight: 'bold', color: '#0d47a1' }}>{dest.country}</div>
                    <div style={{ color: '#666', fontSize: '0.9rem' }}>{dest.visits} visit{dest.visits > 1 ? 's' : ''}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ color: '#1976d2', marginBottom: '15px' }}>📅 Monthly Activity (2024)</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '5px' }}>
                {travelStats.monthlyActivity.map(month => (
                  <div key={month.month} style={{
                    textAlign: 'center',
                    padding: '10px 5px',
                    background: month.trips > 0 ? 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)' : '#f5f5f5',
                    color: month.trips > 0 ? 'white' : '#666',
                    borderRadius: '5px',
                    fontSize: '0.8rem'
                  }}>
                    <div style={{ fontWeight: 'bold' }}>{month.month}</div>
                    <div>{month.trips}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'achievements' && (
        <div>
          <div style={cardStyle}>
            <h3 style={{ color: '#0d47a1', marginBottom: '20px' }}>🏆 Travel Achievements</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              {travelStats.achievements.map(achievement => (
                <div key={achievement.name} style={{
                  background: achievement.completed 
                    ? 'linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)'
                    : 'linear-gradient(135deg, #f5f5f5 0%, #eeeeee 100%)',
                  padding: '20px',
                  borderRadius: '15px',
                  border: achievement.completed 
                    ? '2px solid #4caf50'
                    : '2px solid #e0e0e0',
                  textAlign: 'center',
                  opacity: achievement.completed ? 1 : 0.7
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '10px' }}>
                    {achievement.completed ? achievement.icon : '🔒'}
                  </div>
                  <h4 style={{ 
                    color: achievement.completed ? '#2e7d32' : '#666',
                    margin: '0 0 10px 0'
                  }}>
                    {achievement.name}
                  </h4>
                  <p style={{ 
                    color: '#666', 
                    margin: 0,
                    fontSize: '0.9rem'
                  }}>
                    {achievement.description}
                  </p>
                  {achievement.completed && (
                    <div style={{
                      background: '#4caf50',
                      color: 'white',
                      padding: '5px 10px',
                      borderRadius: '15px',
                      fontSize: '0.8rem',
                      marginTop: '10px',
                      display: 'inline-block'
                    }}>
                      ✅ Completed
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
