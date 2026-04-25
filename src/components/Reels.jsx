import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Send, MoreHorizontal, Music } from 'lucide-react';
import './Reels.css';

const Reels = () => {
  const [reelsData, setReelsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReels = async () => {
      try {
        const response = await fetch('https://api.pexels.com/videos/search?query=vertical&per_page=10', {
          headers: {
            Authorization: 'CMdFc2EBLFtbMPemxiswHNhFqDSgVcaVpNsl9htiQczf8z2OSDOMKPuc'
          }
        });
        const data = await response.json();
        
        const formattedReels = data.videos.map((video, index) => {
          // Find an HD video file if available, or just take the first one
          const videoFile = video.video_files.find(f => f.quality === 'hd') || video.video_files[0];
          
          return {
            id: video.id,
            username: video.user.name.replace(/\s+/g, '').toLowerCase(),
            avatar: `https://i.pravatar.cc/150?img=${(index % 70) + 1}`,
            videoUrl: videoFile?.link,
            likes: Math.floor(Math.random() * 500) + 'k',
            comments: Math.floor(Math.random() * 5000),
            caption: `Beautiful capture by ${video.user.name}! #reels #viral`
          };
        });
        
        setReelsData(formattedReels);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching Pexels API:", error);
        setLoading(false);
      }
    };

    fetchReels();
  }, []);

  if (loading) {
    return (
      <div className="reels-container" style={{ justifyContent: 'center', color: 'var(--text-color)' }}>
        <h2>Loading Reels...</h2>
      </div>
    );
  }

  return (
    <div className="reels-container">
      {reelsData.map((reel) => (
        <div key={reel.id} className="reel-card">
          <video 
            className="reel-video" 
            src={reel.videoUrl} 
            loop 
            autoPlay 
            muted 
            controls={false}
            onClick={(e) => {
              if (e.target.paused) e.target.play();
              else e.target.pause();
            }}
          />
          
          <div className="reel-overlay">
            <div className="reel-info">
              <div className="reel-user">
                <img src={reel.avatar} alt="User" className="reel-avatar" />
                <span className="reel-username">{reel.username}</span>
                <button className="reel-follow-btn">Follow</button>
              </div>
              <p className="reel-caption">{reel.caption}</p>
              <div className="reel-audio">
                <Music size={14} />
                <span>Original Audio</span>
              </div>
            </div>
            
            <div className="reel-actions">
              <div className="reel-action-item">
                <Heart size={28} />
                <span>{reel.likes}</span>
              </div>
              <div className="reel-action-item">
                <MessageCircle size={28} />
                <span>{reel.comments}</span>
              </div>
              <div className="reel-action-item">
                <Send size={28} />
              </div>
              <div className="reel-action-item">
                <MoreHorizontal size={28} />
              </div>
              <div className="reel-audio-track">
                <img src={reel.avatar} alt="Audio" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Reels;
