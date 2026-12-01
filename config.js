/* ------------------------------------------------------------------
   Wordwise — configuration
   ------------------------------------------------------------------
   1) SYNCHRONISATION (optionnelle) entre téléphone et PC via Firebase.
      Crée un projet Firebase gratuit (voir README.md), puis colle ici
      l'objet de configuration web. Laisse `null` pour un usage 100 % local.

      Exemple :
      window.WORDWISE_FIREBASE = {
        apiKey: "AIza...",
        authDomain: "mon-projet.firebaseapp.com",
        projectId: "mon-projet",
        appId: "1:1234567890:web:abcdef"
      };

   2) IA (tuteur + correction) : la clé Gemini n'est PAS mise ici (le dépôt
      GitHub est public). Tu la saisis dans l'app, onglet « Profil » : elle reste
      stockée uniquement dans ton navigateur, sur chaque appareil.
   ------------------------------------------------------------------ */
window.WORDWISE_FIREBASE = {
  apiKey: "AIzaSyBoo0fGS3ToJJancskae-Vvrn3Yxa-9_dI",
  authDomain: "lift-hpmmm.firebaseapp.com",
  projectId: "lift-hpmmm",
  storageBucket: "lift-hpmmm.firebasestorage.app",
  messagingSenderId: "964769669897",
  appId: "1:964769669897:web:4254fa318fe40e10d229d8"
};
/* Projet Firebase partagé avec l'app LIFT : mêmes comptes (email + mot de passe), données séparées.
   La progression est rangée dans users/{uid}/wordwise/state et ne touche jamais aux données de LIFT. */

/* Modèle Gemini par défaut (modifiable aussi dans l'app, onglet Profil). */
window.WORDWISE_DEFAULT_MODEL = "gemini-3.5-flash-lite";
