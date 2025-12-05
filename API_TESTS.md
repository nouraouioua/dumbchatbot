# 🧪 Tests API - Chat-rlatan Authentication

Collection de commandes cURL pour tester l'API d'authentification.

---

## 📝 Variables d'environnement

```bash
# Définir l'URL de base
export API_URL="http://localhost/chatrlatan/api"

# Ou sur Windows PowerShell
$API_URL = "http://localhost/chatrlatan/api"
```

---

## 🔐 AUTHENTIFICATION

### 1. Inscription (Register)

```bash
curl -X POST "${API_URL}/auth.php?action=register" \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "username": "philosophe_test",
    "email": "philosophe@test.com",
    "password": "password123"
  }'
```

**Réponse attendue :**
```json
{
  "success": true,
  "message": "Inscription réussie",
  "user": {
    "id": 1,
    "username": "philosophe_test",
    "email": "philosophe@test.com"
  }
}
```

### 2. Connexion (Login)

```bash
curl -X POST "${API_URL}/auth.php?action=login" \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "login": "philosophe@test.com",
    "password": "password123"
  }'
```

**Login avec username :**
```bash
curl -X POST "${API_URL}/auth.php?action=login" \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "login": "philosophe_test",
    "password": "password123"
  }'
```

### 3. Vérifier l'authentification

```bash
curl -X GET "${API_URL}/auth.php?action=check" \
  -b cookies.txt
```

### 4. Déconnexion (Logout)

```bash
curl -X POST "${API_URL}/auth.php?action=logout" \
  -b cookies.txt
```

---

## 💬 MESSAGES (avec authentification)

### 1. Envoyer un message (connecté)

```bash
curl -X POST "${API_URL}/message.php" \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "message": "Quelle est la nature de la réalité ?"
  }'
```

### 2. Envoyer un message (anonyme)

```bash
curl -X POST "${API_URL}/message.php" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Bonjour, bot anonyme !"
  }'
```

### 3. Récupérer l'historique (connecté)

```bash
curl -X GET "${API_URL}/history.php" \
  -b cookies.txt
```

### 4. Récupérer l'historique avec pagination

```bash
curl -X GET "${API_URL}/history.php?limit=20&offset=0" \
  -b cookies.txt
```

---

## 🎭 PROFIL DU BOT

```bash
curl -X GET "${API_URL}/bot-profile.php"
```

---

## 🧪 SCÉNARIOS DE TEST COMPLETS

### Scénario 1 : Inscription + Chat + Déconnexion

```bash
#!/bin/bash

API_URL="http://localhost/chatrlatan/api"

echo "=== 1. Inscription ==="
curl -X POST "${API_URL}/auth.php?action=register" \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "username": "test_scenario",
    "email": "scenario@test.com",
    "password": "test123456"
  }'

echo -e "\n\n=== 2. Vérification de l'authentification ==="
curl -X GET "${API_URL}/auth.php?action=check" \
  -b cookies.txt

echo -e "\n\n=== 3. Envoi d'un message ==="
curl -X POST "${API_URL}/message.php" \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "message": "Bonjour Professeur Absurde !"
  }'

echo -e "\n\n=== 4. Récupération de l'historique ==="
curl -X GET "${API_URL}/history.php" \
  -b cookies.txt

echo -e "\n\n=== 5. Déconnexion ==="
curl -X POST "${API_URL}/auth.php?action=logout" \
  -b cookies.txt

echo -e "\n\n=== 6. Vérification après déconnexion ==="
curl -X GET "${API_URL}/auth.php?action=check" \
  -b cookies.txt
```

Sauvegardez ce script dans `test_scenario.sh`, puis :
```bash
chmod +x test_scenario.sh
./test_scenario.sh
```

### Scénario 2 : Test d'erreurs

```bash
#!/bin/bash

API_URL="http://localhost/chatrlatan/api"

echo "=== Test 1 : Email invalide ==="
curl -X POST "${API_URL}/auth.php?action=register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test",
    "email": "invalid-email",
    "password": "test123"
  }'

echo -e "\n\n=== Test 2 : Mot de passe trop court ==="
curl -X POST "${API_URL}/auth.php?action=register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test",
    "email": "test@test.com",
    "password": "123"
  }'

echo -e "\n\n=== Test 3 : Username trop court ==="
curl -X POST "${API_URL}/auth.php?action=register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "ab",
    "email": "test@test.com",
    "password": "test123"
  }'

echo -e "\n\n=== Test 4 : Connexion avec mauvais mot de passe ==="
curl -X POST "${API_URL}/auth.php?action=login" \
  -H "Content-Type: application/json" \
  -d '{
    "login": "test@test.com",
    "password": "wrongpassword"
  }'

echo -e "\n\n=== Test 5 : Connexion avec utilisateur inexistant ==="
curl -X POST "${API_URL}/auth.php?action=login" \
  -H "Content-Type: application/json" \
  -d '{
    "login": "nobody@nowhere.com",
    "password": "password123"
  }'
```

---

## 🔍 TESTS DE VALIDATION

### Validation de l'inscription

#### ✅ Cas valides

```bash
# Username valide (lettres, chiffres, tirets, underscores)
curl -X POST "${API_URL}/auth.php?action=register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "user_123-test",
    "email": "valid@email.com",
    "password": "securepassword"
  }'
```

#### ❌ Cas invalides

```bash
# Username avec caractères spéciaux
curl -X POST "${API_URL}/auth.php?action=register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "user@#$%",
    "email": "test@test.com",
    "password": "password123"
  }'

# Email invalide
curl -X POST "${API_URL}/auth.php?action=register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "not-an-email",
    "password": "password123"
  }'
```

---

## 📊 TESTS DE PERFORMANCE

### Test de charge (inscription multiple)

```bash
#!/bin/bash

API_URL="http://localhost/chatrlatan/api"

for i in {1..10}
do
  echo "=== Inscription utilisateur $i ==="
  curl -X POST "${API_URL}/auth.php?action=register" \
    -H "Content-Type: application/json" \
    -d "{
      \"username\": \"user_$i\",
      \"email\": \"user$i@test.com\",
      \"password\": \"password123\"
    }"
  echo -e "\n"
done
```

### Test de charge (messages)

```bash
#!/bin/bash

API_URL="http://localhost/chatrlatan/api"

# Connexion
curl -X POST "${API_URL}/auth.php?action=login" \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "login": "user_1@test.com",
    "password": "password123"
  }'

# Envoyer 20 messages
for i in {1..20}
do
  echo "=== Message $i ==="
  curl -X POST "${API_URL}/message.php" \
    -H "Content-Type: application/json" \
    -b cookies.txt \
    -d "{
      \"message\": \"Question philosophique numéro $i\"
    }"
  echo -e "\n"
  sleep 1
done
```

---

## 🛠️ OUTILS DE DÉBOGAGE

### Afficher les headers de réponse

```bash
curl -i -X POST "${API_URL}/auth.php?action=login" \
  -H "Content-Type: application/json" \
  -d '{
    "login": "test@test.com",
    "password": "password123"
  }'
```

### Mode verbose (détails complets)

```bash
curl -v -X POST "${API_URL}/auth.php?action=register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "debug_user",
    "email": "debug@test.com",
    "password": "debug123"
  }'
```

### Sauvegarder la réponse dans un fichier

```bash
curl -X GET "${API_URL}/history.php" \
  -b cookies.txt \
  -o history_response.json

# Formater avec jq (si installé)
cat history_response.json | jq '.'
```

---

## 📋 CHECKLIST DE TESTS

### Tests basiques
- [ ] Inscription avec données valides
- [ ] Connexion avec email
- [ ] Connexion avec username
- [ ] Vérification de l'authentification
- [ ] Déconnexion
- [ ] Envoi de message connecté
- [ ] Envoi de message anonyme
- [ ] Récupération de l'historique

### Tests de validation
- [ ] Email invalide rejeté
- [ ] Mot de passe trop court rejeté
- [ ] Username trop court rejeté
- [ ] Username avec caractères invalides rejeté
- [ ] Doublon d'email rejeté
- [ ] Doublon d'username rejeté

### Tests de sécurité
- [ ] Mauvais mot de passe rejeté
- [ ] Utilisateur inexistant rejeté
- [ ] Session persiste après rafraîchissement
- [ ] Session détruite après logout
- [ ] Mots de passe hachés en BDD

### Tests d'intégration
- [ ] Historique séparé par utilisateur
- [ ] Messages anonymes visibles en mode anonyme
- [ ] Messages utilisateur non visibles pour autres users

---

## 🔑 Variables de test recommandées

```bash
# Utilisateur 1
USERNAME_1="alice_absurde"
EMAIL_1="alice@chatrlatan.com"
PASSWORD_1="alicepass123"

# Utilisateur 2
USERNAME_2="bob_philosophe"
EMAIL_2="bob@chatrlatan.com"
PASSWORD_2="bobpass456"

# Utilisateur admin
USERNAME_ADMIN="admin"
EMAIL_ADMIN="admin@chatrlatan.com"
PASSWORD_ADMIN="adminpass789"
```

---

## 📝 Notes

- Les cookies sont sauvegardés dans `cookies.txt`
- Utilisez `-c cookies.txt` pour créer le fichier de cookies
- Utilisez `-b cookies.txt` pour envoyer les cookies
- Supprimez `cookies.txt` pour une session fraîche : `rm cookies.txt`

---

Bon testing ! 🚀
