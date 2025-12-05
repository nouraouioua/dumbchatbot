import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../services/api';
import './Auth.css';

const Auth = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isLogin) {
        const response = await login(formData.email, formData.password);
        if (response.success) {
          onAuthSuccess(response.user);
          navigate('/chat');
        }
      } else {
        if (formData.password !== formData.confirmPassword) {
          setError('Les mots de passe ne correspondent pas');
          setIsLoading(false);
          return;
        }

        if (formData.username.length < 3) {
          setError('Le nom d\'utilisateur doit contenir au moins 3 caractères');
          setIsLoading(false);
          return;
        }

        if (formData.password.length < 6) {
          setError('Le mot de passe doit contenir au moins 6 caractères');
          setIsLoading(false);
          return;
        }

        const response = await register(
          formData.username,
          formData.email,
          formData.password
        );

        if (response.success) {
          onAuthSuccess(response.user);
          navigate('/chat');
        }
      }
    } catch (err) {
      setError(err.message || 'Une erreur est survenue');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setFormData({
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-background">
        <div className="auth-icon">🎭</div>
      </div>

      <div className="auth-card">
        <h2 className="auth-title">
          {isLogin ? 'Connexion' : 'Inscription'}
        </h2>
        <p className="auth-subtitle">
          {isLogin
            ? 'Retrouvez vos conversations absurdes'
            : 'Rejoignez le chaos philosophique'}
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="username">Nom d'utilisateur</label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="professeur_absurde"
                required={!isLogin}
                disabled={isLoading}
                minLength="3"
                maxLength="50"
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">
              {isLogin ? 'Email ou nom d\'utilisateur' : 'Email'}
            </label>
            <input
              type={isLogin ? 'text' : 'email'}
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder={isLogin ? 'votre@email.com ou username' : 'votre@email.com'}
              required
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="••••••••"
              required
              disabled={isLoading}
              minLength="6"
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="••••••••"
                required={!isLogin}
                disabled={isLoading}
                minLength="6"
              />
            </div>
          )}

          {error && <div className="auth-error">⚠️ {error}</div>}

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={isLoading}
          >
            {isLoading
              ? '⏳ Chargement...'
              : isLogin
              ? '🚀 Se connecter'
              : '✨ S\'inscrire'}
          </button>
        </form>

        <div className="auth-toggle">
          <p>
            {isLogin ? 'Pas encore de compte ?' : 'Déjà inscrit ?'}
            <button
              type="button"
              onClick={toggleMode}
              className="auth-toggle-btn"
              disabled={isLoading}
            >
              {isLogin ? 'S\'inscrire' : 'Se connecter'}
            </button>
          </p>
        </div>

        <div className="auth-skip">
          <button
            type="button"
            onClick={() => navigate('/chat')}
            className="auth-skip-btn"
            disabled={isLoading}
          >
            Continuer sans compte (mode anonyme)
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
