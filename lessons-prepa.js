/* Wordwise — cours "prépa ECT" : connecteurs, économie, entreprise, finance, traduction */
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(

{ id:'connectors', cat:'prepa', icon:'🧱', title:"Connecteurs logiques (synthèse, essai)", time:'3 min',
  intro:"Les mots qui structurent un raisonnement et font monter la note.",
  body:`
<table class="t"><tr><th>Fonction</th><th>Connecteurs</th></tr>
<tr><td>Ajout</td><td>moreover, furthermore, in addition, besides</td></tr>
<tr><td>Opposition</td><td>however, nevertheless, yet, whereas / while, on the other hand, in contrast</td></tr>
<tr><td>Cause</td><td>because, since, as · <b>because of, due to, owing to</b> + nom</td></tr>
<tr><td>Conséquence</td><td>therefore, thus, consequently, as a result, hence</td></tr>
<tr><td>Concession</td><td><b>although, even though</b> + phrase · <b>despite, in spite of</b> + nom / -ing</td></tr>
<tr><td>Conclusion</td><td>in conclusion, to sum up, overall</td></tr></table>
<div class="box trap"><b>Pièges classiques :</b><br>• <span class="en">Despite the rain…</span> ✅ · <span class="en">Despite of the rain</span> ❌ · <span class="en">In spite <u>of</u> the rain</span> ✅<br>• <span class="en">Although he was tired, he worked.</span> (jamais « although + nom »)<br>• <b>because</b> + proposition · <b>because of</b> + nom.</div>
<p><b>Ponctuation :</b> <span class="en">Sales fell; <u>however</u>, profits rose.</span> (point-virgule avant, virgule après)</p>`,
  quiz:[
   {q:"___ the rain, we went out.", o:["Despite","Although","Because"], a:0, e:"Despite + nom."},
   {q:"Sales fell; ___, profits rose.", o:["however","because","despite"], a:0, e:"Opposition entre deux phrases → however."},
   {q:"He failed ___ he didn't work.", o:["because","because of","despite"], a:0, e:"Suivi d'une proposition → because."},
   {q:"___ she was tired, she kept working.", o:["Although","Despite","In spite"], a:0, e:"Although + sujet + verbe."}],
  tr:[
   {fr:"Malgré la crise, l'entreprise a augmenté ses profits.", en:"Despite the crisis, the company increased its profits.", alt:["In spite of the crisis, the company increased its profits.","Despite the crisis, the company has increased its profits.","Despite the crisis, the firm increased its profits.","Despite the crisis, the company raised its profits.","Despite the crisis, the company boosted its profits."]},
   {fr:"Les ventes ont chuté ; par conséquent, l'entreprise a licencié des salariés.", en:"Sales fell; consequently, the company laid off workers.", alt:["Sales fell; consequently, the company laid off employees.","Sales dropped; consequently, the company laid off workers.","Sales fell; as a result, the company laid off workers.","Sales fell; therefore, the company laid off workers.","Sales fell; as a result, the company laid off employees."]},
   {fr:"Le chômage a augmenté à cause de la crise.", en:"Unemployment rose because of the crisis.", alt:["Unemployment has risen because of the crisis.","Unemployment increased because of the crisis.","Unemployment rose due to the crisis.","Unemployment has increased because of the crisis.","Unemployment went up because of the crisis."]}]
},

{ id:'trends', cat:'prepa', icon:'📈', title:"Décrire un graphique, une tendance", time:'3 min',
  intro:"Verbes, adverbes et prépositions pour chiffrer proprement.",
  body:`
<table class="t"><tr><th>Hausse</th><th>Baisse</th><th>Stable</th></tr>
<tr><td>rise, increase, grow, climb</td><td>fall, decrease, decline, drop</td><td>remain stable, level off, stabilise</td></tr>
<tr><td><b>soar, surge</b> (forte)</td><td><b>plummet, plunge</b> (forte)</td><td>plateau, peak at / hit a low</td></tr></table>
<p><b>Adverbes :</b> sharply, steadily, gradually, slightly, significantly, dramatically.</p>
<div class="box rule"><b>Prépositions de chiffres</b><br>• <b>by</b> = l'écart : <span class="en">prices rose <u>by</u> 3%</span><br>• <b>to</b> = le niveau atteint : <span class="en">rose <u>to</u> 10%</span><br>• <b>from … to …</b> : <span class="en">rose <u>from</u> 8% <u>to</u> 10%</span><br>• <b>at</b> = niveau stable : <span class="en">stabilised <u>at</u> 2%</span><br>• <b>of</b> (nom) : <span class="en">a rise <u>of</u> 3%</span></div>
<ul class="ex">
<li><span class="en">Unemployment fell sharply between 2015 and 2019.</span></li>
<li><span class="en">The rate peaked at 12% in 2020.</span></li>
</ul>`,
  quiz:[
   {q:"Unemployment rose ___ 8% to 10%.", o:["from","by","at"], a:0, e:"from… to…"},
   {q:"Prices increased ___ 3% last year.", o:["by","to","at"], a:0, e:"by = écart de."},
   {q:"Sales ___ in 2008. (chute brutale)", o:["plummeted","levelled off","peaked"], a:0, e:"plummet = chuter."},
   {q:"The rate stabilised ___ 2%.", o:["at","by","from"], a:0, e:"at = niveau stable."}],
  tr:[
   {fr:"Le chômage est passé de 8 % à 10 %.", en:"Unemployment rose from 8% to 10%.", alt:["Unemployment increased from 8% to 10%.","Unemployment went from 8% to 10%.","Unemployment rose from 8 percent to 10 percent.","Unemployment grew from 8% to 10%.","Unemployment climbed from 8% to 10%."]},
   {fr:"Les prix ont augmenté de 3 % l'an dernier.", en:"Prices rose by 3% last year.", alt:["Prices increased by 3% last year.","Prices went up by 3% last year.","Prices have risen by 3% last year.","Prices rose 3% last year.","Prices rose by 3 percent last year."]},
   {fr:"Les ventes se sont stabilisées à 2 millions.", en:"Sales levelled off at 2 million.", alt:["Sales stabilised at 2 million.","Sales stabilized at 2 million.","Sales leveled off at 2 million.","Sales have levelled off at 2 million.","Sales have stabilised at 2 million.","Sales remained stable at 2 million."]}]
},

{ id:'macro-vocab', cat:'prepa', icon:'🏛️', title:"Vocabulaire d'économie générale", time:'3 min',
  intro:"Les mots que tu croiseras dans tous les textes de concours.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>growth / GDP</td><td>croissance / PIB</td></tr>
<tr><td>inflation ↔ deflation</td><td>inflation ↔ déflation</td></tr>
<tr><td>unemployment</td><td>chômage</td></tr>
<tr><td>interest rate</td><td>taux d'intérêt</td></tr>
<tr><td>public debt / budget deficit</td><td>dette publique / déficit budgétaire</td></tr>
<tr><td>trade deficit</td><td>déficit commercial</td></tr>
<tr><td>purchasing power</td><td>pouvoir d'achat</td></tr>
<tr><td>central bank</td><td>banque centrale</td></tr>
<tr><td>labour market</td><td>marché du travail</td></tr>
<tr><td>supply and demand</td><td>offre et demande</td></tr>
<tr><td>recession / recovery</td><td>récession / reprise</td></tr>
<tr><td>subsidy / tax cut</td><td>subvention / baisse d'impôts</td></tr></table>
<div class="box trap"><b>Faux jumeaux :</b><br><b>economics</b> = la science économique · <b>economy</b> = l'économie d'un pays · <b>economic</b> = relatif à l'économie (<i>an economic crisis</i>) · <b>economical</b> = économe, peu coûteux.<br><b>Wage</b> = salaire horaire/hebdo · <b>salary</b> = salaire mensuel fixe.</div>`,
  quiz:[
   {q:"The ___ is the total value of goods and services produced in a country.", o:["GDP","inflation","deficit"], a:0, e:"GDP = PIB."},
   {q:"A fall in the general level of prices is called…", o:["deflation","inflation","recession"], a:0, e:"deflation = baisse générale des prix."},
   {q:"The country faces an ___ crisis.", o:["economic","economical","economics"], a:0, e:"economic = relatif à l'économie."},
   {q:"« Pouvoir d'achat » se dit…", o:["purchasing power","buying strength","purchase power"], a:0, e:"purchasing power."}],
  tr:[
   {fr:"L'inflation réduit le pouvoir d'achat.", en:"Inflation reduces purchasing power.", alt:["Inflation lowers purchasing power.","Inflation erodes purchasing power.","Inflation is reducing purchasing power.","Inflation diminishes purchasing power."]},
   {fr:"La banque centrale a augmenté les taux d'intérêt.", en:"The central bank raised interest rates.", alt:["The central bank has raised interest rates.","The central bank increased interest rates.","The central bank has increased interest rates.","The central bank hiked interest rates.","The central bank raised the interest rates.","The central bank has raised the interest rates."]},
   {fr:"Le pays est entré en récession.", en:"The country entered a recession.", alt:["The country has entered a recession.","The country went into recession.","The country fell into recession.","The country entered recession.","The country went into a recession.","The country fell into a recession.","The country has fallen into recession."]}]
},

{ id:'business-vocab', cat:'prepa', icon:'🏢', title:"Vocabulaire de l'entreprise", time:'3 min',
  intro:"Management, chiffres, marché : le lexique de base du commerce.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>company / firm</td><td>entreprise</td></tr>
<tr><td>shareholder / stakeholder</td><td>actionnaire / partie prenante</td></tr>
<tr><td>turnover (UK) / revenue / sales</td><td>chiffre d'affaires</td></tr>
<tr><td>profit / profit margin</td><td>bénéfice / marge</td></tr>
<tr><td>market share</td><td>part de marché</td></tr>
<tr><td>merger / takeover</td><td>fusion / rachat (OPA)</td></tr>
<tr><td>startup</td><td>jeune pousse</td></tr>
<tr><td>workforce / staff</td><td>main-d'œuvre / personnel</td></tr>
<tr><td>to hire / to lay off</td><td>embaucher / licencier</td></tr>
<tr><td>to go bankrupt</td><td>faire faillite</td></tr>
<tr><td>supply chain</td><td>chaîne d'approvisionnement</td></tr>
<tr><td>competitor</td><td>concurrent</td></tr></table>
<div class="box trap"><b>Attention :</b> <b>staff</b> est un collectif singulier (<span class="en">The staff is…</span>) et on ne dit pas « a staff » pour une personne → <i>a member of staff</i>. <b>Turnover</b> peut aussi signifier « rotation du personnel » (<i>staff turnover</i>).</div>`,
  quiz:[
   {q:"A person who owns shares in a company is a…", o:["shareholder","stakeholder","competitor"], a:0, e:"shareholder = actionnaire."},
   {q:"« Chiffre d'affaires » (UK) se dit…", o:["turnover","profit","margin"], a:0, e:"turnover / revenue."},
   {q:"To « lay off » workers means…", o:["licencier","embaucher","former"], a:0, e:"lay off = licencier."},
   {q:"A takeover is when…", o:["one company buys another","two firms merge as equals","a firm goes bankrupt"], a:0, e:"takeover = rachat d'une société par une autre."}],
  tr:[
   {fr:"L'entreprise a perdu des parts de marché.", en:"The company lost market share.", alt:["The company has lost market share.","The firm lost market share.","The company lost some market share.","The company has lost some market share.","The company lost its market share."]},
   {fr:"Les actionnaires attendent des profits.", en:"Shareholders expect profits.", alt:["The shareholders expect profits.","Shareholders are expecting profits.","The shareholders are expecting profits.","Shareholders expect a profit.","Shareholders expect profit."]},
   {fr:"Elle dirige une start-up.", en:"She runs a startup.", alt:["She runs a start-up.","She is running a startup.","She's running a startup.","She manages a startup.","She heads a startup.","She leads a startup.","She is running a start-up.","She manages a start-up."]}]
},

{ id:'finance-vocab', cat:'prepa', icon:'💼', title:"Banque, finance, gestion de patrimoine", time:'3 min',
  intro:"Le lexique qui servira dans le monde de la finance privée.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>wealth management</td><td>gestion de patrimoine</td></tr>
<tr><td>private banking</td><td>banque privée</td></tr>
<tr><td>high-net-worth individual (HNWI)</td><td>personne fortunée</td></tr>
<tr><td>asset</td><td>actif</td></tr>
<tr><td>portfolio</td><td>portefeuille</td></tr>
<tr><td>return / yield</td><td>rendement</td></tr>
<tr><td>bond / stock (share) / fund</td><td>obligation / action / fonds</td></tr>
<tr><td>savings / mortgage</td><td>épargne / prêt immobilier</td></tr>
<tr><td>fees</td><td>frais</td></tr>
<tr><td>capital gain</td><td>plus-value</td></tr>
<tr><td>to hedge against</td><td>se couvrir contre</td></tr>
<tr><td>to diversify</td><td>diversifier</td></tr></table>
<ul class="ex">
<li><span class="en">Diversification reduces risk.</span></li>
<li><span class="en">Bonds offer a stable return but lower growth.</span></li>
<li><span class="en">Fees can erode long-term returns.</span></li>
</ul>
<div class="box tip"><b>À retenir :</b> en anglais, <b>«&nbsp;a financial advisor&nbsp;»</b> (conseiller en investissement) ≠ <b>«&nbsp;a banker&nbsp;»</b>. Et <b>«&nbsp;to invest in&nbsp;»</b> prend <u>in</u> : <span class="en">to invest in bonds.</span></div>`,
  quiz:[
   {q:"A mix of different investments is called a…", o:["portfolio","mortgage","bond"], a:0, e:"portfolio = portefeuille."},
   {q:"Diversification is mainly used to reduce…", o:["risk","fees","tax"], a:0, e:"Diversifier réduit le risque."},
   {q:"A bond is essentially…", o:["a loan to a company or a government","a share of a company","a bank fee"], a:0, e:"bond = obligation (titre de dette)."},
   {q:"HNWI stands for…", o:["high-net-worth individual","high national wealth index","highly net-worked investor"], a:0, e:"High-net-worth individual."}],
  tr:[
   {fr:"Il gère le patrimoine de clients fortunés.", en:"He manages the wealth of high-net-worth clients.", alt:["He manages wealth for high-net-worth clients.","He manages the assets of high-net-worth clients.","He manages the assets of wealthy clients.","He manages the wealth of wealthy clients.","He manages wealthy clients' assets.","He manages wealthy clients' wealth.","He manages the wealth of rich clients.","He manages high-net-worth clients' wealth."]},
   {fr:"Diversifier son portefeuille réduit le risque.", en:"Diversifying your portfolio reduces risk.", alt:["Diversifying one's portfolio reduces risk.","Diversifying a portfolio reduces risk.","Diversifying your portfolio reduces the risk.","Diversifying your portfolio lowers risk.","Diversifying your portfolio reduces risks."]},
   {fr:"Les obligations offrent un rendement stable.", en:"Bonds offer a stable return.", alt:["Bonds offer a steady return.","Bonds provide a stable return.","Bonds offer a stable yield.","Bonds offer stable returns.","Bonds provide stable returns.","Bonds offer a stable income."]}]
},

{ id:'opinion-essay', cat:'prepa', icon:'🖋️', title:"Exprimer une opinion, structurer un essai", time:'3 min',
  intro:"Des formules qui sonnent juste, au lieu de répéter « I think that ».",
  body:`
<table class="t"><tr><th>Fonction</th><th>Formules</th></tr>
<tr><td>Donner son avis</td><td>In my view, … · It seems to me that… · I would argue that…</td></tr>
<tr><td>Nuancer</td><td>One could argue that… · It could be said that… · To some extent…</td></tr>
<tr><td>Rapporter un texte</td><td>According to the author, … · The author points out that… · The article deals with…</td></tr>
<tr><td>Opposer deux points</td><td>On the one hand… on the other hand… · While some argue… others…</td></tr>
<tr><td>Introduire</td><td>The issue at stake is… · This raises the question of…</td></tr>
<tr><td>Conclure</td><td>In conclusion, … · All things considered, …</td></tr></table>
<div class="box trap"><b>Erreurs fréquentes :</b><br>• <span class="en">I am agree</span> ❌ → <span class="en">I agree</span> ✅ (agree est un verbe)<br>• <span class="en">In my opinion, I think…</span> : doublon, choisis l'un ou l'autre<br>• <span class="en">According to me</span> ❌ → <span class="en">In my view</span> / <span class="en">I think</span> (« according to » ne se dit pas de soi-même)</div>`,
  quiz:[
   {q:"Which sentence is correct?", o:["I agree with you.","I am agree with you.","I am agree you."], a:0, e:"« agree » est un verbe."},
   {q:"« Selon l'auteur » se dit…", o:["According to the author","According the author","Following the author"], a:0, e:"According to + nom."},
   {q:"To introduce a contrasting point, use…", o:["On the other hand","Moreover","Therefore"], a:0, e:"On the other hand = d'autre part (opposition)."},
   {q:"« According to me » is…", o:["not natural; say 'In my view'","perfectly correct","used only in the US"], a:0, e:"On ne dit pas « according to me »."}],
  tr:[
   {fr:"Selon l'auteur, la croissance est essentielle.", en:"According to the author, growth is essential.", alt:["According to the author, growth is crucial.","According to the writer, growth is essential.","According to the author, growth is vital."]},
   {fr:"On pourrait soutenir que cette mesure est injuste.", en:"One could argue that this measure is unfair.", alt:["It could be argued that this measure is unfair.","One might argue that this measure is unfair.","One could argue that this measure is unjust.","One could argue that the measure is unfair.","It could be said that this measure is unfair.","One could argue that this policy is unfair.","It could be argued that this measure is unjust."]},
   {fr:"D'une part, les prix baissent ; d'autre part, les salaires stagnent.", en:"On the one hand, prices are falling; on the other hand, wages are stagnating.", alt:["On the one hand, prices are falling; on the other hand, wages are stagnant.","On the one hand, prices fall; on the other hand, wages stagnate.","On the one hand, prices are falling, while on the other hand wages are stagnating.","On the one hand, prices are falling; on the other, wages are stagnating.","On the one hand, prices are decreasing; on the other hand, wages are stagnating."]}]
},

{ id:'translation-traps', cat:'prepa', icon:'🪤', title:"Pièges de thème et de version", time:'4 min',
  intro:"Les structures françaises qui se traduisent mal mot à mot.",
  body:`
<table class="t"><tr><th>Français</th><th>English</th></tr>
<tr><td>Il a 19 ans.</td><td><span class="en">He <b>is</b> 19 (years old).</span> ❌ has</td></tr>
<tr><td>Les gens sont gentils.</td><td><span class="en"><b>People</b> are kind.</span> (pluriel, sans the)</td></tr>
<tr><td>On dit que…</td><td><span class="en">It is said that… / People say that…</span></td></tr>
<tr><td>Il faut agir.</td><td><span class="en">We must / have to / need to act.</span></td></tr>
<tr><td>J'habite ici depuis 3 ans.</td><td><span class="en">I <b>have lived</b> here <b>for</b> 3 years.</span></td></tr>
<tr><td>Il y a 3 ans (passé)</td><td><span class="en">3 years <b>ago</b></span></td></tr>
<tr><td>Il est utile de faire…</td><td><span class="en">It is useful to do…</span></td></tr>
<tr><td>Il a réussi à…</td><td><span class="en">He managed to… / succeeded in -ing</span></td></tr>
<tr><td>Je préfère que tu viennes.</td><td><span class="en">I'd prefer <b>you to come</b>.</span> (pas de subjonctif)</td></tr>
<tr><td>Après avoir mangé, …</td><td><span class="en"><b>After eating</b>, … / After having eaten, …</span></td></tr></table>
<div class="box tip"><b>Méthode :</b> en thème, repère d'abord le <u>temps</u> (depuis, il y a, déjà), puis le <u>déterminant</u> (article ou rien ?), enfin le <u>mot de liaison</u>. Relis-toi une fois uniquement pour les <b>-s de 3<sup>e</sup> personne</b> et les <b>articles</b> : ce sont les fautes qui coûtent le plus de points.</div>`,
  quiz:[
   {q:"« Il a 19 ans » →", o:["He is 19.","He has 19.","He has 19 years."], a:0, e:"L'âge s'exprime avec be."},
   {q:"« Les gens sont gentils » →", o:["People are kind.","The people are kind.","Peoples is kind."], a:0, e:"Généralité : people sans the, au pluriel."},
   {q:"« J'habite ici depuis trois ans » →", o:["I have lived here for three years.","I live here since three years.","I lived here for three years."], a:0, e:"Depuis + situation qui dure → present perfect + for."},
   {q:"« On dit que » →", o:["It is said that","One says that it","They are said"], a:0, e:"Passif impersonnel naturel."}],
  tr:[
   {fr:"Elle a 20 ans.", en:"She is 20 years old.", alt:["She is 20.","She's 20.","She's 20 years old.","She is twenty.","She is twenty years old."]},
   {fr:"Les gens sont de plus en plus informés.", en:"People are increasingly informed.", alt:["People are more and more informed.","People are becoming more and more informed.","People are getting more and more informed.","People are better and better informed.","People are more and more aware.","People are increasingly well informed.","People are increasingly well-informed.","People are becoming increasingly informed."]},
   {fr:"Il faut agir maintenant.", en:"We must act now.", alt:["We have to act now.","We need to act now.","It is necessary to act now.","Action must be taken now.","One must act now.","You must act now.","We must act right now.","We must take action now.","We have to act right now.","We need to act right now."]}]
}

);
