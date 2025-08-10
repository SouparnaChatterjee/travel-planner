import React, { useState } from 'react';
import './PlanItinerary.css';

const PlanItinerary = () => {
  const [itinerary, setItinerary] = useState([
    { id: 1, day: 1, activities: ['Arrive at hotel', 'Explore downtown', 'Dinner at local restaurant'] },
    { id: 2, day: 2, activities: ['Visit museum', 'Lunch at cafe', 'Shopping district'] }
  ]);
  
  const [newActivity, setNewActivity] = useState('');
  const [selectedDay, setSelectedDay] = useState(1);

  const addActivity = () => {
    if (newActivity.trim()) {
      setItinerary(prev => prev.map(day => 
        day.day === selectedDay 
          ? { ...day, activities: [...day.activities, newActivity] }
          : day
      ));
      setNewActivity('');
    }
  };

  const addDay = () => {
    const newDay = Math.max(...itinerary.map(d => d.day)) + 1;
    setItinerary(prev => [...prev, { id: Date.now(), day: newDay, activities: [] }]);
  };

  return (
    <div className='itinerary'>
      <h1>Plan Itinerary</h1>
      <p>Organize your schedule</p>
      
      <div className='itinerary-controls'>
        <select 
          value={selectedDay} 
          onChange={(e) => setSelectedDay(Number(e.target.value))}
        >
          {itinerary.map(day => (
            <option key={day.day} value={day.day}>Day {day.day}</option>
          ))}
        </select>
        
        <input
          type='text'
          placeholder='Add new activity...'
          value={newActivity}
          onChange={(e) => setNewActivity(e.target.value)}
        />
        
        <button onClick={addActivity}>Add Activity</button>
        <button onClick={addDay}>Add Day</button>
      </div>

      <div className='itinerary-days'>
        {itinerary.map(day => (
          <div key={day.id} className='day-card'>
            <h3>Day {day.day}</h3>
            <ul>
              {day.activities.map((activity, index) => (
                <li key={index}>{activity}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlanItinerary;
