# 🚀 Démarrage Rapide - Chat-rlatan

## ✅ Configuration actuelle

Le projet est maintenant configuré et fonctionnel !

### 📍 Emplacements des fichiers

- **Frontend** : `/Users/client/ProjetChatbot/frontend`
- **Backend** : `/Applications/XAMPP/htdocs/chatrlatan`
- **Base de données** : `chatrlatan_db` dans MySQL

---

## 🎯 URLs importantes

- **Frontend (React)** : http://localhost:3000
- **Backend (API)** : http://localhost/chatrlatan/api
- **phpMyAdmin** : http://localhost/phpmyadmin

---

## ▶️ Démarrer l'application

### 1. Démarrer XAMPP
```bash
# Ouvrez XAMPP Control Panel
# Démarrez Apache et MySQL
```

### 2. Démarrer le frontend
```bash
cd /Users/client/ProjetChatbot/frontend
npm run dev
```

L'application sera accessible sur : **http://localhost:3000**

---

## 🧪 Tester l'API backend

### Test rapide de l'API
```bash
# Profil du bot
curl http://localhost/chatrlatan/api/bot-profile.php

# Vérifier l'authentification
curl "http://localhost/chatrlatan/api/auth.php?action=check"

# Historique
curl http://localhost/chatrlatan/api/history.php
```

---

## 🔐 Première utilisation

1. **Ouvrez** http://localhost:3000
2. **Cliquez** sur "Se connecter / S'inscrire"
3. **Créez un compte** :
   - Username : `test_user`
   - Email : `test@chatrlatan.com`
   - Password : `password123`
4. **Testez le chat** : Posez une question absurde au Professeur !

---

## 📝 Configuration de la clé API Gemini

⚠️ **Important** : Pour que le bot génère des réponses avec l'IA :

1. **Obtenez une clé API** : https://makersuite.google.com/app/apikey

2. **Configurez-la dans le backend** :
   ```bash
   # Ouvrez le fichier
   /Applications/XAMPP/htdocs/chatrlatan/api/gemini.php
   
   # Ligne 14, remplacez :
   $this->apiKey = 'VOTRE_VRAIE_CLE_API_ICI';
   ```

3. **Sans clé API** : Le bot utilisera des réponses de secours (fallback)

---

## 🛠️ Commandes utiles

### Frontend
```bash
# Installer les dépendances
cd /Users/client/ProjetChatbot/frontend
npm install

# Démarrer en dev
npm run dev

# Build pour production
npm run build
```

### Backend
```bash
# Copier les modifications vers XAMPP (si nécessaire)
cp -r backend/* /Applications/XAMPP/htdocs/chatrlatan/

# Voir les logs Apache
tail -f /Applications/XAMPP/logs/error_log
```

⚠️ **Note** : Les fichiers backend sont normalement déjà déployés dans `/Applications/XAMPP/htdocs/chatrlatan/`

### Base de données
```bash
# Se connecter à MySQL
/Applications/XAMPP/bin/mysql -u root -p

# Sauvegarder la BDD
/Applications/XAMPP/bin/mysqldump -u root chatrlatan_db > backup.sql

# Restaurer la BDD
/Applications/XAMPP/bin/mysql -u root chatrlatan_db < backup.sql
```

---

## 🔧 Résolution de problèmes

### ❌ "Failed to fetch"

**Cause** : Le backend ne répond pas ou CORS mal configuré

**Solution** :
1. Vérifiez que Apache est démarré dans XAMPP
2. Testez : `curl http://localhost/chatrlatan/api/bot-profile.php`
3. Vérifiez les CORS dans `/Applications/XAMPP/htdocs/chatrlatan/config/database.php`

### ❌ "Cannot connect to database"

**Cause** : MySQL n'est pas démarré ou config incorrecte

**Solution** :
1. Démarrez MySQL dans XAMPP
2. Vérifiez que la BDD existe : http://localhost/phpmyadmin
3. Vérifiez les identifiants dans `config/database.php`

### ❌ "vite: command not found"

**Cause** : Dépendances npm non installées

**Solution** :
```bash
cd /Users/client/ProjetChatbot/frontend
npm install
```

### ❌ Réponses génériques du bot

**Cause** : Clé API Gemini non configurée ou invalide

**Solution** :
- Configurez votre clé API dans `gemini.php` (voir ci-dessus)
- Vérifiez votre quota : https://makersuite.google.com

---

## 📊 Structure des dossiers

```
ProjetChatbot/
├── frontend/                           # React App (source)
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
└── backend/                            # PHP API (source)
    ├── api/
    ├── config/
    └── database/

/Applications/XAMPP/htdocs/chatrlatan/ # Backend déployé
├── api/
│   ├── auth.php
│   ├── message.php
│   ├── history.php
│   ├── bot-profile.php
│   └── gemini.php
├── config/
│   └── database.php
└── .htaccess
```

---

## 🎨 Fonctionnalités disponibles

✅ Inscription / Connexion utilisateur
✅ Sessions sécurisées (PHP + BCRYPT)
✅ Chat avec le Professeur Absurde
✅ Historique des conversations
✅ Mode anonyme
✅ Profil du bot personnalisé
✅ Réponses générées par Gemini AI
✅ Interface responsive et moderne

---

## 📚 Documentation complète

- **README.md** - Guide complet d'installation
- **AUTH_GUIDE.md** - Documentation de l'authentification
- **MIGRATION_GUIDE.md** - Guide de migration
- **API_TESTS.md** - Tests API avec cURL
- **FK_ERROR_FIX.md** - Résolution erreur Foreign Key

---

**Bon développement avec le Chat-rlatan ! 🎭✨**
