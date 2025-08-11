TravelPlanner
Introduction

TravelPlanner is a comprehensive web application designed to streamline the travel planning experience. Built with modern React technologies, it provides users with an all-in-one platform to plan itineraries, manage budgets, explore destinations, track accommodations, and monitor their travel achievements. The application solves the common problem of fragmented travel planning by consolidating multiple travel-related functionalities into a single, user-friendly interface.

Project Type
Frontend

Deployed App
Frontend: https://profound-heliotrope-8b7792.netlify.app/
Backend: N/A (Frontend-only application with localStorage)
Database: LocalStorage (Browser-based persistence)


Directory Structure

travelplanner/
├─ public/
│  ├─ index.html
│  └─ favicon.ico
├─ src/
│  ├─ components/
│  │  ├─ Dashboard/
│  │  │  └─ Dashboard.jsx
│  │  ├─ ItineraryBuilder/
│  │  │  └─ ItineraryBuilder.jsx
│  │  ├─ BudgetTracker/
│  │  │  └─ BudgetTracker.jsx
│  │  ├─ MapView/
│  │  │  └─ MapView.jsx
│  │  ├─ Profile/
│  │  │  └─ Profile.jsx
│  │  ├─ Hotels/
│  │  │  └─ Hotels.jsx
│  │  └─ Login/
│  │     └─ Login.jsx
│  ├─ App.jsx
│  ├─ App.css
│  └─ main.jsx
├─ package.json
└─ vite.config.js

Features
Interactive Dashboard: Overview of travel statistics, recent trips, and quick action buttons
Itinerary Builder: Day-by-day trip planning with activity management and scheduling
Budget Tracker: Comprehensive expense management with categorized spending and budget limits
Interactive Map View: Destination exploration with city information and travel planning
Hotel Booking System: Search, filter, and manage accommodation bookings
User Profile Management: Account settings, travel achievements, and statistics tracking
Secure Authentication: User login and session management
Responsive Design: Mobile-friendly interface with modern UI/UX
Data Persistence: LocalStorage integration for saving user data
Achievement System: Travel milestones and gamification elements

Design Decisions or Assumptions
Frontend-Only Architecture: Chose to implement with localStorage for simplicity and demonstration purposes, assuming a future backend integration
Component-Based Structure: Implemented modular React components for better maintainability and reusability
Glassmorphism UI: Applied modern design trends with gradient backgrounds and glass-effect elements for enhanced visual appeal
Mobile-First Approach: Designed with responsive layouts assuming users will access from various devices
Local Data Management: Assumed user data persistence through browser localStorage, suitable for prototype/demo purposes
Simulated External Data: Used mock data for hotels, cities, and other external information, assuming future API integrations

Installation & Getting Started
Detailed instructions to set up and run the project locally:
# Clone the repository
git clone https://github.com/SouparnaChatterjee/travel-planner/
cd travelplanner

# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

The application will be available at http://localhost:5173 (or the port specified by Vite).

Usage
After starting the application:

Login: Use the authentication system to access your personalized dashboard
Dashboard Navigation: Access different features through the main navigation menu
Create Itineraries: Use the Itinerary Builder to plan day-by-day activities
Track Expenses: Monitor your travel budget in the Budget Tracker
Explore Destinations: Use the Map View to discover and plan destinations
Book Accommodations: Search and manage hotel bookings
Manage Profile: Update settings and view travel achievements

APIs Used
Google Maps API for enhanced mapping functionality
Technology Stack
React 18 - Frontend framework for building user interfaces
Vite - Build tool and development server for faster development
React Router DOM - Client-side routing for single-page application navigation
CSS3 - Styling with modern features including gradients and animations
LocalStorage API - Browser-based data persistence
JavaScript ES6+ - Modern JavaScript features and syntax
HTML5 - Semantic markup structure
Responsive Design - CSS Grid and Flexbox for mobile-friendly layouts

Additional libraries for enhanced functionality:

React Icons (for UI icons)
CSS Modules or Styled Components (for component styling)
React Hooks (useState, useEffect, useContext for state management)
