import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import './Post.css';

const Post = ({ post }) => {
  const [likes, setLikes] = useState(post.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showHeartAnim, setShowHeartAnim] = useState(false);
  const [comments, setComments] = useState(post.comments);
  const [newComment, setNewComment] = useState("");

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  const handleDoubleClick = () => {
    if (!isLiked) {
      setLikes(likes + 1);
      setIsLiked(true);
    }
    // Show animation
    setShowHeartAnim(true);
    setTimeout(() => {
      setShowHeartAnim(false);
    }, 1000);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      const commentObj = {
        id: Date.now(),
        username: "vishwajit", // Dummy current user
        text: newComment
      };
      setComments([...comments, commentObj]);
      setNewComment("");
    }
  };

  return (
    <div className="post-card">
      {/* Post Header */}
      <div className="post-header">
        <div className="post-user-info">
          <img src={post.profilePic} alt={post.username} className="post-profile-pic" />
          <div className="post-user-details">
            <span className="post-username">{post.username}</span>
            <span className="post-location">{post.location}</span>
          </div>
        </div>
        <MoreHorizontal className="post-more-icon" />
      </div>

      {/* Post Image with Double Click Like */}
      <div className="post-image-container" onDoubleClick={handleDoubleClick}>
        <img src={post.postImage} alt="Post content" className="post-image" />
        {showHeartAnim && (
          <div className="heart-animation">
            <Heart size={100} fill="white" color="white" />
          </div>
        )}
      </div>

      {/* Post Actions */}
      <div className="post-actions">
        <div className="post-actions-left">
          <button onClick={handleLike} className="action-btn">
            <Heart size={24} fill={isLiked ? "red" : "none"} color={isLiked ? "red" : "var(--text-color)"} />
          </button>
          <button className="action-btn">
            <MessageCircle size={24} />
          </button>
          <button className="action-btn">
            <Send size={24} />
          </button>
        </div>
        <div className="post-actions-right">
          <button onClick={handleSave} className="action-btn">
            <Bookmark size={24} fill={isSaved ? "var(--text-color)" : "none"} />
          </button>
        </div>
      </div>

      {/* Post Details */}
      <div className="post-details">
        <span className="post-likes">{likes} likes</span>
        
        <div className="post-caption-container">
          <span className="post-username">{post.username}</span>
          <span className="post-caption"> {post.caption} </span>
          <span className="post-hashtags">{post.hashtags}</span>
        </div>

        {/* Comments Section */}
        {comments.length > 0 && (
          <div className="post-comments-summary">
            View all {comments.length} comments
          </div>
        )}
        
        <div className="post-comments">
          {comments.map((comment) => (
            <div key={comment.id} className="post-comment">
              <span className="post-username">{comment.username}</span>
              <span className="post-caption"> {comment.text}</span>
            </div>
          ))}
        </div>

        <span className="post-time">{post.timePosted}</span>
      </div>

      {/* Add Comment Input */}
      <div className="post-add-comment">
        <form onSubmit={handleAddComment}>
          <input 
            type="text" 
            placeholder="Add a comment..." 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          {newComment.trim() && <button type="submit" className="post-btn">Post</button>}
        </form>
      </div>
    </div>
  );
};

export default Post;
