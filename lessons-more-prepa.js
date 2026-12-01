/* Wordwise — cours supplémentaires "prépa ECT" */
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(

{ id:'law-vocab', cat:'prepa', icon:'⚖️', title:"Droit et réglementation", time:'3 min',
  intro:"Contrat, litige, responsabilité : le lexique juridique des textes d'économie et de gestion.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>a law / the law / legislation</td><td>une loi / le droit / la législation</td></tr>
<tr><td>a regulation / to comply with</td><td>une réglementation / respecter, se conformer à</td></tr>
<tr><td>a contract / a breach of contract</td><td>un contrat / une rupture de contrat</td></tr>
<tr><td>liability / liable for</td><td>la responsabilité (juridique) / responsable de</td></tr>
<tr><td>a lawsuit / to sue</td><td>un procès / poursuivre en justice</td></tr>
<tr><td>a court / a ruling</td><td>un tribunal / une décision de justice</td></tr>
<tr><td>the plaintiff / the defendant</td><td>le demandeur / le défendeur</td></tr>
<tr><td>to settle (out of court)</td><td>régler à l'amiable</td></tr>
<tr><td>intellectual property / copyright</td><td>propriété intellectuelle / droit d'auteur</td></tr>
<tr><td>to enforce a law</td><td>faire appliquer une loi</td></tr>
<tr><td>a lawyer / a solicitor / a barrister</td><td>avocat (général) / avocat-conseil / avocat plaidant (UK)</td></tr></table>
<div class="box trap"><b>Pièges :</b><br>• <b>legislation</b> est indénombrable : <span class="en">new legislation</span> (jamais « legislations »).<br>• <b>a right</b> = un droit (de faire qqch) ≠ <b>law</b> = le droit (la règle) : <span class="en">the right to strike</span>.<br>• <b>to sue</b> est transitif direct : <span class="en">sue a company</span>, pas « sue against ».<br>• <b>responsible</b> (moral) ≠ <b>liable</b> (juridique).</div>`,
  quiz:[
   {q:"The company was ___ for the damage.", o:["liable","responsive","legal"], a:0, e:"liable for = juridiquement responsable de."},
   {q:"They decided to ___ the firm.", o:["sue","accuse to","law"], a:0, e:"to sue + COD."},
   {q:"The government passed new ___.", o:["legislation","legislations","a legislation"], a:0, e:"Indénombrable."},
   {q:"Firms must ___ with regulations.", o:["comply","obey to","follow to"], a:0, e:"comply with."}],
  tr:[
   {fr:"Le contrat a été rompu.", en:"The contract was breached.", alt:["The contract has been breached.","The contract was broken.","The contract has been broken.","The contract was terminated."]},
   {fr:"L'entreprise a été poursuivie en justice.", en:"The company was sued.", alt:["The company has been sued.","The firm was sued.","The company was taken to court.","The firm has been sued.","The company has been taken to court.","The firm was taken to court."]},
   {fr:"Les entreprises doivent respecter la réglementation.", en:"Companies must comply with regulations.", alt:["Companies have to comply with regulations.","Firms must comply with regulations.","Companies must comply with the regulations.","Companies must comply with the regulation.","Businesses must comply with regulations.","Firms have to comply with regulations.","Companies must comply with the rules."]}]
},

{ id:'geopolitics-vocab', cat:'prepa', icon:'🌍', title:"Commerce international et géopolitique", time:'3 min',
  intro:"Droits de douane, sanctions, traités : le vocabulaire de l'actualité mondiale.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>a tariff / a trade war</td><td>un droit de douane / une guerre commerciale</td></tr>
<tr><td>a sanction / an embargo</td><td>une sanction / un embargo</td></tr>
<tr><td>free trade / protectionism</td><td>libre-échange / protectionnisme</td></tr>
<tr><td>a treaty / an agreement</td><td>un traité / un accord</td></tr>
<tr><td>a summit</td><td>un sommet</td></tr>
<tr><td>an ally / an alliance</td><td>un allié / une alliance</td></tr>
<tr><td>a superpower / emerging economies</td><td>une superpuissance / économies émergentes</td></tr>
<tr><td>globalisation (UK) / globalization (US)</td><td>mondialisation</td></tr>
<tr><td>to impose / to lift (sanctions)</td><td>imposer / lever</td></tr>
<tr><td>to withdraw from</td><td>se retirer de</td></tr>
<tr><td>a ceasefire</td><td>un cessez-le-feu</td></tr>
<tr><td>to negotiate a deal</td><td>négocier un accord</td></tr></table>
<ul class="ex">
<li><span class="en">The US imposed tariffs on steel imports.</span></li>
<li><span class="en">The two countries signed a free-trade agreement.</span></li>
</ul>
<div class="box trap"><b>Pièges :</b> <b>import / export</b> : noms accentués sur la 1<sup>re</sup> syllabe (<i>IM-port</i>), verbes sur la 2<sup>e</sup> (<i>im-PORT</i>). <b>a deal</b> ≠ <b>to deal with</b>. <b>The EU</b> = l'UE, <b>the UN</b> = l'ONU, <b>the WTO</b> = l'OMC.</div>`,
  quiz:[
   {q:"A tax on imported goods is a…", o:["tariff","treaty","ceasefire"], a:0, e:"tariff = droit de douane."},
   {q:"« Se retirer d'un accord » se dit…", o:["to withdraw from","to retire of","to leave off"], a:0, e:"withdraw from."},
   {q:"« Libre-échange » se dit…", o:["free trade","free exchange","open trade"], a:0, e:"free trade."},
   {q:"WTO signifie…", o:["World Trade Organization","World Treaty Office","Western Trade Order"], a:0, e:"OMC en français."}],
  tr:[
   {fr:"Les États-Unis ont imposé des droits de douane.", en:"The United States imposed tariffs.", alt:["The US imposed tariffs.","The United States has imposed tariffs.","The US has imposed tariffs.","The USA imposed tariffs.","The United States imposed customs duties.","The United States put tariffs in place.","The United States introduced tariffs."]},
   {fr:"Les deux pays ont signé un traité.", en:"The two countries signed a treaty.", alt:["Both countries signed a treaty.","The two countries have signed a treaty.","The two nations signed a treaty.","Both countries have signed a treaty.","The two nations have signed a treaty."]},
   {fr:"Le sommet a lieu à Paris.", en:"The summit takes place in Paris.", alt:["The summit is taking place in Paris.","The summit is held in Paris.","The summit is being held in Paris.","The summit is in Paris.","The summit will take place in Paris.","The summit is to be held in Paris."]}]
},

{ id:'marketing-vocab', cat:'prepa', icon:'📣', title:"Marketing et commerce", time:'3 min',
  intro:"Marque, cible, fidélité : comprendre comment une entreprise vend.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>a brand / brand loyalty</td><td>une marque / la fidélité à la marque</td></tr>
<tr><td>a customer / a consumer</td><td>un client / un consommateur</td></tr>
<tr><td>the target audience (to target)</td><td>la cible (cibler)</td></tr>
<tr><td>market research</td><td>étude de marché</td></tr>
<tr><td>an advertising campaign</td><td>une campagne publicitaire</td></tr>
<tr><td>to launch a product</td><td>lancer un produit</td></tr>
<tr><td>pricing / a price cut</td><td>la politique de prix / une baisse de prix</td></tr>
<tr><td>a competitive advantage</td><td>un avantage concurrentiel</td></tr>
<tr><td>word of mouth</td><td>le bouche-à-oreille</td></tr>
<tr><td>retail / wholesale</td><td>vente au détail / vente en gros</td></tr>
<tr><td>e-commerce / online shopping</td><td>commerce en ligne</td></tr>
<tr><td>packaging</td><td>l'emballage, le conditionnement</td></tr></table>
<div class="box rule"><b>Les 4 P du marketing mix :</b> <i>Product, Price, Place (distribution), Promotion</i>.</div>
<div class="box trap"><b>Pièges :</b> <b>advertising</b> (publicité, indénombrable) ≠ <b>an advertisement / an ad</b> (une annonce). <b>to advertise</b> = faire de la publicité. <b>a trade</b> = un métier / le commerce ; <b>trade</b> ≠ <b>trader</b>.</div>`,
  quiz:[
   {q:"The group of people a company wants to reach is the…", o:["target audience","brand loyalty","market share"], a:0, e:"target audience = cible."},
   {q:"« Le bouche-à-oreille » se dit…", o:["word of mouth","mouth to ear","talking voice"], a:0, e:"word of mouth."},
   {q:"Selling to the public (not to businesses) is…", o:["retail","wholesale","trade"], a:0, e:"retail = vente au détail."},
   {q:"Price, Product, Place and ___ make up the marketing mix.", o:["Promotion","Profit","Packaging"], a:0, e:"Les 4 P."}],
  tr:[
   {fr:"L'entreprise a lancé une campagne publicitaire.", en:"The company launched an advertising campaign.", alt:["The company has launched an advertising campaign.","The firm launched an advertising campaign.","The company launched an ad campaign.","The company has launched an ad campaign.","The firm has launched an advertising campaign.","The company launched an advertisement campaign."]},
   {fr:"Les consommateurs sont fidèles à cette marque.", en:"Consumers are loyal to this brand.", alt:["Customers are loyal to this brand.","The consumers are loyal to this brand.","Consumers are faithful to this brand.","Consumers remain loyal to this brand.","Customers are faithful to this brand."]},
   {fr:"Cette marque cible les jeunes.", en:"This brand targets young people.", alt:["This brand targets the young.","This brand targets young consumers.","This brand is aimed at young people.","This brand is targeting young people.","This brand targets young customers.","This brand targets youths."]}]
},

{ id:'work-hr-vocab', cat:'prepa', icon:'👔', title:"Travail et ressources humaines", time:'3 min',
  intro:"Contrats, syndicats, télétravail : le monde de l'emploi en anglais.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>recruitment / to recruit / to hire</td><td>recrutement / recruter / embaucher</td></tr>
<tr><td>a job applicant / a candidate</td><td>un candidat</td></tr>
<tr><td>a CV (UK) / a résumé (US)</td><td>un CV</td></tr>
<tr><td>a permanent / a fixed-term contract</td><td>un CDI / un CDD</td></tr>
<tr><td>an internship / an intern</td><td>un stage / un stagiaire</td></tr>
<tr><td>skills / a skills shortage</td><td>compétences / pénurie de compétences</td></tr>
<tr><td>a trade union / a strike</td><td>un syndicat / une grève</td></tr>
<tr><td>to resign / to be fired (dismissed)</td><td>démissionner / être licencié (pour faute)</td></tr>
<tr><td>overtime / workload</td><td>heures supplémentaires / charge de travail</td></tr>
<tr><td>remote work / working from home</td><td>télétravail</td></tr>
<tr><td>burnout / work-life balance</td><td>épuisement professionnel / équilibre vie pro-perso</td></tr>
<tr><td>a pension / to retire</td><td>une retraite (pension) / partir à la retraite</td></tr>
<tr><td>the gender pay gap</td><td>l'écart de salaire entre femmes et hommes</td></tr></table>
<div class="box trap"><b>Pièges :</b> <b>a job</b> (dénombrable) ≠ <b>work</b> (indénombrable) : <span class="en">I have a job.</span> / <span class="en">I have a lot of work.</span> <b>to lay off</b> (raison économique) ≠ <b>to fire</b> (faute) ≠ <b>to resign</b> (de soi-même). <b>Experience</b> au sens « expérience pro » est indénombrable : <span class="en">work experience</span>.</div>`,
  quiz:[
   {q:"When employees stop working to protest, they go on…", o:["strike","holiday","pension"], a:0, e:"to go on strike."},
   {q:"« Démissionner » se dit…", o:["to resign","to fire","to retire"], a:0, e:"resign = démissionner."},
   {q:"« Du travail » (indénombrable) →", o:["work","a work","works"], a:0, e:"work : pas d'article ni de pluriel."},
   {q:"A CDD is a…", o:["fixed-term contract","permanent contract","zero-hours bonus"], a:0, e:"fixed-term contract."}],
  tr:[
   {fr:"Elle a démissionné la semaine dernière.", en:"She resigned last week.", alt:["She quit last week.","She handed in her notice last week.","She resigned from her job last week.","She quit her job last week."]},
   {fr:"Le télétravail est de plus en plus courant.", en:"Remote work is increasingly common.", alt:["Working from home is increasingly common.","Remote working is increasingly common.","Teleworking is increasingly common.","Remote work is more and more common.","Remote work is becoming more and more common.","Remote work is becoming increasingly common.","Working from home is more and more common.","Working from home is becoming more and more common.","Working from home is becoming increasingly common.","Telework is becoming more and more common."]},
   {fr:"Les syndicats ont appelé à la grève.", en:"Trade unions called for a strike.", alt:["The trade unions called for a strike.","The unions called for a strike.","Unions called for a strike.","Trade unions have called for a strike.","The unions have called for a strike.","The trade unions have called for a strike.","Unions have called for a strike."]}]
},

{ id:'accounting-vocab', cat:'prepa', icon:'🧾', title:"Comptabilité et gestion", time:'3 min',
  intro:"Bilan, charges, trésorerie : lire les comptes d'une entreprise en anglais.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>the balance sheet</td><td>le bilan</td></tr>
<tr><td>the income statement / profit and loss account</td><td>le compte de résultat</td></tr>
<tr><td>assets / liabilities / equity</td><td>actifs / passifs (dettes) / capitaux propres</td></tr>
<tr><td>cash flow</td><td>flux de trésorerie</td></tr>
<tr><td>expenses / costs</td><td>charges / coûts</td></tr>
<tr><td>fixed costs / variable costs</td><td>charges fixes / variables</td></tr>
<tr><td>overheads</td><td>frais généraux</td></tr>
<tr><td>depreciation</td><td>amortissement</td></tr>
<tr><td>the break-even point</td><td>le seuil de rentabilité</td></tr>
<tr><td>an invoice / to invoice</td><td>une facture / facturer</td></tr>
<tr><td>a loan / to repay</td><td>un emprunt / rembourser</td></tr>
<tr><td>a dividend</td><td>un dividende</td></tr>
<tr><td>to audit / an audit</td><td>auditer / un audit</td></tr></table>
<div class="box trap"><b>Pièges :</b> <b>an account</b> = un compte (bancaire ou comptable), <b>accountancy</b> = la comptabilité (métier), <b>accounting</b> = la tenue des comptes, <b>an accountant</b> = le comptable. <b>Net / gross</b> : net = après déductions, gross = brut. <b>Revenue</b> (haut du compte de résultat) ≠ <b>profit</b> (ce qui reste).</div>`,
  quiz:[
   {q:"What the company owns is called…", o:["assets","liabilities","dividends"], a:0, e:"assets = actifs."},
   {q:"The point where revenue equals costs is the…", o:["break-even point","cash flow","overhead"], a:0, e:"seuil de rentabilité."},
   {q:"« Le compte de résultat » se dit…", o:["the income statement","the result account","the balance sheet"], a:0, e:"income statement / P&L."},
   {q:"« Net » signifie…", o:["après déductions","avant déductions","total annuel"], a:0, e:"net = après déductions ; gross = brut."}],
  tr:[
   {fr:"L'entreprise a des dettes importantes.", en:"The company has significant debts.", alt:["The company has large debts.","The company has substantial debts.","The firm has significant debts.","The company has heavy debts.","The company has a lot of debt.","The company has significant debt.","The company has large debt.","The company has considerable debts.","The company has important debts."]},
   {fr:"Les charges fixes sont élevées.", en:"Fixed costs are high.", alt:["The fixed costs are high.","Fixed costs are very high.","Fixed expenses are high.","The fixed expenses are high.","Fixed costs are significant."]},
   {fr:"Les actionnaires reçoivent un dividende.", en:"Shareholders receive a dividend.", alt:["The shareholders receive a dividend.","Shareholders are paid a dividend.","Shareholders get a dividend.","The shareholders are paid a dividend.","Shareholders receive dividends."]}]
},

{ id:'summary-method', cat:'prepa', icon:'🧠', title:"Méthode : résumer et reformuler un texte", time:'4 min',
  intro:"Comprendre un texte anglais et le restituer avec tes propres mots.",
  body:`
<div class="box rule"><b>3 règles d'or :</b><br>1. <b>Présent</b> de narration et <b>ton neutre</b> : aucun avis personnel.<br>2. <b>Reformule</b> : pas de copier-coller, change les mots et la structure.<br>3. <b>Organise par idées</b> (thèmes), pas texte par texte.</div>
<h3>Verbes pour rapporter les idées de l'auteur</h3>
<table class="t"><tr><th>Neutre</th><th>Insister</th><th>Avertir / critiquer</th><th>Suggérer</th></tr>
<tr><td>states, explains, describes, notes</td><td>stresses, emphasises, highlights, points out</td><td>warns, criticises, denounces, questions</td><td>suggests, argues, claims, advocates</td></tr></table>
<h3>Reformuler : mêmes idées, mots différents</h3>
<ul class="ex">
<li><span class="en">Prices went up a lot.</span> → <span class="en">Prices soared / rose sharply.</span></li>
<li><span class="en">It is important to…</span> → <span class="en">It is crucial / essential to…</span></li>
<li><span class="en">The text shows that…</span> → <span class="en">The author highlights that…</span></li>
</ul>
<h3>Plan type</h3>
<p><b>Intro</b> : thème + problématique (<span class="en">The text deals with…</span>) → <b>Corps</b> : 2 ou 3 idées (<span class="en">Firstly… / Moreover… / However…</span>) → <b>Conclusion</b> : bilan en une phrase (<span class="en">Overall, the authors agree that…</span>).</p>
<div class="box trap"><b>Pièges :</b> <span class="en">The author says that…</span> est correct mais pauvre : varie les verbes. <b>to claim</b> = prétendre (avec une nuance de doute), jamais « réclamer » dans ce sens. Respecte la limite de mots : compte-les à la fin.</div>`,
  quiz:[
   {q:"Dans un résumé, on écrit principalement au…", o:["présent, sans opinion personnelle","passé, avec son avis","futur, avec des exemples perso"], a:0, e:"Ton neutre et présent de narration."},
   {q:"« to stress » (que…) signifie…", o:["souligner","stresser","supporter"], a:0, e:"stress = souligner, insister sur."},
   {q:"Meilleure reformulation de « Prices went up a lot » :", o:["Prices soared.","Prices were up a lot.","Prices went up much."], a:0, e:"soar = flamber, plus précis."},
   {q:"« to claim » exprime…", o:["une affirmation (parfois discutable)","une plainte","un remboursement"], a:0, e:"claim = prétendre, affirmer."}],
  tr:[
   {fr:"L'auteur souligne que les inégalités augmentent.", en:"The author points out that inequalities are increasing.", alt:["The author stresses that inequalities are growing.","The author highlights that inequalities are rising.","The author points out that inequality is increasing.","The author points out that inequality is rising.","The author stresses that inequality is growing.","The author highlights that inequality is rising.","The author emphasises that inequalities are increasing.","The author emphasizes that inequalities are increasing.","The author points out that inequalities are rising.","The author stresses that inequality is increasing.","The author stresses that inequalities are increasing.","The author highlights that inequality is increasing.","The author highlights that inequalities are increasing.","The author points out that inequalities are growing.","The author points out that inequality is growing."]},
   {fr:"Le texte traite du chômage des jeunes.", en:"The text deals with youth unemployment.", alt:["The text deals with young people's unemployment.","The article deals with youth unemployment.","The text is about youth unemployment.","The text deals with unemployment among young people.","The article deals with young people's unemployment.","The text deals with the unemployment of young people.","The text deals with youth joblessness.","The article is about youth unemployment."]},
   {fr:"Selon le second document, la situation est plus grave.", en:"According to the second document, the situation is more serious.", alt:["According to the second document, the situation is worse.","According to the second document, the situation is more severe.","According to the second document, the situation is more critical.","According to the second document, the situation is more dire.","According to the second text, the situation is more serious.","According to the second text, the situation is worse."]}]
},

{ id:'stats-vocab', cat:'prepa', icon:'🔣', title:"Chiffres, pourcentages et proportions", time:'3 min',
  intro:"Dire proprement « la moitié », « doublé », « environ un tiers »…",
  body:`
<table class="t"><tr><th>Proportion</th><th>English</th></tr>
<tr><td>1/2 · 1/3 · 1/4 · 3/4</td><td>a half · a third · a quarter · three quarters</td></tr>
<tr><td>la majorité · la minorité</td><td>the majority · a minority</td></tr>
<tr><td>environ</td><td>about · around · roughly · approximately</td></tr>
<tr><td>doubler · tripler</td><td>to double · to triple</td></tr>
<tr><td>par habitant</td><td>per capita</td></tr>
<tr><td>en moyenne</td><td>on average</td></tr>
<tr><td>deux fois plus que</td><td>twice as much / many as</td></tr>
<tr><td>un pourcentage</td><td>a percentage (UK : per cent)</td></tr></table>
<div class="box rule"><b>% ≠ point de pourcentage</b> : si un taux passe de 5 % à 7 %, il augmente de <b>2 percentage points</b> (et de 40 %).</div>
<div class="box trap"><b>Pièges :</b><br>• <b>the number of</b> + pluriel + verbe <u>singulier</u> : <span class="en">The number of jobs is falling.</span> · <b>a number of</b> = plusieurs, verbe <u>pluriel</u> : <span class="en">A number of firms are closing.</span><br>• <b>The majority of</b> + nom pluriel → verbe pluriel : <span class="en">The majority of workers are…</span><br>• <b>percent</b> ne prend pas de -s : <i>20 percent</i> (mais <i>percentages</i>, au pluriel, existe).<br>• <b>half</b> : <span class="en">half of the population</span> / <span class="en">half the population</span>.</div>`,
  quiz:[
   {q:"The number of jobs ___ falling.", o:["is","are","were"], a:0, e:"the number of → singulier."},
   {q:"A number of firms ___ closing.", o:["are","is","was"], a:0, e:"a number of = plusieurs → pluriel."},
   {q:"Un taux passe de 5 % à 7 % : il augmente de…", o:["2 percentage points","2 percents","2 pourcentages"], a:0, e:"percentage points."},
   {q:"« Par habitant » se dit…", o:["per capita","by inhabitant","for head"], a:0, e:"per capita."}],
  tr:[
   {fr:"Le chômage a doublé en dix ans.", en:"Unemployment doubled in ten years.", alt:["Unemployment has doubled in ten years.","Unemployment doubled over ten years.","Unemployment has doubled over the last ten years.","Unemployment doubled within ten years.","Unemployment has doubled over ten years.","Unemployment doubled over the past ten years.","Unemployment has doubled over the past ten years.","Unemployment doubled over a ten-year period.","Unemployment has doubled within ten years.","Unemployment doubled in a decade.","Unemployment has doubled in a decade."]},
   {fr:"La majorité des salariés est satisfaite.", en:"The majority of employees are satisfied.", alt:["Most employees are satisfied.","The majority of employees is satisfied.","The majority of workers are satisfied.","The majority of workers is satisfied.","Most workers are satisfied.","The majority of employees are happy.","Most employees are happy."]},
   {fr:"Environ un tiers des jeunes est au chômage.", en:"About a third of young people are unemployed.", alt:["Around a third of young people are unemployed.","Roughly a third of young people are unemployed.","Approximately a third of young people are unemployed.","About one third of young people are unemployed.","Around one third of young people are unemployed.","About a third of young people are out of work.","Roughly one third of young people are unemployed.","Approximately one third of young people are unemployed.","About a third of young people is unemployed.","Around a third of young people are out of work."]}]
},

{ id:'sustainability-vocab', cat:'prepa', icon:'🌱', title:"Climat, développement durable et finance verte", time:'3 min',
  intro:"RSE, ESG, émissions : un thème fréquent des textes récents.",
  body:`
<table class="t"><tr><th>English</th><th>Français</th></tr>
<tr><td>climate change / global warming</td><td>changement climatique / réchauffement</td></tr>
<tr><td>greenhouse gas emissions</td><td>émissions de gaz à effet de serre</td></tr>
<tr><td>a carbon footprint</td><td>une empreinte carbone</td></tr>
<tr><td>renewable energy / fossil fuels</td><td>énergie renouvelable / énergies fossiles</td></tr>
<tr><td>sustainable development</td><td>développement durable</td></tr>
<tr><td>CSR (corporate social responsibility)</td><td>RSE</td></tr>
<tr><td>ESG criteria (Environmental, Social, Governance)</td><td>critères ESG</td></tr>
<tr><td>to offset / to cut emissions</td><td>compenser / réduire les émissions</td></tr>
<tr><td>net zero</td><td>neutralité carbone</td></tr>
<tr><td>waste / recycling</td><td>déchets / recyclage</td></tr>
<tr><td>biodiversity</td><td>biodiversité</td></tr>
<tr><td>greenwashing</td><td>écoblanchiment</td></tr></table>
<ul class="ex">
<li><span class="en">Investors increasingly take ESG criteria into account.</span></li>
<li><span class="en">The company aims to reach net zero by 2050.</span></li>
</ul>
<div class="box trap"><b>Pièges :</b> <b>energy</b> est indénombrable (<span class="en">renewable energy</span> ; <i>energies</i> existe dans un sens technique). <b>Durable</b> en anglais = qui résiste dans le temps (<span class="en">durable goods</span> = biens durables : voitures, électroménager). Pour « durable » au sens écologique, dis <b>sustainable</b>. <b>Emissions</b> s'emploie au pluriel dans ce contexte.</div>`,
  quiz:[
   {q:"ESG stands for Environmental, Social and…", o:["Governance","Growth","Government"], a:0, e:"Governance = gouvernance."},
   {q:"« Empreinte carbone » se dit…", o:["carbon footprint","carbon trace","carbon print"], a:0, e:"carbon footprint."},
   {q:"Presenting a firm as green without real action is…", o:["greenwashing","net zero","recycling"], a:0, e:"greenwashing = écoblanchiment."},
   {q:"« Développement durable » se dit…", o:["sustainable development","durable development","lasting growth"], a:0, e:"sustainable development."}],
  tr:[
   {fr:"Les entreprises doivent réduire leurs émissions.", en:"Companies must reduce their emissions.", alt:["Firms must reduce their emissions.","Companies have to reduce their emissions.","Businesses must reduce their emissions.","Companies need to reduce their emissions.","Companies must cut their emissions.","Firms have to reduce their emissions.","Firms must cut their emissions.","Companies have to cut their emissions.","Businesses have to reduce their emissions.","Businesses must cut their emissions."]},
   {fr:"Les énergies renouvelables se développent rapidement.", en:"Renewable energy is developing rapidly.", alt:["Renewable energies are developing rapidly.","Renewable energy is growing rapidly.","Renewable energy is developing fast.","Renewable energy is expanding rapidly.","Renewable energies are growing rapidly.","Renewable energy is growing fast.","Renewable energy is growing quickly.","Renewable energy is developing quickly.","Renewable energies are developing fast.","Renewable energies are developing quickly.","Renewable energies are growing fast.","Renewable energies are growing quickly.","Renewable energy is expanding fast.","Renewable energy is expanding quickly."]},
   {fr:"Les investisseurs s'intéressent à la finance durable.", en:"Investors are interested in sustainable finance.", alt:["Investors are becoming interested in sustainable finance.","Investors are increasingly interested in sustainable finance.","Investors are interested in green finance.","Investors take an interest in sustainable finance.","Investors are showing interest in sustainable finance.","Investors are more and more interested in sustainable finance."]}]
}

);
