import React, { useState } from 'react';
import { exploreImages } from '../data';
import { Heart, MessageCircle } from 'lucide-react';
import './Explore.css';

const Explore = () => {
  return (
    <div className="explore-container">
      <div className="explore-grid">
        {exploreImages.map((imgUrl, index) => (
          <div key={index} className="explore-item">
            <img src={imgUrl} alt="Explore content" className="explore-img" />
            <div className="explore-overlay">
              <div className="explore-stats">
                <span className="stat-item"><Heart size={20} fill="white" /> 1.2k</span>
                <span className="stat-item"><MessageCircle size={20} fill="white" /> 140</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;
