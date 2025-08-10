import React, { useState, useEffect } from 'react';
import { 
  User, 
  Edit3, 
  Save, 
  X, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Camera,
  Settings,
  Award,
  Plane,
  Globe,
  Heart,
  Star,
  TrendingUp,
  Clock,
  DollarSign
} from 'lucide-react';
import './Profile.css';

const Profile = ({ currentUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    dateOfBirth: '',
    travelPreferences: [],
    profilePicture: null
  });
  const [trips, setTrips] = useState([]);
  const [expenses, setExpenses] = useState([]);

  const travelPreferenceOptions = [
    { value: 'adventure', label: 'Adventure', icon: '🏃' },
    { value: 'relaxation', label: 'Relaxation', icon: '🏖️' },
    { value: 'culture', label: 'Culture', icon: '🏛️' },
    { value: 'food', label: 'Food & Dining', icon: '🍽️' },
    { value: 'nature', label: 'Nature', icon: '🌲' },
    { value: 'photography', label: 'Photography', icon: '📷' },
    { value: 'budget', label: 'Budget Travel', icon: '💰' },
    { value: 'luxury', label: 'Luxury Travel', icon: '✨' }
  ];

  useEffect(() => {
    loadUserProfile();
    loadUserTrips();
    loadAllExpenses();
  }, [currentUser]);

  const loadUserProfile = () => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    } else if (currentUser) {
      setUserProfile({
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: '',
        location: '',
        bio: '',
        dateOfBirth: '',
        travelPreferences: [],
        profilePicture: null
      });
    }
  };

  const loadUserTrips = () => {
    const savedTrips = localStorage.getItem('userTrips');
    if (savedTrips) {
      setTrips(JSON.parse(savedTrips));
    }
  };

  const loadAllExpenses = () => {
    const savedTrips = localStorage.getItem('userTrips');
    if (savedTrips) {
      const tripsData = JSON.parse(savedTrips);
      let allExpenses = [];
      
      tripsData.forEach(trip => {
        const tripExpenses = localStorage.getItem(`expenses_${trip.id}`);
        if (tripExpenses) {
          const parsedExpenses = JSON.parse(tripExpenses);
          allExpenses = [...allExpenses, ...parsedExpenses];
        }
      });
      
      setExpenses(allExpenses);
    }
  };

  const saveProfile = () => {
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
    setIsEditing(false);
  };

  const cancelEdit = () => {
    loadUserProfile();
    setIsEditing(false);
  };

  const handlePreferenceToggle = (preference) => {
    setUserProfile(prev => ({
      ...prev,
      travelPreferences: prev.travelPreferences.includes(preference)
        ? prev.travelPreferences.filter(p => p !== preference)
        : [...prev.travelPreferences, preference]
    }));
  };

  const getProfileStats = () => {
    const totalTrips = trips.length;
    const completedTrips = trips.filter(trip => new Date(trip.startDate) <= new Date()).length;
    const upcomingTrips = totalTrips - completedTrips;
    const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const countriesVisited = [...new Set(trips.map(trip => trip.destination?.split(',')[1]?.trim()).filter(Boolean))].length;
    const averageTripCost = totalTrips > 0 ? totalSpent / totalTrips : 0;
    
    const currentYear = new Date().getFullYear();
    const thisYearTrips = trips.filter(trip => new Date(trip.startDate).getFullYear() === currentYear).length;

    return {
      totalTrips,
      completedTrips,
      upcomingTrips,
      totalSpent,
      countriesVisited,
      averageTripCost,
      thisYearTrips
    };
  };

  const getAchievements = () => {
    const stats = getProfileStats();
    const achievements = [];

    if (stats.totalTrips >= 1) achievements.push({ title: 'First Adventure', icon: '🎯', description: 'Completed your first trip' });
    if (stats.totalTrips >= 5) achievements.push({ title: 'Explorer', icon: '🗺️', description: '5+ trips completed' });
    if (stats.totalTrips >= 10) achievements.push({ title: 'Travel Enthusiast', icon: '✈️', description: '10+ trips completed' });
    if (stats.countriesVisited >= 3) achievements.push({ title: 'Globe Trotter', icon: '🌍', description: 'Visited 3+ countries' });
    if (stats.countriesVisited >= 5) achievements.push({ title: 'World Explorer', icon: '🌎', description: 'Visited 5+ countries' });
    if (stats.thisYearTrips >= 3) achievements.push({ title: 'Frequent Traveler', icon: '🏃', description: '3+ trips this year' });

    return achievements;
  };

  const stats = getProfileStats();
  const achievements = getAchievements();

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your account and travel preferences</p>
      </div>

      <div className="profile-content">
        <div className="profile-main">
          <div className="profile-card">
            <div className="profile-card-header">
              <h2>Personal Information</h2>
              {!isEditing ? (
                <button className="edit-btn" onClick={() => setIsEditing(true)}>
                  <Edit3 size={16} />
                  Edit Profile
                </button>
              ) : (
                <div className="edit-actions">
                  <button className="cancel-btn" onClick={cancelEdit}>
                    <X size={16} />
                    Cancel
                  </button>
                  <button className="save-btn" onClick={saveProfile}>
                    <Save size={16} />
                    Save
                  </button>
                </div>
              )}
            </div>

            <div className="profile-info">
              <div className="profile-avatar">
                <div className="avatar-placeholder">
                  <User size={48} />
                </div>
                <div className="avatar-info">
                  <h3>{userProfile.name || 'Your Name'}</h3>
                  <p>{userProfile.email}</p>
                </div>
              </div>

              {isEditing ? (
                <div className="profile-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        value={userProfile.name}
                        onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={userProfile.email}
                        onChange={(e) => setUserProfile({...userProfile, email: e.target.value})}
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        type="tel"
                        value={userProfile.phone}
                        onChange={(e) => setUserProfile({...userProfile, phone: e.target.value})}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>

                    <div className="form-group">
                      <label>Location</label>
                      <input
                        type="text"
                        value={userProfile.location}
                        onChange={(e) => setUserProfile({...userProfile, location: e.target.value})}
                        placeholder="City, Country"
                      />
                    </div>

                    <div className="form-group">
                      <label>Date of Birth</label>
                      <input
                        type="date"
                        value={userProfile.dateOfBirth}
                        onChange={(e) => setUserProfile({...userProfile, dateOfBirth: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Bio</label>
                    <textarea
                      value={userProfile.bio}
                      onChange={(e) => setUserProfile({...userProfile, bio: e.target.value})}
                      placeholder="Tell us about yourself and your travel experiences..."
                      rows="4"
                    />
                  </div>

                  <div className="form-group">
                    <label>Travel Preferences</label>
                    <div className="preferences-grid">
                      {travelPreferenceOptions.map(option => (
                        <button
                          key={option.value}
                          type="button"
                          className={`preference-btn ${userProfile.travelPreferences.includes(option.value) ? 'selected' : ''}`}
                          onClick={() => handlePreferenceToggle(option.value)}
                        >
                          <span className="preference-icon">{option.icon}</span>
                          <span>{option.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="profile-display">
                  <div className="info-grid">
                    <div className="info-item">
                      <Mail size={16} />
                      <div>
                        <label>Email</label>
                        <span>{userProfile.email || 'Not provided'}</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <Phone size={16} />
                      <div>
                        <label>Phone</label>
                        <span>{userProfile.phone || 'Not provided'}</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <MapPin size={16} />
                      <div>
                        <label>Location</label>
                        <span>{userProfile.location || 'Not provided'}</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <Calendar size={16} />
                      <div>
                        <label>Date of Birth</label>
                        <span>{userProfile.dateOfBirth || 'Not provided'}</span>
                      </div>
                    </div>
                  </div>

                  {userProfile.bio && (
                    <div className="bio-section">
                      <h4>About Me</h4>
                      <p>{userProfile.bio}</p>
                    </div>
                  )}

                  {userProfile.travelPreferences.length > 0 && (
                    <div className="preferences-section">
                      <h4>Travel Preferences</h4>
                      <div className="preferences-display">
                        {userProfile.travelPreferences.map(pref => {
                          const option = travelPreferenceOptions.find(opt => opt.value === pref);
                          return (
                            <div key={pref} className="preference-tag">
                              <span>{option?.icon}</span>
                              <span>{option?.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="travel-stats-card">
            <h2>Travel Statistics</h2>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-icon">
                  <Plane size={24} />
                </div>
                <div className="stat-content">
                  <h3>{stats.totalTrips}</h3>
                  <p>Total Trips</p>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-icon">
                  <Globe size={24} />
                </div>
                <div className="stat-content">
                  <h3>{stats.countriesVisited}</h3>
                  <p>Countries Visited</p>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-icon">
                  <DollarSign size={24} />
                </div>
                <div className="stat-content">
                  <h3>${stats.totalSpent.toLocaleString()}</h3>
                  <p>Total Spent</p>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-icon">
                  <TrendingUp size={24} />
                </div>
                <div className="stat-content">
                  <h3>${stats.averageTripCost.toFixed(0)}</h3>
                  <p>Avg Trip Cost</p>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-icon">
                  <Clock size={24} />
                </div>
                <div className="stat-content">
                  <h3>{stats.upcomingTrips}</h3>
                  <p>Upcoming Trips</p>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-icon">
                  <Calendar size={24} />
                </div>
                <div className="stat-content">
                  <h3>{stats.thisYearTrips}</h3>
                  <p>This Year</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-sidebar">
          <div className="achievements-card">
            <h2>Achievements</h2>
            {achievements.length > 0 ? (
              <div className="achievements-list">
                {achievements.map((achievement, index) => (
                  <div key={index} className="achievement-item">
                    <div className="achievement-icon">
                      <span>{achievement.icon}</span>
                    </div>
                    <div className="achievement-content">
                      <h4>{achievement.title}</h4>
                      <p>{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-achievements">
                <Award size={48} />
                <p>Start traveling to unlock achievements!</p>
              </div>
            )}
          </div>

          <div className="recent-activity-card">
            <h2>Recent Activity</h2>
            {trips.length > 0 ? (
              <div className="activity-list">
                {trips
                  .sort((a, b) => new Date(b.startDate) - new Date(a.startDate))
                  .slice(0, 5)
                  .map(trip => (
                    <div key={trip.id} className="activity-item">
                      <div className="activity-icon">
                        <MapPin size={16} />
                      </div>
                      <div className="activity-content">
                        <h5>{trip.title}</h5>
                        <span className="activity-date">{trip.startDate}</span>
                        <span className={`activity-status ${new Date(trip.startDate) > new Date() ? 'upcoming' : 'completed'}`}>
                          {new Date(trip.startDate) > new Date() ? 'Upcoming' : 'Completed'}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="no-activity">
                <Clock size={48} />
                <p>No trips yet. Start planning your first adventure!</p>
              </div>
            )}
          </div>

          <div className="quick-actions-card">
            <h2>Quick Actions</h2>
            <div className="actions-list">
              <button className="action-btn">
                <Settings size={16} />
                Account Settings
              </button>
              <button className="action-btn">
                <Camera size={16} />
                Upload Photo
              </button>
              <button className="action-btn">
                <Heart size={16} />
                Wishlist
              </button>
              <button className="action-btn">
                <Star size={16} />
                Reviews
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
