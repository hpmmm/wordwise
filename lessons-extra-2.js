/* Wordwise — cours supplémentaires (2/2) : oral, travail, santé, tech + prépa finance et méthode */
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(

{ id:'phone-calls', cat:'daily', icon:'📞', title:"Au téléphone", time:'3 min',
  intro:"Se présenter, demander quelqu'un, laisser un message, gérer une mauvaise ligne.",
  body:`
<table class="t"><tr><th>Situation</th><th>Formules</th></tr>
<tr><td>Se présenter</td><td><span class="en">Hello, this is Evan speaking. · This is Evan from the bank.</span></td></tr>
<tr><td>Demander quelqu'un</td><td><span class="en">Could I speak to Mr Brown, please? · Is Anna there?</span></td></tr>
<tr><td>Faire patienter</td><td><span class="en">Hold on, please. · One moment. · I'll put you through.</span></td></tr>
<tr><td>Message</td><td><span class="en">Can I take a message? · Could you ask him to call me back?</span></td></tr>
<tr><td>Motif</td><td><span class="en">I'm calling about… · I'm calling to ask…</span></td></tr>
<tr><td>Problème de ligne</td><td><span class="en">Sorry, the line is bad. · Could you say that again? · Could you spell that, please?</span></td></tr>
<tr><td>Conclure</td><td><span class="en">Thanks for your time. · Speak soon. · Bye for now.</span></td></tr></table>
<div class="box trap"><b>Pièges :</b> au téléphone on dit <i>This is…</i> (pas « I am… »). « Rappeler » = <i>call back</i>. « Ne quittez pas » = <i>Hold on / Hold the line</i>. « Il est en réunion » = <i>He's in a meeting</i>.</div>`,
  quiz:[
   {q:"Could I ___ to Mr Brown, please?", o:["speak","say","talk him"], a:0, e:"speak to + personne."},
   {q:"I'll ___ you through to the manager.", o:["put","give","bring"], a:0, e:"put someone through = passer quelqu'un."},
   {q:"Can I take a ___?", o:["message","letter","note-call"], a:0, e:"take a message."},
   {q:"Hold ___, please.", o:["on","up","by"], a:0, e:"Hold on = patientez."}],
  tr:[
   {fr:"Pourrais-je parler à M. Brown ?", en:"Could I speak to Mr Brown?", alt:["Could I speak with Mr Brown?","Can I speak to Mr Brown?","May I speak to Mr Brown?","May I speak with Mr Brown?","Could I speak to Mister Brown?","Could I please speak to Mr Brown?"]},
   {fr:"Ne quittez pas.", en:"Hold on, please.", alt:["Please hold.","Hold the line, please.","Please hold on.","One moment, please.","Hang on, please.","Hold on a moment, please.","Please hold the line.","Hold on."]},
   {fr:"Puis-je prendre un message ?", en:"Can I take a message?", alt:["May I take a message?","Could I take a message?","Shall I take a message?","Can I take a message for him?","Can I take a message for her?"]}]
},

{ id:'job-interview', cat:'daily', icon:'💼', title:"Entretien et candidature", time:'4 min',
  intro:"Se présenter, parler de ses qualités, répondre aux questions pièges.",
  body:`
<h3>Les questions classiques</h3>
<ul class="ex">
<li><span class="en">Tell me about yourself.</span> — 3 phrases : parcours, compétences, objectif</li>
<li><span class="en">What are your strengths and weaknesses?</span></li>
<li><span class="en">Why do you want to work here?</span></li>
<li><span class="en">Where do you see yourself in five years?</span></li>
</ul>
<h3>Phrases utiles</h3>
<table class="t"><tr><th>Idée</th><th>Formule</th></tr>
<tr><td>Postuler</td><td><span class="en">I'm applying for the position of analyst.</span></td></tr>
<tr><td>Qualités</td><td><span class="en">I'm a quick learner. · I'm used to working in a team. · I'm detail-oriented.</span></td></tr>
<tr><td>Expérience</td><td><span class="en">I did a two-week internship in a bank, where I learned…</span></td></tr>
<tr><td>Motivation</td><td><span class="en">I'm particularly interested in wealth management because…</span></td></tr>
<tr><td>Conclure</td><td><span class="en">Thank you for your time. I look forward to hearing from you.</span></td></tr></table>
<div class="box rule"><b>Méthode STAR</b> pour raconter une expérience : <b>S</b>ituation → <b>T</b>ask (ta mission) → <b>A</b>ction (ce que tu as fait) → <b>R</b>esult (le résultat).</div>
<div class="box trap"><b>Pièges :</b> <i>work placement / internship</i> = stage (pas « stage » !) ; <i>a job</i> / <i>a position</i> = un poste ; <i>to apply <u>for</u></i> (pas « apply to a job »). « Je suis motivé » → <i>I'm highly motivated</i>, pas « I am motivated by… » sans complément.</div>`,
  quiz:[
   {q:"« Strengths » signifie…", o:["points forts","forces physiques","stratégies"], a:0, e:"strengths = points forts."},
   {q:"I'm applying ___ the position of analyst.", o:["for","to","at"], a:0, e:"apply for a position."},
   {q:"STAR : Situation, Task, Action and…", o:["Result","Reflection","Review"], a:0, e:"Result."},
   {q:"« Un stage » se dit…", o:["an internship","a stage","a training day"], a:0, e:"internship / work placement."}],
  tr:[
   {fr:"Je postule pour le poste d'analyste.", en:"I am applying for the position of analyst.", alt:["I'm applying for the position of analyst.","I am applying for the analyst position.","I'm applying for the analyst position.","I am applying for the post of analyst.","I'm applying for the post of analyst.","I am applying for the job of analyst.","I'm applying for the job of analyst."]},
   {fr:"J'apprends vite.", en:"I am a quick learner.", alt:["I'm a quick learner.","I learn quickly.","I learn fast.","I am a fast learner.","I'm a fast learner."]},
   {fr:"J'ai l'habitude de travailler en équipe.", en:"I am used to working in a team.", alt:["I'm used to working in a team.","I am used to working in teams.","I'm used to working in teams.","I am used to working as part of a team.","I'm used to working as part of a team.","I am used to team work.","I am used to teamwork.","I'm used to teamwork."]}]
},

{ id:'speaking-opinions', cat:'daily', icon:'🗨️', title:"Donner son avis et débattre à l'oral", time:'3 min',
  intro:"Être d'accord, nuancer, désaccord poli, gagner du temps.",
  body:`
<table class="t"><tr><th>But</th><th>Formules</th></tr>
<tr><td>Donner son avis</td><td><span class="en">In my opinion, … · As far as I'm concerned, … · I'd say that…</span></td></tr>
<tr><td>Être d'accord</td><td><span class="en">I couldn't agree more. · Exactly! · That's true.</span></td></tr>
<tr><td>Nuancer</td><td><span class="en">That's true, but… · It depends. · To some extent…</span></td></tr>
<tr><td>Désaccord poli</td><td><span class="en">I see your point, but… · I'm not so sure. · I'm afraid I disagree.</span></td></tr>
<tr><td>Gagner du temps</td><td><span class="en">Well… · Let me think. · That's a good question.</span></td></tr>
<tr><td>Faire clarifier</td><td><span class="en">What do you mean by…? · Could you give an example?</span></td></tr>
<tr><td>Résumer</td><td><span class="en">So basically, … · What I'm saying is that…</span></td></tr></table>
<div class="box tip"><b>Astuce :</b> un désaccord direct (<i>You're wrong</i>) choque ; commence par reconnaître l'autre point de vue (<i>I see your point, but…</i>). Ça marche aussi en essai.</div>
<div class="box trap"><b>Pièges :</b> <i>I am agree</i> ❌ → <i>I agree</i> ✅. <i>I'm agree with you</i> ❌. « Je suis d'accord » = <i>I agree</i> (verbe, pas d'être).</div>`,
  quiz:[
   {q:"« I couldn't agree more » signifie…", o:["Je suis tout à fait d'accord.","Je ne suis pas d'accord.","Je n'ai pas compris."], a:0, e:"Accord total."},
   {q:"Pour un désaccord poli :", o:["I see your point, but…","You're wrong.","That's stupid."], a:0, e:"Reconnaître avant de nuancer."},
   {q:"« As far as I'm concerned » =", o:["en ce qui me concerne","tant que je suis inquiet","aussi loin que moi"], a:0, e:"Expression d'opinion personnelle."},
   {q:"Which phrase gives you time to think?", o:["Let me think.","I couldn't agree more.","I'm afraid I disagree."], a:0, e:"Let me think / Well…"}],
  tr:[
   {fr:"Je suis tout à fait d'accord.", en:"I couldn't agree more.", alt:["I completely agree.","I totally agree.","I fully agree.","I absolutely agree.","I agree completely.","I agree totally.","I entirely agree.","I agree entirely.","I could not agree more."]},
   {fr:"Je vois votre point de vue, mais je ne suis pas sûr.", en:"I see your point, but I'm not so sure.", alt:["I see your point, but I am not so sure.","I see what you mean, but I'm not sure.","I see what you mean, but I am not sure.","I see your point, but I'm not sure.","I see your point, but I am not sure.","I see what you mean, but I'm not so sure."]},
   {fr:"En ce qui me concerne, c'est trop cher.", en:"As far as I'm concerned, it's too expensive.", alt:["As far as I am concerned, it is too expensive.","As far as I'm concerned, it is too expensive.","As far as I am concerned, it's too expensive.","As far as I'm concerned, that's too expensive.","As far as I'm concerned, that is too expensive.","As far as I am concerned, that is too expensive.","As far as I am concerned, that's too expensive."]}]
},

{ id:'presentation', cat:'daily', icon:'📊', title:"Faire une présentation orale", time:'3 min',
  intro:"Annoncer le plan, enchaîner, commenter un graphique, conclure.",
  body:`
<table class="t"><tr><th>Étape</th><th>Formules</th></tr>
<tr><td>Ouvrir</td><td><span class="en">Good morning, everyone. Today I'd like to talk about… · My presentation is in three parts.</span></td></tr>
<tr><td>Annoncer le plan</td><td><span class="en">I'll start by…, then I'll move on to…, and finally…</span></td></tr>
<tr><td>Enchaîner</td><td><span class="en">Moving on to… · Let's turn to… · Now, let's look at…</span></td></tr>
<tr><td>Montrer un visuel</td><td><span class="en">As you can see on this slide / graph… · This chart shows that…</span></td></tr>
<tr><td>Insister</td><td><span class="en">What's important here is… · I'd like to stress that…</span></td></tr>
<tr><td>Résumer</td><td><span class="en">To sum up, … · In conclusion, …</span></td></tr>
<tr><td>Clore</td><td><span class="en">Thank you for your attention. Are there any questions?</span></td></tr></table>
<div class="box tip"><b>Conseils :</b> une idée par diapositive, pas de lecture mot à mot, regarde le public, parle un peu plus lentement que d'habitude. Prévois 2 phrases pour <i>« I'm not sure I understand the question »</i> / <i>« That's a good point »</i>.</div>
<div class="box trap"><b>Pièges :</b> <span class="en">on this slide</span> / <span class="en">on this graph</span> (on) ; <span class="en">talk <u>about</u></span> ; <span class="en">the next slide</span> (jamais « the following slide » à l'oral). « Je vais vous présenter » → <i>I'm going to present</i> (le sujet) ; pour présenter une personne : <i>introduce</i>.</div>`,
  quiz:[
   {q:"Moving ___ to the next point.", o:["on","in","at"], a:0, e:"Moving on = passons à."},
   {q:"As you can ___ on this slide, sales are rising.", o:["see","look","watch"], a:0, e:"As you can see."},
   {q:"To ___ up, the plan is realistic.", o:["sum","add","finish"], a:0, e:"To sum up."},
   {q:"Which sentence opens a presentation?", o:["Today I'd like to talk about inflation.","Finally, thank you.","Are there any questions?"], a:0, e:"Ouverture."}],
  tr:[
   {fr:"Aujourd'hui, je voudrais vous parler de l'inflation.", en:"Today I would like to talk about inflation.", alt:["Today I'd like to talk about inflation.","Today, I would like to talk to you about inflation.","Today I'd like to talk to you about inflation.","Today, I'd like to talk about inflation.","Today, I'd like to talk to you about inflation.","Today I would like to talk to you about inflation.","Today, I would like to talk about inflation."]},
   {fr:"Comme vous pouvez le voir sur ce graphique, les prix augmentent.", en:"As you can see on this graph, prices are rising.", alt:["As you can see in this graph, prices are rising.","As you can see on this chart, prices are rising.","As you can see in this chart, prices are rising.","As you can see on this graph, prices are increasing.","As you can see in this graph, prices are increasing.","As you can see on this chart, prices are increasing.","As you can see in this chart, prices are increasing."]},
   {fr:"Pour résumer, la situation est stable.", en:"To sum up, the situation is stable.", alt:["To summarise, the situation is stable.","To summarize, the situation is stable.","In summary, the situation is stable.","To conclude, the situation is stable.","In conclusion, the situation is stable."]}]
},

{ id:'health-vocab', cat:'daily', icon:'🩺', title:"Santé et médecin", time:'3 min',
  intro:"Décrire un symptôme, prendre rendez-vous, comprendre une ordonnance.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>a headache / a sore throat / a fever</td><td>mal de tête / mal de gorge / de la fièvre</td></tr>
<tr><td>a cold / the flu / a cough</td><td>un rhume / la grippe / une toux</td></tr>
<tr><td>to feel dizzy / sick / exhausted</td><td>avoir la tête qui tourne / mal au cœur / être épuisé</td></tr>
<tr><td>an appointment (with the GP)</td><td>un rendez-vous (chez le généraliste)</td></tr>
<tr><td>a prescription</td><td>une ordonnance</td></tr>
<tr><td>a pharmacy / a chemist's</td><td>une pharmacie</td></tr>
<tr><td>to be allergic to</td><td>être allergique à</td></tr>
<tr><td>side effects</td><td>effets secondaires</td></tr></table>
<h3>Phrases utiles</h3>
<ul class="ex">
<li><span class="en">I have a headache. · My head hurts. · It hurts here.</span></li>
<li><span class="en">I've had a fever since yesterday.</span></li>
<li><span class="en">I'd like to make an appointment.</span></li>
<li><span class="en">I'm allergic to penicillin.</span></li>
</ul>
<div class="box trap"><b>Pièges :</b> on dit <i>a headache</i> (avec <i>a</i>), pas « I have headache » ; <i>to hurt</i> reste invariable (<i>it hurt</i>) ; <i>ill</i> (UK, après le verbe : <i>I'm ill</i>) ≠ <i>sick</i> (US, et nausée au UK) ; <i>pain</i> = douleur : <i>a pain in my back</i>. <i>Medicine</i> = médicament(s) ou la médecine.</div>
<p class="small muted">Ce cours est du vocabulaire, pas un conseil médical.</p>`,
  quiz:[
   {q:"« Je suis enrhumé » →", o:["I have a cold.","I am cold.","I have cold."], a:0, e:"have a cold."},
   {q:"My head ___.", o:["hurts","hurt","is hurting me"], a:0, e:"My head hurts."},
   {q:"Un document du médecin pour obtenir un médicament :", o:["a prescription","a recipe","an ordinance"], a:0, e:"prescription."},
   {q:"I'm allergic ___ nuts.", o:["to","with","of"], a:0, e:"allergic to."}],
  tr:[
   {fr:"J'ai mal à la tête.", en:"I have a headache.", alt:["I've got a headache.","I have got a headache.","My head hurts.","My head aches.","I've a headache."]},
   {fr:"J'ai pris rendez-vous chez le médecin.", en:"I made an appointment with the doctor.", alt:["I booked an appointment with the doctor.","I made a doctor's appointment.","I made an appointment with the GP.","I have made an appointment with the doctor.","I've made an appointment with the doctor.","I booked a doctor's appointment.","I have booked an appointment with the doctor.","I've booked an appointment with the doctor."]},
   {fr:"Je suis allergique aux arachides.", en:"I am allergic to peanuts.", alt:["I'm allergic to peanuts.","I am allergic to nuts.","I'm allergic to nuts.","I am allergic to groundnuts.","I'm allergic to groundnuts."]}]
},

{ id:'tech-social', cat:'daily', icon:'📱', title:"Technologie et réseaux sociaux", time:'3 min',
  intro:"Le vocabulaire du numérique, de l'appli au « buzz ».",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>to log in / log out</td><td>se connecter / se déconnecter</td></tr>
<tr><td>a password / to reset</td><td>mot de passe / réinitialiser</td></tr>
<tr><td>to download / upload</td><td>télécharger / téléverser</td></tr>
<tr><td>to update / an update</td><td>mettre à jour / une mise à jour</td></tr>
<tr><td>to back up</td><td>sauvegarder</td></tr>
<tr><td>to scroll / to swipe / to tap</td><td>faire défiler / glisser / toucher</td></tr>
<tr><td>a notification / a follower</td><td>une notification / un abonné</td></tr>
<tr><td>to post / to share / to like</td><td>publier / partager / aimer</td></tr>
<tr><td>to go viral</td><td>devenir viral</td></tr>
<tr><td>screen time</td><td>temps d'écran</td></tr>
<tr><td>data privacy</td><td>confidentialité des données</td></tr>
<tr><td>artificial intelligence (AI)</td><td>intelligence artificielle (IA)</td></tr></table>
<div class="box trap"><b>Pièges :</b> <i>to log in <u>to</u> your account</i> ; « application » = <i>an app</i> ; « un mail » = <i>an email</i> (<i>mail</i> = courrier postal) ; « actualités » = <i>news</i> (indénombrable) ; <i>a post</i> (un message publié) ≠ <i>the post</i> (UK : le courrier).</div>`,
  quiz:[
   {q:"To ___ in to your account.", o:["log","come","plug"], a:0, e:"log in."},
   {q:"A video that spreads very fast goes…", o:["viral","virus","on-line"], a:0, e:"go viral."},
   {q:"« Sauvegarder » des données :", o:["back up","backward","save to"], a:0, e:"to back up (verbe), a backup (nom)."},
   {q:"Faire défiler une page :", o:["scroll","swipe up","roll"], a:0, e:"scroll."}],
  tr:[
   {fr:"Connecte-toi à ton compte.", en:"Log in to your account.", alt:["Log into your account.","Sign in to your account.","Sign into your account.","Please log in to your account.","Please log into your account."]},
   {fr:"Il faut mettre à jour l'application.", en:"You need to update the app.", alt:["You have to update the app.","You must update the app.","You need to update the application.","The app needs to be updated.","The app must be updated.","You have to update the application.","You must update the application.","The application needs to be updated.","The application must be updated."]},
   {fr:"Cette vidéo est devenue virale.", en:"This video went viral.", alt:["That video went viral.","This video has gone viral.","That video has gone viral.","This video became viral.","This video has become viral.","That video became viral.","That video has become viral."]}]
},

{ id:'economic-theories', cat:'prepa', icon:'🧮', title:"Grands courants économiques", time:'4 min',
  intro:"Smith, Keynes, Friedman : le vocabulaire des idées économiques.",
  body:`
<table class="t"><tr><th>Courant</th><th>Idée centrale</th><th>Mots-clés</th></tr>
<tr><td><b>Classical economics</b> (Adam Smith)</td><td>le marché s'autorégule</td><td><i>the invisible hand, free competition, laissez-faire</i></td></tr>
<tr><td><b>Keynesianism</b> (J. M. Keynes)</td><td>l'État soutient la demande en période de crise</td><td><i>public spending, aggregate demand, the multiplier effect</i></td></tr>
<tr><td><b>Monetarism</b> (M. Friedman)</td><td>l'inflation vient de la masse monétaire</td><td><i>money supply, central bank, rules over discretion</i></td></tr>
<tr><td><b>Supply-side economics</b></td><td>baisser les impôts pour stimuler l'offre</td><td><i>tax cuts, incentives, deregulation</i></td></tr>
<tr><td><b>Marxism</b></td><td>critique du capitalisme et du capital</td><td><i>class struggle, surplus value</i></td></tr></table>
<h3>Notions utiles</h3>
<ul class="ex">
<li><span class="en">a market failure</span> — le marché n'alloue pas bien les ressources</li>
<li><span class="en">an externality</span> — effet sur un tiers (pollution)</li>
<li><span class="en">a public good</span> — bien public (défense, éclairage)</li>
<li><span class="en">a mixed economy</span> — économie mixte · <span class="en">the welfare state</span> — l'État-providence</li>
</ul>
<div class="box trap"><b>Pièges :</b> <i>liberal</i> en anglais américain = de gauche, alors que « libéral » en français = <i>free-market</i>. <i>Economics</i> = la science, <i>the economy</i> = l'économie d'un pays. Les noms de doctrines en <i>-ism</i> : <i>Keynesianism</i>, <i>monetarism</i> (pas de majuscule sauf nom propre).</div>`,
  quiz:[
   {q:"La « main invisible » est associée à…", o:["Adam Smith","Karl Marx","Milton Friedman"], a:0, e:"Adam Smith, La Richesse des nations."},
   {q:"Keynes recommande en crise de…", o:["soutenir la demande par la dépense publique","réduire la masse monétaire","supprimer tous les impôts"], a:0, e:"Soutien de la demande."},
   {q:"« Laissez-faire » désigne…", o:["une intervention minimale de l'État","un État très interventionniste","une économie planifiée"], a:0, e:"Peu d'intervention."},
   {q:"Une externalité, c'est…", o:["un effet sur un tiers non impliqué","une exportation","un impôt étranger"], a:0, e:"Ex. la pollution."}],
  tr:[
   {fr:"Keynes défendait l'intervention de l'État.", en:"Keynes advocated state intervention.", alt:["Keynes supported state intervention.","Keynes defended state intervention.","Keynes argued for state intervention.","Keynes advocated government intervention.","Keynes supported government intervention.","Keynes defended government intervention.","Keynes argued for government intervention.","Keynes was in favour of state intervention.","Keynes was in favor of state intervention.","Keynes was in favour of government intervention.","Keynes was in favor of government intervention."]},
   {fr:"La main invisible régule le marché.", en:"The invisible hand regulates the market.", alt:["The invisible hand regulates markets.","The invisible hand controls the market.","The invisible hand governs the market.","The invisible hand guides the market.","The invisible hand regulates the markets."]},
   {fr:"L'État-providence coûte cher.", en:"The welfare state is expensive.", alt:["The welfare state costs a lot.","The welfare state is costly.","The welfare state is very expensive.","The welfare state costs a great deal.","The welfare state costs a lot of money.","The welfare state is very costly."]}]
},

{ id:'stock-market', cat:'prepa', icon:'📉', title:"Bourse et marchés financiers", time:'4 min',
  intro:"Indices, cotations, bulles : lire un article de presse financière.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>the stock exchange</td><td>la Bourse</td></tr>
<tr><td>a share / a stock</td><td>une action</td></tr>
<tr><td>a share price</td><td>un cours d'action</td></tr>
<tr><td>an index (CAC 40, S&amp;P 500, FTSE 100)</td><td>un indice</td></tr>
<tr><td>market capitalisation</td><td>capitalisation boursière</td></tr>
<tr><td>an IPO (initial public offering)</td><td>une introduction en Bourse</td></tr>
<tr><td>to go public / to be listed</td><td>entrer en Bourse / être coté</td></tr>
<tr><td>a bull market / a bear market</td><td>marché haussier / baissier</td></tr>
<tr><td>volatility</td><td>la volatilité</td></tr>
<tr><td>a broker / to trade</td><td>un courtier / négocier, opérer</td></tr>
<tr><td>to rally / to slump / to plunge</td><td>rebondir / s'effondrer / chuter</td></tr>
<tr><td>to close higher / lower</td><td>clôturer en hausse / en baisse</td></tr></table>
<ul class="ex">
<li><span class="en">The CAC 40 closed 1.2% higher.</span></li>
<li><span class="en">Shares plunged after the profit warning.</span></li>
<li><span class="en">The company went public in 2021.</span></li>
</ul>
<div class="box trap"><b>Pièges :</b> <b>shares</b> (UK, parts du capital) = <b>stocks</b> (US) ; mais <i>stock</i> = aussi « stock » de marchandises. <b>A bond</b> = obligation, <b>a bound</b> = un bond. « Cours » = <i>price</i> (pas « course »). <b>The market</b> prend souvent un verbe au pluriel pour « les marchés » : <i>Markets fell</i>.</div>`,
  quiz:[
   {q:"Un marché en hausse durable est un…", o:["bull market","bear market","bubble"], a:0, e:"bull = haussier."},
   {q:"IPO signifie…", o:["Initial Public Offering","International Price Option","Internal Profit Order"], a:0, e:"Introduction en Bourse."},
   {q:"« Chuter fortement » se dit…", o:["plunge","rally","list"], a:0, e:"to plunge."},
   {q:"« Clôturer en hausse » se dit…", o:["to close higher","to shut up","to end near"], a:0, e:"to close higher."}],
  tr:[
   {fr:"Les marchés ont fortement chuté.", en:"The markets fell sharply.", alt:["The markets plunged.","The markets dropped sharply.","Markets fell sharply.","The markets have fallen sharply.","The markets plummeted.","The markets slumped.","Markets plunged.","Markets dropped sharply.","Markets have fallen sharply.","The markets have plunged.","The markets have plummeted.","The markets have slumped."]},
   {fr:"L'entreprise est entrée en Bourse l'an dernier.", en:"The company went public last year.", alt:["The firm went public last year.","The company floated last year.","The company was listed on the stock exchange last year.","The company launched its IPO last year.","The company went public last year."]},
   {fr:"Le CAC 40 a clôturé en hausse.", en:"The CAC 40 closed higher.", alt:["The CAC 40 closed up.","The CAC 40 ended higher.","The CAC 40 finished higher.","The CAC 40 ended up.","The CAC 40 finished up.","The CAC 40 closed in positive territory."]}]
},

{ id:'banking-vocab', cat:'prepa', icon:'🏦', title:"Banque au quotidien", time:'3 min',
  intro:"Comptes, cartes, virements, crédits : le vocabulaire d'une agence.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>a current account (UK) / checking account (US)</td><td>compte courant / compte chèques</td></tr>
<tr><td>a savings account</td><td>compte d'épargne</td></tr>
<tr><td>a debit / credit card</td><td>carte de débit / de crédit</td></tr>
<tr><td>to withdraw / to deposit</td><td>retirer / déposer</td></tr>
<tr><td>an overdraft</td><td>un découvert</td></tr>
<tr><td>a transfer / a standing order / a direct debit</td><td>virement / virement permanent / prélèvement</td></tr>
<tr><td>an ATM / a cash machine</td><td>un distributeur</td></tr>
<tr><td>a branch</td><td>une agence</td></tr>
<tr><td>a loan / a mortgage</td><td>un prêt / un prêt immobilier</td></tr>
<tr><td>a credit score</td><td>une note de crédit (solvabilité)</td></tr>
<tr><td>fees / charges</td><td>frais</td></tr>
<tr><td>IBAN / SWIFT (BIC)</td><td>coordonnées bancaires internationales</td></tr></table>
<ul class="ex">
<li><span class="en">I'd like to open a savings account.</span></li>
<li><span class="en">Could I withdraw €200, please?</span></li>
<li><span class="en">The interest rate on this loan is 4%.</span></li>
</ul>
<div class="box trap"><b>Pièges :</b> <i>to borrow</i> (emprunter) ≠ <i>to lend</i> (prêter) ; <i>a check</i> (US) = <i>a cheque</i> (UK) ; <i>to transfer money <u>to</u> someone</i> ; <i>banking</i> = le secteur, <i>a bank</i> = l'établissement ; <i>an account</i>, pas « a count ».</div>`,
  quiz:[
   {q:"To take money out of your account is to…", o:["withdraw","deposit","transfer in"], a:0, e:"withdraw."},
   {q:"Un découvert se dit…", o:["an overdraft","a deficit card","an overdue"], a:0, e:"overdraft."},
   {q:"Un prélèvement automatique :", o:["a direct debit","a direct credit","a standing card"], a:0, e:"direct debit."},
   {q:"« Emprunter » se dit…", o:["to borrow","to lend","to rent out"], a:0, e:"borrow = emprunter."}],
  tr:[
   {fr:"Je voudrais ouvrir un compte bancaire.", en:"I would like to open a bank account.", alt:["I'd like to open a bank account.","I would like to open an account.","I'd like to open an account.","I want to open a bank account.","I would like to open a current account.","I'd like to open a current account."]},
   {fr:"Je voudrais retirer 200 euros.", en:"I would like to withdraw 200 euros.", alt:["I'd like to withdraw 200 euros.","I would like to withdraw €200.","I'd like to withdraw €200.","I want to withdraw 200 euros.","I want to withdraw €200.","Could I withdraw 200 euros, please?","Could I withdraw €200, please?"]},
   {fr:"Les frais bancaires sont trop élevés.", en:"Bank fees are too high.", alt:["Bank charges are too high.","The bank fees are too high.","The bank charges are too high.","Banking fees are too high.","Banking charges are too high."]}]
},

{ id:'tax-vocab', cat:'prepa', icon:'🧾', title:"Fiscalité", time:'3 min',
  intro:"Impôts, déductions, évasion : comprendre un article sur la fiscalité.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>income tax</td><td>impôt sur le revenu</td></tr>
<tr><td>VAT (value-added tax)</td><td>TVA</td></tr>
<tr><td>corporation tax (UK) / corporate tax</td><td>impôt sur les sociétés</td></tr>
<tr><td>capital gains tax</td><td>impôt sur les plus-values</td></tr>
<tr><td>inheritance tax</td><td>droits de succession</td></tr>
<tr><td>wealth tax</td><td>impôt sur la fortune</td></tr>
<tr><td>a tax bracket</td><td>une tranche d'imposition</td></tr>
<tr><td>a tax return / to file a return</td><td>une déclaration / déposer sa déclaration</td></tr>
<tr><td>a tax deduction / an allowance</td><td>une déduction / un abattement</td></tr>
<tr><td>a tax haven</td><td>un paradis fiscal</td></tr>
<tr><td>tax avoidance / tax evasion</td><td>optimisation fiscale / fraude fiscale</td></tr>
<tr><td>to withhold tax at source</td><td>prélever l'impôt à la source</td></tr></table>
<div class="box rule"><b>Avoidance ≠ evasion.</b> <i>Tax avoidance</i> = utiliser légalement les règles pour payer moins ; <i>tax evasion</i> = ne pas déclarer, c'est <u>illégal</u>.</div>
<div class="box trap"><b>Pièges :</b> <i>a tax</i> / <i>taxes</i> (dénombrable) mais <i>taxation</i> (le système, indénombrable) ; <i>to tax</i> = imposer ; <i>taxable income</i> ; <i>pay tax</i> (pas « pay taxes » dans le sens général, mais les deux existent). <i>Duty</i> = droit de douane ou de timbre.</div>`,
  quiz:[
   {q:"Not declaring income is…", o:["tax evasion","tax avoidance","a tax return"], a:0, e:"evasion = fraude (illégale)."},
   {q:"VAT stands for…", o:["value-added tax","variable annual tax","very applied tax"], a:0, e:"TVA."},
   {q:"« Une déclaration de revenus » :", o:["a tax return","a tax declaration slip","an income note"], a:0, e:"tax return."},
   {q:"Droits de succession :", o:["inheritance tax","heritage duty","legacy rate"], a:0, e:"inheritance tax."}],
  tr:[
   {fr:"Il faut déclarer ses revenus avant mai.", en:"You have to declare your income before May.", alt:["You must declare your income before May.","You need to declare your income before May.","You have to file your tax return before May.","You must file your tax return before May.","You need to file your tax return before May.","You have to declare your earnings before May.","You must declare your earnings before May."]},
   {fr:"La TVA est de 20 %.", en:"VAT is 20%.", alt:["VAT is 20 %.","VAT is 20 percent.","The VAT is 20%.","VAT is twenty percent.","VAT is 20 per cent.","The VAT rate is 20%.","The VAT rate is 20 percent.","VAT is at 20%.","VAT is set at 20%."]},
   {fr:"L'évasion fiscale est illégale.", en:"Tax evasion is illegal.", alt:["Tax evasion is against the law.","Tax evasion is unlawful.","Tax evasion is a crime.","Tax evasion is illegal."]}]
},

{ id:'wealth-client', cat:'prepa', icon:'🏛️', title:"Banque privée : parler à un client", time:'4 min',
  intro:"Profil de risque, horizon, allocation, discrétion : le jargon de la gestion de patrimoine.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>assets under management (AUM)</td><td>encours sous gestion</td></tr>
<tr><td>a risk profile (conservative / balanced / aggressive)</td><td>profil de risque (prudent / équilibré / dynamique)</td></tr>
<tr><td>a time horizon</td><td>horizon de placement</td></tr>
<tr><td>asset allocation / to rebalance</td><td>allocation d'actifs / rééquilibrer</td></tr>
<tr><td>a discretionary mandate</td><td>mandat de gestion discrétionnaire</td></tr>
<tr><td>estate planning / succession planning</td><td>planification successorale</td></tr>
<tr><td>a trust / a foundation</td><td>un trust / une fondation</td></tr>
<tr><td>KYC (know your customer) / AML (anti-money laundering)</td><td>connaissance client / lutte anti-blanchiment</td></tr>
<tr><td>confidentiality / discretion</td><td>confidentialité / discrétion</td></tr>
<tr><td>a fiduciary duty</td><td>devoir fiduciaire</td></tr>
<tr><td>liquidity</td><td>liquidité</td></tr></table>
<h3>Phrases de conseiller</h3>
<ul class="ex">
<li><span class="en">What are your investment objectives?</span></li>
<li><span class="en">How much risk are you comfortable with?</span></li>
<li><span class="en">I would recommend diversifying across asset classes.</span></li>
<li><span class="en">Past performance is not a guarantee of future results.</span></li>
</ul>
<div class="box trap"><b>Pièges :</b> <i>a conservative profile</i> = <u>prudent</u> (pas « conservateur » politique) ; <i>to advise</i> (verbe) / <i>advice</i> (nom) ; <i>a customer</i> / <i>a client</i> : en banque privée on dit <b>client</b> ; <i>wealth</i> (patrimoine, indénombrable) ≠ <i>fortune</i> (richesse, hasard).</div>`,
  quiz:[
   {q:"AUM stands for…", o:["assets under management","annual user margin","asset use money"], a:0, e:"Encours sous gestion."},
   {q:"A « conservative » risk profile is…", o:["cautious","political","aggressive"], a:0, e:"prudent."},
   {q:"KYC means…", o:["know your customer","keep your capital","key yield calculation"], a:0, e:"Connaissance du client."},
   {q:"Your « time horizon » is…", o:["the length of your investment","the date of your birth","the closing time"], a:0, e:"Durée du placement."}],
  tr:[
   {fr:"Quel est votre profil de risque ?", en:"What is your risk profile?", alt:["What's your risk profile?","What is your risk tolerance?","What's your risk tolerance?"]},
   {fr:"Quel est votre horizon de placement ?", en:"What is your investment horizon?", alt:["What's your investment horizon?","What is your time horizon?","What's your time horizon?","What is your investment time horizon?"]},
   {fr:"Les performances passées ne préjugent pas des performances futures.", en:"Past performance is not a guarantee of future results.", alt:["Past performance does not guarantee future results.","Past performance is no guarantee of future results.","Past performance is not indicative of future results.","Past performance does not predict future results.","Past performance is not a guarantee of future performance.","Past performance does not guarantee future performance.","Past performance is no guarantee of future performance."]}]
},

{ id:'translation-checklist', cat:'prepa', icon:'✅', title:"Check-list de relecture (thème et rédaction)", time:'3 min',
  intro:"Les 10 vérifications qui rapportent le plus de points avant de rendre une copie.",
  body:`
<div class="box rule"><b>Relis dans cet ordre, en un passage par point :</b></div>
<table class="t"><tr><th>#</th><th>À vérifier</th><th>Exemple</th></tr>
<tr><td>1</td><td><b>Temps</b> : « depuis » → present perfect, « il y a » → past + ago</td><td><span class="en">I have lived here for 3 years.</span></td></tr>
<tr><td>2</td><td><b>Accord sujet-verbe</b> : -s à la 3<sup>e</sup> personne</td><td><span class="en">She works.</span></td></tr>
<tr><td>3</td><td><b>Articles</b> : généralité = rien ; métier = <i>a</i></td><td><span class="en">He is a teacher.</span></td></tr>
<tr><td>4</td><td><b>Indénombrables</b> : news, advice, information, work, research</td><td><span class="en">some advice</span> · <span class="en">The news is good.</span></td></tr>
<tr><td>5</td><td><b>Prépositions</b> après verbe/adjectif</td><td><span class="en">interested in · depend on</span></td></tr>
<tr><td>6</td><td><b>Ordre des mots</b> : sujet-verbe-complément ; adverbe avant le verbe</td><td><span class="en">He always works.</span></td></tr>
<tr><td>7</td><td><b>Faux amis</b> : actually, eventually, sensible…</td><td><span class="en">currently</span> (pas actually)</td></tr>
<tr><td>8</td><td><b>Majuscules</b> : jours, mois, langues, nationalités</td><td><span class="en">on Monday · in French</span></td></tr>
<tr><td>9</td><td><b>Pluriels irréguliers</b> : people, children, men, women</td><td><span class="en">People are…</span></td></tr>
<tr><td>10</td><td><b>Ponctuation</b> : pas de virgule avant <i>that</i> ; apostrophes</td><td><span class="en">He said that…</span></td></tr></table>
<h3>Quand un mot te manque</h3>
<p><b>Contourne-le</b> : reformule avec un mot simple (<i>le seuil de rentabilité</i> → <i>the point where revenue equals costs</i>). Une phrase correcte et simple vaut mieux qu'une phrase ambitieuse et fausse.</p>
<div class="box tip"><b>Astuce :</b> si le français est long, découpe-le en deux phrases anglaises. L'anglais préfère des phrases plus courtes et plus directes.</div>`,
  quiz:[
   {q:"Which sentence is correct?", o:["The news is good.","The news are good.","The newses is good."], a:0, e:"news : singulier, indénombrable."},
   {q:"« J'habite ici depuis 3 ans » →", o:["I have lived here for 3 years.","I live here since 3 years.","I lived here since 3 years."], a:0, e:"depuis → present perfect + for."},
   {q:"Quels mots prennent une majuscule ?", o:["Monday, French, July","monday, french, july","only July"], a:0, e:"Jours, langues, mois."},
   {q:"Si un mot te manque, le mieux est de…", o:["le contourner avec une périphrase simple","laisser un blanc","écrire le mot français"], a:0, e:"Paraphrase."}],
  tr:[
   {fr:"Les informations sont fiables.", en:"The information is reliable.", alt:["The news is reliable.","The information is trustworthy.","The information is dependable.","The information is credible."]},
   {fr:"Elle parle français et anglais.", en:"She speaks French and English.", alt:["She speaks both French and English.","She speaks English and French.","She speaks both English and French."]},
   {fr:"Nous nous verrons lundi.", en:"We will see each other on Monday.", alt:["We'll see each other on Monday.","We will meet on Monday.","We'll meet on Monday.","We will see each other Monday.","We'll see each other Monday.","We will see one another on Monday.","We'll see one another on Monday.","See you on Monday.","See you Monday."]}]
}

);
