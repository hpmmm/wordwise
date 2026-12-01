/* Wordwise — cours supplémentaires "quotidien / grammaire" (niveau B1) */
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(

{ id:'past-continuous', cat:'daily', icon:'🎬', title:"Past continuous : « je faisais… quand… »", time:'3 min',
  intro:"L'action en cours dans le passé, souvent interrompue par une autre.",
  body:`
<div class="box rule"><b>was / were + verbe-ing</b> = ce qui était <u>en train de se passer</u> à un moment du passé.</div>
<ul class="ex">
<li><span class="en">At 8 pm, I was watching TV.</span> — à 20 h, je regardais la télé</li>
<li><span class="en">They were playing football.</span></li>
<li><span class="en">I was cooking when he called.</span> — action longue (continu) + action courte (simple)</li>
</ul>
<table class="t"><tr><th>when + past simple</th><th>while + past continuous</th></tr>
<tr><td><span class="en">When the phone rang, I was sleeping.</span></td><td><span class="en">While I was sleeping, the phone rang.</span></td></tr></table>
<div class="box tip"><b>Astuce :</b> l'imparfait français correspond au <i>past continuous</i> pour une action en cours, mais au <i>past simple</i> (ou <i>used to</i>) pour une habitude ou un état : <span class="en">I lived in Paris.</span> / <span class="en">I used to play tennis.</span></div>
<div class="box trap"><b>Piège :</b> pas de continu avec les verbes d'état : <span class="en">I knew the answer</span> (jamais <i>I was knowing</i>).</div>`,
  quiz:[
   {q:"I ___ TV when the phone rang.", o:["was watching","watched","am watching"], a:0, e:"Action en cours interrompue → was watching."},
   {q:"While she ___, he arrived.", o:["was sleeping","slept","sleeps"], a:0, e:"while + past continuous."},
   {q:"What ___ you doing at 8 last night?", o:["were","did","have"], a:0, e:"you → were."},
   {q:"They ___ football when it started to rain.", o:["were playing","played","are playing"], a:0, e:"Action en cours + interruption."}],
  tr:[
   {fr:"Je mangeais quand il a appelé.", en:"I was eating when he called.", alt:["I was having dinner when he called.","I was eating when he phoned.","I was having lunch when he called.","I was eating when he rang.","I was eating when he called me."]},
   {fr:"Que faisais-tu hier à 20 h ?", en:"What were you doing yesterday at 8 pm?", alt:["What were you doing yesterday at 8 p.m.?","What were you doing yesterday at 8 o'clock?","What were you doing yesterday at 8?","What were you doing at 8 pm yesterday?","What were you doing at 8 yesterday?"]},
   {fr:"Il pleuvait quand nous sommes partis.", en:"It was raining when we left.", alt:["It was raining when we went out.","It was raining as we left.","It was raining when we set off."]}]
},

{ id:'present-perfect-cont', cat:'daily', icon:'⏳', title:"Present perfect continuous", time:'3 min',
  intro:"« Ça fait deux ans que j'apprends… » : une action qui dure jusqu'à maintenant.",
  body:`
<div class="box rule"><b>have / has + been + verbe-ing</b> → insiste sur la <u>durée</u> ou sur une activité récente dont on voit le résultat.</div>
<ul class="ex">
<li><span class="en">I've been learning English for three years.</span></li>
<li><span class="en">It has been raining since this morning.</span></li>
<li><span class="en">You look tired. — I've been working all day.</span></li>
<li><span class="en">How long have you been waiting?</span></li>
</ul>
<table class="t"><tr><th>Continuous : l'activité</th><th>Simple : le résultat / la quantité</th></tr>
<tr><td><span class="en">I've been writing emails all morning.</span></td><td><span class="en">I've written five emails.</span></td></tr></table>
<div class="box trap"><b>Piège :</b> les verbes d'état gardent le present perfect simple : <span class="en">I have known him for years.</span> (jamais <i>I have been knowing</i>).</div>`,
  quiz:[
   {q:"She ___ here since 9 am.", o:["has been waiting","is waiting","waits"], a:0, e:"Durée jusqu'à maintenant → present perfect continuous."},
   {q:"How long ___ you ___ English?", o:["have / been learning","are / learning","did / learn"], a:0, e:"How long + have you been -ing."},
   {q:"I've ___ three emails today. (quantité)", o:["written","been writing","wrote"], a:0, e:"Quantité / résultat → present perfect simple."},
   {q:"Your hands are dirty. What ___ you ___?", o:["have / been doing","did / do","are / doing"], a:0, e:"Activité récente avec trace visible."}],
  tr:[
   {fr:"J'apprends l'anglais depuis deux ans.", en:"I have been learning English for two years.", alt:["I've been learning English for two years.","I have been studying English for two years.","I've been studying English for two years."]},
   {fr:"Il pleut depuis ce matin.", en:"It has been raining since this morning.", alt:["It's been raining since this morning.","It has been raining since the morning."]},
   {fr:"Qu'est-ce que tu fais depuis une heure ?", en:"What have you been doing for an hour?", alt:["What have you been doing for one hour?","What have you been doing for the last hour?"]}]
},

{ id:'gerund-infinitive', cat:'daily', icon:'🔁', title:"Verbe + -ing ou + to ?", time:'3 min',
  intro:"Après certains verbes on met -ing, après d'autres « to » : ça s'apprend par familles.",
  body:`
<table class="t"><tr><th>+ verbe-ing</th><th>+ to + base</th></tr>
<tr><td>enjoy, avoid, finish, mind, keep, suggest, consider, practise, can't help, look forward to</td><td>want, need, decide, hope, plan, promise, refuse, manage, afford, learn, would like</td></tr></table>
<ul class="ex">
<li><span class="en">I enjoy learning English.</span> · <span class="en">She avoids eating sugar.</span></li>
<li><span class="en">He decided to study abroad.</span> · <span class="en">She refused to help me.</span></li>
</ul>
<div class="box rule"><b>Après une préposition → toujours -ing :</b> <span class="en">Thanks for coming. · I'm interested in learning. · Before leaving, call me.</span></div>
<div class="box trap"><b>Le sens change :</b><br>• <span class="en">I stopped smoking.</span> (j'ai arrêté de fumer) / <span class="en">I stopped to smoke.</span> (je me suis arrêté pour fumer)<br>• <span class="en">I remember meeting her.</span> (souvenir) / <span class="en">Remember to call her.</span> (ne pas oublier de)<br>• <i>like / love / hate / prefer</i> : les deux, sens très proche.</div>`,
  quiz:[
   {q:"I enjoy ___ English.", o:["learning","to learn","learn"], a:0, e:"enjoy + -ing."},
   {q:"She decided ___ abroad.", o:["to study","studying","study"], a:0, e:"decide + to."},
   {q:"I stopped ___ coffee. It was bad for me.", o:["drinking","to drink","drink"], a:0, e:"stop + -ing = arrêter de."},
   {q:"I'm looking forward to ___ you.", o:["seeing","see","to see"], a:0, e:"Ici « to » est une préposition → -ing."}],
  tr:[
   {fr:"Elle a refusé de m'aider.", en:"She refused to help me.", alt:["She refused to help.","She has refused to help me."]},
   {fr:"Il évite de manger du sucre.", en:"He avoids eating sugar.", alt:["He avoids eating sweets.","He is avoiding eating sugar.","He's avoiding eating sugar.","He avoids sugar."]},
   {fr:"Nous avons fini de travailler.", en:"We have finished working.", alt:["We finished working.","We've finished working.","We have finished work.","We finished work."]}]
},

{ id:'relative-clauses', cat:'daily', icon:'🧷', title:"Propositions relatives : who, which, that, whose", time:'3 min',
  intro:"Qui, que, dont, où : relier deux idées en une phrase.",
  body:`
<table class="t"><tr><th>Mot</th><th>Pour</th><th>Exemple</th></tr>
<tr><td><b>who</b></td><td>personnes (sujet)</td><td><span class="en">The man who lives here is a doctor.</span></td></tr>
<tr><td><b>which</b></td><td>choses</td><td><span class="en">The car which I bought is red.</span></td></tr>
<tr><td><b>that</b></td><td>personnes ou choses</td><td><span class="en">The book that I read was great.</span></td></tr>
<tr><td><b>whose</b></td><td>possession (dont)</td><td><span class="en">She's the girl whose brother is a singer.</span></td></tr>
<tr><td><b>where</b></td><td>lieu</td><td><span class="en">It's the café where we met.</span></td></tr></table>
<div class="box tip"><b>Astuce :</b> quand le pronom est <u>complément</u>, on peut l'omettre : <span class="en">The book (that) I read.</span> Mais pas quand il est sujet : <span class="en">The man who lives here.</span></div>
<div class="box trap"><b>Virgules :</b> relative « explicative » (info en plus) → virgules, pas de <i>that</i> : <span class="en">My brother, who lives in Lyon, is a nurse.</span></div>`,
  quiz:[
   {q:"The man ___ lives next door is a doctor.", o:["who","whose","where"], a:0, e:"Personne sujet → who."},
   {q:"She's the girl ___ brother is a singer.", o:["whose","who","which"], a:0, e:"Possession → whose."},
   {q:"That is the café ___ we met.", o:["where","which","who"], a:0, e:"Lieu → where."},
   {q:"The car ___ I bought is red.", o:["which","who","whose"], a:0, e:"Chose → which (ou that)."}],
  tr:[
   {fr:"L'homme qui habite ici est médecin.", en:"The man who lives here is a doctor.", alt:["The man that lives here is a doctor.","The man who lives here is a physician."]},
   {fr:"Le livre que j'ai lu est passionnant.", en:"The book I read is fascinating.", alt:["The book that I read is fascinating.","The book which I read is fascinating.","The book I have read is fascinating.","The book that I have read is fascinating.","The book I read is exciting.","The book that I read is exciting.","The book I read is gripping.","The book I read was fascinating.","The book that I read was fascinating."]},
   {fr:"C'est la ville où je suis né.", en:"It is the city where I was born.", alt:["It's the city where I was born.","This is the city where I was born.","It is the town where I was born.","It's the town where I was born.","That is the city where I was born.","That's the city where I was born."]}]
},

{ id:'so-such-enough', cat:'daily', icon:'🎚️', title:"So / Such / Too / Enough", time:'2 min',
  intro:"Intensifier, ou dire « trop » et « assez » sans se tromper de place.",
  body:`
<table class="t"><tr><th>Mot</th><th>Structure</th><th>Exemple</th></tr>
<tr><td><b>so</b></td><td>so + adjectif / adverbe</td><td><span class="en">The film was so good!</span></td></tr>
<tr><td><b>such</b></td><td>such (a) + (adjectif) + nom</td><td><span class="en">It was such a good film!</span></td></tr>
<tr><td><b>too</b></td><td>too + adjectif (excès, négatif)</td><td><span class="en">It's too hot to work.</span></td></tr>
<tr><td><b>enough</b></td><td>adjectif + enough · enough + nom</td><td><span class="en">He isn't old enough. · I have enough money.</span></td></tr></table>
<div class="box trap"><b>Pièges :</b><br>• <span class="en">enough</span> se place <u>après</u> l'adjectif (<i>tall enough</i>) mais <u>avant</u> le nom (<i>enough time</i>).<br>• <i>too</i> a un sens négatif : <span class="en">too expensive</span> = trop cher (donc je n'achète pas). « Très » = <i>very</i>.<br>• <span class="en">too much / too many</span> + nom.</div>`,
  quiz:[
   {q:"It was ___ a good film!", o:["such","so","too"], a:0, e:"such + a + adj + nom."},
   {q:"The film was ___ good!", o:["so","such","too"], a:0, e:"so + adjectif."},
   {q:"He isn't old ___ to drive.", o:["enough","too","so"], a:0, e:"adjectif + enough."},
   {q:"It's ___ hot to work.", o:["too","so","enough"], a:0, e:"Excès → too."}],
  tr:[
   {fr:"Il est trop jeune pour voter.", en:"He is too young to vote.", alt:["He's too young to vote.","He is too young to be able to vote."]},
   {fr:"Je n'ai pas assez d'argent.", en:"I don't have enough money.", alt:["I do not have enough money.","I haven't got enough money.","I have not got enough money.","I haven't enough money."]},
   {fr:"C'était un si bon film !", en:"It was such a good film!", alt:["It was such a good movie!","That was such a good film!","That was such a good movie!","It was such a great film!","It was such a great movie!"]}]
},

{ id:'adverbs-order', cat:'daily', icon:'🔢', title:"Ordre des mots : adverbes et adjectifs", time:'3 min',
  intro:"L'anglais est rigide sur la place des mots, c'est ce qui le rend facile à systématiser.",
  body:`
<div class="box rule"><b>Adverbes de fréquence</b> (always, usually, often, sometimes, never) : <u>avant</u> le verbe, mais <u>après</u> <i>be</i>.</div>
<ul class="ex">
<li><span class="en">She always arrives early.</span> · <span class="en">She is always late.</span></li>
<li><span class="en">I never drink coffee.</span> · <span class="en">They have often travelled.</span> (après le 1<sup>er</sup> auxiliaire)</li>
</ul>
<div class="box rule"><b>Verbe + complément + manière + lieu + temps</b> : on ne sépare jamais le verbe de son complément.<br><span class="en">He speaks English fluently.</span> ✅ — <span class="en">He speaks fluently English.</span> ❌<br><span class="en">I went to the gym this morning.</span> (lieu avant temps)</div>
<h3>Ordre des adjectifs</h3>
<p>opinion → taille → âge → forme → couleur → origine → matière + nom</p>
<ul class="ex"><li><span class="en">a beautiful old Italian car</span></li><li><span class="en">a small round wooden table</span></li></ul>
<div class="box tip"><b>already / yet / still :</b> <span class="en">I've already finished.</span> · <span class="en">Have you finished yet?</span> · <span class="en">I haven't finished yet.</span> · <span class="en">She is still sleeping.</span></div>`,
  quiz:[
   {q:"She ___ late.", o:["is always","always is","is late always"], a:0, e:"Après be."},
   {q:"I ___ coffee.", o:["never drink","drink never","am never drinking"], a:0, e:"Avant le verbe."},
   {q:"He speaks ___.", o:["English fluently","fluently English","English fluent"], a:0, e:"Complément avant l'adverbe de manière."},
   {q:"She drives a ___ car.", o:["beautiful old Italian","Italian old beautiful","old beautiful Italian"], a:0, e:"Opinion → âge → origine."}],
  tr:[
   {fr:"Je ne bois jamais de café.", en:"I never drink coffee.", alt:["I never drink any coffee."]},
   {fr:"Elle est toujours en retard.", en:"She is always late.", alt:["She's always late."]},
   {fr:"Il parle anglais couramment.", en:"He speaks English fluently.", alt:["He speaks fluent English.","He speaks English fluently."]}]
},

{ id:'dependent-prepositions', cat:'daily', icon:'🧲', title:"Prépositions après un verbe ou un adjectif", time:'3 min',
  intro:"Elles ne se devinent pas : on les apprend en bloc.",
  body:`
<table class="t"><tr><th>+ in</th><th>+ on</th><th>+ of</th><th>+ at</th><th>+ for</th><th>+ about</th></tr>
<tr><td>interested in<br>believe in<br>succeed in</td><td>depend on<br>rely on<br>insist on</td><td>afraid of<br>proud of<br>consist of</td><td>good at<br>bad at<br>look at</td><td>wait for<br>pay for<br>responsible for<br>apologise for</td><td>worried about<br>think about<br>talk about</td></tr></table>
<p><b>À part :</b> <i>listen <u>to</u></i>, <i>belong <u>to</u></i>, <i>married <u>to</u></i>, <i>different <u>from</u></i>, <i>result <u>in</u></i>.</p>
<ul class="ex">
<li><span class="en">It depends on the price.</span></li>
<li><span class="en">I'm interested in economics.</span></li>
<li><span class="en">She is good at maths.</span></li>
</ul>
<div class="box trap"><b>Pièges de francophone :</b> <i>listen</i>, <i>wait</i>, <i>look</i> <u>gardent</u> leur préposition (<span class="en">listen to music</span>), alors que <b>to ask</b>, <b>to attend</b>, <b>to enter</b>, <b>to discuss</b> n'en prennent <u>pas</u> : <span class="en">discuss the problem</span> (pas « discuss about »).</div>`,
  quiz:[
   {q:"I'm interested ___ economics.", o:["in","on","of"], a:0, e:"interested in."},
   {q:"It depends ___ the weather.", o:["on","of","from"], a:0, e:"depend on."},
   {q:"She is afraid ___ spiders.", o:["of","from","at"], a:0, e:"afraid of."},
   {q:"We need to ___ the budget.", o:["discuss","discuss about","talk"], a:0, e:"discuss + COD direct, sans préposition."}],
  tr:[
   {fr:"Je compte sur toi.", en:"I am counting on you.", alt:["I'm counting on you.","I count on you.","I rely on you.","I am relying on you.","I'm relying on you.","I can count on you."]},
   {fr:"Elle est douée en maths.", en:"She is good at maths.", alt:["She's good at maths.","She is good at math.","She's good at math.","She is good at mathematics.","She's good at mathematics."]},
   {fr:"Ça dépend du prix.", en:"It depends on the price.", alt:["That depends on the price.","It all depends on the price."]}]
},

{ id:'third-conditional-wish', cat:'daily', icon:'🕰️', title:"Regrets : 3e conditionnel, wish, if only", time:'3 min',
  intro:"« Si j'avais su… » et « j'aimerais que… » : exprimer le regret.",
  body:`
<table class="t"><tr><th>Structure</th><th>Sens</th></tr>
<tr><td><b>If + past perfect, would have + participe</b></td><td>passé irréel (type 3)</td></tr>
<tr><td><b>I wish + past simple</b></td><td>regret sur le présent</td></tr>
<tr><td><b>I wish + past perfect</b></td><td>regret sur le passé</td></tr>
<tr><td><b>I wish + would</b></td><td>agacement, souhait de changement</td></tr></table>
<ul class="ex">
<li><span class="en">If I had studied, I would have passed.</span></li>
<li><span class="en">I wish I had more time.</span> — j'aimerais avoir plus de temps</li>
<li><span class="en">I wish I had worked harder last year.</span></li>
<li><span class="en">I wish you would stop talking.</span></li>
<li><span class="en">If only I had known!</span> — si seulement j'avais su</li>
</ul>
<div class="box trap"><b>Piège :</b> jamais de <i>would</i> juste après <i>if</i> : ❌ <span class="en">If I would have known</span> → ✅ <span class="en">If I had known</span>.</div>`,
  quiz:[
   {q:"If I ___ harder, I would have passed.", o:["had studied","studied","would study"], a:0, e:"If + past perfect."},
   {q:"I wish I ___ more time. (aujourd'hui)", o:["had","have","would have"], a:0, e:"wish + past simple."},
   {q:"I wish I ___ harder last year.", o:["had worked","worked","would work"], a:0, e:"Regret du passé → past perfect."},
   {q:"If she had known, she ___ helped.", o:["would have","would","had"], a:0, e:"would have + participe."}],
  tr:[
   {fr:"Si j'avais su, je serais venu.", en:"If I had known, I would have come.", alt:["If I'd known, I'd have come.","If I had known, I'd have come.","If I'd known, I would have come."]},
   {fr:"J'aimerais avoir plus de temps.", en:"I wish I had more time.", alt:["If only I had more time."]},
   {fr:"Si tu étais arrivé plus tôt, tu aurais vu le film.", en:"If you had arrived earlier, you would have seen the film.", alt:["If you had arrived earlier, you would have seen the movie.","If you'd arrived earlier, you'd have seen the film.","If you'd arrived earlier, you would have seen the film.","If you had come earlier, you would have seen the film.","If you had arrived sooner, you would have seen the film.","If you'd arrived earlier, you'd have seen the movie.","If you had come earlier, you would have seen the movie."]}]
},

{ id:'numbers-dates', cat:'daily', icon:'🔟', title:"Nombres, dates, heures et prix", time:'3 min',
  intro:"Les pièges de lecture et d'écriture entre le français et l'anglais.",
  body:`
<table class="t"><tr><th></th><th>Français</th><th>English</th></tr>
<tr><td>Milliers</td><td>1 000</td><td><b>1,000</b> (virgule)</td></tr>
<tr><td>Décimales</td><td>4,5</td><td><b>4.5</b> (point) : « four point five »</td></tr>
<tr><td>Milliard</td><td>un milliard</td><td>a <b>billion</b> (et <i>million</i> = million)</td></tr>
<tr><td>Année</td><td>2026</td><td><b>twenty twenty-six</b> (ou two thousand and twenty-six)</td></tr>
<tr><td>Date</td><td>le 1<sup>er</sup> décembre</td><td><b>December 1st</b> / <b>1st December</b> (UK : the first of December)</td></tr>
<tr><td>Heure</td><td>15 h 30</td><td><b>half past three</b> · 3:30 pm</td></tr>
<tr><td>Prix</td><td>4,50 €</td><td><b>€4.50</b> : « four euros fifty »</td></tr></table>
<div class="box trap"><b>Pièges :</b><br>• <span class="en">three hundred people</span> (pas de -s après un nombre) mais <span class="en">hundreds of people</span>.<br>• <b>0</b> se dit <i>zero</i> (ou <i>oh</i> pour un numéro de téléphone).<br>• <b>quarter past</b> (et quart), <b>quarter to</b> (moins le quart), <b>o'clock</b> (heure pile).<br>• Fractions : <i>a half, a third, three quarters</i>.</div>`,
  quiz:[
   {q:"« 4,5 » s'écrit en anglais…", o:["4.5","4,5","4:5"], a:0, e:"Point décimal."},
   {q:"« 2026 » se lit…", o:["twenty twenty-six","two zero two six","twenty and twenty-six"], a:0, e:"Deux paires de chiffres."},
   {q:"« Trois cents personnes » →", o:["three hundred people","three hundreds people","three hundred of people"], a:0, e:"Pas de -s après un nombre."},
   {q:"« 15 h 30 » se dit aussi…", o:["half past three","half to four","quarter past three"], a:0, e:"Et demie → half past."}],
  tr:[
   {fr:"Il y a trois cents personnes.", en:"There are three hundred people.", alt:["There are 300 people.","There're three hundred people.","There are three hundred persons."]},
   {fr:"Il est trois heures et demie.", en:"It is half past three.", alt:["It's half past three.","It is three thirty.","It's three thirty.","It is 3:30.","It's 3:30.","It is half past 3."]},
   {fr:"La réunion est le 1er décembre.", en:"The meeting is on December 1st.", alt:["The meeting is on 1st December.","The meeting is on the 1st of December.","The meeting is on December 1.","The meeting is on 1 December.","The meeting is on the first of December.","The meeting is on December the 1st.","The meeting is on December first."]}]
},

{ id:'polite-requests', cat:'daily', icon:'🙏', title:"Demander poliment, proposer, refuser", time:'3 min',
  intro:"Le ton compte autant que la grammaire : l'anglais passe par des formules de politesse.",
  body:`
<table class="t"><tr><th>But</th><th>Formules (du plus familier au plus poli)</th></tr>
<tr><td>Demander</td><td><span class="en">Can you…? → Could you…? → Would you mind + -ing? → I was wondering if you could…</span></td></tr>
<tr><td>Permission</td><td><span class="en">Can I…? → Could I…? → May I…? → Do you mind if I + présent ?</span></td></tr>
<tr><td>Proposer</td><td><span class="en">Shall we…? · Let's… · How about + -ing? · Why don't we…?</span></td></tr>
<tr><td>Offrir</td><td><span class="en">Would you like some tea? · I'll help you.</span></td></tr>
<tr><td>Refuser poliment</td><td><span class="en">I'm afraid I can't. · Thanks, but I'd rather not.</span></td></tr></table>
<ul class="ex">
<li><span class="en">Could you help me, please?</span></li>
<li><span class="en">Would you mind opening the window?</span> — « Pas du tout » = <span class="en">Not at all.</span></li>
<li><span class="en">How about going to the cinema?</span></li>
</ul>
<div class="box trap"><b>Piège :</b> un « I want… » direct sonne impoli. Préfère <span class="en">I'd like…</span> et ajoute <i>please</i> : <span class="en">I'd like a coffee, please.</span></div>`,
  quiz:[
   {q:"___ you mind opening the window?", o:["Would","Do","Are"], a:0, e:"Would you mind + -ing."},
   {q:"___ we go to the cinema?", o:["Shall","Will","Do"], a:0, e:"Shall we… ? = proposition."},
   {q:"How about ___ out tonight?", o:["going","go","to go"], a:0, e:"How about + -ing."},
   {q:"Which is the most polite?", o:["Could I have some water, please?","Give me some water.","I want water."], a:0, e:"Could I… please ? est la plus polie."}],
  tr:[
   {fr:"Pourriez-vous m'aider, s'il vous plaît ?", en:"Could you help me, please?", alt:["Could you please help me?","Would you help me, please?","Could you give me a hand, please?","Can you help me, please?","Would you be able to help me, please?"]},
   {fr:"Si on allait au cinéma ?", en:"How about going to the cinema?", alt:["Shall we go to the cinema?","Why don't we go to the cinema?","What about going to the cinema?","How about going to the movies?","Shall we go to the movies?","Why don't we go to the movies?","What about going to the movies?","How about we go to the cinema?","Let's go to the cinema.","Let's go to the movies."]},
   {fr:"Cela vous dérange si j'ouvre la fenêtre ?", en:"Would you mind if I opened the window?", alt:["Do you mind if I open the window?","Would you mind if I open the window?","Do you mind if I opened the window?","Would you mind my opening the window?"]}]
},

{ id:'email-writing', cat:'daily', icon:'✉️', title:"Écrire un e-mail en anglais", time:'3 min',
  intro:"Formel ou informel : les formules à connaître pour ne plus bloquer devant la page blanche.",
  body:`
<table class="t"><tr><th></th><th>Formel</th><th>Informel</th></tr>
<tr><td>Début</td><td><span class="en">Dear Mr Smith, / Dear Sir or Madam,</span></td><td><span class="en">Hi Tom, / Hello Anna,</span></td></tr>
<tr><td>Objet</td><td><span class="en">I am writing to ask for information about…</span></td><td><span class="en">Just a quick note about…</span></td></tr>
<tr><td>Demande</td><td><span class="en">I would be grateful if you could…</span></td><td><span class="en">Could you send me…?</span></td></tr>
<tr><td>Pièce jointe</td><td><span class="en">Please find attached my CV.</span></td><td><span class="en">I've attached the file.</span></td></tr>
<tr><td>Fin</td><td><span class="en">I look forward to hearing from you.</span></td><td><span class="en">Talk soon!</span></td></tr>
<tr><td>Formule finale</td><td><span class="en">Yours sincerely, / Kind regards,</span></td><td><span class="en">Best, / Cheers,</span></td></tr></table>
<div class="box rule"><b>Yours sincerely</b> si tu connais le nom (<i>Dear Mr Smith</i>) · <b>Yours faithfully</b> si tu écris à « Dear Sir or Madam ». <b>Kind regards</b> convient partout au travail.</div>
<div class="box trap"><b>Pièges :</b> <span class="en">I look forward to <u>hearing</u></span> (to = préposition → -ing). Ne traduis pas « Cordialement » mot à mot : utilise <i>Kind regards</i>. Évite aussi les contractions (<i>I'm, don't</i>) dans un e-mail très formel.</div>`,
  quiz:[
   {q:"Dear Mr Smith, … ___,", o:["Yours sincerely","Yours faithfully","Best wishes of"], a:0, e:"Nom connu → Yours sincerely."},
   {q:"Dear Sir or Madam, … ___,", o:["Yours faithfully","Yours sincerely","Cheers"], a:0, e:"Destinataire inconnu → Yours faithfully."},
   {q:"Please find ___ my CV.", o:["attached","attaching","attach"], a:0, e:"Please find attached…"},
   {q:"I look forward to ___ from you.", o:["hearing","hear","heard"], a:0, e:"look forward to + -ing."}],
  tr:[
   {fr:"Veuillez trouver ci-joint mon CV.", en:"Please find attached my CV.", alt:["Please find my CV attached.","Please find attached my resume.","Please find my resume attached.","Please find attached my résumé.","Please find my résumé attached.","Please find my CV attached to this email."]},
   {fr:"J'attends votre réponse avec impatience.", en:"I look forward to hearing from you.", alt:["I am looking forward to hearing from you.","I'm looking forward to hearing from you.","I look forward to your reply.","I look forward to your answer.","I am looking forward to your reply."]},
   {fr:"Je vous écris pour demander des informations.", en:"I am writing to ask for information.", alt:["I'm writing to ask for information.","I am writing to request information.","I'm writing to request information.","I am writing to ask for some information.","I am writing to request some information.","I am writing to ask you for information."]}]
},

{ id:'travel-survival', cat:'daily', icon:'✈️', title:"Voyage : aéroport, hôtel, restaurant, magasin", time:'3 min',
  intro:"Les phrases-clés pour se débrouiller dans n'importe quel pays anglophone.",
  body:`
<table class="t"><tr><th>Situation</th><th>À savoir dire</th></tr>
<tr><td>✈️ Aéroport</td><td><span class="en">boarding pass · gate · delayed · baggage claim · customs · Where is the boarding gate?</span></td></tr>
<tr><td>🏨 Hôtel</td><td><span class="en">I'd like to book a room. · I have a reservation. · check-in / check-out · a single / double room</span></td></tr>
<tr><td>🧭 Itinéraire</td><td><span class="en">How do I get to the station? · Go straight on. · Turn left / right. · It's opposite / next to the bank.</span></td></tr>
<tr><td>🍽️ Restaurant</td><td><span class="en">Could I see the menu? · I'll have the soup. · Could we have the bill, please?</span></td></tr>
<tr><td>🛍️ Magasin</td><td><span class="en">How much is it? · Can I try it on? · Do you take cards? · Do you have it in a smaller size?</span></td></tr></table>
<div class="box tip"><b>Astuce :</b> pour ne pas bloquer, demande à l'autre de répéter : <span class="en">Sorry, could you say that again? · Could you speak more slowly, please?</span></div>
<div class="box trap"><b>UK / US :</b> <i>the bill</i> (UK) = <i>the check</i> (US) · <i>flat</i> = <i>apartment</i> · <i>lift</i> = <i>elevator</i> · <i>the underground</i> = <i>the subway</i>.</div>`,
  quiz:[
   {q:"The flight is ___ by two hours.", o:["delayed","retarded","late"], a:0, e:"delayed = retardé."},
   {q:"Go ___ and turn left at the lights.", o:["straight on","right on","direct"], a:0, e:"Go straight on."},
   {q:"Can I ___ it on? (un vêtement)", o:["try","test","put"], a:0, e:"try on = essayer."},
   {q:"I'd like to ___ a room.", o:["book","reserve to","take for"], a:0, e:"book a room = réserver."}],
  tr:[
   {fr:"Où est la porte d'embarquement ?", en:"Where is the boarding gate?", alt:["Where's the boarding gate?","Where is the gate?","Where's the gate?"]},
   {fr:"Pouvez-vous me dire comment aller à la gare ?", en:"Could you tell me how to get to the station?", alt:["Can you tell me how to get to the station?","How do I get to the station?","Could you tell me the way to the station?","Can you tell me the way to the station?","Could you tell me how to get to the train station?","Can you tell me how to get to the train station?"]},
   {fr:"L'addition, s'il vous plaît.", en:"The bill, please.", alt:["Could we have the bill, please?","Can I have the bill, please?","Could I have the bill, please?","Can we have the bill, please?","The check, please.","Could we have the check, please?","Can we have the check, please?","Could I have the check, please?","Can I have the check, please?"]}]
},

{ id:'pronunciation', cat:'daily', icon:'🗣️', title:"Prononciation : les pièges", time:'3 min',
  intro:"Touche 🔊 pour écouter chaque mot (voix de ton appareil).",
  body:`
<h3>1. Les terminaisons -ed</h3>
<table class="t"><tr><th>Son</th><th>Après…</th><th>Exemples</th></tr>
<tr><td><b>/t/</b></td><td>son sourd (k, p, s, f, ch)</td><td><button class="say" data-a="say" data-t="worked">🔊 worked</button> <button class="say" data-a="say" data-t="watched">🔊 watched</button></td></tr>
<tr><td><b>/d/</b></td><td>son voisé (voyelle, b, g, l, n, v)</td><td><button class="say" data-a="say" data-t="played">🔊 played</button> <button class="say" data-a="say" data-t="called">🔊 called</button></td></tr>
<tr><td><b>/ɪd/</b></td><td>t ou d (syllabe en plus)</td><td><button class="say" data-a="say" data-t="wanted">🔊 wanted</button> <button class="say" data-a="say" data-t="needed">🔊 needed</button></td></tr></table>
<h3>2. Lettres muettes</h3>
<p><button class="say" data-a="say" data-t="knife">🔊 knife</button> (k) · <button class="say" data-a="say" data-t="Wednesday">🔊 Wednesday</button> (d) · <button class="say" data-a="say" data-t="comfortable">🔊 comfortable</button> (« comf-ta-ble ») · <button class="say" data-a="say" data-t="island">🔊 island</button> (s) · <button class="say" data-a="say" data-t="debt">🔊 debt</button> (b) · <button class="say" data-a="say" data-t="listen">🔊 listen</button> (t)</p>
<h3>3. Le son « th »</h3>
<p>Langue entre les dents : <button class="say" data-a="say" data-t="think">🔊 think</button> (souffle) · <button class="say" data-a="say" data-t="this">🔊 this</button> (voix). Ne le remplace pas par « s » ou « z ».</p>
<h3>4. L'accent de mot</h3>
<p>Souvent sur la <b>1<sup>re</sup> syllabe</b> des noms, sur la <b>2<sup>e</sup></b> des verbes : un <i>RE-cord</i> / to <i>re-CORD</i>. <button class="say" data-a="say" data-t="photograph">🔊 PHO-to-graph</button> mais <button class="say" data-a="say" data-t="photography">🔊 pho-TO-gra-phy</button>.</p>
<div class="box tip"><b>Astuce :</b> écoute, répète à voix haute, puis enregistre-toi. Dans l'onglet Tuteur, tu peux demander « comment se prononce … ? ».</div>`,
  quiz:[
   {q:"« worked » se termine par le son…", o:["/t/","/d/","/ɪd/"], a:0, e:"k est un son sourd → /t/."},
   {q:"« wanted » se prononce avec…", o:["une syllabe de plus (/ɪd/)","un /t/ final","un /d/ final"], a:0, e:"Après t ou d → /ɪd/."},
   {q:"Quelle lettre est muette dans « knife » ?", o:["k","f","i"], a:0, e:"Le k initial ne se prononce pas."},
   {q:"L'accent de « photography » est sur…", o:["pho-TO-gra-phy","PHO-to-gra-phy","pho-to-GRA-phy"], a:0, e:"Sur la 2e syllabe."}],
  tr:[
   {fr:"Mon couteau est sur la table.", en:"My knife is on the table.", alt:["My knife is on the table."]},
   {fr:"Nous avons travaillé mercredi.", en:"We worked on Wednesday.", alt:["We worked Wednesday.","We have worked on Wednesday."]},
   {fr:"Elle a regardé le film.", en:"She watched the film.", alt:["She watched the movie.","She has watched the film.","She has watched the movie."]}]
}

);
