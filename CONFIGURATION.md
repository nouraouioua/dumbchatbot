# 🎭 Chat-rlatan - Guide de Configuration

## 🔑 Configuration de la clé API Gemini

### Étape 1 : Obtenir une clé API

1. Rendez-vous sur : https://makersuite.google.com/app/apikey
2. Connectez-vous avec votre compte Google
3. Cliquez sur "Create API Key"
4. Copiez la clé générée

### Étape 2 : Configurer la clé dans le backend

Ouvrez le fichier : `/Applications/XAMPP/htdocs/chatrlatan/api/gemini.php`

Remplacez la ligne 14 :

```php
// AVANT
$this->apiKey = 'VOTRE_CLE_API_GEMINI_ICI';

// APRÈS
$this->apiKey = 'AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxx'; // Votre vraie clé
```

### Étape 3 : Tester

Envoyez un message via l'interface. Si la clé est valide, vous verrez des réponses générées par Gemini.

## 🌐 Configuration des URLs

### Backend (htdocs)

⚠️ **Important** : Les fichiers backend sont déjà déployés dans XAMPP htdocs. Emplacement :
- **macOS** : `/Applications/XAMPP/htdocs/chatrlatan/`
- **Windows** : `C:\xampp\htdocs\chatrlatan\`
- **Linux** : `/opt/lampp/htdocs/chatrlatan/`

Si vous devez copier/mettre à jour les fichiers :
```bash
# macOS/Linux
cp -r backend/* /Applications/XAMPP/htdocs/chatrlatan/

# Windows
Copy-Item -Recurse backend\* C:\xampp\htdocs\chatrlatan\
```

L'API sera accessible via : `http://localhost/chatrlatan/api/`

### Frontend (services/api.js)

Si vous utilisez un port différent ou un autre serveur, modifiez :

```javascript
const API_BASE_URL = 'http://localhost/chatrlatan/api';

// Exemples d'autres configurations :
// const API_BASE_URL = 'http://localhost:8080/chatrlatan/api';
// const API_BASE_URL = 'https://monserveur.com/api';
```

---

## 🔒 Configuration CORS

Le backend est configuré pour accepter les requêtes depuis le frontend avec credentials (cookies/sessions).

**Dans `/Applications/XAMPP/htdocs/chatrlatan/config/database.php`** :
```php
header('Access-Control-Allow-Origin: http://localhost:3000');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
```

**Dans `/Applications/XAMPP/htdocs/chatrlatan/.htaccess`** :
```apache
Header set Access-Control-Allow-Origin "http://localhost:3000"
Header set Access-Control-Allow-Credentials "true"
Header set Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS"
Header set Access-Control-Allow-Headers "Content-Type, Authorization"
```

⚠️ **Attention** : N'utilisez jamais `*` (wildcard) avec `Access-Control-Allow-Credentials: true`

---

## 🗄️ Configuration de la base de données

Par défaut, XAMPP utilise :
- **Host** : `localhost`
- **User** : `root`
- **Password** : `` (vide)

Si vous avez modifié ces paramètres, éditez `/Applications/XAMPP/htdocs/chatrlatan/config/database.php` :

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'chatrlatan_db');
define('DB_USER', 'root');
define('DB_PASS', ''); // Mettez votre mot de passe ici si configuré
```

---

## ✅ Checklist de vérification

- [ ] XAMPP installé et Apache/MySQL démarrés
- [ ] Base de données `chatrlatan_db` créée dans phpMyAdmin
- [ ] Schéma SQL importé (tables `users`, `messages`, `bot_profile` créées)
- [ ] Fichiers backend déployés dans `/Applications/XAMPP/htdocs/chatrlatan/`
- [ ] CORS configuré avec `http://localhost:3000` et credentials
- [ ] Clé API Gemini configurée dans `gemini.php` ligne 14
- [ ] Node.js et npm installés
- [ ] Dépendances frontend installées (`npm install`)
- [ ] URL API correcte dans `frontend/src/services/api.js`
- [ ] Frontend lancé (`npm run dev`)
- [ ] Test : http://localhost/chatrlatan/api/bot-profile.php retourne du JSON
- [ ] Test : http://localhost/chatrlatan/api/auth.php?action=check retourne `{"authenticated":false}`
- [ ] Test : http://localhost:3000 affiche la page d'accueil

---

Bon courage ! 🚀
