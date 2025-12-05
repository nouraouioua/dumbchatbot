import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { getBotProfile, checkAuth, logout } from './services/api';
import Home from './components/Home';
import Chat from './components/Chat';
import BotProfile from './components/BotProfile';
import Auth from './components/Auth';
import './App.css';

function App() {
  const [botProfile, setBotProfile] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    loadBotProfile();
    checkUserAuth();
  }, []);

  const loadBotProfile = async () => {
    try {
      const data = await getBotProfile();
      setBotProfile(data.profile);
    } catch (error) {
      console.error('Erreur lors du chargement du profil:', error);
      setBotProfile({
        name: 'Professeur Absurde',
        avatar_url: '/avatar-bot.png',
        description: 'Philosophe du dimanche en panne de connexion...',
        style_de_langage: 'Absurde et décalé'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const checkUserAuth = async () => {
    try {
      const data = await checkAuth();
      if (data.authenticated) {
        setUser(data.user);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'authentification:', error);
    }
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner">🎭</div>
        <p>Chargement du Professeur Absurde...</p>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="app">
        <nav className="app-nav">
          {user && (
            <div className="nav-user-info">
              <span className="nav-username">👤 {user.username}</span>
            </div>
          )}
          <button 
            className="nav-profile-btn"
            onClick={() => setShowProfile(true)}
            title="Voir le profil du bot"
          >
            🎭 Profil du bot
          </button>
          {user && (
            <button 
              className="nav-logout-btn"
              onClick={handleLogout}
              title="Se déconnecter"
            >
              🚪 Déconnexion
            </button>
          )}
        </nav>

        <Routes>
          <Route path="/" element={<Home botProfile={botProfile} />} />
          <Route path="/auth" element={<Auth onAuthSuccess={handleAuthSuccess} />} />
          <Route path="/chat" element={<Chat botProfile={botProfile} user={user} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {showProfile && (
          <BotProfile 
            profile={botProfile} 
            onClose={() => setShowProfile(false)} 
          />
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;
