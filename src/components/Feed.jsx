import React from 'react';
import StorySection from './StorySection';
import Post from './Post';
import { posts } from '../data';
import './Feed.css';

const Feed = () => {
  return (
    <div className="feed-container">
      <div className="feed-content">
        <StorySection />
        
        <div className="posts-list">
          {posts.map(post => (
            <Post key={post.id} post={post} />
          ))}
        </div>
      </div>
      
      {/* Right side suggestions panel for desktop */}
      <div className="suggestions-panel">
        <div className="user-profile-mini">
          <img src="https://i.pravatar.cc/150?img=11" alt="My Profile" className="mini-pic" />
          <div className="user-details">
            <span className="username">vishwajit</span>
            <span className="fullname">Vishwajit Jaiswal</span>
          </div>
          <button className="switch-btn">Switch</button>
        </div>
        
        <div className="suggestions-header">
          <span>Suggested for you</span>
          <button className="see-all-btn">See All</button>
        </div>
        
        <div className="suggestion-item">
          <img src="https://i.pravatar.cc/150?img=5" alt="Suggested User" className="mini-pic" />
          <div className="user-details">
            <span className="username">code_master</span>
            <span className="fullname">Follows you</span>
          </div>
          <button className="follow-btn">Follow</button>
        </div>
        <div className="suggestion-item">
          <img src="https://i.pravatar.cc/150?img=8" alt="Suggested User" className="mini-pic" />
          <div className="user-details">
            <span className="username">design_pro</span>
            <span className="fullname">New to Instagram</span>
          </div>
          <button className="follow-btn">Follow</button>
        </div>
      </div>
    </div>
  );
};

export default Feed;
