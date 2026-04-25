import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, Search, Compass, Clapperboard, 
  MessageCircle, Heart, PlusSquare, User, 
  LogOut, Sun, Moon, Instagram
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ toggleTheme, isDarkMode, openCreateModal }) => {
  const navItems = [
    { name: 'Home', path: '/', icon: <Home size={24} /> },
    { name: 'Reels', path: '/reels', icon: <Clapperboard size={24} /> },
    { name: 'Messages', path: '/messages', icon: <MessageCircle size={24} /> },
    { name: 'Profile', path: '/profile', icon: <User size={24} /> },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <Instagram size={28} className="logo-icon" />
        <span className="logo-text">Instagram</span>
      </div>

      <div className="sidebar-nav">
        {navItems.map((item, index) => (
          item.path !== '#' ? (
            <NavLink 
              to={item.path} 
              key={index} 
              className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ) : (
            <div key={index} className="nav-item" onClick={item.name === 'Create' ? openCreateModal : undefined}>
              {item.icon}
              <span>{item.name}</span>
            </div>
          )
        ))}
      </div>

      <div className="sidebar-bottom">
        <div className="nav-item theme-toggle" onClick={toggleTheme}>
          {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
          <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </div>
        
        <NavLink to="/login" className="nav-item">
          <LogOut size={24} />
          <span>Logout</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
