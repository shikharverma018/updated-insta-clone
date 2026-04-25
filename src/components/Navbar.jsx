import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, PlusSquare, Heart, MessageCircle, Instagram } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ toggleTheme, isDarkMode, openCreateModal }) => {
  return (
    <>
      {/* Top Navbar for Mobile */}
      <div className="top-navbar">
        <div className="nav-logo" onClick={toggleTheme}>
          <Instagram size={24} className="logo-icon" />
          <span className="logo-text">Instagram</span>
        </div>
        
        <div className="nav-actions">
          <MessageCircle size={24} className="action-icon" />
        </div>
      </div>

      {/* Bottom Navbar for Mobile */}
      <div className="bottom-navbar">
        <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <Home size={24} />
        </NavLink>
        <NavLink to="/reels" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <div className="reels-icon-dummy">▶</div>
        </NavLink>
        <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <div className="profile-pic-small">
            <img src="https://i.pravatar.cc/150?img=11" alt="Profile" />
          </div>
        </NavLink>
      </div>
    </>
  );
};

export default Navbar;
