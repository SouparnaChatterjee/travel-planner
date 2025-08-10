import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalTrips: 0,
    upcomingTrips: 0,
    totalSpent: 0,
    savedAmount: 0
  });

  const [recentActivities, setRecentActivities] = useState([]);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedItinerary, setSelectedItinerary] = useState(null);
  const [sharedItineraries, setSharedItineraries] = useState([]);

  const [quickActions] = useState([
    { id: 1, title: 'Find Hotels', description: 'Search for accommodations', icon: '🏨', link: '/hotels' },
    { id: 2, title: 'Book Transport', description: 'Find flights and rentals', icon: '✈️', link: '/transport' },
    { id: 3, title: 'Explore Destinations', description: 'Discover new places', icon: '🗺️', link: '/destinations' },
    { id: 4, title: 'Plan Itinerary', description: 'Organize your schedule', icon: '📋', link: '/itinerary' },
    { id: 5, title: 'Share Trip', description: 'Collaborate with friends', icon: '🤝', action: 'share' }
  ]);

  const [recentItineraries] = useState([
    {
      id: 1,
      destination: 'Paris, France',
      startDate: '2024-05-15',
      endDate: '2024-05-22',
      activities: [
        { name: 'Visit Eiffel Tower', time: '10:00 AM' },
        { name: 'Louvre Museum', time: '2:00 PM' },
        { name: 'Seine River Cruise', time: '7:00 PM' }
      ]
    },
    {
      id: 2,
      destination: 'Tokyo, Japan',
      startDate: '2024-06-10',
      endDate: '2024-06-17',
      activities: [
        { name: 'Visit Tokyo Tower', time: '9:00 AM' },
        { name: 'Explore Shibuya', time: '1:00 PM' },
        { name: 'Traditional Dinner', time: '7:00 PM' }
      ]
    }
  ]);

  useEffect(() => {
    const savedStats = JSON.parse(localStorage.getItem('travelStats')) || {
      totalTrips: 5,
      upcomingTrips: 2,
      totalSpent: 2500,
      savedAmount: 750
    };
    setStats(savedStats);

    const activities = JSON.parse(localStorage.getItem('recentActivities')) || [
      { id: 1, action: 'Booked hotel in Paris', time: '2 hours ago', type: 'booking' },
      { id: 2, action: 'Added Rome to wishlist', time: '1 day ago', type: 'wishlist' },
      { id: 3, action: 'Completed trip to Tokyo', time: '3 days ago', type: 'trip' },
      { id: 4, action: 'Shared Paris itinerary with 3 friends', time: '5 hours ago', type: 'share' },
      { id: 5, action: 'Received suggestions for Tokyo trip', time: '1 day ago', type: 'collaboration' }
    ];
    setRecentActivities(activities);

    const shared = JSON.parse(localStorage.getItem('sharedItineraries')) || [];
    setSharedItineraries(shared);
  }, []);

  const handleQuickAction = (action) => {
    if (action.action === 'share') {
      if (recentItineraries.length > 0) {
        setSelectedItinerary(recentItineraries[0]);
        setShowShareModal(true);
      }
    }
  };

  const handleShareItinerary = (itinerary) => {
    setSelectedItinerary(itinerary);
    setShowShareModal(true);
  };

  const handleSaveSharing = (sharingData) => {
    const updatedShared = [...sharedItineraries, {
      itineraryId: selectedItinerary.id,
      destination: selectedItinerary.destination,
      ...sharingData,
      sharedAt: new Date().toISOString()
    }];
    
    setSharedItineraries(updatedShared);
    localStorage.setItem('sharedItineraries', JSON.stringify(updatedShared));
    
    const newActivity = {
      id: Date.now(),
      action: 'Shared ' + selectedItinerary.destination + ' itinerary',
      time: 'Just now',
      type: 'share'
    };
    
    const updatedActivities = [newActivity, ...recentActivities];
    setRecentActivities(updatedActivities);
    localStorage.setItem('recentActivities', JSON.stringify(updatedActivities));
    
    const updatedStats = { ...stats };
    setStats(updatedStats);
    localStorage.setItem('travelStats', JSON.stringify(updatedStats));
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome back, Traveler!</h1>
        <p>Ready for your next adventure?</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🌍</div>
          <div className="stat-info">
            <h3>{stats.totalTrips}</h3>
            <p>Total Trips</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-info">
            <h3>{stats.upcomingTrips}</h3>
            <p>Upcoming Trips</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3></h3>
            <p>Total Spent</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💎</div>
          <div className="stat-info">
            <h3></h3>
            <p>Money Saved</p>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          {quickActions.map(action => (
            action.action === 'share' ? (
              <div key={action.id} onClick={() => handleQuickAction(action)} className="action-card clickable">
                <div className="action-icon">{action.icon}</div>
                <h3>{action.title}</h3>
                <p>{action.description}</p>
              </div>
            ) : (
              <Link key={action.id} to={action.link} className="action-card">
                <div className="action-icon">{action.icon}</div>
                <h3>{action.title}</h3>
                <p>{action.description}</p>
              </Link>
            )
          ))}
        </div>
      </div>

      <div className="recent-itineraries">
        <h2>Recent Itineraries</h2>
        <div className="itineraries-grid">
          {recentItineraries.map(itinerary => (
            <div key={itinerary.id} className="itinerary-card">
              <div className="itinerary-header">
                <h3>📍 {itinerary.destination}</h3>
                <button 
                  onClick={() => handleShareItinerary(itinerary)}
                  className="share-btn"
                  title="Share this itinerary"
                >
                  🤝 Share
                </button>
              </div>
              <p className="itinerary-dates">
                {itinerary.startDate} - {itinerary.endDate}
              </p>
              <div className="itinerary-activities">
                <p><strong>{itinerary.activities.length} activities planned</strong></p>
                <ul>
                  {itinerary.activities.slice(0, 2).map((activity, index) => (
                    <li key={index}>{activity.name} - {activity.time}</li>
                  ))}
                  {itinerary.activities.length > 2 && (
                    <li>...and {itinerary.activities.length - 2} more</li>
                  )}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {sharedItineraries.length > 0 && (
        <div className="shared-summary">
          <h2>🤝 Collaboration Summary</h2>
          <div className="shared-stats">
            <div className="shared-stat">
              <span className="stat-number">{sharedItineraries.length}</span>
              <span className="stat-label">Shared Trips</span>
            </div>
            <div className="shared-stat">
              <span className="stat-number">
                {sharedItineraries.reduce((total, shared) => total + (shared.collaborators ? shared.collaborators.length : 0), 0)}
              </span>
              <span className="stat-label">Collaborators</span>
            </div>
            <div className="shared-stat">
              <span className="stat-number">
                {sharedItineraries.reduce((total, shared) => total + (shared.comments ? shared.comments.length : 0), 0)}
              </span>
              <span className="stat-label">Comments</span>
            </div>
          </div>
        </div>
      )}

      <div className="recent-activities">
        <h2>Recent Activities</h2>
        <div className="activities-list">
          {recentActivities.map(activity => (
            <div key={activity.id} className="activity-item">
              <div className={'activity-type ' + activity.type}>
                {activity.type === 'booking' && '🏨'}
                {activity.type === 'wishlist' && '❤️'}
                {activity.type === 'trip' && '✅'}
                {activity.type === 'share' && '🤝'}
                {activity.type === 'collaboration' && '💬'}
              </div>
              <div className="activity-content">
                <p>{activity.action}</p>
                <span>{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="weather-widget">
        <h2>Weather at Your Next Destination</h2>
        <div className="weather-info">
          <div className="weather-location">
            <h3>Paris, France</h3>
            <p>Your next trip destination</p>
          </div>
          <div className="weather-details">
            <div className="weather-temp">22°C</div>
            <div className="weather-desc">Partly Cloudy</div>
          </div>
        </div>
      </div>

      {showShareModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '8px',
            maxWidth: '500px',
            width: '90%'
          }}>
            <h3>Share Itinerary: {selectedItinerary ? selectedItinerary.destination : ''}</h3>
            <p>Share your travel plans with friends and family!</p>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button 
                onClick={() => setShowShareModal(false)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#f3f4f6',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  handleSaveSharing({
                    collaborators: [],
                    comments: [],
                    shareLink: 'https://example.com/shared/' + (selectedItinerary ? selectedItinerary.id : ''),
                    permissions: 'view'
                  });
                  setShowShareModal(false);
                }}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Share Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
