import React, { useState, useEffect } from 'react';
import { 
  Map, 
  MapPin, 
  Navigation, 
  Search, 
  Filter,
  Globe,
  Compass,
  Camera,
  Heart,
  Star,
  Plus,
  X,
  Info
} from 'lucide-react';
import './MapView.css';

const MapView = ({ currentUser }) => {
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [destinations, setDestinations] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [showAddDestination, setShowAddDestination] = useState(false);
  const [newDestination, setNewDestination] = useState({
    name: '',
    country: '',
    description: '',
    coordinates: { lat: 0, lng: 0 },
    type: 'city'
  });

  // Sample world destinations data
  const popularDestinations = [
    {
      id: '1',
      name: 'Paris',
      country: 'France',
      coordinates: { lat: 48.8566, lng: 2.3522 },
      type: 'city',
      description: 'City of Light and Love',
      image: '🗼',
      rating: 4.8,
      attractions: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame']
    },
    {
      id: '2',
      name: 'Tokyo',
      country: 'Japan',
      coordinates: { lat: 35.6762, lng: 139.6503 },
      type: 'city',
      description: 'Modern metropolis with ancient traditions',
      image: '🏯',
      rating: 4.9,
      attractions: ['Tokyo Tower', 'Senso-ji Temple', 'Shibuya Crossing']
    },
    {
      id: '3',
      name: 'New York',
      country: 'USA',
      coordinates: { lat: 40.7128, lng: -74.0060 },
      type: 'city',
      description: 'The city that never sleeps',
      image: '🗽',
      rating: 4.7,
      attractions: ['Statue of Liberty', 'Central Park', 'Times Square']
    },
    {
      id: '4',
      name: 'London',
      country: 'UK',
      coordinates: { lat: 51.5074, lng: -0.1278 },
      type: 'city',
      description: 'Historic capital with royal heritage',
      image: '🏰',
      rating: 4.6,
      attractions: ['Big Ben', 'London Eye', 'Tower Bridge']
    },
    {
      id: '5',
      name: 'Rome',
      country: 'Italy',
      coordinates: { lat: 41.9028, lng: 12.4964 },
      type: 'city',
      description: 'Eternal city of ancient wonders',
      image: '🏛️',
      rating: 4.8,
      attractions: ['Colosseum', 'Vatican City', 'Trevi Fountain']
    },
    {
      id: '6',
      name: 'Sydney',
      country: 'Australia',
      coordinates: { lat: -33.8688, lng: 151.2093 },
      type: 'city',
      description: 'Harbor city with iconic architecture',
      image: '🌉',
      rating: 4.7,
      attractions: ['Opera House', 'Harbor Bridge', 'Bondi Beach']
    },
    {
      id: '7',
      name: 'Dubai',
      country: 'UAE',
      coordinates: { lat: 25.2048, lng: 55.2708 },
      type: 'city',
      description: 'Futuristic city in the desert',
      image: '🏢',
      rating: 4.5,
      attractions: ['Burj Khalifa', 'Palm Jumeirah', 'Dubai Mall']
    },
    {
      id: '8',
      name: 'Barcelona',
      country: 'Spain',
      coordinates: { lat: 41.3851, lng: 2.1734 },
      type: 'city',
      description: 'Gaudi\'s architectural masterpiece',
      image: '🏖️',
      rating: 4.6,
      attractions: ['Sagrada Familia', 'Park Güell', 'Las Ramblas']
    }
  ];

  const destinationTypes = [
    { value: 'city', label: 'City', icon: '🏙️' },
    { value: 'beach', label: 'Beach', icon: '🏖️' },
    { value: 'mountain', label: 'Mountain', icon: '🏔️' },
    { value: 'historical', label: 'Historical', icon: '🏛️' },
    { value: 'nature', label: 'Nature', icon: '🌲' },
    { value: 'adventure', label: 'Adventure', icon: '🏃' }
  ];

  useEffect(() => {
    loadTrips();
    setDestinations(popularDestinations);
  }, []);

  const loadTrips = () => {
    const savedTrips = localStorage.getItem('userTrips');
    if (savedTrips) {
      const parsedTrips = JSON.parse(savedTrips);
      setTrips(parsedTrips);
    }
  };

  const getVisitedDestinations = () => {
    return trips.map(trip => {
      const matchingDestination = popularDestinations.find(
        dest => dest.name.toLowerCase().includes(trip.destination.toLowerCase()) ||
                trip.destination.toLowerCase().includes(dest.name.toLowerCase())
      );
      
      return {
        ...trip,
        coordinates: matchingDestination?.coordinates || { lat: 0, lng: 0 },
        destinationData: matchingDestination
      };
    }).filter(trip => trip.coordinates.lat !== 0 || trip.coordinates.lng !== 0);
  };

  const filteredDestinations = destinations.filter(dest =>
    dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dest.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dest.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addDestination = () => {
    if (!newDestination.name || !newDestination.country) return;

    const destination = {
      id: Date.now().toString(),
      ...newDestination,
      rating: 0,
      attractions: []
    };

    const updatedDestinations = [...destinations, destination];
    setDestinations(updatedDestinations);
    localStorage.setItem('customDestinations', JSON.stringify(updatedDestinations));
    
    setNewDestination({
      name: '',
      country: '',
      description: '',
      coordinates: { lat: 0, lng: 0 },
      type: 'city'
    });
    setShowAddDestination(false);
  };

  const visitedDestinations = getVisitedDestinations();

  return (
    <div className="map-container">
      <div className="map-header">
        <div className="header-content">
          <div className="header-info">
            <h1>Explore the World</h1>
            <p>Discover destinations and plan your next adventure</p>
          </div>
          <div className="header-stats">
            <div className="stat-item">
              <Globe size={20} />
              <span>{destinations.length} Destinations</span>
            </div>
            <div className="stat-item">
              <MapPin size={20} />
              <span>{visitedDestinations.length} Visited</span>
            </div>
            <div className="stat-item">
              <Heart size={20} />
              <span>{trips.length} Trips</span>
            </div>
          </div>
        </div>
      </div>

      <div className="map-content">
        <div className="map-sidebar">
          <div className="search-section">
            <div className="search-bar">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              className="add-destination-btn"
              onClick={() => setShowAddDestination(true)}
            >
              <Plus size={16} />
              Add Place
            </button>
          </div>

          <div className="destinations-list">
            <div className="section-header">
              <h3>Destinations ({filteredDestinations.length})</h3>
              <Filter size={16} />
            </div>

            {filteredDestinations.map(destination => {
              const isVisited = visitedDestinations.some(
                trip => trip.destinationData?.id === destination.id
              );
              
              return (
                <div 
                  key={destination.id} 
                  className={`destination-card ${selectedDestination?.id === destination.id ? 'selected' : ''} ${isVisited ? 'visited' : ''}`}
                  onClick={() => setSelectedDestination(destination)}
                >
                  <div className="destination-image">
                    <span className="destination-emoji">{destination.image || '📍'}</span>
                    {isVisited && (
                      <div className="visited-badge">
                        <MapPin size={12} />
                      </div>
                    )}
                  </div>
                  
                  <div className="destination-info">
                    <h4>{destination.name}</h4>
                    <p className="destination-country">{destination.country}</p>
                    <p className="destination-description">{destination.description}</p>
                    
                    {destination.rating > 0 && (
                      <div className="destination-rating">
                        <Star size={14} fill="#f39c12" />
                        <span>{destination.rating}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="destination-actions">
                    <button className="info-btn">
                      <Info size={14} />
                    </button>
                    <button className="navigate-btn">
                      <Navigation size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {visitedDestinations.length > 0 && (
            <div className="visited-section">
              <h3>Your Trips</h3>
              <div className="visited-list">
                {visitedDestinations.map(trip => (
                  <div key={trip.id} className="visited-item">
                    <div className="trip-info">
                      <h5>{trip.title}</h5>
                      <span className="trip-destination">{trip.destination}</span>
                      <span className="trip-date">{trip.startDate}</span>
                    </div>
                    <div className="trip-status">
                      {new Date(trip.startDate) > new Date() ? (
                        <span className="upcoming">Upcoming</span>
                      ) : (
                        <span className="completed">Completed</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="map-main">
          <div className="map-view">
            <div className="map-placeholder">
              {/* Simple visual world map representation */}
              <div className="world-map-visual">
                <div className="map-title">
                  <Globe size={24} />
                  <h3>World Map</h3>
                </div>
                
                <div className="continents-display">
                  <div className="continent-item north-america">
                    <div className="continent-shape"></div>
                    <span>North America</span>
                    {visitedDestinations.find(t => t.destinationData?.country === 'USA') && (
                      <div className="visited-indicator">🗽</div>
                    )}
                  </div>
                  
                  <div className="continent-item europe">
                    <div className="continent-shape"></div>
                    <span>Europe</span>
                    {(visitedDestinations.find(t => t.destinationData?.country === 'France') ||
                      visitedDestinations.find(t => t.destinationData?.country === 'UK') ||
                      visitedDestinations.find(t => t.destinationData?.country === 'Italy') ||
                      visitedDestinations.find(t => t.destinationData?.country === 'Spain')) && (
                      <div className="visited-indicator">🏰</div>
                    )}
                  </div>
                  
                  <div className="continent-item asia">
                    <div className="continent-shape"></div>
                    <span>Asia</span>
                    {(visitedDestinations.find(t => t.destinationData?.country === 'Japan') ||
                      visitedDestinations.find(t => t.destinationData?.country === 'UAE')) && (
                      <div className="visited-indicator">🏯</div>
                    )}
                  </div>
                  
                  <div className="continent-item australia">
                    <div className="continent-shape"></div>
                    <span>Australia</span>
                    {visitedDestinations.find(t => t.destinationData?.country === 'Australia') && (
                      <div className="visited-indicator">🌉</div>
                    )}
                  </div>
                </div>

                <div className="destinations-grid">
                  <h4>Popular Destinations</h4>
                  <div className="destinations-map">
                    {filteredDestinations.map(dest => (
                      <div
                        key={dest.id}
                        className={`destination-pin ${selectedDestination?.id === dest.id ? 'selected' : ''}`}
                        onClick={() => setSelectedDestination(dest)}
                        title={`${dest.name}, ${dest.country}`}
                      >
                        <MapPin size={20} />
                        <span className="pin-label">{dest.image}</span>
                        <div className="pin-tooltip">
                          <strong>{dest.name}</strong>
                          <br />
                          {dest.country}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="map-controls">
                <button className="control-btn">
                  <Plus size={16} />
                </button>
                <button className="control-btn">
                  <X size={16} />
                </button>
                <button className="control-btn">
                  <Compass size={16} />
                </button>
              </div>
            </div>
          </div>

          {selectedDestination && (
            <div className="destination-details">
              <div className="details-header">
                <div className="destination-title">
                  <span className="destination-emoji-large">{selectedDestination.image || '📍'}</span>
                  <div>
                    <h3>{selectedDestination.name}</h3>
                    <p>{selectedDestination.country}</p>
                  </div>
                </div>
                <button 
                  className="close-details"
                  onClick={() => setSelectedDestination(null)}
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="details-content">
                <p>{selectedDestination.description}</p>
                
                {selectedDestination.rating > 0 && (
                  <div className="rating-section">
                    <div className="rating-display">
                      <Star size={16} fill="#f39c12" />
                      <span>{selectedDestination.rating}/5</span>
                    </div>
                  </div>
                )}
                
                {selectedDestination.attractions && selectedDestination.attractions.length > 0 && (
                  <div className="attractions-section">
                    <h4>Top Attractions</h4>
                    <ul className="attractions-list">
                      {selectedDestination.attractions.map((attraction, index) => (
                        <li key={index}>
                          <Camera size={14} />
                          <span>{attraction}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div className="action-buttons">
                  <button className="btn-primary">
                    <Plus size={16} />
                    Plan Trip Here
                  </button>
                  <button className="btn-secondary">
                    <Heart size={16} />
                    Add to Wishlist
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showAddDestination && (
        <div className="modal-overlay">
          <div className="add-destination-modal">
            <div className="modal-header">
              <h3>Add New Destination</h3>
              <button onClick={() => setShowAddDestination(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-content">
              <div className="form-group">
                <label>Destination Name</label>
                <input
                  type="text"
                  value={newDestination.name}
                  onChange={(e) => setNewDestination({...newDestination, name: e.target.value})}
                  placeholder="e.g., Santorini"
                />
              </div>
              
              <div className="form-group">
                <label>Country</label>
                <input
                  type="text"
                  value={newDestination.country}
                  onChange={(e) => setNewDestination({...newDestination, country: e.target.value})}
                  placeholder="e.g., Greece"
                />
              </div>
              
              <div className="form-group">
                <label>Type</label>
                <select
                  value={newDestination.type}
                  onChange={(e) => setNewDestination({...newDestination, type: e.target.value})}
                >
                  {destinationTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.icon} {type.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={newDestination.description}
                  onChange={(e) => setNewDestination({...newDestination, description: e.target.value})}
                  placeholder="Describe this destination..."
                  rows="3"
                />
              </div>
              
              <div className="modal-actions">
                <button 
                  className="btn-secondary"
                  onClick={() => setShowAddDestination(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn-primary"
                  onClick={addDestination}
                >
                  <Plus size={16} />
                  Add Destination
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapView;
