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

## 4. Synchroniser téléphone ↔ PC

> **Déjà branchée** sur le projet Firebase de LIFT (`lift-hpmmm`) : utilise le même email / mot de passe que LIFT dans Profil → Synchronisation. Les étapes ci-dessous ne servent que si tu veux un projet séparé.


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

- **Écrire le cours** : copie un bloc dans `lessons-extra-*.js` ou `lessons-more-daily.js` (anglais courant) ou `lessons-more-prepa.js` (prépa) : `id` unique, `body` en HTML, `quiz` (4 questions), `tr` (3 phrases avec variantes acceptées dans `alt`).
- **Le ranger** : ajoute son `id` dans l'unité voulue de `curriculum.js` (l'ordre de la liste = l'ordre dans l'app). Un cours oublié apparaît dans « Autres cours ».
- **Vocabulaire** : ajoute une ligne `["mot","traduction","exemple","catégorie"]` dans `vocab.js` (catégories : daily, eco, biz, fin, write, law, world, work, env).
- Après modification, change `CACHE = 'wordwise-v3'` en `v4` dans `sw.js` pour forcer la mise à jour chez toi.

## Comment ça marche

- **72 cours en 11 parcours** (7 d'anglais courant, 4 de prépa), ~250 cartes de vocabulaire, badges, mot du jour, 6 couleurs d'accent et taille de texte réglable, avec recherche, progression par parcours et cours « À suivre ».
- **Défi du jour** : leçon non lue + 5 cartes + 3 questions de quiz + 2 traductions (tirées de tes cours déjà lus) ; valider = +20 XP et la série continue.
- **Raccourcis clavier sur PC** : espace = retourner, 1/2/3 = noter ou répondre, Entrée = continuer.
- **Thème** clair / sombre / auto dans Profil.
- **Cartes** : boîtes de Leitner, revoir à J+1, 3, 7, 16, 35, 80.
- **Traductions** : correction automatique tolérante aux variantes, auto-évaluation sinon, correction détaillée IA en option.
