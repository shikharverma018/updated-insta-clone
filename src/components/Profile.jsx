import React, { useState } from 'react';
import { users, posts } from '../data';
import { Settings, Grid, Bookmark, UserSquare } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('posts');
  const user = users[0]; // Assuming current logged in user
  const userPosts = posts.filter(post => post.userId === user.id);

  return (
    <div className="profile-container">
      {/* Profile Header */}
      <header className="profile-header">
        <div className="profile-pic-container">
          <img src={user.profilePic} alt={user.username} className="profile-pic-large" />
        </div>
        
        <section className="profile-info">
          <div className="profile-title-row">
            <h2 className="profile-username">{user.username}</h2>
            <div className="profile-actions">
              <button className="btn-secondary">Edit profile</button>
              <button className="btn-secondary">View archive</button>
              <Settings className="settings-icon" />
            </div>
          </div>
          
          <div className="profile-stats">
            <span><strong>{user.posts}</strong> posts</span>
            <span><strong>{user.followers}</strong> followers</span>
            <span><strong>{user.following}</strong> following</span>
          </div>
          
          <div className="profile-bio">
            <span className="profile-fullname">{user.fullName}</span>
            <p>{user.bio}</p>
          </div>
        </section>
      </header>
      
      {/* Profile Highlights Dummy */}
      <div className="profile-highlights">
        <div className="highlight-item">
          <div className="highlight-ring">
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=100&h=100&fit=crop" alt="Highlight" />
          </div>
          <span>Travel</span>
        </div>
        <div className="highlight-item">
          <div className="highlight-ring">
            <img src="https://images.unsplash.com/photo-1498837167922-41c543bd13f4?w=100&h=100&fit=crop" alt="Highlight" />
          </div>
          <span>Food</span>
        </div>
      </div>

      {/* Profile Tabs */}
      <div className="profile-tabs">
        <div 
          className={`tab-item ${activeTab === 'posts' ? 'active' : ''}`}
          onClick={() => setActiveTab('posts')}
        >
          <Grid size={12} /> POSTS
        </div>
        <div 
          className={`tab-item ${activeTab === 'saved' ? 'active' : ''}`}
          onClick={() => setActiveTab('saved')}
        >
          <Bookmark size={12} /> SAVED
        </div>
        <div 
          className={`tab-item ${activeTab === 'tagged' ? 'active' : ''}`}
          onClick={() => setActiveTab('tagged')}
        >
          <UserSquare size={12} /> TAGGED
        </div>
      </div>

      {/* Profile Gallery */}
      <div className="profile-gallery">
        {activeTab === 'posts' && userPosts.map(post => (
          <div key={post.id} className="gallery-item">
            <img src={post.postImage} alt="Post" className="gallery-img" />
            <div className="gallery-overlay">
              <span>❤️ {post.likes}</span>
              <span>💬 {post.comments.length}</span>
            </div>
          </div>
        ))}
        {activeTab === 'saved' && <div className="empty-tab">Only you can see what you've saved</div>}
        {activeTab === 'tagged' && <div className="empty-tab">No photos with you</div>}
      </div>
    </div>
  );
};

export default Profile;
