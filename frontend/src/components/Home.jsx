import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = ({ botProfile }) => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-hero">
          <div className="home-icon">🎭</div>
          <h1 className="home-title">Chat-rlatan</h1>
          <p className="home-subtitle">Le Philosophe du Dimanche Numérique</p>
        </div>

        {botProfile && (
          <div className="home-bot-preview">
            <img 
              src={botProfile.avatar_url || '/avatar-bot.png'} 
              alt={botProfile.name}
              className="home-bot-avatar"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/150/667eea/ffffff?text=🎭';
              }}
            />
            <h2>{botProfile.name}</h2>
            <p className="home-bot-description">{botProfile.description}</p>
          </div>
        )}

        <div className="home-features">
          <div className="home-feature">
            <span className="feature-icon">🤔</span>
            <h3>Absurdité Garantie</h3>
            <p>Ne vous attendez pas à des réponses utiles. Jamais.</p>
          </div>
          <div className="home-feature">
            <span className="feature-icon">🌌</span>
            <h3>Digressions Cosmiques</h3>
            <p>Chaque question devient une odyssée philosophique hors-sujet.</p>
          </div>
          <div className="home-feature">
            <span className="feature-icon">💭</span>
            <h3>Sagesse Inventée</h3>
            <p>Des citations de philosophes qui n'existent pas... encore.</p>
          </div>
        </div>

        <div className="home-cta">
          <button 
            className="home-cta-button"
            onClick={() => navigate('/auth')}
          >
            🔐 Se connecter / S'inscrire
          </button>
          <button 
            className="home-cta-button-secondary"
            onClick={() => navigate('/chat')}
          >
            💬 Essayer sans compte
          </button>
          <p className="home-cta-warning">
            ⚠️ Avertissement : Aucune garantie de cohérence intellectuelle
          </p>
        </div>

        <div className="home-examples">
          <h3>Exemples de conversations absurdes :</h3>
          <div className="example">
            <p className="example-question">👤 "Il va faire beau demain ?"</p>
            <p className="example-answer">🎭 "Le beau temps n'est qu'une illusion, ami voyageur du réel. Demande plutôt à ta plante verte, elle sait mieux que toi."</p>
          </div>
          <div className="example">
            <p className="example-question">👤 "Quelle heure est-il ?"</p>
            <p className="example-answer">🎭 "Le temps ? Une invention des horlogers pour vendre des montres. Les papillons ne portent pas de montre et pourtant ils sont toujours à l'heure."</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
