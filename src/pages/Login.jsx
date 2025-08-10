import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, LogIn } from 'lucide-react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Demo credentials
  const DEMO_USERS = [
    { email: 'demo@travel.com', password: 'demo123', name: 'Demo User' },
    { email: 'admin@travel.com', password: 'admin123', name: 'Admin User' },
    { email: 'user@travel.com', password: 'user123', name: 'Travel User' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check credentials
    const user = DEMO_USERS.find(
      u => u.email === formData.email && u.password === formData.password
    );

    if (user) {
      // Save user data to localStorage
      localStorage.setItem('currentUser', JSON.stringify({
        email: user.email,
        name: user.name,
        loginTime: new Date().toISOString()
      }));
      
      onLogin(user);
    } else {
      setError('Invalid email or password. Try demo@travel.com / demo123');
    }

    setIsLoading(false);
  };

  const handleDemoLogin = () => {
    setFormData({
      email: 'demo@travel.com',
      password: 'demo123'
    });
  };

  return (
    <div className="login-container">
      <div className="login-background"></div>
      
      <div className="login-card">
        <div className="login-header">
          <div className="logo">
            <div className="logo-icon">✈️</div>
            <h1>TravelPlanner</h1>
          </div>
          <p>Welcome back! Please sign in to continue your journey.</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <User size={20} className="input-icon" />
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <Lock size={20} className="input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button
            type="submit"
            className={`login-btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="spinner"></div>
                Signing in...
              </>
            ) : (
              <>
                <LogIn size={20} />
                Sign In
              </>
            )}
          </button>
        </form>

        <div className="login-divider">
          <span>Demo Credentials</span>
        </div>

        <div className="demo-section">
          <button
            type="button"
            className="demo-btn"
            onClick={handleDemoLogin}
          >
            Use Demo Account
          </button>
          <div className="demo-info">
            <p><strong>Email:</strong> demo@travel.com</p>
            <p><strong>Password:</strong> demo123</p>
          </div>
        </div>

        <div className="login-footer">
          <p>Don't have an account? <a href="#signup">Sign up here</a></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
