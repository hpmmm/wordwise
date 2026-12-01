/* Wordwise — parcours : l'ordre des unités et des cours est défini ICI.
   Pour ajouter un cours : écris-le dans un fichier lessons-*.js, puis ajoute son id dans l'unité voulue. */
window.UNITS = [
  { id:'u1', track:'daily', icon:'🧱', hue:222, title:"Les pièges classiques",
    desc:"Les erreurs qu'on fait tous : mots qui se ressemblent, articles, quantité, prépositions.",
    lessons:['their-there','your-its','than-then','articles','much-many','in-on-at','so-such-enough'] },

  { id:'u2', track:'daily', icon:'⏱️', hue:262, title:"Maîtriser les temps",
    desc:"Présent, passé, present perfect, futur : choisir le bon temps à coup sûr.",
    lessons:['present-simple-cont','past-simple','past-continuous','perfect-vs-past','present-perfect-cont','since-for-ago','will-going-to','used-to'] },

  { id:'u3', track:'daily', icon:'🏗️', hue:172, title:"Construire ses phrases",
    desc:"Questions, ordre des mots, comparaisons, relatives, verbes + -ing / to.",
    lessons:['questions','adverbs-order','comparatives','modals','gerund-infinitive','relative-clauses','dependent-prepositions'] },

  { id:'u4', track:'daily', icon:'🚀', hue:20, title:"Grammaire avancée",
    desc:"Conditionnels, passif, discours rapporté, regrets : le niveau supérieur.",
    lessons:['conditionals','third-conditional-wish','passive','reported-speech'] },

  { id:'u5', track:'daily', icon:'🌍', hue:340, title:"L'anglais de tous les jours",
    desc:"Voyage, e-mails, politesse, chiffres, prononciation, faux amis et phrasal verbs.",
    lessons:['polite-requests','travel-survival','email-writing','numbers-dates','pronunciation','false-friends','phrasal-verbs'] },

  { id:'u6', track:'prepa', icon:'✍️', hue:36, title:"Prépa : écrire et argumenter",
    desc:"Connecteurs, opinion, résumé de texte, décrire des chiffres, pièges de thème/version.",
    lessons:['connectors','opinion-essay','summary-method','translation-traps','trends','stats-vocab'] },

  { id:'u7', track:'prepa', icon:'📊', hue:200, title:"Prépa : économie et entreprise",
    desc:"Macroéconomie, entreprise, marketing, RH, comptabilité, finance.",
    lessons:['macro-vocab','business-vocab','marketing-vocab','work-hr-vocab','accounting-vocab','finance-vocab'] },

  { id:'u8', track:'prepa', icon:'🏛️', hue:300, title:"Prépa : droit, monde et société",
    desc:"Droit, commerce international, géopolitique, climat et finance durable.",
    lessons:['law-vocab','geopolitics-vocab','sustainability-vocab'] }
];
