import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const ItineraryContext = createContext();

export function useItinerary() {
  return useContext(ItineraryContext);
}

export function ItineraryProvider({ children }) {
  const [itineraries, setItineraries] = useState([]);
  const [currentItinerary, setCurrentItinerary] = useState(null);
  const [loading, setLoading] = useState(false);
  const { currentUser } = useAuth();

  // Sample data for demonstration
  useEffect(() => {
    if (currentUser) {
      setItineraries([
        {
          id: '1',
          title: 'Paris Adventure',
          destination: 'Paris, France',
          startDate: '2024-03-15',
          endDate: '2024-03-20',
          budget: 2500,
          activities: [
            { id: '1', title: 'Visit Eiffel Tower', time: '10:00', duration: '2h' },
            { id: '2', title: 'Louvre Museum', time: '14:00', duration: '3h' }
          ]
        },
        {
          id: '2',
          title: 'Tokyo Explorer',
          destination: 'Tokyo, Japan',
          startDate: '2024-04-10',
          endDate: '2024-04-18',
          budget: 3000,
          activities: []
        }
      ]);
    }
  }, [currentUser]);

  const createItinerary = (itineraryData) => {
    const newItinerary = {
      id: Date.now().toString(),
      ...itineraryData,
      activities: []
    };
    setItineraries(prev => [...prev, newItinerary]);
    return newItinerary;
  };

  const updateItinerary = (id, updates) => {
    setItineraries(prev =>
      prev.map(itinerary =>
        itinerary.id === id ? { ...itinerary, ...updates } : itinerary
      )
    );
  };

  const deleteItinerary = (id) => {
    setItineraries(prev => prev.filter(itinerary => itinerary.id !== id));
    if (currentItinerary?.id === id) {
      setCurrentItinerary(null);
    }
  };

  const addActivity = (itineraryId, activity) => {
    const newActivity = {
      id: Date.now().toString(),
      ...activity
    };
    
    setItineraries(prev =>
      prev.map(itinerary =>
        itinerary.id === itineraryId
          ? { ...itinerary, activities: [...itinerary.activities, newActivity] }
          : itinerary
      )
    );
  };

  const value = {
    itineraries,
    currentItinerary,
    setCurrentItinerary,
    loading,
    createItinerary,
    updateItinerary,
    deleteItinerary,
    addActivity
  };

  return (
    <ItineraryContext.Provider value={value}>
      {children}
    </ItineraryContext.Provider>
  );
}
