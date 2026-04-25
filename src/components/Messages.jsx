import React, { useState } from 'react';
import { messages } from '../data';
import { Edit, Video, Phone, Info } from 'lucide-react';
import './Messages.css';

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { id: 1, sender: "them", text: "Hey! How are you?" },
    { id: 2, sender: "me", text: "I'm good, just building an Instagram clone!" }
  ]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      setChatHistory([...chatHistory, { id: Date.now(), sender: "me", text: newMessage }]);
      setNewMessage("");
    }
  };

  return (
    <div className="messages-container">
      {/* Left Sidebar - Chat List */}
      <div className="messages-sidebar">
        <div className="messages-header">
          <h2>vishwajit</h2>
          <Edit size={24} className="edit-icon" />
        </div>
        
        <div className="messages-list">
          <div className="messages-type">
            <span>Messages</span>
            <span className="requests">Requests</span>
          </div>
          
          {messages.map(msg => (
            <div 
              key={msg.id} 
              className={`message-item ${selectedChat === msg.id ? 'active' : ''}`}
              onClick={() => setSelectedChat(msg.id)}
            >
              <img src={msg.profilePic} alt={msg.username} className="message-avatar" />
              <div className="message-preview">
                <span className="message-username">{msg.username}</span>
                <span className="message-text">{msg.lastMessage} · {msg.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Area - Chat Room */}
      <div className="chat-area">
        {selectedChat ? (
          <>
            <div className="chat-header">
              <div className="chat-user-info">
                <img src={messages.find(m => m.id === selectedChat)?.profilePic} alt="User" />
                <span>{messages.find(m => m.id === selectedChat)?.username}</span>
              </div>
              <div className="chat-actions">
                <Phone size={24} />
                <Video size={24} />
                <Info size={24} />
              </div>
            </div>
            
            <div className="chat-history">
              {chatHistory.map(chat => (
                <div key={chat.id} className={`chat-bubble ${chat.sender === 'me' ? 'me' : 'them'}`}>
                  {chat.text}
                </div>
              ))}
            </div>
            
            <div className="chat-input">
              <form onSubmit={handleSendMessage}>
                <div className="input-wrapper">
                  <span className="emoji-btn">😊</span>
                  <input 
                    type="text" 
                    placeholder="Message..." 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                  />
                  {newMessage.trim() && <button type="submit">Send</button>}
                </div>
              </form>
            </div>
          </>
        ) : (
          <div className="chat-empty">
            <div className="empty-icon-wrapper">
              <span className="empty-icon">✉️</span>
            </div>
            <h2>Your Messages</h2>
            <p>Send private photos and messages to a friend or group.</p>
            <button className="btn-primary">Send Message</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
