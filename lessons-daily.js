/* Wordwise — cours "vie quotidienne / grammaire" (niveau B1)
   Format : { id, cat:'daily', icon, title, time, intro, body, quiz:[{q,o,a,e}], tr:[{fr,en,alt}] }  */
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(

{ id:'their-there', cat:'daily', icon:'🔀', title:"There / Their / They're", time:'2 min',
  intro:"Trois mots qui se prononcent pareil, trois sens différents.",
  body:`
<div class="box rule"><b>There</b> = lieu ou existence (<i>il y a</i>)<br><b>Their</b> = <i>leur(s)</i> (possessif)<br><b>They're</b> = <i>they are</i> (ils sont)</div>
<ul class="ex">
<li><span class="en">There is a problem. / I live there.</span> — Il y a un problème. / J'habite là-bas.</li>
<li><span class="en">Their house is big.</span> — Leur maison est grande.</li>
<li><span class="en">They're late.</span> — Ils sont en retard.</li>
</ul>
<div class="box tip"><b>Astuce :</b> remplace par « they are ». Si la phrase marche → <b>they're</b>. Si tu peux dire « leur » → <b>their</b>. Sinon → <b>there</b>.</div>`,
  quiz:[
   {q:"___ going to the cinema tonight.", o:["They're","Their","There"], a:0, e:"« They are going » fonctionne → They're."},
   {q:"I left my keys over ___.", o:["there","their","they're"], a:0, e:"C'est un lieu → there."},
   {q:"Is that ___ car?", o:["their","there","they're"], a:0, e:"« Leur voiture » → their."},
   {q:"___ are three apples on the table.", o:["There","Their","They're"], a:0, e:"Existence (il y a) → There are."}],
  tr:[
   {fr:"Ils sont en retard.", en:"They are late.", alt:["They're late."]},
   {fr:"Leur maison est près de la gare.", en:"Their house is near the station.", alt:["Their house is close to the station."]},
   {fr:"Il y a un problème là-bas.", en:"There is a problem there.", alt:["There's a problem there."]}]
},

{ id:'your-its', cat:'daily', icon:'✏️', title:"Your / You're — Its / It's", time:'2 min',
  intro:"Les erreurs d'apostrophe que même les natifs font.",
  body:`
<div class="box rule"><b>your</b> = ton / ta / votre<br><b>you're</b> = you are<br><b>its</b> = son / sa (possessif, <u>jamais d'apostrophe</u>)<br><b>it's</b> = it is / it has</div>
<ul class="ex">
<li><span class="en">You're welcome!</span> — De rien !</li>
<li><span class="en">Is this your phone?</span> — C'est ton téléphone ?</li>
<li><span class="en">It's raining again.</span> — Il pleut encore.</li>
<li><span class="en">The dog wagged its tail.</span> — Le chien a remué la queue.</li>
</ul>
<div class="box trap"><b>Piège :</b> <i>its</i> fonctionne comme <i>his</i> / <i>her</i> : aucun apostrophe. Test : si « it is » marche, mets l'apostrophe.</div>`,
  quiz:[
   {q:"___ welcome!", o:["You're","Your"], a:0, e:"You are welcome."},
   {q:"Is this ___ phone?", o:["your","you're"], a:0, e:"Possessif → your."},
   {q:"The dog wagged ___ tail.", o:["its","it's"], a:0, e:"Possessif : pas d'apostrophe."},
   {q:"___ raining again.", o:["It's","Its"], a:0, e:"It is raining → It's."}],
  tr:[
   {fr:"Tu es en avance.", en:"You are early.", alt:["You're early."]},
   {fr:"C'est ton sac ?", en:"Is this your bag?", alt:["Is it your bag?","Is that your bag?"]},
   {fr:"Le chat mange sa nourriture.", en:"The cat is eating its food.", alt:["The cat eats its food."]}]
},

{ id:'than-then', cat:'daily', icon:'⚖️', title:"Than / Then — To / Too", time:'2 min',
  intro:"Quatre petits mots, quatre sens à ne plus confondre.",
  body:`
<div class="box rule"><b>than</b> = que (comparaison) → <i>taller than me</i><br><b>then</b> = ensuite, alors → <i>first… then…</i><br><b>to</b> = vers / devant un verbe → <i>I want to learn</i><br><b>too</b> = trop / aussi → <i>too expensive</i>, <i>me too</i></div>
<ul class="ex">
<li><span class="en">She is older than me.</span></li>
<li><span class="en">First we eat, then we leave.</span></li>
<li><span class="en">It's too expensive.</span> — C'est trop cher.</li>
<li><span class="en">I want to improve my English.</span></li>
</ul>
<div class="box tip"><b>Mémo :</b> than = comparaison (même voyelle que <i>compare</i>… presque !). then = temps (<i>when</i>, <i>then</i> riment).</div>`,
  quiz:[
   {q:"She is older ___ me.", o:["than","then"], a:0, e:"Comparaison → than."},
   {q:"First we eat, ___ we leave.", o:["then","than"], a:0, e:"Ordre dans le temps → then."},
   {q:"It's ___ expensive.", o:["too","to","two"], a:0, e:"Trop → too."},
   {q:"I want ___ learn English.", o:["to","too","two"], a:0, e:"Devant un verbe → to."}],
  tr:[
   {fr:"Il est plus grand que moi.", en:"He is taller than me.", alt:["He's taller than me.","He is taller than I am.","He's taller than I am."]},
   {fr:"C'est trop cher.", en:"It is too expensive.", alt:["It's too expensive.","That is too expensive.","That's too expensive."]},
   {fr:"D'abord on mange, ensuite on part.", en:"First we eat, then we leave.", alt:["First we eat and then we leave.","First, we eat, then we leave."]}]
},

{ id:'present-simple-cont', cat:'daily', icon:'⏱️', title:"Present simple vs present continu", time:'3 min',
  intro:"Habitude ou action en cours ? Tout se joue là.",
  body:`
<h3>Present simple — l'habitude, le permanent</h3>
<p>Base verbale. <b>-s</b> à la 3<sup>e</sup> personne : <i>he work<b>s</b></i>. Négation et question avec <b>do / does</b>.</p>
<ul class="ex">
<li><span class="en">I work every day.</span> / <span class="en">She works in a bank.</span></li>
<li><span class="en">Water boils at 100°C.</span> — vérité générale</li>
<li><span class="en">The train leaves at 8.</span> — horaire</li>
</ul>
<h3>Present continuous — maintenant, temporaire</h3>
<p><b>be + verbe-ing</b></p>
<ul class="ex">
<li><span class="en">I'm working now.</span></li>
<li><span class="en">She's staying with a friend this week.</span></li>
</ul>
<div class="box trap"><b>Piège :</b> les verbes d'état n'aiment pas le continu : <i>know, like, love, want, need, believe, understand</i>.<br>✅ <span class="en">I know the answer.</span> ❌ <span class="en">I am knowing…</span></div>
<p>Mots-clés : <b>always, usually, every day, never</b> → simple. <b>now, at the moment, today, this week</b> → continu.</p>`,
  quiz:[
   {q:"She ___ coffee every morning.", o:["drinks","is drinking","drink"], a:0, e:"Habitude + 3e personne → drinks."},
   {q:"Look! It ___.", o:["is raining","rains","rain"], a:0, e:"Action en cours → is raining."},
   {q:"I ___ the answer.", o:["know","am knowing","knowing"], a:0, e:"Verbe d'état → présent simple."},
   {q:"Water ___ at 100°C.", o:["boils","is boiling","boil"], a:0, e:"Vérité générale → boils."}],
  tr:[
   {fr:"Elle travaille tous les jours.", en:"She works every day.", alt:["She works daily."]},
   {fr:"Je lis un livre en ce moment.", en:"I am reading a book at the moment.", alt:["I'm reading a book at the moment.","I am reading a book right now.","I'm reading a book right now.","I am reading a book now.","I'm reading a book now."]},
   {fr:"Je ne connais pas la réponse.", en:"I don't know the answer.", alt:["I do not know the answer."]}]
},

{ id:'past-simple', cat:'daily', icon:'⏪', title:"Past simple : raconter le passé", time:'3 min',
  intro:"Régulier (-ed) et irréguliers à connaître par cœur.",
  body:`
<p><b>Verbes réguliers :</b> base + <b>-ed</b> → <i>work → worked</i>, <i>study → studied</i>.</p>
<p><b>Négation / question :</b> <b>did</b> + base verbale (le verbe ne change plus !).</p>
<ul class="ex">
<li><span class="en">I didn't go out.</span> ✅ — <span class="en">I didn't went</span> ❌</li>
<li><span class="en">Did you see him?</span> ✅</li>
</ul>
<h3>Irréguliers essentiels</h3>
<table class="t"><tr><th>Base</th><th>Past</th><th>Base</th><th>Past</th></tr>
<tr><td>go</td><td>went</td><td>buy</td><td>bought</td></tr>
<tr><td>see</td><td>saw</td><td>think</td><td>thought</td></tr>
<tr><td>have</td><td>had</td><td>write</td><td>wrote</td></tr>
<tr><td>make</td><td>made</td><td>eat</td><td>ate</td></tr>
<tr><td>take</td><td>took</td><td>come</td><td>came</td></tr>
<tr><td>get</td><td>got</td><td>say</td><td>said</td></tr>
</table>
<p>Marqueurs : <b>yesterday, last week, in 2020, two days ago</b>.</p>`,
  quiz:[
   {q:"Yesterday I ___ to the gym.", o:["went","go","gone"], a:0, e:"go → went."},
   {q:"She didn't ___ the film.", o:["like","liked","likes"], a:0, e:"Après didn't : base verbale."},
   {q:"___ you see him last night?", o:["Did","Do","Have"], a:0, e:"Question au passé → Did."},
   {q:"We ___ a cake last Sunday.", o:["made","maked","make"], a:0, e:"make → made."}],
  tr:[
   {fr:"Hier, j'ai vu un film.", en:"Yesterday I saw a film.", alt:["Yesterday, I saw a film.","Yesterday I saw a movie.","Yesterday, I saw a movie.","I saw a film yesterday.","I saw a movie yesterday."]},
   {fr:"Elle n'a pas pris le bus.", en:"She didn't take the bus.", alt:["She did not take the bus."]},
   {fr:"Qu'est-ce que tu as mangé ?", en:"What did you eat?", alt:["What did you have?"]}]
},

{ id:'perfect-vs-past', cat:'daily', icon:'🔗', title:"Present perfect vs past simple", time:'3 min',
  intro:"La grande difficulté des francophones : le passé composé n'a pas d'équivalent unique.",
  body:`
<div class="box rule"><b>Present perfect</b> = <i>have / has + participe passé</i> → un lien avec <u>maintenant</u> (expérience, résultat, durée qui continue).<br><b>Past simple</b> = action <u>terminée</u> à un moment <u>daté</u>.</div>
<ul class="ex">
<li><span class="en">I have lived here for 3 years.</span> — j'y habite toujours</li>
<li><span class="en">I lived in Paris in 2019.</span> — c'est fini, daté</li>
<li><span class="en">Have you ever been to London?</span> — expérience de vie</li>
<li><span class="en">She has just arrived.</span> — résultat présent</li>
</ul>
<table class="t"><tr><th>Present perfect</th><th>Past simple</th></tr>
<tr><td>ever, never, already, yet, just, since, for, so far</td><td>yesterday, last week, in 2020, ago, when…?</td></tr></table>
<div class="box trap"><b>Piège :</b> on ne met <u>jamais</u> un moment daté avec le present perfect. ❌ <span class="en">I have seen him yesterday.</span></div>`,
  quiz:[
   {q:"We ___ to Spain last summer.", o:["went","have gone","go"], a:0, e:"« last summer » = moment daté → past simple."},
   {q:"Have you ___ been to London?", o:["ever","yesterday","ago"], a:0, e:"ever s'utilise avec le present perfect."},
   {q:"He has lived here ___ five years.", o:["for","since","ago"], a:0, e:"for + durée."},
   {q:"She ___ just arrived.", o:["has","have","did"], a:0, e:"she → has."}],
  tr:[
   {fr:"J'ai déjà fini mes devoirs.", en:"I have already finished my homework.", alt:["I've already finished my homework."]},
   {fr:"Il habite ici depuis cinq ans.", en:"He has lived here for five years.", alt:["He's lived here for five years.","He has been living here for five years.","He's been living here for five years."]},
   {fr:"Nous sommes allés en Espagne l'été dernier.", en:"We went to Spain last summer.", alt:["Last summer we went to Spain.","Last summer, we went to Spain."]}]
},

{ id:'will-going-to', cat:'daily', icon:'🔮', title:"Parler du futur : will / going to", time:'3 min',
  intro:"Décision sur le moment, ou projet déjà décidé ?",
  body:`
<table class="t"><tr><th>will</th><th>going to</th></tr>
<tr><td>Décision <b>spontanée</b></td><td><b>Projet</b> / intention déjà prise</td></tr>
<tr><td>Promesse, offre</td><td>Prédiction fondée sur des <b>indices visibles</b></td></tr>
<tr><td>Opinion : <i>I think it will…</i></td><td></td></tr></table>
<ul class="ex">
<li><span class="en">The phone's ringing. I'll get it.</span> — spontané</li>
<li><span class="en">I'm going to visit my aunt. I've bought the ticket.</span> — projet</li>
<li><span class="en">Look at those clouds! It's going to rain.</span> — indice</li>
<li><span class="en">I think she will pass.</span> — opinion</li>
</ul>
<p><b>Bonus :</b> le présent continu pour un rendez-vous fixé : <span class="en">I'm meeting Tom at 6.</span></p>`,
  quiz:[
   {q:"Look at those clouds! It ___ rain.", o:["is going to","will","is"], a:0, e:"Indice visible → going to."},
   {q:"The phone's ringing. I ___ get it.", o:["'ll","am going to","am"], a:0, e:"Décision spontanée → will ('ll)."},
   {q:"I ___ visit my aunt. I've bought the ticket.", o:["am going to","will","visit"], a:0, e:"Projet déjà prévu → going to."},
   {q:"I think she ___ pass the exam.", o:["will","is going","does"], a:0, e:"Opinion → will."}],
  tr:[
   {fr:"Je vais t'aider.", en:"I will help you.", alt:["I'll help you.","I am going to help you.","I'm going to help you."]},
   {fr:"Ce week-end, je vais voir mes amis.", en:"This weekend, I am going to see my friends.", alt:["This weekend I'm going to see my friends.","This weekend I am going to see my friends.","I'm going to see my friends this weekend.","I am going to see my friends this weekend.","This weekend, I'm going to see my friends.","This weekend I'm seeing my friends.","I'm seeing my friends this weekend."]},
   {fr:"Il va pleuvoir.", en:"It is going to rain.", alt:["It's going to rain."]}]
},

{ id:'conditionals', cat:'daily', icon:'🌦️', title:"Les conditionnels (0, 1, 2)", time:'3 min',
  intro:"« Si… alors… » : la structure change selon la probabilité.",
  body:`
<table class="t"><tr><th>Type</th><th>Structure</th><th>Sens</th></tr>
<tr><td><b>0</b></td><td>If + présent, présent</td><td>vérité générale</td></tr>
<tr><td><b>1</b></td><td>If + présent, <b>will</b> + base</td><td>possible, réel</td></tr>
<tr><td><b>2</b></td><td>If + <b>past</b>, <b>would</b> + base</td><td>imaginaire / peu probable</td></tr></table>
<ul class="ex">
<li><span class="en">If you heat ice, it melts.</span> — type 0</li>
<li><span class="en">If it rains tomorrow, we'll stay home.</span> — type 1</li>
<li><span class="en">If I were rich, I would buy a boat.</span> — type 2</li>
</ul>
<div class="box trap"><b>Pièges :</b><br>• Jamais de <i>will</i> ni de <i>would</i> juste après <i>if</i>.<br>• Au type 2, on dit <b>If I were</b> (même pour I / he / she) : <span class="en">If I were you, I'd apologise.</span></div>`,
  quiz:[
   {q:"If it rains tomorrow, we ___ at home.", o:["will stay","would stay","stay"], a:0, e:"Type 1 : If + présent, will + base."},
   {q:"If I ___ rich, I would buy a boat.", o:["were","am","will be"], a:0, e:"Type 2 : If I were…"},
   {q:"If you heat ice, it ___.", o:["melts","will melt","would melt"], a:0, e:"Vérité générale (type 0)."},
   {q:"If I ___ you, I would apologise.", o:["were","am","was being"], a:0, e:"Conseil : If I were you."}],
  tr:[
   {fr:"S'il pleut, je resterai à la maison.", en:"If it rains, I will stay at home.", alt:["If it rains, I'll stay at home.","If it rains, I will stay home.","If it rains, I'll stay home."]},
   {fr:"Si j'étais riche, j'achèterais une maison.", en:"If I were rich, I would buy a house.", alt:["If I was rich, I would buy a house.","If I were rich, I'd buy a house.","If I was rich, I'd buy a house."]},
   {fr:"Si tu chauffes de l'eau, elle bout.", en:"If you heat water, it boils.", alt:["If you heat the water, it boils."]}]
},

{ id:'modals', cat:'daily', icon:'🧭', title:"Les modaux : can, must, should…", time:'3 min',
  intro:"Obligation, conseil, possibilité : un seul petit mot suffit.",
  body:`
<p>Règle d'or : <b>pas de -s</b> à la 3<sup>e</sup> personne, <b>pas de « to »</b> derrière : <i>She can swim</i>.</p>
<table class="t"><tr><th>Modal</th><th>Sens</th><th>Exemple</th></tr>
<tr><td>can / could</td><td>capacité, permission</td><td><span class="en">She can speak three languages.</span></td></tr>
<tr><td>must</td><td>obligation forte</td><td><span class="en">You must wear a seat belt.</span></td></tr>
<tr><td>have to</td><td>obligation extérieure</td><td><span class="en">I have to work on Saturday.</span></td></tr>
<tr><td>should</td><td>conseil</td><td><span class="en">You should sleep more.</span></td></tr>
<tr><td>may / might</td><td>possibilité</td><td><span class="en">It might rain.</span></td></tr></table>
<div class="box trap"><b>Piège :</b> <b>mustn't</b> = interdit. <b>don't have to</b> = pas obligé.<br><span class="en">You mustn't smoke here.</span> ≠ <span class="en">You don't have to come.</span></div>`,
  quiz:[
   {q:"You ___ smoke here. It's forbidden.", o:["mustn't","don't have to","shouldn't to"], a:0, e:"Interdiction → mustn't."},
   {q:"You ___ come if you don't want to.", o:["don't have to","mustn't","can't to"], a:0, e:"Pas obligé → don't have to."},
   {q:"You look tired. You ___ rest.", o:["should","must to","are"], a:0, e:"Conseil → should."},
   {q:"She ___ speak three languages.", o:["can","cans","can to"], a:0, e:"Pas de -s, pas de to."}],
  tr:[
   {fr:"Tu devrais dormir plus.", en:"You should sleep more.", alt:["You should get more sleep."]},
   {fr:"Il est interdit de fumer ici.", en:"You mustn't smoke here.", alt:["You must not smoke here.","Smoking is not allowed here.","Smoking is forbidden here.","Smoking is prohibited here.","No smoking here."]},
   {fr:"Tu n'es pas obligé de venir.", en:"You don't have to come.", alt:["You do not have to come.","You needn't come.","You don't need to come."]}]
},

{ id:'articles', cat:'daily', icon:'🅰️', title:"Les articles : a, an, the, rien", time:'3 min',
  intro:"Le français met des articles partout. L'anglais, non.",
  body:`
<ul class="ex">
<li><b>a / an</b> : une chose parmi d'autres, 1<sup>re</sup> mention. <b>an</b> devant un <u>son</u> voyelle : <span class="en">an hour, an apple</span> mais <span class="en">a university</span>.</li>
<li><b>the</b> : chose déjà connue ou unique. <span class="en">I saw a dog. The dog was big.</span> / <span class="en">The sun is a star.</span></li>
<li><b>aucun article</b> : généralités, pluriels, indénombrables.</li>
</ul>
<div class="box rule"><b>Pas d'article</b> pour :<br>• généralités : <span class="en">I love music. Dogs are loyal. Life is beautiful.</span><br>• repas / langues : <span class="en">have lunch, speak French</span><br>• <i>go to school / work / bed</i> (activité habituelle)<br>• métier avec <i>a</i> : <span class="en">She is a doctor.</span> (obligatoire !)</div>`,
  quiz:[
   {q:"He is ___ honest man.", o:["an","a","the"], a:0, e:"« honest » : le h est muet → son voyelle → an."},
   {q:"I love ___ music.", o:["– (rien)","the","a"], a:0, e:"Généralité → pas d'article."},
   {q:"She plays ___ piano.", o:["the","a","– (rien)"], a:0, e:"Instrument de musique → the."},
   {q:"We had ___ lunch at noon.", o:["– (rien)","the","a"], a:0, e:"Repas → pas d'article."}],
  tr:[
   {fr:"J'adore la musique.", en:"I love music.", alt:["I like music."]},
   {fr:"Le soleil est une étoile.", en:"The sun is a star.", alt:["The Sun is a star."]},
   {fr:"Elle est médecin.", en:"She is a doctor.", alt:["She's a doctor."]}]
},

{ id:'comparatives', cat:'daily', icon:'📏', title:"Comparatifs et superlatifs", time:'2 min',
  intro:"Plus grand que, le plus grand de…",
  body:`
<table class="t"><tr><th></th><th>Comparatif</th><th>Superlatif</th></tr>
<tr><td>Court</td><td>tall<b>er</b> than</td><td><b>the</b> tall<b>est</b></td></tr>
<tr><td>-y</td><td>happ<b>ier</b></td><td>the happ<b>iest</b></td></tr>
<tr><td>Long</td><td><b>more</b> interesting</td><td><b>the most</b> interesting</td></tr>
<tr><td>Irrégulier</td><td>better / worse / further</td><td>the best / worst / furthest</td></tr></table>
<ul class="ex">
<li><span class="en">He is as tall as his brother.</span> — aussi… que</li>
<li><span class="en">She is the best student in the class.</span> — <b>in</b> + groupe</li>
<li><span class="en">The more you practise, the better you get.</span> — plus… plus…</li>
</ul>
<div class="box trap"><b>Piège :</b> « plus que » = <b>than</b>, jamais « that ». Et on ne cumule pas : ❌ <span class="en">more taller</span>.</div>`,
  quiz:[
   {q:"This book is ___ than that one.", o:["more interesting","interestinger","most interesting"], a:0, e:"Adjectif long → more."},
   {q:"She is the ___ student in the class.", o:["best","better","most good"], a:0, e:"good → better → best."},
   {q:"He is as tall ___ his brother.", o:["as","than","that"], a:0, e:"as… as."},
   {q:"The weather is ___ today than yesterday.", o:["worse","worst","more bad"], a:0, e:"bad → worse → worst."}],
  tr:[
   {fr:"Elle est plus grande que sa sœur.", en:"She is taller than her sister.", alt:["She's taller than her sister."]},
   {fr:"C'est le plus beau jour de ma vie.", en:"It is the best day of my life.", alt:["It's the best day of my life.","It is the most beautiful day of my life.","It's the most beautiful day of my life.","This is the best day of my life.","This is the most beautiful day of my life."]},
   {fr:"Plus on pratique, mieux c'est.", en:"The more you practise, the better.", alt:["The more you practice, the better.","The more you practise, the better it is.","The more you practice, the better it is.","The more we practise, the better.","The more we practice, the better."]}]
},

{ id:'in-on-at', cat:'daily', icon:'📍', title:"In / On / At (temps et lieu)", time:'2 min',
  intro:"Trois prépositions, un système logique : du plus large au plus précis.",
  body:`
<table class="t"><tr><th></th><th>Temps</th><th>Lieu</th></tr>
<tr><td><b>in</b> (large)</td><td>in July, in 2026, in summer, in the morning</td><td>in Paris, in the room, in a car</td></tr>
<tr><td><b>on</b> (surface / jour)</td><td>on Monday, on 5 May, on my birthday</td><td>on the table, on the bus, on the second floor</td></tr>
<tr><td><b>at</b> (point précis)</td><td>at 6 pm, at night, at the weekend</td><td>at home, at school, at the station</td></tr></table>
<div class="box trap"><b>Exceptions :</b> <span class="en">in the morning / in the evening</span> mais <span class="en">at night</span>. On est <b>in</b> a car, mais <b>on</b> a bus / train / plane.</div>`,
  quiz:[
   {q:"The meeting is ___ Monday.", o:["on","in","at"], a:0, e:"Jour de la semaine → on."},
   {q:"She was born ___ 2005.", o:["in","on","at"], a:0, e:"Année → in."},
   {q:"See you ___ 6 pm.", o:["at","in","on"], a:0, e:"Heure précise → at."},
   {q:"I'm ___ the bus.", o:["on","in","at"], a:0, e:"Transport en commun → on."}],
  tr:[
   {fr:"La réunion est lundi à 14 h.", en:"The meeting is on Monday at 2 pm.", alt:["The meeting is on Monday at 2 p.m.","The meeting is on Monday at 2pm.","The meeting is on Monday at 14:00.","The meeting is on Monday at 2 o'clock."]},
   {fr:"Je suis né en juillet.", en:"I was born in July.", alt:[]},
   {fr:"Le livre est sur la table.", en:"The book is on the table.", alt:[]}]
},

{ id:'much-many', cat:'daily', icon:'🧮', title:"Much / Many / A few / Some / Any", time:'3 min',
  intro:"Dénombrable ou non ? C'est la question à se poser.",
  body:`
<table class="t"><tr><th></th><th>Dénombrable (apples)</th><th>Indénombrable (money)</th></tr>
<tr><td>beaucoup</td><td><b>many</b></td><td><b>much</b></td></tr>
<tr><td>un peu / quelques</td><td><b>a few</b></td><td><b>a little</b></td></tr>
<tr><td>peu (pas assez)</td><td><b>few</b></td><td><b>little</b></td></tr>
<tr><td>beaucoup (affirmatif)</td><td colspan="2"><b>a lot of</b> (marche partout)</td></tr></table>
<ul class="ex">
<li><span class="en">How many people are there?</span> / <span class="en">How much time do you have?</span></li>
<li><span class="en">I don't have much money.</span></li>
</ul>
<p><b>some</b> = affirmatif et offres (<span class="en">Would you like some tea?</span>) · <b>any</b> = négation et questions (<span class="en">I don't have any.</span>)</p>
<div class="box trap"><b>Indénombrables :</b> <i>advice, information, news, furniture, homework, luggage, money</i> → jamais de « s » ni de « a ». <span class="en">some advice</span> ✅ · <span class="en">an advice</span> ❌ → <span class="en">a piece of advice</span>.</div>`,
  quiz:[
   {q:"How ___ people are there?", o:["many","much","a little"], a:0, e:"people est dénombrable → many."},
   {q:"I don't have ___ money.", o:["much","many","a few"], a:0, e:"money est indénombrable → much."},
   {q:"She gave me some ___.", o:["advice","advices","an advice"], a:0, e:"advice est indénombrable."},
   {q:"Would you like ___ coffee?", o:["some","any","many"], a:0, e:"Offre → some."}],
  tr:[
   {fr:"Je n'ai pas beaucoup de temps.", en:"I don't have much time.", alt:["I do not have much time.","I don't have a lot of time.","I do not have a lot of time."]},
   {fr:"Elle m'a donné un conseil.", en:"She gave me a piece of advice.", alt:["She gave me some advice.","She gave me a piece of advice."]},
   {fr:"Il y a quelques personnes ici.", en:"There are a few people here.", alt:["There are some people here.","A few people are here."]}]
},

{ id:'questions', cat:'daily', icon:'❓', title:"Poser des questions correctement", time:'3 min',
  intro:"Ordre des mots et auxiliaire do/does/did.",
  body:`
<div class="box rule"><b>(Mot interrogatif) + auxiliaire + sujet + verbe</b></div>
<ul class="ex">
<li><span class="en">Do you like pizza?</span> · <span class="en">Does she work here?</span> · <span class="en">Did they call?</span></li>
<li><span class="en">Where do you live?</span> · <span class="en">What time does the film start?</span></li>
</ul>
<p>Avec <b>be</b> et les modaux : on inverse, pas de do. <span class="en">Is she a teacher? Can you swim?</span></p>
<div class="box trap"><b>Question sur le sujet</b> → pas d'auxiliaire :<br><span class="en">Who called you?</span> (qui t'a appelé) vs <span class="en">Who did you call?</span> (qui as-tu appelé)</div>
<p><b>Question tag</b> (« n'est-ce pas ? ») : phrase positive → tag négatif. <span class="en">You're tired, aren't you?</span> / <span class="en">She doesn't smoke, does she?</span></p>`,
  quiz:[
   {q:"___ she like pizza?", o:["Does","Do","Is"], a:0, e:"3e personne → Does."},
   {q:"Where ___ you live?", o:["do","does","are"], a:0, e:"you → do."},
   {q:"What time ___ the film start?", o:["does","do","is"], a:0, e:"the film = 3e pers. → does."},
   {q:"She is a teacher, ___?", o:["isn't she","doesn't she","is she"], a:0, e:"Phrase positive → tag négatif, même auxiliaire (is)."}],
  tr:[
   {fr:"Où habites-tu ?", en:"Where do you live?", alt:[]},
   {fr:"À quelle heure commence le film ?", en:"What time does the film start?", alt:["What time does the movie start?","What time does the film begin?","What time does the movie begin?","When does the film start?","When does the movie start?"]},
   {fr:"Qui t'a appelé ?", en:"Who called you?", alt:["Who has called you?","Who rang you?","Who phoned you?"]}]
},

{ id:'passive', cat:'daily', icon:'🔄', title:"La voix passive", time:'3 min',
  intro:"Quand l'important, c'est l'action, pas qui la fait.",
  body:`
<div class="box rule"><b>be</b> (au bon temps) + <b>participe passé</b></div>
<table class="t"><tr><th>Temps</th><th>Exemple</th></tr>
<tr><td>Présent</td><td><span class="en">English is spoken here.</span></td></tr>
<tr><td>Passé</td><td><span class="en">This car was made in Germany.</span></td></tr>
<tr><td>Present perfect</td><td><span class="en">The report has been finished.</span></td></tr>
<tr><td>Futur</td><td><span class="en">The report will be finished tomorrow.</span></td></tr></table>
<p><b>by + agent</b> seulement si l'information est utile : <span class="en">The Mona Lisa was painted by Leonardo.</span></p>
<div class="box tip"><b>Astuce :</b> le « on » français devient très souvent un passif en anglais. « On parle anglais ici » → <span class="en">English is spoken here.</span> Autre option : <span class="en">I was given a book</span> (on m'a donné un livre).</div>`,
  quiz:[
   {q:"English ___ all over the world.", o:["is spoken","speaks","is speaking"], a:0, e:"Passif présent."},
   {q:"The window ___ yesterday.", o:["was broken","broke","is broken"], a:0, e:"Passif passé."},
   {q:"The report ___ by Friday.", o:["will be finished","will finish","finished"], a:0, e:"Passif futur."},
   {q:"This car ___ in Germany.", o:["was made","made","has make"], a:0, e:"Passif passé de make."}],
  tr:[
   {fr:"On parle anglais ici.", en:"English is spoken here.", alt:["English is spoken in this place."]},
   {fr:"Ce livre a été écrit en 1990.", en:"This book was written in 1990.", alt:["That book was written in 1990."]},
   {fr:"Le rapport sera terminé demain.", en:"The report will be finished tomorrow.", alt:["The report will be done tomorrow.","The report will be completed tomorrow."]}]
},

{ id:'since-for-ago', cat:'daily', icon:'📆', title:"Since / For / Ago", time:'2 min',
  intro:"Les trois façons de dire « depuis / il y a ».",
  body:`
<table class="t"><tr><th>Mot</th><th>Suivi de</th><th>Temps</th></tr>
<tr><td><b>for</b></td><td>une durée (3 years, an hour)</td><td>present perfect</td></tr>
<tr><td><b>since</b></td><td>un point de départ (2020, Monday)</td><td>present perfect</td></tr>
<tr><td><b>ago</b></td><td>durée + <b>ago</b></td><td>past simple</td></tr></table>
<ul class="ex">
<li><span class="en">I've lived here for two years.</span></li>
<li><span class="en">I've lived here since 2024.</span></li>
<li><span class="en">I moved here two years ago.</span></li>
</ul>
<div class="box trap"><b>Piège :</b> « depuis » + présent en français → <b>present perfect</b> en anglais. ❌ <span class="en">I live here since 2024.</span></div>`,
  quiz:[
   {q:"I've known him ___ 2020.", o:["since","for","ago"], a:0, e:"2020 = point de départ → since."},
   {q:"She's been here ___ three hours.", o:["for","since","ago"], a:0, e:"Durée → for."},
   {q:"He left ten minutes ___.", o:["ago","since","for"], a:0, e:"Durée + ago, avec past simple."},
   {q:"We've been friends ___ a long time.", o:["for","since","ago"], a:0, e:"a long time = durée → for."}],
  tr:[
   {fr:"Je l'ai rencontré il y a deux ans.", en:"I met him two years ago.", alt:["I met him 2 years ago."]},
   {fr:"Nous attendons depuis une heure.", en:"We have been waiting for an hour.", alt:["We've been waiting for an hour.","We have waited for an hour.","We've waited for an hour.","We have been waiting for one hour.","We've been waiting for one hour."]},
   {fr:"Elle travaille ici depuis 2022.", en:"She has worked here since 2022.", alt:["She's worked here since 2022.","She has been working here since 2022.","She's been working here since 2022."]}]
},

{ id:'false-friends', cat:'daily', icon:'🎭', title:"Faux amis à connaître", time:'3 min',
  intro:"Des mots qui ressemblent au français mais piègent à tous les coups.",
  body:`
<table class="t"><tr><th>English</th><th>Veut dire</th><th>Pour le sens français, dis…</th></tr>
<tr><td><b>actually</b></td><td>en fait</td><td>actuellement → <b>currently</b></td></tr>
<tr><td><b>eventually</b></td><td>finalement</td><td>éventuellement → <b>possibly</b></td></tr>
<tr><td><b>sensible</b></td><td>raisonnable</td><td>sensible → <b>sensitive</b></td></tr>
<tr><td><b>library</b></td><td>bibliothèque</td><td>librairie → <b>bookshop</b></td></tr>
<tr><td><b>to attend</b></td><td>assister à</td><td>attendre → <b>to wait for</b></td></tr>
<tr><td><b>to pretend</b></td><td>faire semblant</td><td>prétendre → <b>to claim</b></td></tr>
<tr><td><b>to resume</b></td><td>reprendre</td><td>résumer → <b>to summarise</b></td></tr>
<tr><td><b>a lecture</b></td><td>un cours magistral</td><td>une lecture → <b>a reading</b></td></tr>
<tr><td><b>to deceive</b></td><td>tromper</td><td>décevoir → <b>to disappoint</b></td></tr>
<tr><td><b>to demand</b></td><td>exiger</td><td>demander → <b>to ask</b></td></tr></table>`,
  quiz:[
   {q:"I'm going to the ___ to borrow a book.", o:["library","bookshop","librairy"], a:0, e:"library = bibliothèque. La librairie = bookshop."},
   {q:"« Actuellement » se dit…", o:["currently","actually","eventually"], a:0, e:"actually = en fait."},
   {q:"I'll ___ the meeting tomorrow. (y assister)", o:["attend","wait for","assist"], a:0, e:"to attend = assister à."},
   {q:"« Éventuellement » se dit…", o:["possibly","eventually","actually"], a:0, e:"eventually = finalement."}],
  tr:[
   {fr:"Je travaille actuellement dans une banque.", en:"I am currently working in a bank.", alt:["I currently work in a bank.","I'm currently working in a bank.","I am currently working at a bank.","I'm currently working at a bank.","I currently work at a bank.","I currently work for a bank.","I am currently working for a bank.","I'm currently working for a bank."]},
   {fr:"Il va assister à la conférence.", en:"He will attend the conference.", alt:["He's going to attend the conference.","He is going to attend the conference.","He will attend the lecture.","He will be attending the conference."]},
   {fr:"Elle est très sensible.", en:"She is very sensitive.", alt:["She's very sensitive."]}]
},

{ id:'phrasal-verbs', cat:'daily', icon:'🧩', title:"Phrasal verbs essentiels", time:'3 min',
  intro:"Verbe + particule = un sens nouveau. Ils sont partout à l'oral.",
  body:`
<table class="t"><tr><th>Phrasal verb</th><th>Sens</th></tr>
<tr><td>look <b>for</b></td><td>chercher</td></tr>
<tr><td>look <b>after</b></td><td>s'occuper de</td></tr>
<tr><td>give <b>up</b></td><td>abandonner, renoncer</td></tr>
<tr><td>find <b>out</b></td><td>découvrir (une info)</td></tr>
<tr><td>turn <b>on / off</b></td><td>allumer / éteindre</td></tr>
<tr><td>set <b>up</b></td><td>mettre en place, créer</td></tr>
<tr><td>carry <b>on</b></td><td>continuer</td></tr>
<tr><td>come <b>across</b></td><td>tomber sur</td></tr>
<tr><td>get <b>along with</b></td><td>s'entendre avec</td></tr>
<tr><td>run <b>out of</b></td><td>ne plus avoir de</td></tr>
<tr><td>put <b>off</b></td><td>reporter</td></tr>
<tr><td>figure <b>out</b></td><td>comprendre, trouver</td></tr>
<tr><td>end <b>up</b></td><td>finir par</td></tr></table>
<div class="box tip"><b>Astuce :</b> avec un pronom, il s'intercale : <span class="en">turn it off</span> ✅ — <span class="en">turn off it</span> ❌.</div>`,
  quiz:[
   {q:"I'm ___ my keys.", o:["looking for","looking after","looking up"], a:0, e:"look for = chercher."},
   {q:"Don't ___! You can do it.", o:["give up","give out","give in to"], a:0, e:"give up = renoncer."},
   {q:"We ran ___ milk.", o:["out of","off","away"], a:0, e:"run out of = ne plus avoir de."},
   {q:"Can you ___ the lights?", o:["turn off","turn up","turn out of"], a:0, e:"turn off = éteindre."}],
  tr:[
   {fr:"Je cherche mon téléphone.", en:"I am looking for my phone.", alt:["I'm looking for my phone."]},
   {fr:"Ne renonce pas.", en:"Don't give up.", alt:["Do not give up.","Never give up."]},
   {fr:"Nous n'avons plus de lait.", en:"We have run out of milk.", alt:["We've run out of milk.","We ran out of milk.","We are out of milk.","We're out of milk."]}]
},

{ id:'used-to', cat:'daily', icon:'🕰️', title:"Used to / be used to / get used to", time:'2 min',
  intro:"Trois structures presque identiques, trois sens très différents.",
  body:`
<table class="t"><tr><th>Structure</th><th>Sens</th><th>Exemple</th></tr>
<tr><td><b>used to</b> + base</td><td>habitude passée, terminée</td><td><span class="en">I used to play tennis.</span></td></tr>
<tr><td><b>be used to</b> + -ing</td><td>être habitué à</td><td><span class="en">I'm used to getting up early.</span></td></tr>
<tr><td><b>get used to</b> + -ing</td><td>s'habituer à</td><td><span class="en">You'll get used to it.</span></td></tr></table>
<div class="box trap"><b>Pièges :</b><br>• Question / négation : <span class="en">Did you use to…? I didn't use to…</span> (sans « d »).<br>• Après <i>be / get used to</i>, c'est un nom ou un verbe en <b>-ing</b>, pas la base.</div>`,
  quiz:[
   {q:"I ___ play tennis when I was a child.", o:["used to","am used to","get used to"], a:0, e:"Habitude passée révolue → used to."},
   {q:"She is used to ___ early.", o:["getting up","get up","got up"], a:0, e:"be used to + -ing."},
   {q:"It takes time to ___ the cold.", o:["get used to","used to","use to"], a:0, e:"S'habituer → get used to."},
   {q:"Did you ___ live here?", o:["use to","used to","using to"], a:0, e:"Après did : use to (sans d)."}],
  tr:[
   {fr:"Avant, je jouais au foot.", en:"I used to play football.", alt:["I used to play soccer.","I used to play football before.","I used to play soccer before."]},
   {fr:"Je suis habitué à me lever tôt.", en:"I am used to getting up early.", alt:["I'm used to getting up early.","I am used to waking up early.","I'm used to waking up early.","I am used to getting up early."]},
   {fr:"Tu vas t'habituer.", en:"You will get used to it.", alt:["You'll get used to it.","You are going to get used to it.","You're going to get used to it."]}]
},

{ id:'reported-speech', cat:'daily', icon:'🗣️', title:"Le discours rapporté", time:'3 min',
  intro:"« Il a dit que… » : on recule d'un temps.",
  body:`
<table class="t"><tr><th>Discours direct</th><th>Discours rapporté</th></tr>
<tr><td>« I <b>am</b> tired »</td><td>He said he <b>was</b> tired.</td></tr>
<tr><td>« I <b>will</b> call you »</td><td>She said she <b>would</b> call me.</td></tr>
<tr><td>« I <b>can</b> swim »</td><td>He said he <b>could</b> swim.</td></tr>
<tr><td>« I <b>saw</b> him »</td><td>She said she <b>had seen</b> him.</td></tr></table>
<p>On adapte aussi : <i>today → that day</i>, <i>tomorrow → the next day</i>, <i>here → there</i>.</p>
<ul class="ex">
<li><span class="en">She told me that she was late.</span> — <b>tell</b> + personne</li>
<li><span class="en">She said (that) she was late.</span> — <b>say</b> sans personne</li>
<li><span class="en">He asked me if I liked tea.</span> — question : <b>if / whether</b>, ordre affirmatif</li>
</ul>`,
  quiz:[
   {q:"« I am tired », he said. → He said that he ___ tired.", o:["was","is","has been"], a:0, e:"am → was."},
   {q:"« I will call you. » → She said she ___ call me.", o:["would","will","did"], a:0, e:"will → would."},
   {q:"She ___ me that she was late.", o:["told","said","spoke"], a:0, e:"tell + personne."},
   {q:"« Do you like tea? » → He asked me ___ I liked tea.", o:["if","that","do"], a:0, e:"Question fermée → if / whether."}],
  tr:[
   {fr:"Il a dit qu'il était fatigué.", en:"He said that he was tired.", alt:["He said he was tired.","He told me he was tired.","He told me that he was tired."]},
   {fr:"Elle m'a dit qu'elle m'appellerait.", en:"She told me that she would call me.", alt:["She told me she would call me.","She told me she would call.","She told me that she would call.","She said she would call me.","She said that she would call me."]},
   {fr:"Il m'a demandé si j'aimais le thé.", en:"He asked me if I liked tea.", alt:["He asked me whether I liked tea.","He asked if I liked tea.","He asked whether I liked tea."]}]
}

);
