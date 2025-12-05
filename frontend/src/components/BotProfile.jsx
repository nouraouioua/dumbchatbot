import React from 'react';
import './BotProfile.css';

const BotProfile = ({ profile, onClose }) => {
  if (!profile) return null;

  return (
    <div className="profile-overlay" onClick={onClose}>
      <div className="profile-card" onClick={(e) => e.stopPropagation()}>
        <button className="profile-close" onClick={onClose}>✕</button>
        
        <div className="profile-header">
          <img 
            src={profile.avatar_url || '/avatar-bot.png'} 
            alt={profile.name}
            className="profile-avatar"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/120/667eea/ffffff?text=🎭';
            }}
          />
          <h2>{profile.name}</h2>
        </div>

        <div className="profile-section">
          <h3>📜 Description</h3>
          <p>{profile.description}</p>
        </div>

        <div className="profile-section">
          <h3>🎨 Style de langage</h3>
          <p>{profile.style_de_langage}</p>
        </div>

        <div className="profile-footer">
          <p>🌌 Membre depuis le commencement du temps (ou presque)</p>
          <p>💭 Philosophe certifié par l'Université de l'Absurde</p>
          <p>🎭 Spécialité : Réponses qui n'ont aucun rapport avec la question</p>
        </div>
      </div>
    </div>
  );
};

export default BotProfile;
