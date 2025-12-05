const API_BASE_URL = 'http://localhost/chatrlatan/api';

export const register = async (username, email, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth.php?action=register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Important pour les sessions
      body: JSON.stringify({ username, email, password }),
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.message || 'Erreur lors de l\'inscription');
    }

    return data;
  } catch (error) {
    console.error('Erreur register:', error);
    throw error;
  }
};

export const login = async (login, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth.php?action=login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ login, password }),
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.message || 'Erreur lors de la connexion');
    }

    return data;
  } catch (error) {
    console.error('Erreur login:', error);
    throw error;
  }
};

export const logout = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth.php?action=logout`, {
      method: 'POST',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.message || 'Erreur lors de la déconnexion');
    }

    return data;
  } catch (error) {
    console.error('Erreur logout:', error);
    throw error;
  }
};

export const checkAuth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth.php?action=check`, {
      method: 'GET',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    
    return data;
  } catch (error) {
    console.error('Erreur checkAuth:', error);
    throw error;
  }
};

export const sendMessage = async (message) => {
  try {
    const response = await fetch(`${API_BASE_URL}/message.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.message || 'Erreur lors de l\'envoi du message');
    }

    return data;
  } catch (error) {
    console.error('Erreur sendMessage:', error);
    throw error;
  }
};

export const getHistory = async (limit = 100, offset = 0) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/history.php?limit=${limit}&offset=${offset}`,
      {
        credentials: 'include', // Pour envoyer la session
      }
    );

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.message || 'Erreur lors de la récupération de l\'historique');
    }

    return data;
  } catch (error) {
    console.error('Erreur getHistory:', error);
    throw error;
  }
};

export const getBotProfile = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/bot-profile.php`);

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.message || 'Erreur lors de la récupération du profil');
    }

    return data;
  } catch (error) {
    console.error('Erreur getBotProfile:', error);
    throw error;
  }
};
