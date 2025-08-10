import React, { useState, useEffect } from 'react';
import { Plus, Calendar, MapPin, Clock, Plane, Hotel, Car, Star } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const [trips, setTrips] = useState([]);
  const [upcomingTrips, setUpcomingTrips] = useState([]);
  const [recentTrips, setRecentTrips] = useState([]);

  useEffect(() => {
    // Load trips from localStorage
    const savedTrips = localStorage.getItem('userTrips');
    if (savedTrips) {
      const parsedTrips = JSON.parse(savedTrips);
      setTrips(parsedTrips);

      const now = new Date();
      const upcoming = parsedTrips.filter(trip => new Date(trip.startDate) > now);
      const recent = parsedTrips.filter(trip => new Date(trip.startDate) <= now);

      setUpcomingTrips(upcoming);
      setRecentTrips(recent);
    }
  }, []);

  const quickStats = {
    totalTrips: trips.length,
    upcomingTrips: upcomingTrips.length,
    totalBudget: trips.reduce((sum, trip) => sum + (trip.budget || 0), 0),
    countriesVisited: [...new Set(trips.map(trip => trip.destination?.country).filter(Boolean))].length
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome back, Traveler!</h1>
        <p>Plan your next adventure and track your journeys</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Plane size={24} />
          </div>
          <div className="stat-content">
            <h3>Total Trips</h3>
            <p className="stat-number">{quickStats.totalTrips}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Calendar size={24} />
          </div>
          <div className="stat-content">
            <h3>Upcoming</h3>
            <p className="stat-number">{quickStats.upcomingTrips}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <MapPin size={24} />
          </div>
          <div className="stat-content">
            <h3>Countries</h3>
            <p className="stat-number">{quickStats.countriesVisited}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Star size={24} />
          </div>
          <div className="stat-content">
            <h3>Total Budget</h3>
            <p className="stat-number">${quickStats.totalBudget.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="trips-section">
          <div className="section-header">
            <h2>Your Trips</h2>
            <button className="create-trip-btn">
              <Plus size={20} />
              New Trip
            </button>
          </div>

          {trips.length === 0 ? (
            <div className="no-trips">
              <Plane size={48} />
              <h3>No trips planned yet</h3>
              <p>Start planning your next adventure!</p>
              <button className="cta-button">
                <Plus size={20} />
                Create Your First Trip
              </button>
            </div>
          ) : (
            <div className="trips-grid">
              {trips.map(trip => {
                const isUpcoming = new Date(trip.startDate) > new Date();

                return (
                  <div key={trip.id} className={`trip-card ${isUpcoming ? 'upcoming' : 'past'}`}>
                    <div className="trip-header">
                      <div className="trip-status">
                        {isUpcoming ? (
                          <span className="status-badge upcoming">Upcoming</span>
                        ) : (
                          <span className="status-badge completed">Completed</span>
                        )}
                      </div>
                      <h3>{trip.title || trip.destination}</h3>
                    </div>

                    <div className="trip-details">
                      <div className="trip-info">
                        <MapPin size={16} />
                        <span>{trip.destination}</span>
                      </div>
                      <div className="trip-info">
                        <Calendar size={16} />
                        <span>{trip.startDate} - {trip.endDate}</span>
                      </div>
                      <div className="trip-info">
                        <Clock size={16} />
                        <span>{trip.duration || 'Multiple days'}</span>
                      </div>
                    </div>

                    <div className="trip-actions">
                      <button className="btn-secondary">View Details</button>
                      <button className="btn-primary">Edit Trip</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <div className="action-card">
              <Hotel size={24} />
              <h4>Find Hotels</h4>
              <p>Search for accommodations</p>
            </div>

            <div className="action-card">
              <Car size={24} />
              <h4>Book Transport</h4>
              <p>Find flights and rentals</p>
            </div>

            <div className="action-card">
              <MapPin size={24} />
              <h4>Explore Destinations</h4>
              <p>Discover new places</p>
            </div>

            <div className="action-card">
              <Calendar size={24} />
              <h4>Plan Itinerary</h4>
              <p>Organize your schedule</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
