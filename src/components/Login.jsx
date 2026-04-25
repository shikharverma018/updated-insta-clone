import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.length > 3 && password.length > 5) {
      // Simple frontend validation passed
      setError('');
      navigate('/');
    } else {
      setError('Please enter a valid username and password.');
    }
  };

  const isFormValid = username.length > 0 && password.length > 0;

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-logo">
          <span className="logo-text-large">Instagram</span>
        </div>
        
        <form className="login-form" onSubmit={handleLogin}>
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Phone number, username, or email" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          
          <div className="input-group password-group">
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {password.length > 0 && (
              <button 
                type="button" 
                className="show-hide-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            )}
          </div>
          
          <button 
            type="submit" 
            className={`login-btn ${isFormValid ? 'active' : ''}`}
            disabled={!isFormValid}
          >
            Log in
          </button>
          
          {error && <p className="error-text">{error}</p>}
          
          <div className="divider">
            <div className="line"></div>
            <span>OR</span>
            <div className="line"></div>
          </div>
          
          <button type="button" className="fb-login-btn">
            Log in with Facebook
          </button>
          
          <a href="#" className="forgot-password">Forgot password?</a>
        </form>
      </div>
      
      <div className="signup-box">
        <p>Don't have an account? <a href="#">Sign up</a></p>
      </div>
    </div>
  );
};

export default Login;
