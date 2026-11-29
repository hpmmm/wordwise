# Wordwise — ton app d'anglais perso

PWA gratuite : cours courts (B1), défis quotidiens, cartes de vocabulaire à répétition espacée,
traductions corrigées, tuteur IA. Fonctionne sur iPhone, Mac et PC, même hors ligne.

## 1. Mettre en ligne (GitHub Pages, ~5 min)

1. Crée un dépôt GitHub (ex. `wordwise`), puis envoie-y **le contenu** de ce dossier (pas le dossier lui-même).
2. Dépôt → **Settings → Pages** → *Source* : `Deploy from a branch` → branche `main`, dossier `/ (root)` → Save.
3. Après ~1 minute, l'app est sur `https://TON-PSEUDO.github.io/wordwise/`.

## 2. L'installer comme une vraie app

- **iPhone (Safari)** : Partager → *Sur l'écran d'accueil*.
- **PC / Mac (Chrome ou Edge)** : icône *Installer* dans la barre d'adresse.

## 3. Activer le tuteur IA (gratuit)

1. Crée une clé sur https://aistudio.google.com/apikey
2. Dans l'app : **Profil → Tuteur IA** → colle la clé → *Tester la connexion*.
3. À refaire une fois par appareil (la clé reste dans le navigateur, jamais dans le dépôt).

Modèle par défaut : `gemini-3.5-flash-lite` (≈ 500 requêtes/jour gratuites, limites non garanties par Google).
Si un modèle est retiré, change simplement son nom dans Profil. Sans clé, tout le reste fonctionne.

## 4. Synchroniser téléphone ↔ PC (optionnel)

Sans ça, la progression reste sur chaque appareil (export/import JSON possible dans Profil).

1. https://console.firebase.google.com → *Ajouter un projet* (Analytics inutile).
2. *Authentication* → *Sign-in method* → activer **Email/Mot de passe**.
3. *Firestore Database* → *Créer* (mode production), puis onglet **Règles** :
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{db}/documents {
       match /users/{uid} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```
4. *Paramètres du projet* → *Vos applications* → `</>` Web → copie l'objet `firebaseConfig`.
5. Colle-le dans `config.js` à la place de `null` :
   ```js
   window.WORDWISE_FIREBASE = { apiKey:"…", authDomain:"…", projectId:"…", appId:"…" };
   ```
6. *Authentication → Settings → Authorized domains* : ajoute `TON-PSEUDO.github.io`.
7. Republie, puis **Profil → Synchronisation** : crée un compte, connecte-toi sur chaque appareil.

(La config web Firebase n'est pas secrète : ce sont les règles Firestore ci-dessus qui protègent tes données.)

## 5. Ajouter tes propres cours

- Cours : copie un bloc dans `lessons-daily.js` ou `lessons-prepa.js` (`id` unique, `body` en HTML, `quiz`, `tr`).
- Vocabulaire : ajoute une ligne `["mot","traduction","exemple","catégorie"]` dans `vocab.js`.
- Après modification, change `CACHE = 'wordwise-v1'` en `v2` dans `sw.js` pour forcer la mise à jour.

## Comment ça marche

- **Défi du jour** : leçon non lue + 5 cartes + 3 questions de quiz + 2 traductions (tirées de tes cours déjà lus) ; valider = +20 XP et la série continue.
- **Cartes** : boîtes de Leitner, revoir à J+1, 3, 7, 16, 35, 80.
- **Traductions** : correction automatique tolérante aux variantes, auto-évaluation sinon, correction détaillée IA en option.
