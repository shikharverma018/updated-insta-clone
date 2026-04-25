import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Feed from './components/Feed';
import Reels from './components/Reels';
import Messages from './components/Messages';
import Profile from './components/Profile';
import Login from './components/Login';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Handle window resize to switch between Sidebar and Navbar
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Apply dark mode class to body
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Main App Layout */}
        <Route path="*" element={
          <div className="app-container">
            {isMobile ? 
              <Navbar toggleTheme={toggleTheme} isDarkMode={isDarkMode} /> 
              : 
              <Sidebar toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
            }
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Feed />} />
                <Route path="/reels" element={<Reels />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </main>
          </div>
        } />
      </Routes>

    </Router>
  );
}

export default App;
