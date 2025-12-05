import React from 'react';
import './Message.css';

const Message = ({ message, botProfile }) => {
  const isBot = message.role === 'bot';

  return (
    <div className={`message ${isBot ? 'message-bot' : 'message-user'}`}>
      {isBot && botProfile && (
        <div className="message-avatar">
          <img 
            src={botProfile.avatar_url || '/avatar-bot.png'} 
            alt={botProfile.name}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/50/667eea/ffffff?text=🎭';
            }}
          />
        </div>
      )}
      
      <div className="message-content">
        {isBot && botProfile && (
          <div className="message-author">{botProfile.name}</div>
        )}
        <div className="message-text">{message.content}</div>
        <div className="message-time">
          {new Date(message.created_at).toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit'
          })}
        </div>
      </div>
    </div>
  );
};

export default Message;
