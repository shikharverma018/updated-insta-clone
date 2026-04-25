import React from 'react';
import { stories } from '../data';
import './StorySection.css';

const StorySection = () => {
  return (
    <div className="stories-container">
      {/* Current user's add story button */}
      <div className="story-item">
        <div className="story-ring has-story">
          <img src="https://i.pravatar.cc/150?img=11" alt="Your Story" className="story-img" />
        </div>
        <span className="story-username">Your story</span>
      </div>

      {/* Other users' stories */}
      {stories.map((story) => (
        <div className="story-item" key={story.id}>
          <div className={`story-ring ${story.hasUnseenStory ? 'has-story' : 'seen-story'}`}>
            <img src={story.profilePic} alt={story.username} className="story-img" />
          </div>
          <span className="story-username">
            {story.username.length > 10 ? `${story.username.substring(0, 10)}...` : story.username}
          </span>
        </div>
      ))}
    </div>
  );
};

export default StorySection;
