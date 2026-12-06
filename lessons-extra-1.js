/* Wordwise — cours supplémentaires (1/2) : grammaire avancée + vocabulaire vivant */
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(

{ id:'modal-perfect', cat:'daily', icon:'🔎', title:"Modaux du passé : must have, should have…", time:'3 min',
  intro:"Déduire, regretter, reprocher : parler du passé avec un modal.",
  body:`
<div class="box rule"><b>modal + have + participe passé</b></div>
<table class="t"><tr><th>Forme</th><th>Sens</th><th>Exemple</th></tr>
<tr><td><b>must have</b></td><td>déduction quasi certaine</td><td><span class="en">He must have forgotten.</span> (il a dû oublier)</td></tr>
<tr><td><b>can't / couldn't have</b></td><td>impossibilité déduite</td><td><span class="en">She can't have known.</span></td></tr>
<tr><td><b>might / may / could have</b></td><td>possibilité</td><td><span class="en">He might have missed the bus.</span></td></tr>
<tr><td><b>should have</b></td><td>regret, reproche</td><td><span class="en">You should have called me.</span></td></tr>
<tr><td><b>needn't have</b></td><td>action inutile (faite)</td><td><span class="en">You needn't have come.</span></td></tr></table>
<div class="box trap"><b>Piège :</b> pour la déduction négative, on n'emploie pas <i>mustn't have</i> mais <b>can't have</b>. Et on ne conjugue jamais le modal : <span class="en">He must have</span> (pas <i>must has</i>).</div>`,
  quiz:[
   {q:"The lights were off. They ___ gone out.", o:["must have","should had","must"], a:0, e:"Déduction sur le passé → must have + participe."},
   {q:"I failed. I ___ studied more.", o:["should have","must have","can have"], a:0, e:"Regret → should have."},
   {q:"She ___ known: she was abroad.", o:["can't have","mustn't have","shouldn't"], a:0, e:"Impossibilité déduite → can't have."},
   {q:"Perhaps he missed the bus. → He ___ missed the bus.", o:["might have","would has","must had"], a:0, e:"Possibilité → might have."}],
  tr:[
   {fr:"Tu aurais dû m'appeler.", en:"You should have called me.", alt:["You should have phoned me.","You should have rung me.","You ought to have called me.","You should have called."]},
   {fr:"Il a dû oublier.", en:"He must have forgotten.", alt:["He must have forgotten it.","He must have forgotten about it."]},
   {fr:"Elle ne peut pas avoir su.", en:"She can't have known.", alt:["She cannot have known.","She couldn't have known.","She could not have known."]}]
},

{ id:'future-perfect-cont', cat:'daily', icon:'🛰️', title:"Futur : will be doing / will have done", time:'3 min',
  intro:"« Demain à cette heure-ci, je serai… » et « d'ici là, j'aurai fini… »",
  body:`
<table class="t"><tr><th>Structure</th><th>Sens</th><th>Exemple</th></tr>
<tr><td><b>will be + -ing</b> (futur continu)</td><td>action en cours à un moment futur</td><td><span class="en">This time tomorrow, I'll be flying to Rome.</span></td></tr>
<tr><td><b>will have + participe</b> (futur antérieur)</td><td>action terminée <u>avant</u> un moment futur</td><td><span class="en">By Friday, I'll have finished the report.</span></td></tr>
<tr><td><b>will have been + -ing</b></td><td>durée accumulée à un moment futur</td><td><span class="en">In June, I'll have been working here for 5 years.</span></td></tr></table>
<p>Marqueurs du futur antérieur : <b>by</b> + date (<i>by 2030, by the end of the year</i>), <b>by the time</b> + présent (<span class="en">By the time you arrive, she will have left.</span>).</p>
<div class="box trap"><b>Piège :</b> après <i>when, by the time, as soon as, before, until</i>, on met le <b>présent</b>, jamais <i>will</i> : ❌ <span class="en">When you will arrive</span> → ✅ <span class="en">When you arrive</span>.</div>`,
  quiz:[
   {q:"This time tomorrow, I ___ to Rome.", o:["will be flying","will fly","am flew"], a:0, e:"Action en cours à un moment futur."},
   {q:"By Friday, I ___ the report.", o:["will have finished","will finish","finish"], a:0, e:"by + date → futur antérieur."},
   {q:"By the time you arrive, she ___.", o:["will have left","will leave","leaves"], a:0, e:"by the time → will have + participe."},
   {q:"I'll call you when I ___ home.", o:["get","will get","will be getting"], a:0, e:"Après when : présent."}],
  tr:[
   {fr:"Demain à cette heure-ci, je serai dans l'avion.", en:"This time tomorrow, I will be on the plane.", alt:["This time tomorrow I will be on the plane.","This time tomorrow, I'll be on the plane.","This time tomorrow I'll be on the plane.","This time tomorrow, I will be on a plane.","This time tomorrow, I'll be on a plane.","This time tomorrow I'll be flying.","This time tomorrow, I'll be flying.","This time tomorrow I will be flying.","This time tomorrow, I will be flying."]},
   {fr:"J'aurai fini avant vendredi.", en:"I will have finished before Friday.", alt:["I'll have finished before Friday.","I will have finished by Friday.","I'll have finished by Friday.","I will be finished by Friday.","I will have finished it before Friday.","I'll have finished it by Friday."]},
   {fr:"Dans dix ans, il aura obtenu son diplôme.", en:"In ten years, he will have graduated.", alt:["In ten years he will have graduated.","In ten years, he'll have graduated.","In ten years' time, he will have graduated.","In ten years time, he will have graduated.","He will have graduated in ten years.","He will have graduated within ten years."]}]
},

{ id:'inversion-emphasis', cat:'daily', icon:'🎯', title:"Insister : inversion et phrases clivées", time:'3 min',
  intro:"Pour un anglais soutenu (et des copies mieux notées) : mettre en relief.",
  body:`
<div class="box rule"><b>Adverbe négatif en tête de phrase → inversion sujet / auxiliaire</b></div>
<ul class="ex">
<li><span class="en">Never have I seen such a film.</span> (jamais je n'ai vu…)</li>
<li><span class="en">Rarely does he complain.</span></li>
<li><span class="en">Not only does she sing, but she also dances.</span></li>
<li><span class="en">Hardly had I arrived when it started to rain.</span> / <span class="en">No sooner had I arrived than…</span></li>
<li><span class="en">Only then did I understand.</span></li>
</ul>
<h3>Mettre en relief un élément</h3>
<ul class="ex">
<li><b>It is / was … who / that</b> : <span class="en">It was Marie who won.</span> · <span class="en">It is inflation that worries them.</span></li>
<li><b>What … is</b> : <span class="en">What I need is a break.</span></li>
<li><b>do / does / did</b> d'insistance : <span class="en">I do like it!</span> · <span class="en">She did warn you.</span></li>
</ul>
<div class="box trap"><b>Piège :</b> l'inversion suit les règles de la question : on ajoute <i>do/does/did</i> s'il n'y a pas d'auxiliaire (<span class="en">Rarely <u>does</u> he complain</span>), mais jamais dans <i>Hardly had… when</i> (déjà un auxiliaire).</div>`,
  quiz:[
   {q:"Never ___ such a beautiful place.", o:["have I seen","I have seen","did I saw"], a:0, e:"Never + inversion : have I seen."},
   {q:"Not only ___ late, but he forgot the files.", o:["was he","he was","did he"], a:0, e:"Not only + was he (inversion)."},
   {q:"Hardly had she arrived ___ it started to rain.", o:["when","than","that"], a:0, e:"Hardly… when / No sooner… than."},
   {q:"It was Tom ___ broke the window.", o:["who","which","whom"], a:0, e:"Phrase clivée avec une personne → who."}],
  tr:[
   {fr:"Jamais je n'ai vu un tel film.", en:"Never have I seen such a film.", alt:["Never have I seen a film like this.","Never have I seen such a movie.","Never have I seen a film like that.","Never have I seen a movie like this.","Never have I seen a movie like that."]},
   {fr:"Non seulement elle chante, mais elle danse aussi.", en:"Not only does she sing, but she also dances.", alt:["Not only does she sing but she also dances.","Not only does she sing, but she dances too.","Not only does she sing, she also dances.","Not only does she sing but she dances too."]},
   {fr:"C'est Marie qui a gagné.", en:"It was Marie who won.", alt:["It was Mary who won.","It was Marie that won.","It was Mary that won.","It is Marie who won."]}]
},

{ id:'causative', cat:'daily', icon:'🔧', title:"Faire faire : have / get / make / let", time:'3 min',
  intro:"« Je fais réparer ma voiture » : quand quelqu'un d'autre agit pour nous.",
  body:`
<table class="t"><tr><th>Structure</th><th>Sens</th><th>Exemple</th></tr>
<tr><td><b>have / get + objet + participe</b></td><td>faire faire (par un tiers)</td><td><span class="en">I had my car repaired. · I'm getting my hair cut.</span></td></tr>
<tr><td><b>have + personne + base</b></td><td>faire faire à qqn (neutre)</td><td><span class="en">She had the plumber fix the sink.</span></td></tr>
<tr><td><b>get + personne + to + base</b></td><td>obtenir que qqn fasse</td><td><span class="en">He got his brother to help him.</span></td></tr>
<tr><td><b>make + personne + base</b></td><td>forcer</td><td><span class="en">My boss made me work late.</span></td></tr>
<tr><td><b>let + personne + base</b></td><td>permettre</td><td><span class="en">They let us leave early.</span></td></tr></table>
<div class="box trap"><b>Pièges :</b><br>• <span class="en">I cut my hair</span> = je me la suis coupée moi-même ; <span class="en">I had my hair cut</span> = chez le coiffeur.<br>• Après <i>make</i> et <i>let</i> : <u>pas de « to »</u>. Au passif, <i>make</i> reprend « to » : <span class="en">I was made to work late.</span></div>`,
  quiz:[
   {q:"I need to ___ my car repaired.", o:["have","do","make"], a:0, e:"have + objet + participe."},
   {q:"She had her hair ___.", o:["cut","to cut","cutting"], a:0, e:"Participe passé après l'objet."},
   {q:"My boss made me ___ late.", o:["work","to work","working"], a:0, e:"make + personne + base verbale."},
   {q:"He got his brother ___ him.", o:["to help","help","helping"], a:0, e:"get + personne + to + base."}],
  tr:[
   {fr:"Je fais réparer ma voiture.", en:"I am having my car repaired.", alt:["I'm having my car repaired.","I am getting my car repaired.","I'm getting my car repaired.","I am having my car fixed.","I'm having my car fixed.","I am getting my car fixed.","I'm getting my car fixed.","I have my car repaired.","I have my car fixed."]},
   {fr:"Elle s'est fait couper les cheveux.", en:"She had her hair cut.", alt:["She got her hair cut.","She has had her hair cut.","She has got her hair cut."]},
   {fr:"Mon patron m'a fait travailler tard.", en:"My boss made me work late.", alt:["My manager made me work late.","My boss made me work late."]}]
},

{ id:'indefinite-pronouns', cat:'daily', icon:'👥', title:"Someone, anything, nobody, everywhere…", time:'3 min',
  intro:"Les pronoms indéfinis : une famille de 16 mots, une seule logique.",
  body:`
<table class="t"><tr><th></th><th>personne</th><th>chose</th><th>lieu</th></tr>
<tr><td><b>some-</b> (affirmatif, offre)</td><td>someone / somebody</td><td>something</td><td>somewhere</td></tr>
<tr><td><b>any-</b> (négation, question)</td><td>anyone / anybody</td><td>anything</td><td>anywhere</td></tr>
<tr><td><b>no-</b> (sens négatif)</td><td>no one / nobody</td><td>nothing</td><td>nowhere</td></tr>
<tr><td><b>every-</b> (tout)</td><td>everyone / everybody</td><td>everything</td><td>everywhere</td></tr></table>
<ul class="ex">
<li><span class="en">I don't know anyone here.</span> = <span class="en">I know no one here.</span></li>
<li><span class="en">Everyone is here.</span> — verbe au <b>singulier</b></li>
<li><span class="en">Someone left their bag.</span> — « their » pour un singulier neutre</li>
</ul>
<div class="box trap"><b>Pièges :</b><br>• Pas de double négation : ❌ <span class="en">I don't know nobody</span> → ✅ <span class="en">I don't know anybody</span>.<br>• <b>both</b> (les deux) / <b>either</b> (l'un ou l'autre) / <b>neither</b> (ni l'un ni l'autre) : <span class="en">Both are right.</span> · <span class="en">Neither answer is correct.</span></div>`,
  quiz:[
   {q:"I don't know ___ here.", o:["anyone","no one","someone"], a:0, e:"Phrase négative → any-."},
   {q:"___ called. I was alone all day.", o:["Nobody","Anybody","Somebody"], a:0, e:"Sens négatif sans négation → no-."},
   {q:"Everybody ___ here.", o:["is","are","be"], a:0, e:"every- + verbe au singulier."},
   {q:"There's ___ in the box. It's empty.", o:["nothing","anything","something"], a:0, e:"Boîte vide → nothing."}],
  tr:[
   {fr:"Je ne connais personne ici.", en:"I don't know anyone here.", alt:["I don't know anybody here.","I do not know anyone here.","I do not know anybody here.","I know no one here.","I know nobody here."]},
   {fr:"Quelqu'un a laissé son sac.", en:"Someone left their bag.", alt:["Somebody left their bag.","Someone left his bag.","Somebody left his bag.","Someone has left their bag.","Somebody has left their bag.","Someone left a bag.","Someone has left a bag."]},
   {fr:"Tout le monde est là.", en:"Everyone is here.", alt:["Everybody is here.","Everyone's here.","Everybody's here.","Everyone is there.","Everybody is there."]}]
},

{ id:'reflexive-pronouns', cat:'daily', icon:'🪞', title:"Pronoms réfléchis : myself, each other…", time:'2 min',
  intro:"Le français est réflexif partout (« je me lève »). L'anglais, beaucoup moins.",
  body:`
<table class="t"><tr><th>Sujet</th><th>Pronom</th></tr>
<tr><td>I · you · he · she · it</td><td>myself · yourself · himself · herself · itself</td></tr>
<tr><td>we · you · they</td><td>ourselves · yourselves · themselves</td></tr></table>
<ul class="ex">
<li><span class="en">She cut herself.</span> — sujet = objet</li>
<li><span class="en">Enjoy yourself! · Help yourself!</span></li>
<li><span class="en">I did it myself. · I live by myself.</span> — moi-même / seul</li>
<li><span class="en">They love each other.</span> — réciproque (<i>each other / one another</i>)</li>
</ul>
<div class="box trap"><b>Pièges :</b> beaucoup de verbes réfléchis français <u>ne le sont pas</u> en anglais :<br><span class="en">I get up at 7 · She washed quickly · We met in Paris · He feels tired · Relax! · I remember it</span> (pas « I remember myself »).<br>Et « se parler » : <span class="en">They talk <u>to each other</u></span> (jamais « talk themselves »).</div>`,
  quiz:[
   {q:"She cut ___ with a knife.", o:["herself","her","she"], a:0, e:"Sujet = objet → herself."},
   {q:"They love ___.", o:["each other","themselves","them"], a:0, e:"Réciproque → each other."},
   {q:"« Je me lève à 7 h » →", o:["I get up at 7.","I get myself up at 7.","I raise myself at 7."], a:0, e:"get up n'est pas réfléchi."},
   {q:"Enjoy ___!", o:["yourself","you","your"], a:0, e:"Enjoy yourself!"}],
  tr:[
   {fr:"Je me suis coupé.", en:"I cut myself.", alt:["I have cut myself.","I've cut myself."]},
   {fr:"Ils se parlent.", en:"They talk to each other.", alt:["They speak to each other.","They talk to one another.","They speak to one another.","They are talking to each other.","They're talking to each other."]},
   {fr:"Je me lève à sept heures.", en:"I get up at seven.", alt:["I get up at 7.","I get up at seven o'clock.","I get up at 7 o'clock.","I get up at 7 am.","I get up at 7 a.m."]}]
},

{ id:'idioms', cat:'daily', icon:'🎭', title:"Expressions idiomatiques courantes", time:'3 min',
  intro:"On ne les traduit jamais mot à mot : on les apprend avec leur équivalent.",
  body:`
<table class="t"><tr><th>Expression</th><th>Sens</th></tr>
<tr><td><b>a piece of cake</b></td><td>très facile (comme bonjour)</td></tr>
<tr><td><b>to break the ice</b></td><td>briser la glace</td></tr>
<tr><td><b>to hit the nail on the head</b></td><td>mettre le doigt dessus</td></tr>
<tr><td><b>under the weather</b></td><td>patraque</td></tr>
<tr><td><b>once in a blue moon</b></td><td>très rarement</td></tr>
<tr><td><b>to cost an arm and a leg</b></td><td>coûter les yeux de la tête</td></tr>
<tr><td><b>the ball is in your court</b></td><td>c'est à toi de jouer</td></tr>
<tr><td><b>to bite the bullet</b></td><td>serrer les dents et s'y mettre</td></tr>
<tr><td><b>to call it a day</b></td><td>arrêter pour aujourd'hui</td></tr>
<tr><td><b>to be on the same page</b></td><td>être sur la même longueur d'onde</td></tr>
<tr><td><b>back to square one</b></td><td>retour à la case départ</td></tr>
<tr><td><b>in the long run</b></td><td>à long terme</td></tr>
<tr><td><b>the last straw</b></td><td>la goutte d'eau</td></tr></table>
<div class="box tip"><b>Astuce :</b> dans un essai, <i>in the long run</i>, <i>on the other hand</i> ou <i>at the end of the day</i> font très naturel ; garde les images fortes (<i>an arm and a leg</i>) pour l'oral.</div>`,
  quiz:[
   {q:"« It was a piece of cake » signifie…", o:["C'était très facile.","C'était délicieux.","C'était trop sucré."], a:0, e:"Très facile."},
   {q:"« To break the ice » signifie…", o:["briser la glace","mettre fin à une relation","avoir froid"], a:0, e:"Détendre l'atmosphère."},
   {q:"« I'm under the weather » signifie…", o:["Je suis patraque.","Il pleut sur moi.","Je suis en retard."], a:0, e:"Je ne me sens pas bien."},
   {q:"« Once in a blue moon » signifie…", o:["très rarement","toutes les nuits","jamais"], a:0, e:"Une fois tous les trente-six du mois."}],
  tr:[
   {fr:"C'était facile comme bonjour.", en:"It was a piece of cake.", alt:["That was a piece of cake.","It was easy.","It's a piece of cake.","That's a piece of cake."]},
   {fr:"Ça coûte les yeux de la tête.", en:"It costs an arm and a leg.", alt:["It cost an arm and a leg.","That costs an arm and a leg.","It's going to cost an arm and a leg."]},
   {fr:"Je ne me sens pas très bien.", en:"I'm feeling a bit under the weather.", alt:["I am feeling a bit under the weather.","I feel a bit under the weather.","I'm feeling under the weather.","I am feeling under the weather.","I'm under the weather.","I am under the weather.","I feel under the weather.","I'm not feeling very well.","I am not feeling very well.","I don't feel very well.","I do not feel very well.","I'm not feeling well.","I don't feel well."]}]
},

{ id:'collocations', cat:'daily', icon:'🧲', title:"Collocations : make, do, take, have…", time:'3 min',
  intro:"En anglais, les mots vont par paires : le « bon » verbe ne se devine pas.",
  body:`
<table class="t"><tr><th>make</th><th>do</th><th>take</th><th>have</th></tr>
<tr><td>a mistake<br>a decision<br>progress<br>money<br>an effort<br>a phone call</td><td>homework<br>business<br>the dishes<br>research<br>a favour<br>your best</td><td>a break<br>a photo<br>a risk<br>part in<br>place<br>advantage of</td><td>a shower<br>lunch<br>fun<br>a look<br>a chat<br>a problem</td></tr></table>
<p><b>Autres duos très courants :</b></p>
<ul class="ex">
<li><span class="en">heavy rain · strong coffee · fast food · high risk</span></li>
<li><span class="en">pay attention · catch a cold · keep a promise · break the law</span></li>
<li><span class="en">meet a deadline · run a business · raise prices · reach an agreement</span></li>
</ul>
<div class="box trap"><b>Pièges :</b> on <i>makes</i> une décision, on <i>takes</i> une douche (UK) ou une photo, on <i>does</i> ses devoirs, on <i>has</i> un problème. Pour « grand » avec une quantité : <i>heavy</i> traffic, <i>high</i> price, <i>strong</i> wind, <i>big</i> mistake.</div>`,
  quiz:[
   {q:"I made a ___.", o:["mistake","homework","break"], a:0, e:"make a mistake."},
   {q:"She ___ her homework every evening.", o:["does","makes","takes"], a:0, e:"do homework."},
   {q:"Please pay ___ to the road.", o:["attention","care to","look"], a:0, e:"pay attention."},
   {q:"We had ___ rain all week.", o:["heavy","strong","big"], a:0, e:"heavy rain."}],
  tr:[
   {fr:"J'ai fait une erreur.", en:"I made a mistake.", alt:["I have made a mistake.","I've made a mistake."]},
   {fr:"Elle fait ses devoirs.", en:"She is doing her homework.", alt:["She's doing her homework.","She does her homework.","She is doing her school work.","She's doing her schoolwork."]},
   {fr:"Il a pris beaucoup de photos.", en:"He took a lot of photos.", alt:["He took many photos.","He took lots of photos.","He took a lot of pictures.","He took many pictures.","He took lots of pictures.","He has taken a lot of photos.","He's taken a lot of photos.","He has taken many photos.","He has taken a lot of pictures."]}]
},

{ id:'word-formation', cat:'daily', icon:'🧬', title:"Former des mots : préfixes et suffixes", time:'3 min',
  intro:"Connais 15 terminaisons et tu devines des centaines de mots.",
  body:`
<table class="t"><tr><th>Suffixe</th><th>Rôle</th><th>Exemples</th></tr>
<tr><td><b>-tion / -ment / -ness</b></td><td>nom</td><td>decide → decision · employ → employment · happy → happiness</td></tr>
<tr><td><b>-er / -or / -ist</b></td><td>personne</td><td>employ → employer · invest → investor · economy → economist</td></tr>
<tr><td><b>-ful / -less</b></td><td>adjectif (avec / sans)</td><td>careful ↔ careless · useful ↔ useless</td></tr>
<tr><td><b>-able / -ible</b></td><td>adjectif (possible)</td><td>reliable · flexible · employable</td></tr>
<tr><td><b>-ly</b></td><td>adverbe</td><td>quick → quickly · happy → happily</td></tr></table>
<table class="t"><tr><th>Préfixe</th><th>Sens</th><th>Exemples</th></tr>
<tr><td><b>un- / dis- / in- (im-, il-, ir-)</b></td><td>contraire</td><td>unemployed · dishonest · impossible · illegal · irregular</td></tr>
<tr><td><b>re-</b></td><td>de nouveau</td><td>rebuild · reconsider</td></tr>
<tr><td><b>over- / under-</b></td><td>trop / pas assez</td><td>overpriced · underestimate</td></tr>
<tr><td><b>mis-</b></td><td>mal</td><td>misunderstand · mismanage</td></tr></table>
<div class="box tip"><b>Famille type :</b> employ → <i>employer, employee, employment, unemployment, employable</i>. Pour un texte de concours, repère le suffixe pour identifier la nature du mot.</div>`,
  quiz:[
   {q:"Le contraire de « employed » est…", o:["unemployed","disemployed","inemployed"], a:0, e:"un- + employed."},
   {q:"Le nom de « decide » est…", o:["decision","decidement","deciding-ness"], a:0, e:"decide → decision."},
   {q:"« Careless » signifie…", o:["sans précaution","plein de soin","très coûteux"], a:0, e:"-less = sans."},
   {q:"L'adverbe de « quick » est…", o:["quickly","quickful","quickable"], a:0, e:"adjectif + -ly."}],
  tr:[
   {fr:"Le chômage augmente.", en:"Unemployment is rising.", alt:["Unemployment is increasing.","Unemployment is going up.","Unemployment is growing.","Unemployment rises.","Unemployment is on the rise."]},
   {fr:"Cet employé est très compétent.", en:"This employee is very competent.", alt:["That employee is very competent.","This employee is very skilled.","That employee is very skilled.","This employee is very capable.","That employee is very capable.","This employee is highly competent."]},
   {fr:"Cette décision est irréversible.", en:"This decision is irreversible.", alt:["That decision is irreversible.","This decision cannot be reversed.","This decision can't be reversed.","That decision cannot be reversed.","That decision can't be reversed."]}]
},

{ id:'confusing-words', cat:'daily', icon:'🌀', title:"Mots qu'on confond", time:'3 min',
  intro:"Affect / effect, lose / loose, rise / raise… ces paires qui piègent tout le monde.",
  body:`
<table class="t"><tr><th>Paire</th><th>Différence</th></tr>
<tr><td><b>affect</b> / <b>effect</b></td><td>to <i>affect</i> = affecter (verbe) · an <i>effect</i> = un effet (nom)</td></tr>
<tr><td><b>lose</b> / <b>loose</b></td><td>to <i>lose</i> = perdre · <i>loose</i> = lâche, desserré</td></tr>
<tr><td><b>advice</b> / <b>advise</b></td><td><i>advice</i> = un conseil (nom, indénombrable) · to <i>advise</i> = conseiller</td></tr>
<tr><td><b>rise</b> / <b>raise</b></td><td>prices <i>rise</i> (sans complément) · to <i>raise</i> prices (quelqu'un augmente)</td></tr>
<tr><td><b>say</b> / <b>tell</b></td><td><i>say</i> + propos · <i>tell</i> + personne : <span class="en">He told me that…</span></td></tr>
<tr><td><b>bring</b> / <b>take</b></td><td><i>bring</i> = apporter (vers ici) · <i>take</i> = emporter (ailleurs)</td></tr>
<tr><td><b>see / look / watch</b></td><td><i>see</i> = voir · <i>look at</i> = regarder · <i>watch</i> = suivre (un film, un match)</td></tr>
<tr><td><b>hear / listen</b></td><td><i>hear</i> = entendre · <i>listen to</i> = écouter</td></tr></table>
<div class="box trap"><b>Piège :</b> <i>rise → rose → risen</i> (irrégulier, intransitif) / <i>raise → raised → raised</i> (régulier, transitif).</div>`,
  quiz:[
   {q:"The crisis had a big ___ on sales.", o:["effect","affect","afect"], a:0, e:"Un effet (nom)."},
   {q:"Interest rates ___ every year.", o:["rise","raise","arise"], a:0, e:"Sans complément → rise."},
   {q:"Can you ___ me the time?", o:["tell","say","speak"], a:0, e:"tell + personne."},
   {q:"I need some ___.", o:["advice","advices","advise"], a:0, e:"advice : nom indénombrable."}],
  tr:[
   {fr:"Cela a eu un effet important.", en:"It had a significant effect.", alt:["It had a big effect.","It had an important effect.","That had a big effect.","That had a significant effect.","That had an important effect.","It had a major effect.","That had a major effect."]},
   {fr:"Les prix augmentent.", en:"Prices are rising.", alt:["Prices are going up.","Prices rise.","Prices are increasing.","Prices are on the rise."]},
   {fr:"J'ai perdu mes clés.", en:"I lost my keys.", alt:["I have lost my keys.","I've lost my keys."]}]
},

{ id:'uk-vs-us', cat:'daily', icon:'🇬🇧', title:"Anglais britannique vs américain", time:'3 min',
  intro:"Vocabulaire, orthographe, dates : deux standards, aucun n'est faux.",
  body:`
<table class="t"><tr><th>UK 🇬🇧</th><th>US 🇺🇸</th><th>Français</th></tr>
<tr><td>flat</td><td>apartment</td><td>appartement</td></tr>
<tr><td>lift</td><td>elevator</td><td>ascenseur</td></tr>
<tr><td>holiday</td><td>vacation</td><td>vacances</td></tr>
<tr><td>autumn</td><td>fall</td><td>automne</td></tr>
<tr><td>petrol</td><td>gas(oline)</td><td>essence</td></tr>
<tr><td>queue</td><td>line</td><td>file d'attente</td></tr>
<tr><td>rubbish</td><td>trash / garbage</td><td>déchets</td></tr>
<tr><td>mobile</td><td>cell phone</td><td>portable</td></tr>
<tr><td>trousers</td><td>pants</td><td>pantalon</td></tr>
<tr><td>chips / crisps</td><td>fries / chips</td><td>frites / chips</td></tr>
<tr><td>football</td><td>soccer</td><td>football</td></tr></table>
<h3>Orthographe</h3>
<p><b>-our / -or</b> : colour / color · <b>-ise / -ize</b> : organise / organize · <b>-re / -er</b> : centre / center · <b>-ence / -ense</b> : defence / defense.</p>
<div class="box trap"><b>Dates :</b> <span class="en">01/12/2026</span> = <b>1 décembre</b> au Royaume-Uni, mais <b>12 janvier</b> aux États-Unis ! Et « premier étage » : <i>first floor</i> (UK, au-dessus du rez-de-chaussée) = <i>second floor</i> (US).<br><b>Grammaire :</b> UK <i>The team are…</i> (collectif pluriel), US <i>The team is…</i>. UK <i>have you got…?</i>, US <i>do you have…?</i></div>
<div class="box tip"><b>Concours :</b> choisis un standard et reste cohérent dans toute la copie (<i>colour</i> avec <i>organise</i>).</div>`,
  quiz:[
   {q:"Un « lift » britannique, c'est un…", o:["ascenseur","escalator","parking"], a:0, e:"lift (UK) = elevator (US)."},
   {q:"« Autumn » en américain se dit…", o:["fall","spring","autum"], a:0, e:"fall."},
   {q:"« Colour » en orthographe américaine :", o:["color","colur","colore"], a:0, e:"-our → -or."},
   {q:"« 01/12/2026 » au Royaume-Uni, c'est le…", o:["1er décembre","12 janvier","1er janvier"], a:0, e:"Jour/mois/année."}],
  tr:[
   {fr:"Prends l'ascenseur.", en:"Take the lift.", alt:["Take the elevator.","Use the lift.","Use the elevator."]},
   {fr:"J'habite dans un appartement.", en:"I live in a flat.", alt:["I live in an apartment.","I'm living in a flat.","I'm living in an apartment.","I am living in a flat.","I am living in an apartment."]},
   {fr:"Où est la station-service la plus proche ?", en:"Where is the nearest petrol station?", alt:["Where's the nearest petrol station?","Where is the nearest gas station?","Where's the nearest gas station?","Where is the closest petrol station?","Where is the closest gas station?","Where's the closest petrol station?","Where's the closest gas station?"]}]
},

{ id:'informal-english', cat:'daily', icon:'😎', title:"Anglais familier et niveaux de langue", time:'3 min',
  intro:"Comprendre l'oral et savoir quand ne PAS parler comme ça.",
  body:`
<table class="t"><tr><th>Familier</th><th>Standard</th><th>Soutenu</th></tr>
<tr><td>gonna / wanna / gotta</td><td>going to / want to / have to</td><td>intend to / wish to / must</td></tr>
<tr><td>kids</td><td>children</td><td>offspring</td></tr>
<tr><td>buy</td><td>buy</td><td>purchase</td></tr>
<tr><td>start</td><td>begin</td><td>commence</td></tr>
<tr><td>help</td><td>help</td><td>assist</td></tr>
<tr><td>ask for</td><td>ask for</td><td>request</td></tr>
<tr><td>about</td><td>around</td><td>approximately</td></tr>
<tr><td>tell</td><td>tell</td><td>inform</td></tr></table>
<h3>Expressions orales fréquentes</h3>
<ul class="ex">
<li><span class="en">What's up? · No worries! · Cheers! · Mate / guys</span></li>
<li><span class="en">I'm knackered / shattered (UK)</span> = je suis crevé</li>
<li><span class="en">That's awesome! · I'm not into it.</span></li>
<li><span class="en">You know… · I mean… · sort of / kind of</span> (mots de remplissage)</li>
</ul>
<div class="box trap"><b>Piège :</b> <i>gonna, wanna, ain't</i> n'ont leur place qu'à l'oral ou dans des SMS. Dans un e-mail professionnel ou une copie : <span class="en">I would like to enquire…</span>, jamais <span class="en">I wanna ask…</span>. Évite aussi les contractions dans un texte très formel.</div>`,
  quiz:[
   {q:"« Gonna » est la forme parlée de…", o:["going to","got to","gone to"], a:0, e:"I'm gonna = I'm going to."},
   {q:"Équivalent soutenu de « help » :", o:["assist","aid to","helping"], a:0, e:"assist."},
   {q:"« No worries » signifie…", o:["Pas de souci","Sans inquiétude future","Tant pis pour toi"], a:0, e:"Pas de souci / de rien."},
   {q:"Dans un e-mail formel, on écrit…", o:["I would like to enquire…","I wanna ask…","Gotta ask you…"], a:0, e:"Registre soutenu."}],
  tr:[
   {fr:"Pas de souci !", en:"No worries!", alt:["No problem!","Don't worry!","Not a problem!","No worries.","No problem."]},
   {fr:"Je vais t'appeler plus tard.", en:"I'm gonna call you later.", alt:["I'm going to call you later.","I am going to call you later.","I'll call you later.","I will call you later.","I'm going to phone you later.","I'll phone you later."]},
   {fr:"Je suis crevé.", en:"I'm knackered.", alt:["I am knackered.","I'm exhausted.","I am exhausted.","I'm shattered.","I'm tired out.","I'm wiped out.","I'm beat.","I'm dead tired.","I'm really tired.","I am really tired.","I'm very tired.","I am very tired.","I'm so tired.","I am so tired.","I'm worn out.","I am worn out."]}]
}

);
