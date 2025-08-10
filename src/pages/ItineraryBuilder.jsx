import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Calendar, 
  MapPin, 
  Clock, 
  Edit3, 
  Trash2, 
  Save, 
  X,
  Plane,
  Hotel,
  Car,
  Camera,
  Utensils,
  Star,
  DollarSign
} from 'lucide-react';
import './ItineraryBuilder.css';

const ItineraryBuilder = ({ currentUser }) => {
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [isCreatingTrip, setIsCreatingTrip] = useState(false);
  const [editingDay, setEditingDay] = useState(null);
  const [newActivity, setNewActivity] = useState({
    title: '',
    time: '',
    location: '',
    type: 'sightseeing',
    notes: '',
    cost: ''
  });

  const activityTypes = [
    { value: 'sightseeing', icon: Camera, label: 'Sightseeing', color: '#e74c3c' },
    { value: 'food', icon: Utensils, label: 'Food & Dining', color: '#f39c12' },
    { value: 'transport', icon: Car, label: 'Transportation', color: '#3498db' },
    { value: 'accommodation', icon: Hotel, label: 'Accommodation', color: '#9b59b6' },
    { value: 'activity', icon: Star, label: 'Activity', color: '#2ecc71' }
  ];

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = () => {
    const savedTrips = localStorage.getItem('userTrips');
    if (savedTrips) {
      const parsedTrips = JSON.parse(savedTrips);
      setTrips(parsedTrips);
    }
  };

  const saveTrips = (updatedTrips) => {
    localStorage.setItem('userTrips', JSON.stringify(updatedTrips));
    setTrips(updatedTrips);
  };

  const createNewTrip = (tripData) => {
    const newTrip = {
      id: Date.now().toString(),
      ...tripData,
      createdAt: new Date().toISOString(),
      days: generateDays(tripData.startDate, tripData.endDate)
    };
    
    const updatedTrips = [...trips, newTrip];
    saveTrips(updatedTrips);
    setSelectedTrip(newTrip);
    setIsCreatingTrip(false);
  };

  const generateDays = (startDate, endDate) => {
    const days = [];
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    for (let i = 0; i < diffDays; i++) {
      const currentDate = new Date(start);
      currentDate.setDate(start.getDate() + i);
      
      days.push({
        id: i + 1,
        date: currentDate.toISOString().split('T')[0],
        dateString: currentDate.toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }),
        activities: []
      });
    }

    return days;
  };

  const addActivity = (dayId) => {
    if (!selectedTrip || !newActivity.title) return;

    const activity = {
      id: Date.now().toString(),
      ...newActivity,
      cost: parseFloat(newActivity.cost) || 0
    };

    const updatedTrip = {
      ...selectedTrip,
      days: selectedTrip.days.map(day =>
        day.id === dayId
          ? { ...day, activities: [...day.activities, activity] }
          : day
      )
    };

    const updatedTrips = trips.map(trip =>
      trip.id === selectedTrip.id ? updatedTrip : trip
    );

    saveTrips(updatedTrips);
    setSelectedTrip(updatedTrip);
    setNewActivity({ title: '', time: '', location: '', type: 'sightseeing', notes: '', cost: '' });
    setEditingDay(null);
  };

  const removeActivity = (dayId, activityId) => {
    const updatedTrip = {
      ...selectedTrip,
      days: selectedTrip.days.map(day =>
        day.id === dayId
          ? { ...day, activities: day.activities.filter(a => a.id !== activityId) }
          : day
      )
    };

    const updatedTrips = trips.map(trip =>
      trip.id === selectedTrip.id ? updatedTrip : trip
    );

    saveTrips(updatedTrips);
    setSelectedTrip(updatedTrip);
  };

  const getTripStats = (trip) => {
    if (!trip) return { totalCost: 0, totalActivities: 0, avgPerDay: 0 };
    
    const totalActivities = trip.days.reduce((sum, day) => sum + day.activities.length, 0);
    const totalCost = trip.days.reduce((sum, day) => 
      sum + day.activities.reduce((daySum, activity) => daySum + (activity.cost || 0), 0), 0
    );
    const avgPerDay = totalActivities > 0 ? totalActivities / trip.days.length : 0;

    return { totalCost, totalActivities, avgPerDay: avgPerDay.toFixed(1) };
  };

  if (isCreatingTrip) {
    return <TripCreationForm onCreateTrip={createNewTrip} onCancel={() => setIsCreatingTrip(false)} />;
  }

  if (!selectedTrip) {
    return (
      <div className="itinerary-container">
        <div className="itinerary-header">
          <h1>Itinerary Builder</h1>
          <p>Create detailed day-by-day plans for your trips</p>
        </div>

        <div className="trips-overview">
          <div className="overview-header">
            <h2>Your Trips</h2>
            <button 
              className="create-trip-btn"
              onClick={() => setIsCreatingTrip(true)}
            >
              <Plus size={20} />
              Create New Trip
            </button>
          </div>

          {trips.length === 0 ? (
            <div className="no-trips">
              <Calendar size={64} />
              <h3>No trips created yet</h3>
              <p>Start planning your next adventure with detailed itineraries</p>
              <button 
                className="cta-button"
                onClick={() => setIsCreatingTrip(true)}
              >
                <Plus size={20} />
                Create Your First Trip
              </button>
            </div>
          ) : (
            <div className="trips-grid">
              {trips.map(trip => {
                const stats = getTripStats(trip);
                const isUpcoming = new Date(trip.startDate) > new Date();
                
                return (
                  <div key={trip.id} className="trip-overview-card">
                    <div className="trip-card-header">
                      <h3>{trip.title}</h3>
                      <span className={`trip-status ${isUpcoming ? 'upcoming' : 'completed'}`}>
                        {isUpcoming ? 'Upcoming' : 'Completed'}
                      </span>
                    </div>
                    
                    <div className="trip-details">
                      <div className="detail-item">
                        <MapPin size={16} />
                        <span>{trip.destination}</span>
                      </div>
                      <div className="detail-item">
                        <Calendar size={16} />
                        <span>{trip.startDate} - {trip.endDate}</span>
                      </div>
                      <div className="detail-item">
                        <Clock size={16} />
                        <span>{trip.days.length} days</span>
                      </div>
                    </div>

                    <div className="trip-stats">
                      <div className="stat">
                        <span className="stat-number">{stats.totalActivities}</span>
                        <span className="stat-label">Activities</span>
                      </div>
                      <div className="stat">
                        <span className="stat-number">${stats.totalCost}</span>
                        <span className="stat-label">Budget</span>
                      </div>
                      <div className="stat">
                        <span className="stat-number">{stats.avgPerDay}</span>
                        <span className="stat-label">Avg/Day</span>
                      </div>
                    </div>

                    <button 
                      className="select-trip-btn"
                      onClick={() => setSelectedTrip(trip)}
                    >
                      View Itinerary
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  const stats = getTripStats(selectedTrip);

  return (
    <div className="itinerary-container">
      <div className="itinerary-header">
        <div className="header-content">
          <button 
            className="back-btn"
            onClick={() => setSelectedTrip(null)}
          >
            ← Back to Trips
          </button>
          <div>
            <h1>{selectedTrip.title}</h1>
            <p>{selectedTrip.destination} • {selectedTrip.startDate} - {selectedTrip.endDate}</p>
          </div>
        </div>
        
        <div className="trip-stats-header">
          <div className="stat-item">
            <span className="stat-value">{selectedTrip.days.length}</span>
            <span className="stat-label">Days</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.totalActivities}</span>
            <span className="stat-label">Activities</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">${stats.totalCost}</span>
            <span className="stat-label">Total Cost</span>
          </div>
        </div>
      </div>

      <div className="itinerary-content">
        {selectedTrip.days.map(day => (
          <div key={day.id} className="day-card">
            <div className="day-header">
              <div className="day-info">
                <h3>Day {day.id}</h3>
                <p>{day.dateString}</p>
              </div>
              <button
                className="add-activity-btn"
                onClick={() => setEditingDay(day.id)}
              >
                <Plus size={16} />
                Add Activity
              </button>
            </div>

            <div className="activities-timeline">
              {day.activities.length === 0 ? (
                <div className="no-activities">
                  <Clock size={32} />
                  <p>No activities planned for this day</p>
                  <button 
                    className="add-first-activity"
                    onClick={() => setEditingDay(day.id)}
                  >
                    Add your first activity
                  </button>
                </div>
              ) : (
                day.activities
                  .sort((a, b) => (a.time || '00:00').localeCompare(b.time || '00:00'))
                  .map(activity => {
                    const activityType = activityTypes.find(type => type.value === activity.type);
                    const ActivityIcon = activityType?.icon || Star;
                    
                    return (
                      <div key={activity.id} className="activity-item">
                        <div className="activity-time">
                          {activity.time || '--:--'}
                        </div>
                        <div className="activity-icon" style={{ backgroundColor: activityType?.color }}>
                          <ActivityIcon size={16} />
                        </div>
                        <div className="activity-content">
                          <div className="activity-header">
                            <h4>{activity.title}</h4>
                            <div className="activity-actions">
                              {activity.cost > 0 && (
                                <span className="activity-cost">${activity.cost}</span>
                              )}
                              <button 
                                className="delete-activity"
                                onClick={() => removeActivity(day.id, activity.id)}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                          {activity.location && (
                            <div className="activity-location">
                              <MapPin size={12} />
                              <span>{activity.location}</span>
                            </div>
                          )}
                          {activity.notes && (
                            <p className="activity-notes">{activity.notes}</p>
                          )}
                        </div>
                      </div>
                    );
                  })
              )}
            </div>

            {editingDay === day.id && (
              <div className="activity-form">
                <h4>Add New Activity</h4>
                <div className="form-grid">
                  <input
                    type="text"
                    placeholder="Activity title"
                    value={newActivity.title}
                    onChange={(e) => setNewActivity({...newActivity, title: e.target.value})}
                  />
                  <input
                    type="time"
                    value={newActivity.time}
                    onChange={(e) => setNewActivity({...newActivity, time: e.target.value})}
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={newActivity.location}
                    onChange={(e) => setNewActivity({...newActivity, location: e.target.value})}
                  />
                  <select
                    value={newActivity.type}
                    onChange={(e) => setNewActivity({...newActivity, type: e.target.value})}
                  >
                    {activityTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Cost ($)"
                    value={newActivity.cost}
                    onChange={(e) => setNewActivity({...newActivity, cost: e.target.value})}
                  />
                </div>
                <textarea
                  placeholder="Notes (optional)"
                  value={newActivity.notes}
                  onChange={(e) => setNewActivity({...newActivity, notes: e.target.value})}
                ></textarea>
                <div className="form-actions">
                  <button 
                    className="cancel-btn"
                    onClick={() => {
                      setEditingDay(null);
                      setNewActivity({ title: '', time: '', location: '', type: 'sightseeing', notes: '', cost: '' });
                    }}
                  >
                    Cancel
                  </button>
                  <button 
                    className="save-btn"
                    onClick={() => addActivity(day.id)}
                  >
                    <Save size={16} />
                    Add Activity
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const TripCreationForm = ({ onCreateTrip, onCancel }) => {
  const [tripData, setTripData] = useState({
    title: '',
    destination: '',
    startDate: '',
    endDate: '',
    budget: '',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tripData.title && tripData.destination && tripData.startDate && tripData.endDate) {
      onCreateTrip({
        ...tripData,
        budget: parseFloat(tripData.budget) || 0
      });
    }
  };

  return (
    <div className="trip-creation-form">
      <div className="form-header">
        <h2>Create New Trip</h2>
        <p>Plan your next adventure with detailed itineraries</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Trip Title</label>
            <input
              type="text"
              value={tripData.title}
              onChange={(e) => setTripData({...tripData, title: e.target.value})}
              placeholder="e.g., Summer Vacation in Europe"
              required
            />
          </div>
          <div className="form-group">
            <label>Destination</label>
            <input
              type="text"
              value={tripData.destination}
              onChange={(e) => setTripData({...tripData, destination: e.target.value})}
              placeholder="e.g., Paris, France"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              value={tripData.startDate}
              onChange={(e) => setTripData({...tripData, startDate: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>End Date</label>
            <input
              type="date"
              value={tripData.endDate}
              onChange={(e) => setTripData({...tripData, endDate: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Budget ($)</label>
            <input
              type="number"
              value={tripData.budget}
              onChange={(e) => setTripData({...tripData, budget: e.target.value})}
              placeholder="0"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Description (Optional)</label>
          <textarea
            value={tripData.description}
            onChange={(e) => setTripData({...tripData, description: e.target.value})}
            placeholder="Describe your trip..."
            rows="3"
          ></textarea>
        </div>

        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="create-btn">
            <Plus size={16} />
            Create Trip
          </button>
        </div>
      </form>
    </div>
  );
};

export default ItineraryBuilder;
