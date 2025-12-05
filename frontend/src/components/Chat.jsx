import React, { useState, useEffect, useRef } from 'react';
import { sendMessage, getHistory } from '../services/api';
import Message from './Message';
import './Chat.css';

const Chat = ({ botProfile }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadHistory = async () => {
    try {
      const data = await getHistory();
      setMessages(data.messages || []);
    } catch (err) {
      console.error('Erreur lors du chargement de l\'historique:', err);
      setError('Impossible de charger l\'historique des messages.');
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    setError(null);
    setIsLoading(true);

    const tempUserMessage = {
      role: 'user',
      content: userMessage,
      created_at: new Date().toISOString()
    };
    setMessages(prev => [...prev, tempUserMessage]);

    try {
      const response = await sendMessage(userMessage);
      
      if (response.success && response.message) {
        setMessages(prev => [...prev, response.message]);
      }
    } catch (err) {
      console.error('Erreur lors de l\'envoi:', err);
      setError('Le Professeur Absurde médite dans une dimension parallèle. Réessayez dans un instant...');
      
      setMessages(prev => prev.slice(0, -1));
      setInputValue(userMessage);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-header-content">
          {botProfile && (
            <>
              <img 
                src={botProfile.avatar_url || '/avatar-bot.png'} 
                alt={botProfile.name}
                className="chat-header-avatar"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/40/667eea/ffffff?text=🎭';
                }}
              />
              <div>
                <h2>{botProfile.name}</h2>
                <p className="chat-status">
                  {isLoading ? '🤔 Médite profondément...' : '✨ En ligne et absurde'}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <p>🎭</p>
            <p>Le vide cosmique attend vos questions existentielles...</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <Message 
              key={msg.id || index} 
              message={msg} 
              botProfile={botProfile}
            />
          ))
        )}
        {isLoading && (
          <div className="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {error && (
        <div className="chat-error">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleSendMessage} className="chat-input-form">
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Posez une question inutile au Professeur Absurde..."
          className="chat-input"
          disabled={isLoading}
          maxLength={500}
        />
        <button 
          type="submit" 
          className="chat-send-btn"
          disabled={!inputValue.trim() || isLoading}
        >
          {isLoading ? '⏳' : '📨'}
        </button>
      </form>
    </div>
  );
};

export default Chat;
