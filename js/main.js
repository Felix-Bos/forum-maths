const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const DEFAULT_URL='https://felix-bos.github.io/forum-maths/';

/* ================= DATA ================= */
const FAM={
 act:{l:'Actuariat',c:'var(--coral)',d:'Les maths du risque et de l’assurance : fixer le prix des contrats, prévoir les sinistres, garantir que l’assureur pourra toujours payer. Plusieurs branches selon le type de risque.'},
 fin:{l:'Finance de marché',c:'var(--amber)',d:'Les métiers des salles de marché, des sociétés de gestion, des fonds quantitatifs et des sociétés de trading : modéliser, coder, coter, investir, gérer le risque.'},
 data:{l:'Data',c:'var(--cyan)',d:'Collecter, organiser et analyser les données pour aider les entreprises à décider. Ces métiers existent dans presque tous les secteurs.'},
 ia:{l:'IA',c:'var(--lime)',d:'Construire, entraîner et inventer des modèles d’intelligence artificielle, du produit à la recherche fondamentale.'}
};

const SAL_NOTE='Ordres de grandeur pour un premier poste en région parisienne, salaire fixe brut annuel (45 k€ brut par an, soit environ 2 900 € net par mois). Sources : grilles de cabinets de recrutement et sites d’emploi, 2026.';

const JOBS={
 /* ---- Actuariat ---- */
 act_nonvie:{ex:[["Après une tempête", "Quand une tempête traverse la France, il faut estimer en quelques jours combien elle va coûter : combien de toits arrachés, de voitures écrasées, de maisons inondées. L’actuaire croise les données météo et la carte des clients."], ["Assurer des risques nouveaux", "Comment fixer le prix d’une assurance contre les cyberattaques, pour une entreprise piratée ? Il n’existe presque pas d’historique : il faut inventer le modèle."], ["Assurer une fusée", "Un lancement de fusée peut échouer, et le satellite à bord vaut des centaines de millions d’euros. Comment fixer le prix d’un risque qui ne se produit que quelques fois, mais qui coûte une fortune ?"]],t:'Actuaire non-vie (IARD)',fam:'act',
  role:'Travaille sur les assurances de biens et de responsabilité : auto, habitation, entreprises, catastrophes naturelles. Fixe le prix des contrats et estime l’argent à mettre de côté pour les sinistres à venir.',
  day:'Mesurer le coût d’une tempête ou d’une inondation, construire des modèles sur des millions de contrats, présenter ses résultats à la direction.',
  sal:'45 à 55 k€ au début · 70 à 100 k€ après 8 à 10 ans',
  co:'AXA, Allianz, Generali, Covéa (MAAF, MMA, GMF), Groupama, MACIF, Crédit Agricole Assurances',
  skills:'Statistiques, probabilités, machine learning, Python ou R, SQL'},
 act_vie:{ex:[["Vivre jusqu’à 100 ans", "La France compte aujourd’hui environ 30 000 centenaires, et il y en aura de plus en plus. Pour une caisse de retraite, si les retraités vivent plus longtemps que prévu, les pensions à verser augmentent fortement : l’actuaire modélise l’évolution de l’espérance de vie sur 50 ans."], ["Quand les taux remontent", "En 2022, les taux d’intérêt ont fortement augmenté. Les épargnants allaient-ils retirer leur argent de l’assurance vie pour le placer ailleurs ? L’actuaire simule ce comportement pour que l’assureur ne soit pas pris de court."], ["Le crash test", "Et si la bourse perdait 40 % du jour au lendemain ? Chaque année, l’assureur doit prouver au régulateur qu’il survivrait à ce genre de crise. C’est l’actuaire qui fait les calculs, et qui les défend."]],t:'Actuaire vie & retraite',fam:'act',
  role:'Travaille sur l’assurance vie, l’épargne et la retraite : des engagements qui durent 20, 30 ou 50 ans. Modélise la durée de vie, les taux d’intérêt et le comportement des épargnants.',
  day:'Projeter un portefeuille d’épargne sur 40 ans, calculer les réserves réglementaires, tester la solidité de l’assureur face à une crise financière.',
  sal:'45 à 55 k€ au début · 70 à 100 k€ après 8 à 10 ans',
  co:'CNP Assurances, BNP Paribas Cardif, AXA, Generali, Swiss Life, AG2R La Mondiale',
  skills:'Probabilités, maths financières, réglementation (Solvabilité II), Python'},
 act_sante:{ex:[["Créer une mutuelle", "Une néo-assurance comme Alan a conçu ses offres santé de zéro : quels soins rembourser, à quel niveau, pour quel prix ? L’actuaire teste chaque idée sur les données de remboursement."], ["Les lunettes et le dentaire à 100 %", "Quand l’État a créé le « 100 % santé » (certaines lunettes, prothèses dentaires et auditives sans reste à charge, avec une complémentaire responsable), les mutuelles ont dû recalculer leurs prix. Ce sont des actuaires qui ont chiffré l’impact."], ["Rembourser le psy", "Faut-il mieux rembourser les séances chez le psychologue ? Combien de personnes en profiteraient, pour combien de séances ? L’actuaire chiffre l’idée avant qu’elle devienne une vraie garantie."]],t:'Actuaire santé & prévoyance',fam:'act',
  role:'Travaille sur la complémentaire santé et la prévoyance (arrêts de travail, invalidité, décès). Conçoit les garanties et fixe leur prix, souvent pour des entreprises et leurs salariés.',
  day:'Analyser les dépenses de santé d’une entreprise cliente, construire une nouvelle offre, suivre la rentabilité des contrats.',
  sal:'45 à 55 k€ au début · 70 à 100 k€ après 8 à 10 ans',
  co:'Alan, Harmonie Mutuelle, MGEN, Malakoff Humanis, AXA, Swiss Life',
  skills:'Statistiques, machine learning, données de santé, Python ou R, sens du produit'},
 act_reass:{ex:[["Les ouragans en Floride", "Chaque été, les réassureurs se demandent combien coûterait un ouragan majeur sur Miami. On simule des milliers d’ouragans possibles, avec leur trajectoire et leur force, pour fixer le prix de la protection."], ["Les incendies de Los Angeles", "En janvier 2025, des incendies ont détruit des milliers de maisons à Los Angeles. Pour un réassureur, ces risques liés au climat changent la donne : les modèles du passé ne suffisent plus."], ["Une pandémie mondiale", "En 2020, le tournoi de Wimbledon a été annulé à cause du Covid. Il était assuré contre les pandémies et a été indemnisé. Derrière, assureurs et réassureurs avaient chiffré ce risque qui semblait improbable, et se le partageaient par contrat."]],t:'Actuaire en réassurance',fam:'act',
  role:'Travaille chez un réassureur, qui reprend par contrat (un « traité ») une partie des risques des assureurs, contre une prime. L’actuaire réassurance tarifie et structure ces traités : il modélise les risques extrêmes et les accumulations (beaucoup de sinistres en même temps, au même endroit) pour que le réassureur puisse payer quand une catastrophe survient.',
  day:'Évaluer les accumulations d’un assureur japonais face aux séismes, tarifer un traité de réassurance, travailler avec des climatologues et des spécialistes des catastrophes naturelles.',
  sal:'45 à 55 k€ au début · une des branches les mieux payées de l’actuariat',
  co:'SCOR, Swiss Re, Munich Re, Hannover Re, CCR ; courtiers comme Aon, Gallagher Re ou Guy Carpenter',
  skills:'Théorie des valeurs extrêmes, modèles catastrophes, anglais courant'},
 act_conseil:{ex:[["Un nouveau client chaque mission", "Un mois chez un grand assureur pour vérifier ses modèles, puis chez une mutuelle pour construire un outil de tarification, puis chez une entreprise pour chiffrer la retraite de ses salariés."], ["Le risque climatique", "Les régulateurs demandent aux assureurs ce qui se passerait avec un climat à +2 ou +4 °C. Le consultant construit ces scénarios et calcule leur impact sur les comptes."], ["Être l’expert dans la salle", "Expliquer à un comité de direction pourquoi un modèle se trompe, et ce qu’il faut changer. Il faut être solide en maths et savoir le dire simplement."]],t:'Actuaire conseil',fam:'act',
  role:'Travaille en cabinet pour plusieurs clients : assureurs, mutuelles, banques, entreprises. Change de sujet à chaque mission : tarification, réglementation, retraite des salariés, risque climatique.',
  day:'Auditer le modèle d’un assureur, construire un outil pour un client, animer un atelier, rédiger des recommandations.',
  sal:'45 à 50 k€ au début · progression rapide',
  co:'Milliman, WTW, Forvis Mazars, PwC, Deloitte, EY, KPMG, Addactis, Nexialog, Optimind',
  skills:'Polyvalence, communication, Excel et Python, rédaction'},
 act_fin:{ex:[["Des milliers de futurs possibles", "Pour savoir si un assureur pourra payer ses clients dans 30 ans, on génère des milliers de scénarios économiques : bourse, taux, inflation. Et on regarde ce qui se passe dans chacun."], ["Placer 100 milliards", "Un assureur vie gère des sommes énormes. Faut-il plus d’actions, plus d’obligations, plus d’immobilier ? L’actuaire ALM aide à trouver le bon équilibre entre rendement et sécurité."], ["Se protéger contre les taux", "Quand les taux bougent, l’actif et le passif de l’assureur ne réagissent pas pareil. L’actuaire mesure cet écart et propose des couvertures."]],t:'Actuaire financier / ALM',fam:'act',
  role:'Fait le lien entre l’assurance et les marchés financiers : s’assure que les placements de l’assureur (l’actif) permettront toujours de payer ses engagements (le passif).',
  day:'Simuler des milliers de scénarios économiques, optimiser l’allocation des placements, mesurer le risque de taux.',
  sal:'45 à 55 k€ au début',
  co:'Assureurs vie (CNP Assurances, BNP Paribas Cardif, AXA, Generali), sociétés de gestion (Amundi, AXA IM), cabinets de conseil (Milliman, WTW)',
  skills:'Calcul stochastique, simulation Monte-Carlo, maths financières, Python'},

 /* ---- Finance de marché ---- */
 quant_res:{ex:[["Les parkings vus du ciel", "Dans un fonds d’investissement quantitatif, on analyse des images satellites de parkings de supermarchés pour estimer les ventes avant leur publication officielle. Trouver ce genre de signal caché dans les données, c’est une partie du métier."], ["Un prix plus juste, plus vite", "En banque, d’autres quant researchers améliorent les méthodes qui calculent le prix des produits dérivés : plus précises, plus rapides, plus fiables quand les marchés bougent."], ["Ne pas se faire piéger par le hasard", "Un modèle qui aurait bien marché sur le passé peut n’être qu’une coïncidence. Le quant researcher passe beaucoup de temps à se convaincre qu’il ne se trompe pas : c’est de la statistique pure."]],t:'Quant researcher',fam:'fin',
  role:'Deux terrains de jeu : dans les fonds d’investissement quantitatifs, chercher dans les données des signaux pour construire des stratégies ; en banque, optimiser les méthodes de pricing des produits dérivés. Dans les deux cas, un métier proche de la recherche scientifique.',
  day:'Tester une idée sur des années de données et vérifier qu’elle n’est pas due au hasard, ou améliorer un modèle de pricing pour qu’il soit plus juste et plus rapide.',
  sal:'Banque : 48 à 70 k€ hors bonus · Hedge funds et sociétés de trading : 70 à 100 k€ et plus, + bonus',
  co:'Fonds quantitatifs (CFM, QRT, Squarepoint, Citadel, Millennium), banques d’investissement (BNP Paribas, Société Générale, Natixis…)',
  skills:'Statistiques, machine learning, Python, beaucoup de rigueur'},
 quant_trader:{ex:[["Market making", "Des algorithmes proposent en permanence un prix d’achat et un prix de vente sur des milliers d’options. Le quant trader règle ces algorithmes et leurs limites de risque : l’écart entre les deux prix doit compenser le risque pris."], ["Le jour d’une annonce", "Quand la Banque centrale européenne annonce ses taux, les prix bougent en quelques millisecondes. Les stratégies doivent réagir avant tout le monde, et le trader surveille que tout se passe bien."], ["Des entretiens qui ressemblent à des jeux", "Les sociétés comme Optiver ou Jane Street recrutent avec des paris, des jeux de dés et du calcul mental. C’est un métier où l’on pense en probabilités toute la journée."]],t:'Quant trader',fam:'fin',
  role:'Pilote des stratégies de trading automatisées, souvent de market making : les algorithmes cotent et échangent à très grande vitesse, le quant trader les paramètre, surveille leur risque et intervient quand le marché change de régime.',
  day:'Surveiller les stratégies automatiques, ajuster les paramètres quand le marché change, analyser les résultats de la journée.',
  sal:'Hedge funds et sociétés de trading : 70 à 100 k€ et plus, + bonus importants · Banque : 48 à 70 k€ hors bonus',
  co:'Optiver, IMC, Jane Street, Citadel Securities, Flow Traders, banques d’investissement',
  skills:'Probabilités, calcul mental, théorie des jeux, sang-froid'},
 quant_ana:{ex:[["Donner un prix à une promesse", "Un client veut un produit qui rapporte 8 % par an si le CAC 40 ne baisse pas trop. Combien ça vaut aujourd’hui ? Le quant écrit le modèle mathématique qui répond."], ["Le sourire de la volatilité", "Les prix des options du marché ne collent pas aux formules simples des manuels. Le quant construit des modèles plus fins qui reproduisent ce que l’on observe vraiment."], ["Des maths qui servent tout de suite", "Calcul stochastique, équations aux dérivées partielles, simulations Monte-Carlo : ce qu’on apprend en master est utilisé directement par les traders, le jour même."]],t:'Quant analyst (pricing)',fam:'fin',
  role:'Le « quant » classique des banques : construit les modèles mathématiques qui donnent un prix aux produits dérivés (options, swaps…) et mesurent leurs risques.',
  day:'Calibrer un modèle de volatilité sur les prix du marché, coder un pricer, expliquer aux traders comment réagit leur position.',
  sal:'50 à 70 k€ + bonus',
  co:'BNP Paribas, Société Générale, Natixis, Crédit Agricole CIB, J.P. Morgan, Goldman Sachs',
  skills:'Calcul stochastique, EDP, Monte-Carlo, C++ et Python'},
 quant_dev:{ex:[["Gagner des microsecondes", "Dans le trading à haute fréquence, un programme plus rapide de quelques microsecondes peut faire la différence. Le quant dev optimise chaque ligne de code."], ["Calculer toute la nuit", "Chaque nuit, une banque recalcule le prix et le risque de millions de produits. Faire passer ce calcul de 8 heures à 1 heure grâce aux GPU, c’est un vrai défi d’ingénierie."], ["Zéro bug", "Une erreur dans le code peut coûter des millions en quelques minutes. Le métier mêle algorithmique, maths et une grande rigueur."]],t:'Quant developer',fam:'fin',
  role:'Écrit le code des systèmes de pricing et de trading : il faut que ce soit juste, rapide et fiable, car des milliards passent par ces programmes.',
  day:'Optimiser un moteur de calcul pour qu’il tourne 10 fois plus vite, intégrer un nouveau modèle, corriger un bug avant l’ouverture des marchés.',
  sal:'50 à 70 k€ en banque · 70 à 100 k€ et plus en hedge fund ou société de trading',
  co:'Banques d’investissement (BNP Paribas, Société Générale), fonds quantitatifs (CFM, QRT), sociétés de trading (Optiver, IMC), éditeurs de logiciels financiers comme Murex',
  skills:'C++, Python, algorithmique, bases de maths financières'},
 quant_risk:{ex:[["La faillite d’une banque", "En 2023, la banque américaine SVB s’est effondrée en quelques jours, en partie à cause d’un risque de taux mal géré. Éviter ce scénario, c’est exactement le travail du risk manager."], ["Rejouer les crises", "Que se passerait-il si on revivait mars 2020, quand la bourse a chuté de plus de 30 % en quelques semaines ? On applique ces scénarios extrêmes au portefeuille de la banque."], ["Challenger les modèles", "Le risk manager vérifie les modèles des autres quants et cherche leurs failles. C’est un rôle de contre-pouvoir, indépendant."]],t:'Quant risk / Risk manager',fam:'fin',
  role:'Vérifie que la banque ne prend pas de risques démesurés : mesure les pertes possibles en cas de crise, contrôle les modèles des autres quants, donne l’alerte.',
  day:'Calculer la perte possible dans un scénario de krach, challenger un modèle de pricing, préparer un rapport pour le régulateur.',
  sal:'48 à 60 k€ hors bonus',
  co:'Banques (BNP Paribas, Société Générale, Natixis, Crédit Agricole CIB), gestionnaires d’actifs (Amundi, AXA IM), régulateurs (ACPR, Banque de France)',
  skills:'Statistiques, probabilités extrêmes, esprit critique, indépendance'},
 struct:{ex:[["Le produit sur mesure", "Un épargnant veut profiter de la hausse de la bourse sans risquer de perdre son capital. Le structureur assemble des obligations et des options pour créer exactement ce produit."], ["Protéger une entreprise", "Airbus vend ses avions en dollars mais paie une grande partie de ses salariés en euros. Une variation du taux de change peut coûter cher : on construit des solutions de couverture."], ["L’hiver sans neige", "Une station de ski peut se protéger contre un hiver trop doux : un produit financier lui verse de l’argent si les températures dépassent un certain niveau. C’est un dérivé climatique, imaginé par des structureurs."]],t:'Structureur',fam:'fin',
  role:'Conçoit des produits financiers sur mesure pour des clients (entreprises, assureurs, banques privées), en assemblant des briques de base comme les options.',
  day:'Imaginer un produit qui protège un client d’une baisse de la bourse tout en lui laissant du rendement, le pricer, le présenter avec l’équipe commerciale.',
  sal:'48 à 58 k€ + bonus',
  co:'BNP Paribas, Société Générale, Natixis, Crédit Agricole CIB, Goldman Sachs, J.P. Morgan, Morgan Stanley',
  skills:'Produits dérivés, pricing, créativité, aisance à l’oral'},
 trader:{ex:[["Le jour de la BCE", "Un trader de taux prépare l’annonce de la Banque centrale européenne pendant des jours. En quelques secondes après l’annonce, il doit ajuster la couverture des positions de la banque."], ["Couvrir, pas parier", "Un client veut se protéger contre une hausse des taux : la banque prend l’autre côté de l’opération, et le trader couvre aussitôt ce risque sur le marché. Son rôle n’est pas de parier sur la hausse ou la baisse."], ["Décider vite", "Un client appelle et demande un prix : il faut répondre en quelques secondes, en tenant compte du marché, du risque et de ses positions."]],t:'Trader',fam:'fin',
  role:'En banque, le trader ne cherche pas à parier sur la hausse ou la baisse des prix : il cote des prix aux clients (market making) et couvre les positions de la banque pour neutraliser les risques pris en les servant.',
  day:'Préparer l’ouverture, suivre l’actualité, coter des prix aux clients en quelques secondes, couvrir les positions de la banque et suivre les risques.',
  sal:'48 à 60 k€ fixe + bonus (très variable selon les années)',
  co:'BNP Paribas, Société Générale, Natixis, Crédit Agricole CIB, Goldman Sachs, J.P. Morgan, sociétés de trading',
  skills:'Rapidité, calcul mental, gestion du stress, prise de décision'},
 sales:{ex:[["Conseiller les plus gros investisseurs", "Un fonds de pension doit verser des retraites pendant 40 ans et craint l’inflation. Le sales lui propose des solutions de couverture et organise l’opération avec les traders."], ["L’homme ou la femme de terrain", "Comprendre ce qui inquiète un client, lui expliquer en deux minutes ce qui vient de se passer sur les marchés, et lui proposer une idée au bon moment."], ["Un métier international", "On travaille souvent en anglais avec des clients de toute l’Europe, depuis Paris ou Londres."]],t:'Sales (vente sur les marchés)',fam:'fin',
  role:'Fait le lien entre la salle de marché et les clients (fonds, assureurs, entreprises) : comprend leurs besoins, leur propose des produits, leur transmet les prix des traders.',
  day:'Appeler des clients, expliquer l’actualité des marchés, négocier une opération avec le trader et le structureur.',
  sal:'48 à 60 k€ fixe + bonus',
  co:'BNP Paribas, Société Générale, Natixis, Crédit Agricole CIB, Goldman Sachs, J.P. Morgan, Morgan Stanley, Bank of America',
  skills:'Relationnel, persuasion, compréhension des produits, anglais'},
 gerant:{ex:[["Choisir où va l’épargne", "Un fonds investit l’épargne de milliers de personnes, dans le cadre fixé par son prospectus. Faut-il renforcer l’IA, l’énergie, la santé ? Le gérant analyse les entreprises et décide, en respectant les limites de risque du fonds."], ["La transition énergétique", "Certains fonds ne financent que des entreprises qui réduisent leurs émissions. Le gérant doit trouver celles qui sont à la fois rentables et utiles."], ["La gestion quantitative", "Chez CFM, des modèles mathématiques systématiques guident les décisions d’investissement, plutôt que l’intuition d’une personne. Un pont direct entre les maths et l’investissement."]],t:'Gérant·e de portefeuille / asset manager',fam:'fin',
  role:'Asset manager : investit l’argent de clients (épargnants via des fonds, caisses de retraite, assureurs) dans le cadre d’un mandat ou du prospectus d’un fonds. Il cherche la performance en respectant des contraintes précises : niveau de risque, horizon, règles d’investissement et réglementation.',
  day:'Analyser des entreprises et l’économie, ajuster la répartition du portefeuille, expliquer ses choix aux clients.',
  sal:'40 à 50 k€ au début (souvent comme analyste) + bonus',
  co:'Amundi, BNP Paribas Asset Management, AXA IM, Natixis IM, Carmignac, CFM',
  skills:'Analyse financière, statistiques, économie, conviction'},

 /* ---- Data ---- */
 data_analyst:{ex:[["Pourquoi les ventes baissent ?", "Une enseigne voit ses ventes chuter dans le Sud-Ouest. Est-ce la météo, un concurrent, une rupture de stock ? Le data analyst mène l’enquête dans les données."], ["Les trains bondés", "Quels trajets sont pleins, à quelles heures, quels jours ? Ces analyses aident à décider où ajouter des trains et comment fixer les prix."], ["Le bug à un million", "Les ventes en ligne chutent soudain. En fouillant les données, l’analyste découvre que le bouton de paiement ne marche plus sur certains téléphones. Une découverte qui évite des pertes énormes."]],t:'Data analyst',fam:'data',
  role:'Rend les données lisibles et utiles : construit des tableaux de bord, répond aux questions des équipes (« pourquoi les ventes baissent ? »), suit les indicateurs clés.',
  day:'Écrire une requête SQL, construire un tableau de bord, présenter une analyse à l’équipe marketing.',
  sal:'40 à 45 k€ au début',
  co:'Partout : Decathlon, SNCF, L’Oréal, Doctolib, banques, assureurs, e-commerce',
  skills:'SQL, Excel, outils de visualisation (Power BI, Tableau), statistiques, sens métier'},
 ds:{ex:[["Arrêter la fraude", "Chaque paiement par carte est analysé en une fraction de seconde : est-ce bien toi ? Le data scientist construit le modèle qui repère les paiements suspects."], ["Prévoir la consommation d’électricité", "Combien d’électricité la France consommera demain à 19 h ? Il faut l’estimer au plus juste pour produire ni trop, ni trop peu. Météo, jour de la semaine, vacances : tout compte."], ["Recommander la bonne musique", "Les plateformes comme Deezer analysent ce que tu écoutes pour te proposer de nouveaux morceaux. Derrière, il y a des modèles de data science."]],t:'Data scientist',fam:'data',
  role:'Construit des modèles statistiques et de machine learning pour prédire ou éclairer une décision : quels clients risquent de partir, combien on va vendre, quel prix proposer. Un modèle donne une estimation, pas une certitude : il faut aussi mesurer ses erreurs.',
  day:'Nettoyer des données (beaucoup !), entraîner un modèle de prédiction, mesurer s’il est fiable, présenter les résultats.',
  sal:'42 à 50 k€ au début',
  co:'Criteo, Doctolib, BlaBlaCar, EDF, Renault, banques et assureurs',
  skills:'Statistiques, machine learning, Python, SQL, communication'},
 dataeng:{ex:[["Des millions de rendez-vous", "Une plateforme comme Doctolib gère des millions de rendez-vous médicaux. Le data engineer fait en sorte que ces données arrivent, propres et à jour, à ceux qui les analysent."], ["Le temps réel", "Savoir à chaque instant combien de vélos restent dans chaque station Vélib : il faut des systèmes qui traitent des flux de données en continu."], ["Le match en direct", "Pendant un match de foot à la télé, les statistiques s’affichent en direct : possession, distance parcourue par chaque joueur. Derrière, des flux de données traités à la seconde."]],t:'Data engineer',fam:'data',
  role:'Construit les « tuyaux » qui collectent, stockent et transportent les données jusqu’aux analystes et aux data scientists. Sans lui, pas de data.',
  day:'Concevoir un pipeline qui récupère chaque nuit des millions de lignes, l’optimiser, surveiller que tout fonctionne.',
  sal:'40 à 50 k€ au début',
  co:'Qonto, Back Market, Doctolib, grands groupes, sociétés de services (Capgemini, Sopra Steria)',
  skills:'SQL, Python, cloud, bases de données, algorithmique'},

 /* ---- IA ---- */
 ai_eng:{ex:[["Un assistant pour les avocats", "Construire un assistant capable de chercher dans des milliers de décisions de justice et de citer les bonnes sources. Le défi : qu’il ne s’invente jamais une réponse."], ["Lire une déclaration de sinistre", "Un client envoie la photo de sa voiture accidentée : l’IA estime les dégâts et prépare le dossier. L’AI engineer assemble les modèles et les met en production."], ["Des agents qui agissent", "Des IA qui ne se contentent plus de répondre, mais qui remplissent des formulaires, envoient des mails, codent. Un domaine qui change tous les mois."]],t:'AI engineer',fam:'ia',
  role:'Intègre l’IA dans des produits : assistants, agents, recherche dans des documents, analyse d’images. Utilise des modèles existants et les adapte à un besoin précis.',
  day:'Connecter un modèle de langage aux documents d’une entreprise, mesurer la qualité de ses réponses, le mettre en production.',
  sal:'42 à 55 k€ au début · davantage dans les startups d’IA très financées',
  co:'Mistral AI, Hugging Face, Dataiku, Doctolib, Qonto, grands groupes (BNP Paribas, L’Oréal)',
  skills:'Python, modèles de langage, développement logiciel, évaluation de modèles'},
 ml_eng:{ex:[["La publicité en 100 millisecondes", "Chez Criteo, un modèle doit décider quelle publicité afficher pendant le chargement d’une page, des milliards de fois par jour."], ["Une IA dans ton téléphone", "Faire tourner un modèle sur un smartphone, sans connexion, sans vider la batterie. Il faut le compresser sans perdre en qualité."], ["Entraîner sur des milliers de GPU", "Entraîner un grand modèle de langage coûte des millions d’euros de calcul. Le ML engineer fait en sorte que rien ne soit gaspillé."]],t:'ML engineer',fam:'ia',
  role:'Entraîne, optimise et déploie des modèles de machine learning à grande échelle, pour qu’ils fonctionnent vite et bien pour des millions d’utilisateurs.',
  day:'Entraîner un modèle sur des GPU, le rendre plus rapide et moins coûteux, surveiller qu’il ne se dégrade pas en production.',
  sal:'42 à 55 k€ au début',
  co:'Criteo, Mistral AI, Hugging Face, Owkin, Doctolib',
  skills:'Python, PyTorch, algèbre linéaire, optimisation, cloud et GPU'},
 ai_res:{ex:[["Comprendre pourquoi ça marche", "On ne comprend pas encore tout de la façon dont les grands réseaux de neurones apprennent si bien. Les mathématiques ont un rôle central pour répondre à cette question."], ["Inventer de nouveaux modèles", "Les modèles qui génèrent des images à partir de texte viennent de travaux de recherche publiés il y a quelques années seulement, avec beaucoup de probabilités derrière."], ["Publier et voyager", "Les résultats sont présentés dans de grandes conférences internationales (NeurIPS, ICML, ICLR) qui réunissent des milliers de chercheurs."]],t:'AI researcher',fam:'ia',
  role:'Invente les modèles d’IA de demain et cherche à comprendre pourquoi ceux d’aujourd’hui fonctionnent. Publie ses résultats dans des conférences internationales. Passe le plus souvent par un doctorat.',
  day:'Lire les derniers articles, formuler une idée, la tester par des expériences, écrire un article scientifique.',
  sal:'Très variable : grille de la recherche publique dans les laboratoires publics, beaucoup plus dans les grands laboratoires privés',
  co:'Inria, CNRS, universités, Google DeepMind, Meta (FAIR), Mistral AI, Kyutai',
  skills:'Maths (optimisation, probabilités), deep learning, créativité, anglais',
  apps:[
   ['Santé & biologie','Prédire la forme des protéines (AlphaFold, prix Nobel de chimie 2024), accélérer la découverte de médicaments, lire des images médicales.'],
   ['Climat & météo','Des modèles d’IA font des prévisions météo plus vite que les méthodes classiques, et aident à anticiper les catastrophes.'],
   ['Langage','Les grands modèles de langage (LLM) comme ChatGPT ou Claude : assistants conversationnels, traduction, résumé, génération de texte et de code.'],
   ['Robotique','Robots qui apprennent à saisir des objets, véhicules autonomes.'],
   ['Mathématiques','Des IA résolvent des problèmes d’olympiades internationales et aident les chercheurs à vérifier des preuves.'],
   ['Énergie & matériaux','Découvrir de nouveaux matériaux pour les batteries ou les panneaux solaires.'],
   ['Jeux','AlphaGo a battu les meilleurs joueurs de go en apprenant par des millions de parties contre lui-même ; ces idées servent ensuite à planifier et à décider dans des situations complexes.'],
   ['Vision par ordinateur','Reconnaître ce qu’il y a dans une image ou une vidéo, mais aussi générer des images : aider une voiture à percevoir la route, détecter une anomalie, ou créer une image à partir d’une simple description.'],
   ['Physique','Contrôler le plasma d’un réacteur de fusion nucléaire, simuler des collisions de particules, ou découvrir de nouvelles lois dans les données d’expériences.'],
   ['Cybersécurité','Détecter des attaques informatiques en temps réel, repérer des fraudes bancaires et protéger des systèmes que des humains ne pourraient pas surveiller seuls.'],
   ['Musique & cinéma','Composer de la musique, générer des voix et des effets spéciaux, restaurer de vieux films : l’IA devient un outil de création pour les artistes.']
  ]},

};


/* Pour les lycéens : s0 = salaire de départ (petit, sur la carte), like = « pour toi si tu aimes »,
   lyc = chapitres du lycée qui servent déjà, why = le lien en une phrase, jour = une journée type en 3 scènes. */
const TEEN={
 act_nonvie:{s0:'45 à 55 k€',like:['Les catastrophes naturelles','L’espace et les fusées','Les probas'],lyc:['Probabilités','Loi binomiale','Statistiques'],why:'La loi binomiale de terminale, à l’échelle d’un pays : sur 1 million de maisons, combien seront touchées par la grêle cette année ?',
  jour:[['9 h','Des orages de grêle sont annoncés sur Lyon. Tu estimes combien de toits et de voitures risquent d’être touchés.'],['14 h','Un grand festival de musique veut s’assurer contre une annulation pour cause de tempête. Tu calcules le prix.'],['17 h','Tu montres à la direction ce que coûterait une tempête comme celle de 1999 si elle revenait demain.']]},
 act_vie:{s0:'45 à 55 k€',like:['Prévoir l’avenir','La démographie','Les suites et l’exponentielle'],lyc:['Suites géométriques','Fonction exponentielle','Probabilités'],why:'Une épargne qui rapporte 3 % par an, c’est une suite géométrique : sur 40 ans, l’écart entre 2 % et 3 % devient énorme.',
  jour:[['9 h','Les nouvelles données de l’Insee sont tombées : on vit encore plus longtemps. Tu mets à jour tes prévisions.'],['14 h','Tu simules l’épargne de millions de clients, année après année, jusqu’en 2070.'],['17 h','Crash test : et si la bourse perdait 40 % demain ? Tu prouves que l’assureur tiendrait le choc.']]},
 act_sante:{s0:'45 à 55 k€',like:['La santé','Avoir un impact concret','Les stats'],lyc:['Statistiques','Probabilités conditionnelles','Pourcentages'],why:'Des pourcentages et des probabilités conditionnelles, sur des millions de remboursements : c’est ça qui fait tenir une mutuelle.',
  jour:[['9 h','Les remboursements de la semaine arrivent : l’épidémie de grippe se voit déjà dans les chiffres.'],['14 h','Atelier avec l’équipe produit : et si on remboursait mieux les séances chez le psy ? Tu chiffres l’idée en direct.'],['17 h','Tu présentes à une entreprise de 10 000 salariés la meilleure façon de protéger ses équipes.']]},
 act_reass:{s0:'45 à 55 k€',like:['Les catastrophes naturelles','L’international','Les événements extrêmes'],lyc:['Probabilités','Variables aléatoires','Simulation en Python'],why:'Un ouragan majeur arrive peut-être une fois tous les 100 ans : on le simule des milliers de fois pour savoir combien il pourrait coûter.',
  jour:[['9 h','Appel avec Tokyo : un assureur japonais veut se protéger contre un grand séisme.'],['14 h','Tu lances 10 000 séismes virtuels, chacun avec sa magnitude et son épicentre.'],['17 h','Tu fixes le prix du contrat et tu le négocies, en anglais, avec des clients du monde entier.']]},
 act_conseil:{s0:'45 à 50 k€',like:['Changer de mission souvent','Résoudre des énigmes','Convaincre'],lyc:['Statistiques','Probabilités','Python'],why:'Les mêmes outils de maths, appliqués à un problème différent à chaque mission : c’est ce qui rend le métier aussi varié.',
  jour:[['9 h','Premier jour chez un nouveau client, un grand assureur. Tout est à découvrir.'],['14 h','Tu trouves l’erreur qui faussait son modèle depuis deux ans.'],['17 h','Tu l’expliques simplement au comité de direction, et tu proposes la solution.']]},
 act_fin:{s0:'45 à 55 k€',like:['La finance et les marchés','Investir','Choisir où placer l’argent (allocation d’actifs)'],lyc:['Suites','Probabilités','Simulation en Python'],why:'Simuler la bourse sur 30 ans, c’est lancer des milliers de fois un dé un peu plus compliqué, avec Python.',
  jour:[['9 h','Tu génères 5 000 futurs économiques possibles : krachs, inflation, taux qui s’envolent.'],['14 h','Dans chacun d’eux, tu vérifies que l’assureur peut payer tous ses clients.'],['17 h','Tu proposes où placer des milliards d’euros pour rester solide quoi qu’il arrive.']]},
 quant_res:{s0:'48 à 100 k€ et plus',like:['Les énigmes','Jouer au détective','Coder'],lyc:['Statistiques','Probabilités','Python'],why:'Une stratégie qui a marché par hasard, ça existe : savoir le détecter, c’est de la statistique de terminale, poussée très loin.',
  jour:[['9 h','En lisant un article, une idée : et si la météo aidait à prévoir le prix du blé ?'],['14 h','Tu la testes sur 20 ans de données de marché.'],['17 h','Tu cherches la faille : et si c’était juste un coup de chance ?']]},
 quant_trader:{s0:'48 à 100 k€ et plus',like:['Les jeux de stratégie','Le calcul mental','L’adrénaline'],lyc:['Espérance','Probabilités conditionnelles','Calcul mental'],why:'Faut-il jouer à un jeu qui coûte 40 € et rapporte 400 € une fois sur 8 ? C’est exactement le raisonnement du métier, mille fois par jour.',
  jour:[['8 h','Avant l’ouverture, tu règles tes algorithmes pour la journée.'],['14 h 15','La Banque centrale européenne annonce ses taux : les prix s’affolent en quelques millisecondes. Tes algorithmes réagissent, tu gardes l’œil sur tout.'],['18 h','Tu décortiques la journée : ce qui a marché, et pourquoi.']]},
 quant_ana:{s0:'50 à 70 k€',like:['Les maths exigeantes','Les défis','La finance'],lyc:['Dérivées','Exponentielle et logarithme','Probabilités'],why:'Comment le prix d’une option réagit si la bourse bouge un peu ? C’est une dérivée, exactement comme en première.',
  jour:[['9 h','Un trader a besoin du prix d’un produit jamais vu : il paie si le CAC 40 et l’or montent en même temps.'],['14 h','Tu écris le modèle et tu le codes, avec des millions de simulations.'],['17 h','Le prix tombe : le trader peut répondre à son client.']]},
 quant_dev:{s0:'50 à 100 k€',like:['Coder','La vitesse','La perfection'],lyc:['Algorithmique','Python','Logique'],why:'Trier une liste plus vite, éviter une boucle inutile : les algorithmes du lycée, mais où chaque microseconde compte.',
  jour:[['9 h','Le calcul des risques de la nuit a pris 8 heures. Beaucoup trop.'],['14 h','Tu le réécris pour qu’il tourne sur des cartes graphiques, comme celles des jeux vidéo.'],['17 h','Il ne prend plus que 45 minutes. Toute la salle de marché en profite.']]},
 quant_risk:{s0:'48 à 60 k€',like:['Trouver la faille','Les scénarios catastrophes','Avoir le dernier mot'],lyc:['Probabilités','Statistiques','Pourcentages'],why:'Si la bourse perd 30 % comme en mars 2020, combien perd la banque ? Des pourcentages appliqués à des milliards.',
  jour:[['9 h','Tu rejoues la crise de 2008 sur les positions de la banque d’aujourd’hui.'],['14 h','Tu passes au crible le modèle d’un autre quant pour trouver sa faille.'],['17 h','Un risque est devenu trop gros : tu donnes l’alerte, et la banque réduit sa position.']]},
 struct:{s0:'48 à 58 k€',like:['Inventer','Assembler des Lego','Convaincre'],lyc:['Pourcentages','Fonctions','Probabilités'],why:'Le gain d’un produit selon le niveau de la bourse, c’est une fonction : tu la dessines, puis tu construis le produit qui lui correspond.',
  jour:[['9 h','Une station de ski craint un hiver sans neige. Elle veut être protégée.'],['14 h','Tu assembles des briques financières pour inventer le produit sur mesure.'],['17 h','Tu présentes ta création au client, avec l’équipe commerciale.']]},
 trader:{s0:'48 à 60 k€',like:['L’adrénaline','Décider vite','Le calcul mental'],lyc:['Calcul mental','Pourcentages','Probabilités'],why:'Un client demande un prix : tu as quelques secondes pour calculer, sans calculatrice.',
  jour:[['7 h 30','Tu dévores l’actualité qui va faire bouger les marchés.'],['14 h 15','Annonce de la BCE : les prix bougent dans tous les sens et les clients appellent tous en même temps.'],['17 h 30','Tu couvres les risques de la journée et tu fais le bilan.']]},
 sales:{s0:'48 à 60 k€',like:['Le contact humain','L’actualité','L’international'],lyc:['Pourcentages','Statistiques','Anglais'],why:'Expliquer en deux minutes, et en anglais, pourquoi les taux ont bougé : il faut comprendre les chiffres pour les raconter.',
  jour:[['8 h','Tu appelles un fonds de pension à Londres pour lui résumer la nuit sur les marchés asiatiques.'],['14 h','Un client s’inquiète de l’inflation : tu lui proposes une protection sur mesure.'],['17 h','L’opération est conclue, montée avec les traders et les structureurs.']]},
 gerant:{s0:'40 à 50 k€',like:['Les entreprises','L’actualité','Prendre des décisions'],lyc:['Pourcentages','Suites (intérêts composés)','Statistiques'],why:'Placer 1 000 € à 5 % par an pendant 30 ans, c’est 1 000 × 1,05³⁰ ≈ 4 300 € : la puissance des suites géométriques.',
  jour:[['9 h','Une entreprise de ton portefeuille publie ses résultats. Tu les décortiques.'],['14 h','Rencontre avec la patronne d’une entreprise de l’énergie solaire. Faut-il investir ?'],['17 h','Tu décides : acheter, vendre ou attendre, avec l’argent de milliers d’épargnants.']]},
 data_analyst:{s0:'40 à 45 k€',like:['Mener l’enquête','Les graphiques','Comprendre le « pourquoi »'],lyc:['Statistiques','Tableurs','Graphiques'],why:'Moyenne, médiane, pourcentages, graphiques : les stats du lycée, sur des millions de lignes.',
  jour:[['9 h','Alerte : les ventes en ligne chutent depuis hier. Tu mènes l’enquête.'],['14 h','Trouvé : le paiement ne marche plus sur certains téléphones.'],['17 h','Tu présentes ta découverte avec un graphique que tout le monde comprend en 5 secondes.']]},
 ds:{s0:'42 à 50 k€',like:['Prédire l’avenir','Python','Les problèmes variés'],lyc:['Statistiques','Probabilités','Python'],why:'Tracer la droite qui passe au plus près d’un nuage de points, c’est déjà un modèle de prédiction.',
  jour:[['9 h','Nouvelle mission : repérer les fraudes à la carte bancaire, en temps réel.'],['14 h','Tu entraînes ton modèle sur des millions de paiements passés.'],['17 h','Tu mesures combien de fraudes il attrape, et combien de fausses alertes il déclenche.']]},
 dataeng:{s0:'40 à 50 k€',like:['Construire','Coder','Les systèmes géants'],lyc:['Algorithmique','Python','Logique'],why:'Des boucles, des conditions, des fonctions : le Python du lycée, pour faire circuler des milliards de données.',
  jour:[['9 h','Des millions de données sont arrivées cette nuit. Tout est en ordre ?'],['14 h','Tu construis un flux en temps réel : savoir à chaque seconde combien de vélos restent dans chaque station.'],['17 h','Tu rends le système deux fois plus rapide.']]},
 ai_eng:{s0:'42 à 55 k€',like:['L’IA générative','Créer des produits','Coder'],lyc:['Python','Algorithmique','Probabilités'],why:'Un modèle de langage choisit chaque mot selon des probabilités : comprendre ça aide à le rendre fiable.',
  jour:[['9 h','Un hôpital veut un assistant qui retrouve en quelques secondes la bonne information dans des milliers de documents.'],['14 h','Tu branches un modèle de langage sur ces documents et tu le testes sur 500 questions.'],['17 h','Il ne doit jamais inventer : tu l’améliores jusqu’à ce que chaque réponse cite sa source.']]},
 ml_eng:{s0:'42 à 55 k€',like:['Les maths de l’IA','Les machines puissantes','Optimiser'],lyc:['Dérivées','Vecteurs et matrices','Python'],why:'Une IA apprend en cherchant le minimum d’une fonction : c’est l’idée de la dérivée, avec des millions de variables.',
  jour:[['9 h','L’entraînement lancé hier sur des dizaines de GPU est terminé. Verdict ?'],['14 h','Tu rends le modèle 10 fois plus léger pour qu’il tienne dans un téléphone.'],['17 h','Il part en service, pour des millions d’utilisateurs.']]},
 ai_res:{s0:'Très variable',like:['Les maths','Inventer','Les grandes questions'],lyc:['Dérivées','Probabilités','Vecteurs et matrices'],why:'Les grands réseaux de neurones, ce sont des dérivées, des probabilités et des matrices, à une échelle gigantesque.',
  jour:[['9 h','Tu lis l’article sorti cette nuit dont toute la communauté parle.'],['14 h','Tu testes ton idée : une nouvelle façon de faire raisonner une IA.'],['17 h','Premier résultat prometteur : tu commences à écrire l’article pour une grande conférence.']]}
};


/* Accroches « en pratique » : l’intuition du métier, en une phrase, pour un lycéen. */
const HOOKS={
 act_nonvie:'Ouragans, cyberattaques, lancements de fusées : si ça peut mal tourner, quelqu’un doit en calculer le prix. Ce quelqu’un, c’est toi.',
 act_vie:'Combien de temps vivra-t-on en 2080 ? Tu fais parler les données de millions de vies pour que des retraites promises aujourd’hui soient payées dans 50 ans.',
 act_sante:'Lunettes, opérations, séances chez le psy : tu dessines l’assurance santé de millions de personnes, et tes calculs changent concrètement leur vie.',
 act_reass:'Quand un séisme frappe Tokyo ou qu’un ouragan dévaste la Floride, ton modèle avait prévu la facture. Tu assures les assureurs, à l’échelle de la planète.',
 act_conseil:'Un mois chez un géant de l’assurance, le suivant sur le risque climatique : tu es l’expert qu’on appelle quand les maths deviennent compliquées.',
 act_fin:'Des milliards d’euros à investir : actions, obligations, immobilier… Tu décides comment les répartir, et tu simules des milliers de futurs, krachs, inflation, taux qui s’envolent, pour que l’assureur ne craque jamais.',
 quant_res:'Trouver un signal caché dans le bruit des marchés, comme un détective avec des montagnes de données. Un métier de chercheur, avec la bourse comme laboratoire.',
 quant_trader:'Des algorithmes qui achètent et vendent en quelques microsecondes, et toi aux commandes : un jeu de stratégie en temps réel contre les meilleurs du monde.',
 quant_ana:'Un produit financier, c’est une promesse : « je te paie si… ». Combien vaut cette promesse aujourd’hui ? Tu écris les équations qui répondent, et les traders s’en servent le jour même.',
 quant_dev:'Ton code fait circuler des milliards et doit répondre plus vite qu’un clignement d’œil. Ici, gagner une microseconde, c’est gagner tout court.',
 quant_risk:'Et si 2008 recommençait demain ? Tu rejoues les pires crises de l’histoire sur la banque d’aujourd’hui, et tu as le pouvoir de dire stop.',
 struct:'Un client veut profiter de la bourse sans risquer de tout perdre ? Tu assembles des briques financières comme des Lego pour inventer le produit qui n’existait pas.',
 trader:'Un client appelle, les marchés s’agitent, tu as quelques secondes pour donner un prix. Sang-froid, calcul mental et adrénaline, au cœur de la salle de marché.',
 sales:'Au bout du fil, les plus gros investisseurs d’Europe : tu décodes les marchés pour eux en deux minutes, et tu leur proposes l’idée qui fait la différence.',
 gerant:'Des milliards d’euros d’épargne à placer : intelligence artificielle, énergie verte, santé… Tu choisis les entreprises qui feront le monde de demain.',
 data_analyst:'Pourquoi les ventes s’effondrent dans le Sud-Ouest ? Pourquoi ce train est toujours plein le vendredi ? Tu es le détective des données.',
 ds:'Repérer une fraude bancaire en une fraction de seconde, prévoir la consommation d’électricité de la France demain soir : tu apprends aux machines à anticiper.',
 dataeng:'Des milliards de clics, de trajets et de paiements chaque jour : tu construis l’autoroute qui les fait circuler. Sans toi, pas de data ni d’IA.',
 ai_eng:'Tu prends les IA les plus puissantes du monde et tu en fais des produits : un assistant pour les médecins, un agent qui code, une IA qui lit des contrats.',
 ml_eng:'Entraîner un modèle sur des dizaines de GPU, puis le faire tenir dans ton téléphone : tu rends l’IA rapide, fiable et utilisable par des millions de personnes.',
 ai_res:'AlphaFold a valu un prix Nobel, des IA résolvent des problèmes d’olympiades : tu inventes les idées derrière la prochaine révolution.'
};


/* « En très simple » : un petit paragraphe par métier, en langage de lycéen, sans raccourci faux. */
const SIMPLE={
 act_nonvie:'Une assurance, c’est une promesse : « s’il t’arrive un pépin, je paie ». Mais combien faire payer pour cette promesse ? L’actuaire non-vie répond pour tout ce qui peut casser, brûler ou être inondé : voitures, maisons, usines, festivals, satellites. Il prévoit les catastrophes avant qu’elles arrivent, pour que l’assureur ait toujours de quoi payer.',
 act_vie:'Ici, les promesses durent toute une vie : une épargne pour plus tard, une retraite versée jusqu’au dernier jour. L’actuaire vie prévoit combien de temps les gens vivront et ce que rapporteront les placements, pour que l’argent promis aujourd’hui soit bien là dans 30, 40 ou 50 ans.',
 act_sante:'Une mutuelle rembourse tes soins, la prévoyance te protège si tu ne peux plus travailler. L’actuaire santé invente ces garanties et calcule leur juste prix : assez bas pour que chacun puisse se soigner, assez solide pour que tout reste payé.',
 act_reass:'Même les assureurs ont besoin d’être assurés : quand un ouragan touche des milliers de maisons d’un coup, la facture est trop grosse pour un seul. Le réassureur en prend une partie, partout dans le monde. L’actuaire réassurance calcule le prix de ces contrats géants, en simulant des catastrophes qui ne sont pas encore arrivées.',
 act_conseil:'C’est l’expert qu’on appelle en renfort. Assureurs, mutuelles, banques, grandes entreprises : chacun a un problème difficile, et l’actuaire conseil vient le résoudre, puis passe au suivant. Un métier où l’on apprend très vite, parce qu’on ne fait jamais deux fois la même chose.',
 act_fin:'Un assureur garde des milliards d’euros pour ses clients, et doit les faire fructifier sans jamais se mettre en danger. L’actuaire financier simule l’avenir des marchés, bourse, taux, inflation, pour vérifier que l’argent sera toujours là, même dans les pires scénarios.',
 quant_res:'Il cherche ce que personne n’a encore vu dans les données des marchés. Dans un fonds, il traque des signaux pour inventer de nouvelles stratégies d’investissement ; en banque, il invente des méthodes plus précises pour calculer le prix des produits financiers. Un vrai métier de chercheur.',
 quant_trader:'Sur les marchés, des ordinateurs achètent et vendent en une fraction de seconde. Le quant trader en est le pilote : il règle leurs stratégies, surveille leurs risques et reprend la main quand le marché s’emballe.',
 quant_ana:'Un produit dérivé, c’est un contrat dont la valeur dépend d’autre chose : une action, l’or, l’euro. Le quant analyst écrit les équations qui calculent son prix, et prévoit comment il réagira si les marchés bougent.',
 quant_dev:'Il programme les moteurs de la finance : les logiciels qui calculent les prix et passent les ordres. Son code doit être juste, ultra-rapide et ne jamais tomber en panne, car des milliards passent par lui.',
 quant_risk:'C’est le gardien de la banque. Il imagine les pires crises possibles, calcule combien elles coûteraient, et vérifie le travail des autres. Quand un risque devient trop grand, c’est lui qui tire la sonnette d’alarme.',
 struct:'Chaque client a un besoin unique : se protéger d’une baisse de la bourse, d’un hiver sans neige, d’un euro qui chute. Le structureur invente le produit sur mesure en assemblant des briques financières, puis il en calcule le prix et les risques.',
 trader:'Il est au cœur de la salle de marché. Les clients de la banque lui demandent des prix, il répond en quelques secondes, puis il couvre aussitôt le risque pris. En banque, son rôle n’est pas de parier sur la hausse ou la baisse, mais de servir les clients sans mettre la banque en danger.',
 sales:'C’est le lien entre la salle de marché et les plus gros clients : fonds, assureurs, grandes entreprises. Il comprend ce qui les inquiète, leur explique les marchés, et leur propose la bonne solution au bon moment.',
 gerant:'Il décide où va l’argent de milliers d’épargnants, de caisses de retraite ou d’assureurs. Il analyse les entreprises, choisit celles qui méritent d’être financées, et ajuste son portefeuille en restant dans les limites de risque fixées.',
 data_analyst:'Les entreprises croulent sous les données, mais se posent des questions simples : pourquoi les ventes baissent ? Qui sont nos clients ? Le data analyst mène l’enquête dans les chiffres et répond avec des graphiques qui parlent à tout le monde.',
 ds:'Il apprend aux machines à prévoir à partir d’exemples du passé : une fraude, une panne, la météo de demain, la musique que tu vas aimer. Et il vérifie toujours une chose essentielle : à quel point son modèle peut se tromper.',
 dataeng:'Avant d’analyser des données ou d’entraîner une IA, il faut que ces données arrivent, propres et à jour, au bon endroit. Le data engineer construit ces autoroutes de données, capables d’en transporter des milliards chaque jour.',
 ai_eng:'Il transforme les IA les plus puissantes en vrais produits : un assistant qui répond aux clients, un outil qui lit des contrats, un agent qui code. Il les branche sur les données de l’entreprise, les teste sans relâche et les met entre les mains des utilisateurs.',
 ml_eng:'Il entraîne les modèles d’IA et les rend utilisables en vrai : rapides, économes et fiables pour des millions de personnes. C’est grâce à lui qu’une IA peut répondre en un instant, ou tenir dans un téléphone.',
 ai_res:'Il invente les IA de demain et cherche à comprendre pourquoi celles d’aujourd’hui fonctionnent si bien. Il teste des idées que personne n’a encore essayées, publie ses découvertes et les présente au monde entier. Le chemin passe le plus souvent par un doctorat.'
};

const NODES=[
 {id:'spe-maths',c:0,t:'Spé maths',tag:'quasi obligatoire',d:'Quasi obligatoire : c’est la base de tout ce qui suit sur cette carte. Garde-la jusqu’en terminale.'},
 {id:'expertes',c:0,t:'Maths expertes',tag:'fortement recommandé',d:'L’option de terminale fortement recommandée, surtout pour la prépa et les licences de maths : arithmétique, nombres complexes, matrices.'},
 {id:'pc',c:0,t:'Physique-chimie',tag:'au choix',d:'Une bonne option, indispensable pour la prépa scientifique. Mais ce n’est pas le plus important : ce qui compte, c’est un profil scientifique solide.'},
 {id:'ses',c:0,t:'SES',tag:'au choix',d:'Une bonne option pour la prépa ECG, l’économie et la finance. Mais ce n’est pas le plus important : ce qui compte, c’est un profil scientifique solide.'},
 {id:'mpsi',c:1,t:'Prépa scientifique (MPSI, MP2I, MP)',d:'Deux ans de classe préparatoire pour préparer les concours des grandes écoles. Très exigeant, mais c’est la voie la plus classique vers les écoles d’ingénieurs et les ENS.',more:[['1re année','MPSI (maths, physique, sciences de l’ingénieur) ou MP2I (maths, physique, informatique)'],['2e année','MP en général, ou MPI après une MP2I'],['Le rythme','Beaucoup de cours, des devoirs surveillés réguliers et des « colles », des interrogations orales chaque semaine'],['Les concours','X-ENS, Mines-Ponts, CentraleSupélec, CCINP… et le BECEAS pour les écoles d’actuariat, passés en fin de 2e année'],['Et après','Grandes écoles d’ingénieurs, ENS, écoles d’actuariat, écoles de commerce, ou une équivalence pour entrer en L3 à la fac'],['Pour qui','Si tu aimes les maths, que tu es prêt·e à travailler régulièrement et que tu veux garder un maximum de portes ouvertes']]},
 {id:'ecg',c:1,t:'Prépa ECG maths appro.',d:'Prépa économique et commerciale en 2 ans, avec l’option maths approfondies : elle mène aux écoles de commerce et aux ENS.',more:[['Comment y entrer','Sur Parcoursup, avec un bon dossier : spécialité maths en terminale, idéalement maths expertes, et un profil équilibré'],['Le rythme','2 ans de prépa : maths approfondies, économie, géopolitique, langues'],['Les concours','BCE et Ecricome pour les écoles de commerce, ENS (voie économie)… et le BECEAS pour les écoles d’actuariat (option B, sauf l’ISUP)'],['Et après','École de commerce, ENS, école d’actuariat (L3), ou équivalence en L3 à la fac']]},
 {id:'lmaths',c:1,t:'Licence de maths (L1-L2)',d:'À la fac, les deux premières années de maths ou de maths-info. Plus de liberté qu’en prépa, et des passerelles dès bac+2 vers les écoles d’actuariat et les ENS. Les grandes écoles d’ingénieurs et de commerce, elles, ne s’ouvrent qu’à partir de la L3.',more:[['Comment y entrer','Sur Parcoursup : licence de mathématiques ou maths-informatique, avec la spécialité maths au lycée'],['Ce qui est enseigné','Analyse (suites, intégrales, équations différentielles), algèbre linéaire, débuts des probabilités et, selon le parcours, informatique et programmation'],['Le rythme','Cours magistraux et TD à la fac, plus d’autonomie qu’en prépa : il faut travailler régulièrement'],['Les passerelles','Dès la L2 validée : concours BECEAS ou dossier pour les écoles d’actuariat, admission sur dossier aux ENS'],['Et après','L3 maths appliquées, puis M1, ou admissions parallèles en grandes écoles après la L3']]},
 {id:'dlic',c:1,t:'Double licence (L1-L2)',d:'Deux licences en même temps, dans une promo sélective. Les trois grandes combinaisons : maths-informatique, maths-physique et maths-économie. Exigeant, mais ça ouvre énormément de portes.',more:[['Maths-informatique','Maths + programmation et algorithmique : idéal pour la data, l’IA et la finance quantitative'],['Maths-physique','Maths + physique : la voie vers la modélisation, l’ingénierie et la recherche'],['Maths-économie','Maths + économie : la voie vers l’actuariat, la finance et l’économétrie'],['Ce qui est enseigné','Les matières des deux licences : analyse, algèbre et probabilités côté maths, plus algorithmique et programmation, physique ou économie selon la combinaison choisie'],['Comment y entrer','Ça dépend des universités : parfois directement sur Parcoursup, parfois plus tard. À Sorbonne Université par exemple, la L1 est un tronc commun et la double licence commence en L2'],['Le rythme','Plus d’heures de cours qu’une licence classique, un rythme souvent proche de la prépa'],['Et après','L3 de double licence, L3 maths appliquées, école d’actuariat, ENS…']]},
 {id:'miashs',c:1,t:'Licence MIASHS (L1-L2)',d:'Maths et informatique appliquées aux sciences humaines et sociales : statistiques, économie, programmation. Une bonne porte vers la data et l’actuariat. Les grandes écoles de commerce ne s’ouvrent qu’après la L3.',more:[['Comment y entrer','Sur Parcoursup : licence MIASHS, avec la spécialité maths au lycée'],['Ce qui est enseigné','Maths, probabilités et statistique, informatique (programmation, bases de données) et sciences sociales : économie, sociologie…'],['Et après','L3 maths appliquées ou MIASHS, école d’actuariat sur dossier ou BECEAS, puis masters data, statistique ou actuariat']]},
 {id:'but',c:1,t:'BUT Science des données',d:'3 ans à l’IUT, très concret : statistiques, bases de données, programmation. On peut travailler directement, ou poursuivre en master ou en école d’ingénieurs.',more:[['Comment y entrer','Sur Parcoursup : BUT Science des données à l’IUT, dossier et parfois entretien'],['Ce qu’on y fait','Statistique, bases de données, programmation, projets concrets en entreprise'],['Et après','Travailler comme data analyst, ou poursuivre : école d’ingénieurs sur dossier, M1 data science/statistique']]},
 {id:'ingepb',c:1,t:'École d’ingé post-bac',d:'Une école d’ingénieurs en 5 ans directement après le bac, avec prépa intégrée. Mon conseil dans cette catégorie : l’ESILV (Paris La Défense) ou l’INSA.',more:[['Le cursus','2 ans de prépa intégrée, puis 3 ans de cycle ingénieur où l’on choisit sa spécialité'],['Le cadre','On est en école d’ingénieurs : formation scientifique et technique large au départ, puis choix progressif de matières et d’une majeure en lien avec les maths appliquées, la data et le machine learning'],['L’ESILV','École privée à Paris La Défense, avec des majeures en ingénierie financière, data et IA, et actuariat'],['L’INSA','Un réseau d’écoles publiques (Lyon, Toulouse, Rennes, Rouen…), dont plusieurs proposent une spécialité en mathématiques appliquées'],['La majeure actuariat','Elle prépare au métier d’actuaire et ouvre des doubles diplômes avec des écoles d’actuariat'],['Les doubles diplômes','Une spécificité de l’ESILV parmi les écoles post-bac : des doubles diplômes avec l’ISUP, l’EURIA, Paris-Dauphine et le DUAS, dès la 4e année, pour une vingtaine d’élèves par an. On sort ingénieur et actuaire']]},
 {id:'dlic3',c:2,t:'Double licence (L3)',d:'La 3e année de double licence. Avec deux disciplines et un très bon dossier, elle ouvre les admissions parallèles en grandes écoles d’ingénieurs et de commerce, ou la suite en M1.',more:[['Ce qui est enseigné','Un approfondissement des deux disciplines : probabilités, statistique et analyse côté maths, plus informatique, physique ou économie selon la combinaison'],['Écoles d’ingénieurs : GEI-UNIV','La procédure commune d’admission par voie universitaire, après une L3 ou un M1 : 15 grandes écoles dont Polytechnique, Mines Paris, les Ponts, Télécom Paris, l’ENSTA, l’ENSAE, ISAE-SUPAERO…'],['HEC, ESSEC, ESCP','Chacune a sa propre admission sur titre : test de management, test d’anglais, dossier puis entretien, pour entrer en 1re année de master'],['Autres écoles de commerce','Les concours communs Passerelle 2 et Ecricome Tremplin bac+3']]},
 {id:'l3maths',c:2,t:'L3 maths appliquées',d:'La 3e année de licence, souvent avec une coloration : maths appliquées, statistiques, maths-info, MIASHS… Elle ouvre le M1, mais aussi les admissions parallèles en grandes écoles d’ingénieurs et de commerce.',more:[['Ce qui est enseigné','Probabilités, statistique, analyse numérique, optimisation, équations différentielles et programmation scientifique : les outils qui servent ensuite en data, finance et actuariat'],['Écoles d’ingénieurs : GEI-UNIV','La procédure commune d’admission par voie universitaire, après une L3 ou un M1 : 15 grandes écoles dont Polytechnique, Mines Paris, les Ponts, Télécom Paris, l’ENSTA, l’ENSAE, ISAE-SUPAERO…'],['HEC, ESSEC, ESCP','Chacune a sa propre admission sur titre : test de management, test d’anglais, dossier puis entretien, pour entrer en 1re année de master'],['Autres écoles de commerce','Les concours communs Passerelle 2 et Ecricome Tremplin bac+3']]},
 {id:'l3act',c:2,t:'École d’actuariat (L3)',d:'Six formations d’actuariat commencent à bac+3 et durent 3 ans, jusqu’au M2 : ISFA (Lyon), ISUP (Paris), EURIA (Brest), DUAS (Strasbourg), Paris-Dauphine et IRA (Le Mans). On y entre après une prépa ou une L2 à dominante maths, par le concours BECEAS ou sur dossier.',more:[['Le concours BECEAS','La Banque d’épreuves des concours des écoles d’actuariat et statistique : un écrit de maths commun en mai, puis un entretien dans chaque école choisie'],['Les 6 écoles du BECEAS','ISFA (Lyon), ISUP (Paris, option A uniquement), EURIA (Brest), DUAS (Strasbourg), cursus actuariat de Paris-Dauphine, IRA (Le Mans, accréditée à titre probatoire jusqu’en 2030) — liens officiels ci-dessous'],['Hors BECEAS','L’ENSAE Paris (concours d’école d’ingénieurs, voie actuariat en dernière année), la filière ESSEC × ISUP (pour les élèves de l’ESSEC) et le Collège des ingénieurs (après un master ou un doctorat scientifique) : voir la fiche M1 actuariat'],['Pour qui','Prépa scientifique (option A) ou ECG (option B, acceptée partout sauf à l’ISUP), et étudiants ayant validé une L2 à dominante maths'],['L’autre voie','L’admission sur dossier, avec entretien, après une L2 à dominante maths'],['Et après','Le M1 actuariat de l’école, mais la L3 donne aussi accès aux M1 de maths appliquées ou de data science'],['Plus d’infos','ceas.fr']]},
 {id:'inge',c:2,t:'Grandes écoles d’ingé',d:'Sur concours après la prépa (ou sur titre après une licence) : Polytechnique (l’X), ENSAE, Mines Paris, Télécom Paris, CentraleSupélec, ENSTA… 3 ans d’école : on se spécialise en dernière année.',more:[['Après la prépa','Concours X-ENS, Mines-Ponts, CentraleSupélec, CCINP…'],['Après une L3 ou un M1 : GEI-UNIV','La procédure commune d’admission par voie universitaire, après une L3 ou un M1 : 15 grandes écoles dont Polytechnique, Mines Paris, les Ponts, Télécom Paris, l’ENSTA, l’ENSAE, ISAE-SUPAERO…'],['Le cadre','On est en école d’ingénieurs, pas en licence de maths : socle scientifique et technique commun, puis choix de cours, parcours et majeure en lien avec les maths appliquées, le machine learning, la finance ou l’actuariat selon l’école']]},
 {id:'ens',c:2,t:'ENS',d:'ENS Paris (Ulm), ENS Paris-Saclay, ENS de Lyon : elles forment à la recherche et à l’enseignement, souvent jusqu’à la thèse. On y entre après la prépa, ou sur dossier après une licence.',more:[['Comment y entrer','Sur concours après une prépa scientifique ou ECG, ou sur dossier après une L2/L3 (concours étudiants)'],['Ce qu’on y fait','Formation par la recherche : cours avancés, stages en laboratoire, souvent un M2 en parallèle'],['Et après','Directement un M2 maths appliquées, IA ou finance (pas de M1), puis souvent un doctorat']]},
 {id:'commerce',c:2,t:'Grandes écoles de commerce',d:'HEC, ESSEC, ESCP, EDHEC, emlyon : on y entre après une prépa, ou par les admissions parallèles après une licence. Des parcours finance de marché très recherchés par les banques.',more:[['Après la prépa','Les concours de la BCE et d’Ecricome'],['HEC, ESSEC, ESCP','Chacune a sa propre admission sur titre : test de management, test d’anglais, dossier puis entretien, pour entrer en 1re année de master'],['Autres écoles de commerce','Les concours communs Passerelle 2 et Ecricome Tremplin bac+3'],['Et l’actuariat ?','Le M1 actuariat n’est pas ouvert à toutes les écoles de commerce : il passe par le partenariat ESSEC × ISUP, réservé aux élèves de l’ESSEC']]},
 {id:'m1maths',c:3,t:'M1 maths appliquées',d:'À l’université (Sorbonne, Paris Cité, Dauphine, Paris-Saclay…) : probabilités, statistiques, optimisation. On reste généraliste et on choisit sa spécialité en M2.',more:[['Comment y entrer','Sur dossier (Mon Master) après une L3 de maths ou maths appliquées, une double licence ou une école d’actuariat'],['Ce qu’on y fait','Probabilités, statistique, optimisation, analyse numérique : le socle commun avant de se spécialiser'],['Et après','M2 maths financières, M2 IA/data science, ou préparation à l’agrégation']]},
 {id:'m1act',c:3,t:'M1 actuariat',d:'La suite du cursus d’actuariat, jusqu’au M2. Certaines formations, comme Dauphine, commencent l’actuariat directement en M1. Pour obtenir le titre d’actuaire, il faut un diplôme reconnu par l’Institut des Actuaires, puis soutenir un mémoire devant son jury.',more:[['Les 9 formations reconnues','L’Institut des Actuaires reconnaît 9 formations initiales : ISFA (Lyon), ISUP (Paris), EURIA (Brest), DUAS (Strasbourg), Paris-Dauphine, IRA (Le Mans, probatoire jusqu’en 2030), ENSAE Paris, ESSEC × ISUP et Collège des ingénieurs. Plus 2 voies en formation continue (Cnam, certificat d’expertise actuarielle)'],['Comment y entrer','En L3 par le BECEAS ou sur dossier pour les 6 écoles universitaires ; en M1 sur dossier (Mon Master) après une L3 maths/actuariat selon les écoles ; ENSAE par ses concours, ESSEC via sa filière interne, Collège des ingénieurs après un bac+5 scientifique'],['ISUP × ESSEC','La filière actuariat de l’ESSEC : un semestre de cours à l’ISUP, pour une année de plus après le cursus ESSEC'],['ISUP × Télécom SudParis','Après 4 semestres à Télécom SudParis, entrée à l’ISUP sur dossier et entretien, puis 3 semestres de filière actuariat : double diplôme ingénieur et actuaire'],['ESILV × ISUP, EURIA, Dauphine, DUAS','La majeure actuariat de l’ESILV ouvre des doubles diplômes ingénieur-actuaire dès la 4e année, pour une vingtaine d’élèves par an'],['ENSAE Paris','L’actuariat est l’une des voies de spécialisation de l’école, en dernière année'],['Après un bac+5 scientifique','Deux voies reconnues pour devenir actuaire sans refaire tout le cursus : le mastère spécialisé Actuariat de l’ENSAE (après un master ou un diplôme d’ingénieur, sur dossier) et le diplôme d’actuaire du Collège des ingénieurs, pour les titulaires d’un master ou d’un doctorat scientifique admis à son MBA — quelques places seulement'],['Le titre d’actuaire','Diplôme reconnu + mémoire soutenu devant un jury de l’Institut des Actuaires = actuaire associé']]},
 {id:'m1data',c:3,t:'M1 data science / statistique',d:'Un M1 déjà orienté données : statistique, machine learning, programmation, par exemple à l’ISUP (Sorbonne Université). Il prépare aux M2 data et IA.',more:[['Comment y entrer','Sur dossier (Mon Master) après une L3 maths appliquées, MIASHS, informatique ou un BUT Science des données'],['À l’ISUP','La filière Sciences des données pour l’ingénieur·e (SCDI) de l’ISUP forme en 2 ans à la statistique et à la data science ; admission en M1 sur dossier via Mon Master, après une licence à forte dominante mathématique'],['Ce qu’on y fait','Statistique, machine learning, programmation (Python, R), bases de données'],['Et après','M2 IA/data science, parfois M2 maths financières, ou premier poste de data analyst/scientist']]},
 {id:'m2act',c:4,t:'M2 actuariat',d:'La dernière année du cursus d’actuariat, souvent en alternance, avec un mémoire. On y entre surtout après un M1 actuariat ; il existe aussi des M2 spécialisés orientés actuariat et finance. Des formations reconnues par l’Institut des Actuaires.',more:[['Comment y entrer','Surtout après un M1 actuariat (ou équivalent reconnu) : la sélection se fait surtout à l’entrée en L3/M1 du cursus. Il existe aussi des M2 spécialisés orientés actuariat et finance, notamment le SFA (Statistics, Finance and Actuarial Science) à l’Institut Polytechnique de Paris et le mastère spécialisé Actuariat de l’ENSAE, accessibles après un M1 mathématiques, un M1 data science ou une école d’ingénieur selon les formations'],['Les 9 formations reconnues','ISFA (Lyon), ISUP (Paris), EURIA (Brest), DUAS (Strasbourg), Paris-Dauphine, IRA (Le Mans, probatoire jusqu’en 2030), ENSAE Paris, ESSEC × ISUP, Collège des ingénieurs — détail des entrées dans les fiches L3 et M1 actuariat'],['Le titre','Diplôme reconnu + mémoire soutenu devant un jury de l’Institut des Actuaires = actuaire associé'],['Et après','Les métiers d’actuaire, ou un doctorat']]},
 {id:'mfin',c:4,t:'M2 maths financières',d:'Les masters de référence pour devenir quant : Probabilités et Finance « El Karoui » (Sorbonne / Polytechnique), M2MO (Université Paris Cité), MASEF (Dauphine), MFD (Ponts / Université Gustave Eiffel)…',more:[['Comment y entrer','Sur dossier après un M1 maths appliquées, une grande école d’ingénieurs ou de commerce (souvent en double diplôme), ou une ENS'],['Les masters de référence','Probabilités et Finance « El Karoui » (Sorbonne/Polytechnique), M2MO (Paris Cité), MASEF (Dauphine), MFD (Ponts/Gustave Eiffel)'],['Et après','Quant researcher, quant trader, quant analyst, structurer, trader… ou doctorat']]},
 {id:'mia',c:4,t:'M2 IA / data science',d:'MVA (ENS Paris-Saclay), MS2A (Sorbonne Université), IASD (PSL), Data Science (IP Paris), Visual & Creative AI (Polytechnique)… Statistiques, machine learning, deep learning.',more:[['Comment y entrer','Sur dossier après un M1 maths appliquées ou data science, une grande école d’ingénieurs ou une ENS'],['Les masters de référence','MVA (ENS Paris-Saclay), MS2A (Sorbonne), IASD (PSL-Dauphine), Data Science (IP Paris), Visual & Creative AI (Polytechnique)'],['Deux familles de masters','Les masters de recherche en IA — MVA (ENS Paris-Saclay), MS2A (Sorbonne), IASD (PSL-Dauphine), Data Science (IP Paris) — sont très orientés recherche : beaucoup de théorie, et souvent une thèse ensuite. À côté, les masters de data science plus appliqués, comme celui de l’ISUP (SCDI), visent directement les métiers de la data en entreprise.'],['Et après','Data scientist, ML engineer, AI engineer, AI researcher (souvent après un doctorat)']]},
 {id:'spe_inge',c:4,t:'Dernière année d’école d’ingé',d:'En dernière année d’école d’ingénieurs, on choisit sa majeure : finance de marché, data, IA, actuariat (CentraleSupélec, ENSAE)… Beaucoup d’élèves la combinent avec un M2 de l’université en double diplôme.',more:[['Comment y arrive-t-on','Après 2 ans de cycle ingénieur (ou 4 ans en école post-bac) : on choisit sa majeure'],['Les majeures','C’est là qu’on choisit vraiment ses matières : maths appliquées, machine learning, data/IA, finance de marché, actuariat (CentraleSupélec, ENSAE, ESILV…)'],['Le double diplôme','Beaucoup combinent cette année avec un M2 d’université : maths financières, IA, actuariat']]},
 {id:'spe_co',c:4,t:'Dernière année d’école de commerce',d:'En dernière année d’école de commerce, on choisit sa majeure : finance de marché, gestion d’actifs, data et business analytics… Certains la combinent avec un M2 de maths financières en double diplôme.',more:[['Comment y arrive-t-on','Après le cycle master de l’école de commerce : on choisit sa majeure/spécialisation'],['Les majeures','Finance de marché, gestion d’actifs, data & business analytics'],['Le double diplôme','Certains combinent avec un M2 de maths financières ou de data science']]},
 {id:'phd',c:5,t:'Doctorat (bac+8)',d:'3 ans de thèse pour faire avancer la connaissance sur un problème ouvert. Indispensable pour la recherche, très apprécié en IA et en finance quantitative.',more:[['Comment y entrer','Après un M2 ou une grande école : trouver un directeur de thèse et un financement (contrat doctoral, CIFRE en entreprise…)'],['Ce qu’on y fait','3 ans de recherche sur un problème ouvert, publications, parfois de l’enseignement'],['Et après','AI researcher, quant researcher, enseignant-chercheur, R&D en entreprise']]},
 ...Object.entries(JOBS).map(([id,j])=>({id,c:6,t:j.t,dom:j.fam,d:j.role,job:true}))
];
const ACT=['act_nonvie','act_vie','act_sante','act_reass','act_conseil','act_fin'];
const SCH_U={"su": ["Sorbonne Université", "https://sciences.sorbonne-universite.fr"], "ups": ["Université Paris-Saclay", "https://www.universite-paris-saclay.fr"], "upc": ["Université Paris Cité", "https://u-paris.fr"], "dau": ["Université Paris-Dauphine – PSL", "https://dauphine.psl.eu"], "p1": ["Université Paris 1 Panthéon-Sorbonne", "https://www.pantheonsorbonne.fr"], "nan": ["Université Paris Nanterre", "https://www.parisnanterre.fr"], "isup": ["ISUP (Sorbonne Université)", "https://sciences.sorbonne-universite.fr/faculte/ufr-instituts-observatoires-ecoles/institut-de-statistique-de-sorbonne-universite-isup"], "isupdata": ["ISUP — Data Science (SCDI)", "https://isup.sorbonne-universite.fr/formations/filiere-sciences-des-donnees-pour-lingenieure-scdi-ancienne-filiere-isds"], "isupm": ["Master actuariat ISUP", "https://sciences.sorbonne-universite.fr/formation-sciences/offre-de-formation/masters/master-actuariat"], "isfa": ["ISFA (Lyon)", "https://isfa.univ-lyon1.fr"], "euria": ["EURIA (Brest)", "https://www.univ-brest.fr/euria/fr/page/presentation"], "duas": ["DUAS (Strasbourg)", "https://mathinfo.unistra.fr"], "dauact": ["Master actuariat Dauphine", "https://dauphine.psl.eu/formations/masters/mathematiques-et-applications/m2-actuariat"], "ensae": ["ENSAE Paris", "https://www.ensae.fr"], "essecact": ["Filière actuariat ESSEC × ISUP", "https://isup-risk-actuarial.essec.edu"], "ceas": ["Concours BECEAS", "https://www.ceas.fr"], "x": ["École polytechnique", "https://www.polytechnique.edu"], "mines": ["Mines Paris – PSL", "https://www.minesparis.psl.eu"], "tp": ["Télécom Paris", "https://www.telecom-paris.fr"], "tsp": ["Télécom SudParis", "https://www.telecom-sudparis.eu"], "cs": ["CentraleSupélec", "https://www.centralesupelec.fr"], "ensta": ["ENSTA", "https://www.ensta.fr"], "ponts": ["École des Ponts", "https://www.ecoledesponts.fr"], "ensu": ["ENS – PSL (Ulm)", "https://www.ens.psl.eu"], "enss": ["ENS Paris-Saclay", "https://ens-paris-saclay.fr"], "ensl": ["ENS de Lyon", "https://www.ens-lyon.fr"], "hec": ["HEC Paris", "https://www.hec.edu"], "essec": ["ESSEC", "https://www.essec.edu"], "escp": ["ESCP", "https://escp.eu"], "edhec": ["EDHEC", "https://www.edhec.edu"], "em": ["emlyon business school", "https://em-lyon.com"], "esilv": ["ESILV", "https://www.esilv.fr"], "insa": ["Groupe INSA", "https://www.groupe-insa.fr"], "llg": ["Lycée Louis-le-Grand", "https://louislegrand.fr"], "h4": ["Lycée Henri-IV", "https://lycee-henri4.com"], "stan": ["Collège Stanislas", "https://www.stanislas.fr"], "hoche": ["Lycée Hoche (Versailles)", "https://lyc-hoche-versailles.ac-versailles.fr"], "ipesup": ["Ipesup", "https://www.ipesup.fr"], "psup": ["Toutes les formations sur Parcoursup", "https://www.parcoursup.gouv.fr"], "iut": ["IUT de Paris – Rives de Seine", "https://iutparis-seine.u-paris.fr"], "onisep": ["Tous les BUT sur l’Onisep", "https://www.onisep.fr"], "elk": ["Probabilités et Finance « El Karoui »", "https://sciences.sorbonne-universite.fr/formation-sciences/offre-de-formation/masters/master-maths-applications/m2-proba-fi"], "m2mo": ["M2MO (Université Paris Cité)", "https://u-paris.fr"], "masef": ["MASEF (Dauphine)", "https://dauphine.psl.eu/formations/masters/mathematiques-et-applications/m2-mathematiques-assurance-economie-et-finance"], "mfd": ["MFD (Université Gustave Eiffel / Ponts)", "https://www.univ-gustave-eiffel.fr"], "mva": ["MVA (ENS Paris-Saclay)", "https://www.universite-paris-saclay.fr/formation/master/mathematiques-et-applications/m2-mathematiques-vision-apprentissage"], "ms2a": ["MS2A (Sorbonne Université)", "https://sciences.sorbonne-universite.fr/formation-sciences/offre-de-formation/masters/master-mathematiques-et-applications-offre-2025-3"], "iasd": ["IASD (PSL – Dauphine)", "https://dauphine.psl.eu/formations/masters/mathematiques-et-applications/m2-intelligence-artificielle-systemes-donnees"], "ipds": ["Data Science (IP Paris)", "https://www.ip-paris.fr"], "vcai": ["Visual & Creative AI (Polytechnique)", "https://programmes.polytechnique.edu/en/master/all-msct-programs/artificial-intelligence-advanced-visual-computing-master"], "theses": ["theses.fr (sujets de thèse)", "https://theses.fr"], "inria": ["Inria", "https://www.inria.fr"], "ens_ens": ["Devenir enseignant", "https://www.devenirenseignant.gouv.fr"], "gei": ["Passerelle GEI-UNIV (L3/M1 → 15 grandes écoles d’ingénieurs)", "https://www.geiuniv.com"], "passerelle": ["Concours Passerelle (admission parallèle commerce)", "https://grande-ecole.passerelle-esc.com"], "ecricome": ["Ecricome Tremplin bac+3 (admission parallèle commerce)", "https://www.ecricome.org"], "ira": ["IRA — École d’actuariat du Mans", "https://ira.univ-lemans.fr/fr/index.html"], "cdi": ["Collège des ingénieurs — diplôme d’actuaire", "https://cdi.eu/mba/actuary-diploma.html"], "ia": ["Institut des Actuaires", "https://www.institutdesactuaires.com"]};
const SCHOOLS={"mpsi": ["llg", "h4", "stan", "hoche", "psup"], "ecg": ["hoche", "h4", "stan", "ipesup", "psup"], "lmaths": ["su", "ups", "upc", "dau"], "dlic": ["su", "ups", "upc", "p1"], "miashs": ["p1", "upc", "nan"], "but": ["iut", "onisep"], "ingepb": ["esilv", "insa"], "dlic3": ["su", "ups", "upc", "p1", "gei", "passerelle", "ecricome"], "l3maths": ["su", "ups", "upc", "dau", "gei", "passerelle", "ecricome"], "l3act": ["isfa", "isup", "euria", "duas", "dauact", "ira", "ceas"], "inge": ["x", "ensae", "mines", "tp", "cs", "ensta", "ponts", "tsp", "gei"], "ens": ["ensu", "enss", "ensl"], "commerce": ["hec", "essec", "escp", "edhec", "em", "passerelle", "ecricome"], "m1maths": ["su", "ups", "upc", "dau"], "m1act": ["isupm", "isfa", "euria", "duas", "dauact", "ira", "ensae", "essecact", "cdi", "ia"], "m1data": ["isupdata", "ups", "upc", "su", "dau"], "m2act": ["isupm", "isfa", "euria", "duas", "dauact", "ira", "ensae", "ia"], "mfin": ["elk", "m2mo", "masef", "mfd"], "mia": ["mva", "ms2a", "iasd", "ipds", "vcai"], "spe_inge": ["x", "ensae", "tp", "cs", "mines", "esilv"], "spe_co": ["hec", "essec", "escp", "edhec", "em"], "phd": ["theses", "inria"]};
const FINJ=['quant_res','quant_trader','quant_ana','quant_dev','quant_risk','struct','trader','sales','gerant'];
const OUT={
 'spe-maths':['mpsi','ecg','lmaths','dlic','miashs','but','ingepb'],
 expertes:['mpsi','ecg','lmaths','dlic','ingepb'],
 pc:['mpsi','ingepb','dlic'],
 ses:['ecg','miashs','dlic'],
 mpsi:['inge','ens','l3act','l3maths','commerce'],
 ecg:['commerce','ens','l3act'],
 lmaths:['l3maths','l3act','ens'],
 dlic:['dlic3','l3maths','l3act','ens'],
 dlic3:['inge','ens','commerce','m1maths','m1act','m1data'],
 miashs:['l3maths','l3act'],
 but:['inge','l3maths','m1data','data_analyst','ds','dataeng'],
 ingepb:['spe_inge','m1act','m2act','mfin','mia'],
 l3maths:['m1maths','m1act','m1data','inge','ens','commerce'],
 l3act:['m1act','m1maths','m1data'],
 inge:['spe_inge','m1act','m2act','mfin','mia'],
 ens:['mfin','mia','phd'],
 commerce:['spe_co','mfin','m1act'],
 m1maths:['mfin','mia','m2act'],
 m1act:['m2act','mfin'],
 m1data:['mia','mfin','m2act'],
 m2act:[...ACT,'quant_risk','ds','gerant','phd'],
 mfin:['act_fin',...FINJ,'ds','phd'],
 mia:['data_analyst','ds','dataeng','ai_eng','ml_eng','quant_res','quant_dev','quant_risk','struct','phd'],
 spe_inge:[...ACT,...FINJ,'data_analyst','ds','dataeng','ai_eng','ml_eng','phd'],
 spe_co:['trader','sales','gerant','data_analyst'],
 phd:Object.keys(JOBS)
};
const EDGES=[];Object.entries(OUT).forEach(([a,l])=>l.forEach(b=>EDGES.push([a,b])));
const IN={};EDGES.forEach(([a,b])=>(IN[b]=IN[b]||[]).push(a));
const N=Object.fromEntries(NODES.map(n=>[n.id,n]));
const famJobs=f=>Object.keys(JOBS).filter(k=>JOBS[k].fam===f);

/* ================= HERO ================= */
const phrases=['battre les marchés financiers et se faire un max de thunes.','prédire la prochaine pandémie.','détecter un cancer avant les médecins.','prédire la forme d’une protéine.','anticiper une tempête avant qu’elle frappe.','apprendre à une IA à battre un champion du monde.'];
(function typed(){const t=$('#typed');if(!t)return;let i=0,j=0,del=false;function tick(){const p=phrases[i];t.textContent=p.slice(0,j);if(!del&&j<p.length){j++;setTimeout(tick,55)}else if(!del){del=true;setTimeout(tick,1600)}else if(j>0){j--;setTimeout(tick,25)}else{del=false;i=(i+1)%phrases.length;setTimeout(tick,300)}}tick()})();

const cvc=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
(function heroCanvas(){
 const cv=$('#bg');if(!cv)return;const cx=cv.getContext('2d');const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let W,H,dpr,pts=[],mouse={x:-999,y:-999};
 function init(){dpr=Math.min(devicePixelRatio||1,2);W=cv.offsetWidth;H=cv.offsetHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
  const n=Math.round(Math.min(90,W*H/14000));pts=Array.from({length:n},(_,i)=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+.8}))}
 cv.parentElement.addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
 cv.parentElement.addEventListener('mouseleave',()=>{mouse.x=mouse.y=-999});
 let CL,CH,CD,fc=0;function frame(){if(fc++%30===0){CL=cvc('--cv-line');CH=cvc('--cv-hi');CD=cvc('--cv-dot')}cx.clearRect(0,0,W,H);
  for(const p of pts){if(!reduce){p.x+=p.vx;p.y+=p.vy;const dx=mouse.x-p.x,dy=mouse.y-p.y,d=Math.hypot(dx,dy);if(d<180){p.x+=dx*.004;p.y+=dy*.004}
   if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}}
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){cx.strokeStyle=`rgba(${CL},${(1-d/130)*.35})`;cx.lineWidth=1;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
  for(const p of pts){const dm=Math.hypot(mouse.x-p.x,mouse.y-p.y);if(dm<150){cx.strokeStyle=`rgba(${CH},${(1-dm/150)*.6})`;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(mouse.x,mouse.y);cx.stroke()}
   cx.fillStyle=`rgba(${CD},.6)`;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()}
  if(!reduce)requestAnimationFrame(frame)}
 init();frame();addEventListener('resize',()=>{init();if(reduce)frame()});
})();

/* ================= MAP ================= */
let locked=null;
function nodeEl(id){return $(`.node[data-id="${id}"]`)}
function renderMap(){
 const inner=$('#mapInner');if(!inner)return;
 const COLS=[{t:'Au lycée'},{t:'Bac+1 à +2'},{t:'Bac+3'},{t:'Bac+4'},{t:'Bac+5'},{t:'Au-delà'},{t:'Métiers'}];
 const mk=n=>{const b=el('button','node c'+n.c+(n.dom?' dom-'+n.dom:''),`<span class="dot"></span><span>${n.t}</span>${n.c===0?'':`<span class="eye" role="button" title="Voir la fiche" aria-label="Voir la fiche"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg></span>`}`);b.dataset.id=n.id;
   b.addEventListener('mouseenter',()=>{if(mode==='explore'&&!locked)highlight([n.id])});b.addEventListener('mouseleave',()=>{if(mode==='explore'&&!locked)highlight(null)});b.addEventListener('click',e=>{if(e.target.closest('.eye')){openDetail(n.id);return}select(n.id)});return b};
 const ORDER={1:['mpsi','ecg','dlic','lmaths','miashs','but','ingepb'],2:['inge','ens','commerce','dlic3','l3maths','l3act'],3:['m1maths','m1data','m1act'],4:['mfin','mia','spe_inge','spe_co','m2act']};
 COLS.forEach((c,i)=>{const col=el('div','map-col'+(i===6?' jobs-col':''),`<div class="col-head"><span class="mono">0${i+1}</span><b>${c.t}</b></div>`);
  if(i<6){NODES.filter(n=>n.c===i).sort((a,b)=>((ORDER[i]||[]).indexOf(a.id)+99)%99-((ORDER[i]||[]).indexOf(b.id)+99)%99).forEach(n=>col.appendChild(mk(n)));if(i===0)col.appendChild(el('p','col-note','L’essentiel : un parcours au lycée avec une forte composante mathématique et scientifique. Le choix exact des autres spécialités compte moins.'))}
  else Object.entries(FAM).forEach(([f,F])=>{const h=el('button','fam-head',`<i></i><span>${F.l}</span><b>${famJobs(f).length}</b><span class="chev">›</span>`);h.dataset.f=f;h.style.setProperty('--fc',F.c);h.title='Afficher / masquer les métiers';h.onclick=()=>toggleFam(f);col.appendChild(h);famJobs(f).forEach(id=>col.appendChild(mk(N[id])))});
  inner.appendChild(col)});
}
let folded=new Set(Object.keys(FAM));
function applyFold(){
 $$('.jobs-col .node').forEach(n=>n.classList.toggle('folded',folded.has(JOBS[n.dataset.id].fam)));
 $$('.fam-head').forEach(h=>h.classList.toggle('open',!folded.has(h.dataset.f)));
 drawEdges();
}
function toggleFam(f){folded.has(f)?folded.delete(f):folded.add(f);applyFold()}
const tgtEl=id=>{const e=nodeEl(id);return e.classList.contains('folded')?$(`.fam-head[data-f="${JOBS[id].fam}"]`):e};
function drawEdges(){
 const svg=$('#mapSvg'),inner=$('#mapInner');if(!svg||!inner)return;const box=inner.getBoundingClientRect();svg.setAttribute('width',box.width);svg.setAttribute('height',box.height);
 svg.innerHTML='';if(getComputedStyle(svg).display==='none'){refresh();return}const NS='http://www.w3.org/2000/svg';
 const vis=EDGES.filter(([a,b])=>!nodeEl(a).classList.contains('gone')&&!nodeEl(b).classList.contains('gone'));
 const outIdx={},inIdx={},outTot={},inTot={};
 vis.forEach(([a,b])=>{outTot[a]=(outTot[a]||0)+1;inTot[b]=(inTot[b]||0)+1});
 const spread=(idx,tot,h)=>tot<2?0:Math.max(-h/2+5,Math.min(h/2-5,(idx-(tot-1)/2)*Math.min(7,(h-10)/Math.max(1,tot-1))));
 vis.forEach(([a,b])=>{const ra=nodeEl(a).getBoundingClientRect(),rb=tgtEl(b).getBoundingClientRect();
  const oi=outIdx[a]=(outIdx[a]||0),ii=inIdx[b]=(inIdx[b]||0);outIdx[a]++;inIdx[b]++;
  const x1=ra.right-box.left,y1=ra.top+ra.height/2-box.top+spread(oi,outTot[a],ra.height),x2=rb.left-box.left,y2=rb.top+rb.height/2-box.top+spread(ii,inTot[b],rb.height),dx=Math.max(42,(x2-x1)*.45);
  const same=Math.abs(ra.left-rb.left)<4,xr=rb.right-box.left;const p=document.createElementNS(NS,'path');p.setAttribute('d',same?`M${x1},${y1} C${x1+34},${y1} ${xr+34},${y2} ${xr},${y2}`:`M${x1},${y1} C${x1+dx},${y1} ${x2-dx},${y2} ${x2},${y2}`);p.setAttribute('class','edge');p.dataset.a=a;p.dataset.b=b;p.style.setProperty('--ec',ncol(b));svg.appendChild(p)});
 refresh();
}
const cur=()=>!locked?null:locked.startsWith('fam:')?famJobs(locked.slice(4)):[locked];
function bfs(starts,adj){const seen=new Set(starts),q=[...starts];while(q.length){const x=q.shift();(adj[x]||[]).forEach(y=>{if(!seen.has(y)){seen.add(y);q.push(y)}})}return seen}
function highlight(ids){
 const inner=$('#mapInner');if(!inner)return;inner.classList.toggle('has-focus',!!ids);
 $$('.node').forEach(n=>n.classList.remove('on','sel'));$$('.edge').forEach(e=>e.classList.remove('on'));$$('.fam-head').forEach(h=>h.classList.remove('on'));
 if(!ids)return;const up=bfs(ids,IN),down=bfs(ids,OUT);
 $$('.node').forEach(n=>{if(up.has(n.dataset.id)||down.has(n.dataset.id))n.classList.add('on')});ids.forEach(id=>nodeEl(id).classList.add('sel'));
 $$('.fam-head').forEach(h=>{if(famJobs(h.dataset.f).some(j=>up.has(j)||down.has(j)))h.classList.add('on')});
 $$('.edge').forEach(e=>{const a=e.dataset.a,b=e.dataset.b;if((up.has(a)&&up.has(b))||(down.has(a)&&down.has(b)))e.classList.add('on')});
}
function syncChips(){
 const f=locked?(locked.startsWith('fam:')?locked.slice(4):(JOBS[locked]&&JOBS[locked].fam)):null;
 const sub=$('#subChips');if(!sub)return;
 if(!f){sub.innerHTML='';sub.classList.remove('show');return}
 sub.innerHTML=famJobs(f).map(id=>`<button class="chip${locked===id?' on':''}" data-id="${id}">${JOBS[id].t}</button>`).join('');sub.classList.add('show');
 sub.querySelectorAll('.chip').forEach(c=>c.onclick=()=>select(c.dataset.id,true));
}
const detailOpen=()=>{const l=$('.map-layout');return !!(l&&l.classList.contains('has-detail'))&&getComputedStyle($('#panel')).display!=='none'};
function select(id,force,show){
 if(locked===id&&!force){locked=filter?'fam:'+filter:null;highlight(cur());if(detailOpen())showPanel(null);syncChips();return}
 if(filter&&nodeEl(id).classList.contains('gone')){filter=null;applyFilter()}
 if(N[id].job&&folded.has(JOBS[id].fam)){folded.delete(JOBS[id].fam);applyFold()}
 locked=id;highlight(cur());if(show||detailOpen())showPanel(id);syncChips();
}
function openDetail(id){if(N[id].job){select(id,true);openJob(id);return}select(id,true,true);focusPanel()}
let filter=null;
function applyFilter(){
 const keep=filter?bfs(famJobs(filter),IN):null;
 if(filter)folded.delete(filter);
 $$('.jobs-col .node').forEach(n=>n.classList.toggle('folded',folded.has(JOBS[n.dataset.id].fam)));$$('.fam-head').forEach(h=>h.classList.toggle('open',!folded.has(h.dataset.f)));
 $$('.node').forEach(n=>n.classList.toggle('gone',!!keep&&!keep.has(n.dataset.id)));
 $$('.fam-head').forEach(h=>h.classList.toggle('gone',!!filter&&h.dataset.f!==filter));
 $$('#famChips .chip').forEach(c=>c.classList.toggle('on',filter?c.dataset.f===filter:c.dataset.f==='all'));
 drawEdges();
}
function selectFam(f){
 if(f==='all'||filter===f&&locked==='fam:'+f){resetMap();return}
 filter=f;locked='fam:'+f;applyFilter();highlight(cur());showPanel(locked);syncChips();
}
function chipList(ids){return ids&&ids.length?`<div class="chips">${ids.map(i=>`<button class="chip" data-sel="${i}">${N[i].t}</button>`).join('')}</div>`:'<span class="empty">C’est le point de départ !</span>'}
const ORIENT={
 mpsi:['Maths','maths et physique à fond, informatique'],ecg:['Maths + éco','maths approfondies, économie, géopolitique'],
 lmaths:['Maths','analyse, algèbre, probabilités'],dlic:['Maths + autre discipline','maths et la seconde discipline (info, éco, physique…)'],
 miashs:['Maths + info + sciences humaines','maths, informatique, économie ou psychologie'],but:['Info + stats','statistique, informatique, bases de données'],
 ingepb:['Maths + info','maths, informatique, sciences de l’ingénieur'],dlic3:['Maths + autre discipline','maths avancées et la seconde discipline'],
 l3maths:['Maths','probabilités, statistique, analyse numérique, optimisation'],l3act:['Maths + finance','probabilités, statistique, économie, finance'],
 inge:['Maths + info','selon la majeure : maths appliquées, informatique, data'],ens:['Maths','maths très théoriques, probabilités, informatique'],
 commerce:['Finance + management','finance, économie, management, maths'],m1maths:['Maths','probabilités, statistique, optimisation, analyse numérique'],
 m1act:['Maths + finance','probabilités, statistique, finance, droit de l’assurance'],m1data:['Maths + info','statistique, machine learning, Python, bases de données'],
 m2act:['Maths + finance','mathématiques de l’assurance, finance, réglementation'],mfin:['Maths + finance','calcul stochastique, probabilités, statistiques, EDP, finance de marché'],
 mia:['Maths + info','Python pour la data science, statistique paramétrique et non paramétrique, optimisation, apprentissage statistique, optimisation'],
 spe_inge:['Selon le métier visé','finance : maths et finance · data/IA : informatique et machine learning · actuariat : probabilités et finance'],
 spe_co:['Finance','finance de marché, gestion d’actifs, économie'],phd:['Maths + recherche','le sujet de thèse, probabilités, statistique ou informatique selon le labo'],
 act_nonvie:['Maths + finance','probabilités, statistique, modélisation des risques'],act_vie:['Maths + finance','probabilités, mathématiques financières, démographie'],
 act_sante:['Maths + data','statistique, données de santé, tarification'],act_reass:['Maths + finance','probabilités, risques extrêmes, finance'],
 act_conseil:['Maths + finance','probabilités, statistique, réglementation'],act_fin:['Maths + finance','mathématiques financières, scénarios économiques'],
 quant_res:['Très maths','probabilités, statistique, machine learning, Python/C++ ; moins de connaissance des marchés que les autres métiers de la salle'],quant_trader:['Maths + info + finance','probabilités, algorithmique, finance de marché'],
 quant_ana:['Très maths','calcul stochastique, EDP, pricing de produits dérivés, C++ et Python'],quant_dev:['Info + finance','beaucoup de code : C++, Python, algorithmique, finance et pricing de produits dérivés'],
 quant_risk:['Très maths','probabilités, statistique, mesures de risque, séries temporelles, théorie des valeurs extrêmes'],struct:['Finance + maths','produits dérivés, options, calcul stochastique'],
 trader:['Marchés avant tout','connaissance des marchés financiers, produits dérivés, probabilités'],sales:['Finance','finance de marché, produits financiers, relation client'],
 gerant:['Marchés + analyse','connaissance des marchés, analyse financière, économie, statistiques'],data_analyst:['Info + stats','SQL, Python, statistique descriptive, visualisation'],
 ds:['Maths + info','statistique, machine learning, Python'],dataeng:['Info','Python/SQL, modélisation et pipelines de données, systèmes distribués, cloud, qualité des données'],
 ai_eng:['Info + IA','informatique, fonctionnement des LLM, API, déploiement et pipelines CI/CD'],ml_eng:['Info + maths','machine learning, informatique, optimisation, pipelines CI/CD, systèmes à grande échelle'],
 ai_res:['Maths + info','optimisation, probabilités, deep learning, recherche']
};
const NEXT_ADVICE={
 "spe-maths>mpsi":["Parcoursup, sur dossier","Depuis les maths au lycée : Matières : maths et physique, notes excellentes et régulières en terminale · Niveau : très sélectif dans les grands lycées, dossier de terminale décisif · Origine : le lycée et le niveau de la classe comptent dans la lecture des notes"],
 "spe-maths>ecg":["Parcoursup, sur dossier","Depuis les maths au lycée : Matières : maths, français, histoire-géo, langues et économie, dossier équilibré · Niveau : sélectif, surtout dans les prépas parisiennes · Origine : le lycée d’origine compte, les notes sont relues en contexte"],
 "spe-maths>lmaths":["Parcoursup, sur dossier","Depuis les maths au lycée : Matières : maths en priorité, physique et informatique en appui · Niveau : peu sélectif hors doubles licences, mais bases solides indispensables pour tenir · Origine : l’université visée compte moins que le niveau réel en maths"],
 "spe-maths>dlic":["Parcoursup, sur dossier","Depuis les maths au lycée : Matières : maths et la seconde discipline (info, physique ou éco), excellentes notes dans les deux · Niveau : sélectif, petites promotions · Origine : le lycée et la régularité du dossier comptent"],
 "spe-maths>miashs":["Parcoursup, sur dossier","Depuis les maths au lycée : Matières : maths, informatique et sciences humaines (éco, psycho…) · Niveau : modérément sélectif selon l’université · Origine : profil mixte apprécié, pas besoin d’un lycée prestigieux"],
 "spe-maths>but":["Parcoursup, sur dossier","Depuis les maths au lycée : Matières : maths, informatique et goût des projets concrets · Niveau : sélectif, places limitées en IUT · Origine : le dossier et la motivation comptent plus que le lycée"],
 "spe-maths>ingepb":["Parcoursup, dossier (+ entretien/tests selon l’école)","Depuis les maths au lycée : Matières : maths et physique, bon dossier scientifique · Niveau : variable, très sélectif à l’INSA, plus accessible ailleurs · Origine : le niveau du lycée est pris en compte dans la lecture des notes"],
 "expertes>mpsi":["Parcoursup, sur dossier","Depuis maths expertes : Matières : maths et physique, notes excellentes et régulières en terminale · Niveau : très sélectif dans les grands lycées, dossier de terminale décisif · Origine : le lycée et le niveau de la classe comptent dans la lecture des notes"],
 "expertes>ecg":["Parcoursup, sur dossier","Depuis maths expertes : Matières : maths, français, histoire-géo, langues et économie, dossier équilibré · Niveau : sélectif, surtout dans les prépas parisiennes · Origine : le lycée d’origine compte, les notes sont relues en contexte"],
 "expertes>lmaths":["Parcoursup, sur dossier","Depuis maths expertes : Matières : maths en priorité, physique et informatique en appui · Niveau : peu sélectif hors doubles licences, mais bases solides indispensables pour tenir · Origine : l’université visée compte moins que le niveau réel en maths"],
 "expertes>dlic":["Parcoursup, sur dossier","Depuis maths expertes : Matières : maths et la seconde discipline (info, physique ou éco), excellentes notes dans les deux · Niveau : sélectif, petites promotions · Origine : le lycée et la régularité du dossier comptent"],
 "expertes>ingepb":["Parcoursup, dossier (+ entretien/tests selon l’école)","Depuis maths expertes : Matières : maths et physique, bon dossier scientifique · Niveau : variable, très sélectif à l’INSA, plus accessible ailleurs · Origine : le niveau du lycée est pris en compte dans la lecture des notes"],
 "pc>mpsi":["Parcoursup, sur dossier","Depuis physique-chimie : Matières : maths et physique, notes excellentes et régulières en terminale · Niveau : très sélectif dans les grands lycées, dossier de terminale décisif · Origine : le lycée et le niveau de la classe comptent dans la lecture des notes"],
 "pc>ingepb":["Parcoursup, dossier (+ entretien/tests selon l’école)","Depuis physique-chimie : Matières : maths et physique, bon dossier scientifique · Niveau : variable, très sélectif à l’INSA, plus accessible ailleurs · Origine : le niveau du lycée est pris en compte dans la lecture des notes"],
 "pc>dlic":["Parcoursup, sur dossier","Depuis physique-chimie : Matières : maths et la seconde discipline (info, physique ou éco), excellentes notes dans les deux · Niveau : sélectif, petites promotions · Origine : le lycée et la régularité du dossier comptent"],
 "ses>ecg":["Parcoursup, sur dossier","Depuis SES : Matières : maths, français, histoire-géo, langues et économie, dossier équilibré · Niveau : sélectif, surtout dans les prépas parisiennes · Origine : le lycée d’origine compte, les notes sont relues en contexte"],
 "ses>miashs":["Parcoursup, sur dossier","Depuis SES : Matières : maths, informatique et sciences humaines (éco, psycho…) · Niveau : modérément sélectif selon l’université · Origine : profil mixte apprécié, pas besoin d’un lycée prestigieux"],
 "ses>dlic":["Parcoursup, sur dossier","Depuis SES : Matières : maths et la seconde discipline (info, physique ou éco), excellentes notes dans les deux · Niveau : sélectif, petites promotions · Origine : le lycée et la régularité du dossier comptent"],
 "mpsi>inge":["Concours après prépa ; GEI-UNIV après L3/M1","Depuis la prépa scientifique : Matières : maths et physique à fond pour les concours ; en GEI-UNIV, dossier extrêmement important, écrits français/anglais et QCM maths-physique + spécialités, puis oraux par école · Niveau : très sélectif, peu de places en voie universitaire · Origine : la prépa ou l’université d’origine compte beaucoup, avec lettres de recommandation en GEI-UNIV"],
 "mpsi>ens":["Concours X-ENS après prépa ; concours étudiants sur dossier + oral après L2/L3","Depuis la prépa scientifique : Matières : maths au très haut niveau, physique ou informatique selon la voie · Niveau : extrêmement sélectif · Origine : la prépa ou la licence d’origine compte, dossier excellent exigé en voie étudiante"],
 "mpsi>l3act":["Concours BECEAS (écrits de maths, option maths ou probas, français, anglais) + entretien par école, ou sur dossier selon l’école","Depuis la prépa scientifique : Matières : probabilités et statistique avant tout, analyse solide · Niveau : sélectif, environ 1 candidat sur 4 admis dans au moins une école · Origine : prépa scientifique ou ECG (option B, refusée à l’ISUP) ou L2 maths ; le parcours d’origine compte"],
 "mpsi>l3maths":["Équivalence après prépa ; poursuite de licence sur dossier","Depuis la prépa scientifique : Matières : probabilités, statistique, analyse et algèbre linéaire · Niveau : peu sélectif en poursuite interne, plus exigeant pour changer d’université · Origine : la licence d’origine compte surtout pour les universités demandées"],
 "mpsi>commerce":["Concours BCE/Ecricome après prépa ; admission sur titre après bac+3","Depuis la prépa scientifique : Matières : maths, économie, géopolitique et langues en prépa ; en admission sur titre, test de management (TAGE MAGE/GMAT/GRE), test d’anglais, dossier et entretien · Niveau : très sélectif, dossier extrêmement important en admission sur titre · Origine : l’école ou l’université d’origine compte dans l’évaluation du dossier À noter : possible après une prépa scientifique, épreuves spécifiques à préparer."],
 "ecg>commerce":["Concours BCE/Ecricome après prépa ; admission sur titre après bac+3","Depuis la prépa ECG : Matières : maths, économie, géopolitique et langues en prépa ; en admission sur titre, test de management (TAGE MAGE/GMAT/GRE), test d’anglais, dossier et entretien · Niveau : très sélectif, dossier extrêmement important en admission sur titre · Origine : l’école ou l’université d’origine compte dans l’évaluation du dossier"],
 "ecg>ens":["Concours X-ENS après prépa ; concours étudiants sur dossier + oral après L2/L3","Depuis la prépa ECG : Matières : maths au très haut niveau, physique ou informatique selon la voie · Niveau : extrêmement sélectif · Origine : la prépa ou la licence d’origine compte, dossier excellent exigé en voie étudiante"],
 "ecg>l3act":["Concours BECEAS (écrits de maths, option maths ou probas, français, anglais) + entretien par école, ou sur dossier selon l’école","Depuis la prépa ECG : Matières : probabilités et statistique avant tout, analyse solide · Niveau : sélectif, environ 1 candidat sur 4 admis dans au moins une école · Origine : prépa scientifique ou ECG (option B, refusée à l’ISUP) ou L2 maths ; le parcours d’origine compte À noter : option B du BECEAS, acceptée partout sauf à l’ISUP."],
 "lmaths>l3maths":["Équivalence après prépa ; poursuite de licence sur dossier","Depuis la licence de maths : Matières : probabilités, statistique, analyse et algèbre linéaire · Niveau : peu sélectif en poursuite interne, plus exigeant pour changer d’université · Origine : la licence d’origine compte surtout pour les universités demandées"],
 "lmaths>l3act":["Concours BECEAS (écrits de maths, option maths ou probas, français, anglais) + entretien par école, ou sur dossier selon l’école","Depuis la licence de maths : Matières : probabilités et statistique avant tout, analyse solide · Niveau : sélectif, environ 1 candidat sur 4 admis dans au moins une école · Origine : prépa scientifique ou ECG (option B, refusée à l’ISUP) ou L2 maths ; le parcours d’origine compte"],
 "lmaths>ens":["Concours X-ENS après prépa ; concours étudiants sur dossier + oral après L2/L3","Depuis la licence de maths : Matières : maths au très haut niveau, physique ou informatique selon la voie · Niveau : extrêmement sélectif · Origine : la prépa ou la licence d’origine compte, dossier excellent exigé en voie étudiante"],
 "dlic>dlic3":["Poursuite de la double licence, validation des deux disciplines","Depuis la double licence : Matières : maths et la seconde discipline, tenir les deux jusqu’au bout · Niveau : la sélection a eu lieu à l’entrée, l’enjeu est de ne pas décrocher · Origine : double profil très valorisé ensuite"],
 "dlic>l3maths":["Équivalence après prépa ; poursuite de licence sur dossier","Depuis la double licence : Matières : probabilités, statistique, analyse et algèbre linéaire · Niveau : peu sélectif en poursuite interne, plus exigeant pour changer d’université · Origine : la licence d’origine compte surtout pour les universités demandées"],
 "dlic>l3act":["Concours BECEAS (écrits de maths, option maths ou probas, français, anglais) + entretien par école, ou sur dossier selon l’école","Depuis la double licence : Matières : probabilités et statistique avant tout, analyse solide · Niveau : sélectif, environ 1 candidat sur 4 admis dans au moins une école · Origine : prépa scientifique ou ECG (option B, refusée à l’ISUP) ou L2 maths ; le parcours d’origine compte"],
 "dlic>ens":["Concours X-ENS après prépa ; concours étudiants sur dossier + oral après L2/L3","Depuis la double licence : Matières : maths au très haut niveau, physique ou informatique selon la voie · Niveau : extrêmement sélectif · Origine : la prépa ou la licence d’origine compte, dossier excellent exigé en voie étudiante"],
 "dlic3>inge":["Concours après prépa ; GEI-UNIV après L3/M1","Depuis la L3 double licence : Matières : maths et physique à fond pour les concours ; en GEI-UNIV, dossier extrêmement important, écrits français/anglais et QCM maths-physique + spécialités, puis oraux par école · Niveau : très sélectif, peu de places en voie universitaire · Origine : la prépa ou l’université d’origine compte beaucoup, avec lettres de recommandation en GEI-UNIV À noter : dossier extrêmement important en GEI-UNIV, lettres de recommandation décisives."],
 "dlic3>ens":["Concours X-ENS après prépa ; concours étudiants sur dossier + oral après L2/L3","Depuis la L3 double licence : Matières : maths au très haut niveau, physique ou informatique selon la voie · Niveau : extrêmement sélectif · Origine : la prépa ou la licence d’origine compte, dossier excellent exigé en voie étudiante"],
 "dlic3>commerce":["Concours BCE/Ecricome après prépa ; admission sur titre après bac+3","Depuis la L3 double licence : Matières : maths, économie, géopolitique et langues en prépa ; en admission sur titre, test de management (TAGE MAGE/GMAT/GRE), test d’anglais, dossier et entretien · Niveau : très sélectif, dossier extrêmement important en admission sur titre · Origine : l’école ou l’université d’origine compte dans l’évaluation du dossier À noter : dossier extrêmement important, test de management et anglais en plus."],
 "dlic3>m1maths":["Sur dossier via Mon Master","Depuis la L3 double licence : Matières : probabilités, statistique, optimisation et analyse numérique, très bons résultats attendus notamment en probabilités · Niveau : sélectif dans les universités parisiennes · Origine : la licence d’origine compte, une L3 maths appliquées ou double licence est le profil type"],
 "dlic3>m1act":["Sur dossier via Mon Master (selon les écoles)","Depuis la L3 double licence : Matières : probabilités et statistique en priorité, analyse et un peu de finance, très bons résultats attendus notamment en probabilités · Niveau : sélectif, petites promotions · Origine : l’école ou la licence d’origine compte, L3 maths/double licence maths-éco et écoles d’actuariat sont les profils types À noter : la double licence maths-éco est un profil très apprécié."],
 "dlic3>m1data":["Sur dossier via Mon Master","Depuis la L3 double licence : Matières : probabilités, statistique (estimation, tests, régression), algèbre linéaire, programmation Python et bases de données SQL, très bons résultats attendus notamment en probabilités et statistique · Niveau : sélectif · Origine : la licence d’origine compte, L3 maths appliquées, MIASHS ou double licence maths-info sont les profils types"],
 "miashs>l3maths":["Équivalence après prépa ; poursuite de licence sur dossier","Depuis MIASHS : Matières : probabilités, statistique, analyse et algèbre linéaire · Niveau : peu sélectif en poursuite interne, plus exigeant pour changer d’université · Origine : la licence d’origine compte surtout pour les universités demandées"],
 "miashs>l3act":["Concours BECEAS (écrits de maths, option maths ou probas, français, anglais) + entretien par école, ou sur dossier selon l’école","Depuis MIASHS : Matières : probabilités et statistique avant tout, analyse solide · Niveau : sélectif, environ 1 candidat sur 4 admis dans au moins une école · Origine : prépa scientifique ou ECG (option B, refusée à l’ISUP) ou L2 maths ; le parcours d’origine compte À noter : renforcer les probabilités, l’économie de MIASHS aide."],
 "but>inge":["Concours après prépa ; GEI-UNIV après L3/M1","Depuis le BUT Science des données : Matières : maths et physique à fond pour les concours ; en GEI-UNIV, dossier extrêmement important, écrits français/anglais et QCM maths-physique + spécialités, puis oraux par école · Niveau : très sélectif, peu de places en voie universitaire · Origine : la prépa ou l’université d’origine compte beaucoup, avec lettres de recommandation en GEI-UNIV À noter : dossier de BUT et projet clair, admission sur dossier/entretien selon l’école."],
 "but>l3maths":["Équivalence après prépa ; poursuite de licence sur dossier","Depuis le BUT Science des données : Matières : probabilités, statistique, analyse et algèbre linéaire · Niveau : peu sélectif en poursuite interne, plus exigeant pour changer d’université · Origine : la licence d’origine compte surtout pour les universités demandées"],
 "but>m1data":["Sur dossier via Mon Master","Depuis le BUT Science des données : Matières : probabilités, statistique (estimation, tests, régression), algèbre linéaire, programmation Python et bases de données SQL, très bons résultats attendus notamment en probabilités et statistique · Niveau : sélectif · Origine : la licence d’origine compte, L3 maths appliquées, MIASHS ou double licence maths-info sont les profils types À noter : profil concret apprécié, mais niveau en probabilités à prouver."],
 "but>data_analyst":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le BUT Science des données : Cours à prendre : SQL, Python, statistique descriptive, visualisation (Power BI, Tableau), compréhension métier · Niveau : accessible dès bac+3, projets et stages concrets décisifs"],
 "but>ds":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le BUT Science des données : Cours à prendre : statistique, machine learning, Python, SQL, expérimentation A/B et communication des résultats · Niveau : sélectif, projets et stages data valorisés"],
 "but>dataeng":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le BUT Science des données : Cours à prendre : programmation Python/Scala, SQL avancé, modélisation de données, pipelines ETL/ELT, systèmes distribués (Spark, Kafka), cloud, qualité et gouvernance des données, algorithmique · Niveau : sélectif, tests de code et de SQL, projets d’ingénierie valorisés"],
 "ingepb>spe_inge":["Choix de majeure en dernière année d’école d’ingénieur","Depuis l’école d’ingé post-bac : Matières : selon le métier visé, maths appliquées, data/IA, finance de marché ou actuariat · Niveau : les majeures les plus demandées sont sélectives en interne · Origine : ton école détermine les majeures accessibles (actuariat surtout à l’ENSAE)"],
 "ingepb>m1act":["Sur dossier via Mon Master (selon les écoles)","Depuis l’école d’ingé post-bac : M1 actuariat uniquement dans le cas de l’ESILV, de l’INSA et de l’ENSAE · Matières : probabilités et statistique en priorité, analyse et un peu de finance, très bons résultats attendus notamment en probabilités · Niveau : sélectif, petites promotions · Origine : l’école ou la licence d’origine compte, L3 maths/double licence maths-éco et écoles d’actuariat sont les profils types À noter : doubles diplômes possibles dès la 4e année à l’ESILV (ISUP, EURIA, Dauphine, DUAS)."],
 "ingepb>m2act":["Sur dossier, très sélectif","Depuis l’école d’ingé post-bac : Matières : probabilités, statistique, finance et actuariat si possible · Niveau : très sélectif, très bons résultats attendus · Origine : l’école ou le M1 d’origine compte beaucoup À noter : Il existe aussi des M2 spécialisés orientés actuariat et finance, notamment le SFA (Statistics, Finance and Actuarial Science) à l’Institut Polytechnique de Paris et le mastère spécialisé Actuariat de l’ENSAE, accessibles après un M1 mathématiques, un M1 data science ou une école d’ingénieur selon les formations."],
 "ingepb>mfin":["Sur dossier (double diplôme fréquent)","Depuis l’école d’ingé post-bac : Matières : probabilités avancées, calcul stochastique, EDP, statistique et programmation Python/C++ · Niveau : très sélectif (El Karoui, M2MO, MASEF, MFD) · Origine : l’école ou le M1 d’origine compte beaucoup, grandes écoles et ENS très représentées"],
 "ingepb>mia":["Sur dossier (double diplôme fréquent)","Depuis l’école d’ingé post-bac : Matières : statistique, optimisation, apprentissage statistique, algèbre linéaire et Python · Niveau : très sélectif pour les masters recherche (MVA, MS2A, IASD, IP Paris), plus accessible en data science appliquée · Origine : l’école ou le M1 d’origine compte beaucoup"],
 "l3maths>m1maths":["Sur dossier via Mon Master","Depuis la L3 maths : Matières : probabilités, statistique, optimisation et analyse numérique, très bons résultats attendus notamment en probabilités · Niveau : sélectif dans les universités parisiennes · Origine : la licence d’origine compte, une L3 maths appliquées ou double licence est le profil type"],
 "l3maths>m1act":["Sur dossier via Mon Master (selon les écoles)","Depuis la L3 maths : Matières : probabilités et statistique en priorité, analyse et un peu de finance, très bons résultats attendus notamment en probabilités · Niveau : sélectif, petites promotions · Origine : l’école ou la licence d’origine compte, L3 maths/double licence maths-éco et écoles d’actuariat sont les profils types À noter : admission sur dossier selon les écoles, insister sur les probabilités et la statistique."],
 "l3maths>m1data":["Sur dossier via Mon Master","Depuis la L3 maths : Matières : probabilités, statistique (estimation, tests, régression), algèbre linéaire, programmation Python et bases de données SQL, très bons résultats attendus notamment en probabilités et statistique · Niveau : sélectif · Origine : la licence d’origine compte, L3 maths appliquées, MIASHS ou double licence maths-info sont les profils types"],
 "l3maths>inge":["Concours après prépa ; GEI-UNIV après L3/M1","Depuis la L3 maths : Matières : maths et physique à fond pour les concours ; en GEI-UNIV, dossier extrêmement important, écrits français/anglais et QCM maths-physique + spécialités, puis oraux par école · Niveau : très sélectif, peu de places en voie universitaire · Origine : la prépa ou l’université d’origine compte beaucoup, avec lettres de recommandation en GEI-UNIV À noter : dossier extrêmement important en GEI-UNIV, lettres de recommandation décisives."],
 "l3maths>ens":["Concours X-ENS après prépa ; concours étudiants sur dossier + oral après L2/L3","Depuis la L3 maths : Matières : maths au très haut niveau, physique ou informatique selon la voie · Niveau : extrêmement sélectif · Origine : la prépa ou la licence d’origine compte, dossier excellent exigé en voie étudiante"],
 "l3maths>commerce":["Concours BCE/Ecricome après prépa ; admission sur titre après bac+3","Depuis la L3 maths : Matières : maths, économie, géopolitique et langues en prépa ; en admission sur titre, test de management (TAGE MAGE/GMAT/GRE), test d’anglais, dossier et entretien · Niveau : très sélectif, dossier extrêmement important en admission sur titre · Origine : l’école ou l’université d’origine compte dans l’évaluation du dossier À noter : dossier extrêmement important, test de management et anglais en plus."],
 "l3act>m1act":["Sur dossier via Mon Master (selon les écoles)","Depuis la L3 actuariat : Matières : probabilités et statistique en priorité, analyse et un peu de finance, très bons résultats attendus notamment en probabilités · Niveau : sélectif, petites promotions · Origine : l’école ou la licence d’origine compte, L3 maths/double licence maths-éco et écoles d’actuariat sont les profils types À noter : poursuite dans la même école, sélection déjà faite en L3."],
 "l3act>m1maths":["Sur dossier via Mon Master","Depuis la L3 actuariat : Matières : probabilités, statistique, optimisation et analyse numérique, très bons résultats attendus notamment en probabilités · Niveau : sélectif dans les universités parisiennes · Origine : la licence d’origine compte, une L3 maths appliquées ou double licence est le profil type"],
 "l3act>m1data":["Sur dossier via Mon Master","Depuis la L3 actuariat : Matières : probabilités, statistique (estimation, tests, régression), algèbre linéaire, programmation Python et bases de données SQL, très bons résultats attendus notamment en probabilités et statistique · Niveau : sélectif · Origine : la licence d’origine compte, L3 maths appliquées, MIASHS ou double licence maths-info sont les profils types"],
 "inge>spe_inge":["Choix de majeure en dernière année d’école d’ingénieur","Depuis la grande école d’ingénieurs : Matières : selon le métier visé, maths appliquées, data/IA, finance de marché ou actuariat · Niveau : les majeures les plus demandées sont sélectives en interne · Origine : ton école détermine les majeures accessibles (actuariat surtout à l’ENSAE)"],
 "inge>m1act":["Sur dossier via Mon Master (selon les écoles)","Depuis la grande école d’ingénieurs : M1 actuariat uniquement dans le cas de l’ESILV, de l’INSA et de l’ENSAE · Matières : probabilités et statistique en priorité, analyse et un peu de finance, très bons résultats attendus notamment en probabilités · Niveau : sélectif, petites promotions · Origine : l’école ou la licence d’origine compte, L3 maths/double licence maths-éco et écoles d’actuariat sont les profils types À noter : voie actuariat à l’ENSAE ou mastère spécialisé en actuariat ensuite."],
 "inge>m2act":["Sur dossier, très sélectif","Depuis la grande école d’ingénieurs : Matières : probabilités, statistique, finance et actuariat si possible · Niveau : très sélectif, très bons résultats attendus · Origine : l’école ou le M1 d’origine compte beaucoup À noter : Il existe aussi des M2 spécialisés orientés actuariat et finance, notamment le SFA (Statistics, Finance and Actuarial Science) à l’Institut Polytechnique de Paris et le mastère spécialisé Actuariat de l’ENSAE, accessibles après un M1 mathématiques, un M1 data science ou une école d’ingénieur selon les formations."],
 "inge>mfin":["Sur dossier (double diplôme fréquent)","Depuis la grande école d’ingénieurs : Matières : probabilités avancées, calcul stochastique, EDP, statistique et programmation Python/C++ · Niveau : très sélectif (El Karoui, M2MO, MASEF, MFD) · Origine : l’école ou le M1 d’origine compte beaucoup, grandes écoles et ENS très représentées"],
 "inge>mia":["Sur dossier (double diplôme fréquent)","Depuis la grande école d’ingénieurs : Matières : statistique, optimisation, apprentissage statistique, algèbre linéaire et Python · Niveau : très sélectif pour les masters recherche (MVA, MS2A, IASD, IP Paris), plus accessible en data science appliquée · Origine : l’école ou le M1 d’origine compte beaucoup"],
 "ens>mfin":["Sur dossier (double diplôme fréquent)","Depuis l’ENS : Matières : probabilités avancées, calcul stochastique, EDP, statistique et programmation Python/C++ · Niveau : très sélectif (El Karoui, M2MO, MASEF, MFD) · Origine : l’école ou le M1 d’origine compte beaucoup, grandes écoles et ENS très représentées À noter : entrée directe en M2, sans passer par un M1."],
 "ens>mia":["Sur dossier (double diplôme fréquent)","Depuis l’ENS : Matières : statistique, optimisation, apprentissage statistique, algèbre linéaire et Python · Niveau : très sélectif pour les masters recherche (MVA, MS2A, IASD, IP Paris), plus accessible en data science appliquée · Origine : l’école ou le M1 d’origine compte beaucoup À noter : entrée directe en M2, sans passer par un M1."],
 "ens>phd":["Sur dossier : directeur de thèse + financement (contrat doctoral, CIFRE…)","Depuis l’ENS : Matières : le domaine de la thèse (probabilités, statistique, optimisation, informatique) et un mémoire de M2 solide · Niveau : très sélectif, il faut être dans le top de la promo pour obtenir un financement · Origine : le master ou l’école d’origine et les lettres de recommandation comptent beaucoup"],
 "commerce>spe_co":["Choix de majeure en dernière année d’école de commerce","Depuis l’école de commerce : Matières : finance de marché, gestion d’actifs ou data & business analytics · Niveau : majeures finance sélectives en interne · Origine : ton école détermine les majeures et les doubles diplômes accessibles"],
 "commerce>mfin":["Sur dossier (double diplôme fréquent)","Depuis l’école de commerce : Matières : probabilités avancées, calcul stochastique, EDP, statistique et programmation Python/C++ · Niveau : très sélectif (El Karoui, M2MO, MASEF, MFD) · Origine : l’école ou le M1 d’origine compte beaucoup, grandes écoles et ENS très représentées À noter : il faut un vrai niveau en probabilités, souvent en double diplôme."],
 "commerce>m1act":["Sur dossier via Mon Master (selon les écoles)","Depuis l’école de commerce : Matières : probabilités et statistique en priorité, analyse et un peu de finance, très bons résultats attendus notamment en probabilités · Niveau : sélectif, petites promotions · Origine : l’école ou la licence d’origine compte, L3 maths/double licence maths-éco et écoles d’actuariat sont les profils types À noter : principalement pour les élèves de l’ESSEC, via le partenariat ESSEC × ISUP."],
 "m1maths>mfin":["Sur dossier (double diplôme fréquent)","Depuis le M1 maths appliquées : Matières : probabilités avancées, calcul stochastique, EDP, statistique et programmation Python/C++ · Niveau : très sélectif (El Karoui, M2MO, MASEF, MFD) · Origine : l’école ou le M1 d’origine compte beaucoup, grandes écoles et ENS très représentées"],
 "m1maths>mia":["Sur dossier (double diplôme fréquent)","Depuis le M1 maths appliquées : Matières : statistique, optimisation, apprentissage statistique, algèbre linéaire et Python · Niveau : très sélectif pour les masters recherche (MVA, MS2A, IASD, IP Paris), plus accessible en data science appliquée · Origine : l’école ou le M1 d’origine compte beaucoup"],
 "m1maths>m2act":["Sur dossier, très sélectif","Depuis le M1 maths appliquées : Matières : probabilités, statistique, finance et actuariat si possible · Niveau : très sélectif, très bons résultats attendus · Origine : l’école ou le M1 d’origine compte beaucoup À noter : Il existe aussi des M2 spécialisés orientés actuariat et finance, notamment le SFA (Statistics, Finance and Actuarial Science) à l’Institut Polytechnique de Paris et le mastère spécialisé Actuariat de l’ENSAE, accessibles après un M1 mathématiques, un M1 data science ou une école d’ingénieur selon les formations."],
 "m1act>m2act":["Poursuite du cursus d’actuariat, validation du M1","Depuis le M1 actuariat : Matières : mathématiques de l’assurance, finance, réglementation Solvabilité II · Niveau : sélection déjà faite à l’entrée de l’école, alternance fréquente · Origine : rester dans son école est la voie normale À noter : poursuite dans la même école, alternance fréquente en M2."],
 "m1act>mfin":["Sur dossier (double diplôme fréquent)","Depuis le M1 actuariat : Matières : probabilités avancées, calcul stochastique, EDP, statistique et programmation Python/C++ · Niveau : très sélectif (El Karoui, M2MO, MASEF, MFD) · Origine : l’école ou le M1 d’origine compte beaucoup, grandes écoles et ENS très représentées"],
 "m1data>mia":["Sur dossier (double diplôme fréquent)","Depuis le M1 data science : Matières : statistique, optimisation, apprentissage statistique, algèbre linéaire et Python · Niveau : très sélectif pour les masters recherche (MVA, MS2A, IASD, IP Paris), plus accessible en data science appliquée · Origine : l’école ou le M1 d’origine compte beaucoup"],
 "m1data>mfin":["Sur dossier (double diplôme fréquent)","Depuis le M1 data science : Matières : probabilités avancées, calcul stochastique, EDP, statistique et programmation Python/C++ · Niveau : très sélectif (El Karoui, M2MO, MASEF, MFD) · Origine : l’école ou le M1 d’origine compte beaucoup, grandes écoles et ENS très représentées"],
 "m1data>m2act":["Sur dossier, très sélectif","Depuis le M1 data science : Matières : statistique, machine learning, probabilités, finance et actuariat si possible · Niveau : très sélectif, très bons résultats attendus · Origine : l’école ou le M1 d’origine compte beaucoup À noter : Il existe aussi des M2 spécialisés orientés actuariat et finance, notamment le SFA (Statistics, Finance and Actuarial Science) à l’Institut Polytechnique de Paris et le mastère spécialisé Actuariat de l’ENSAE, accessibles après un M1 mathématiques, un M1 data science ou une école d’ingénieur selon les formations."],
 "m2act>act_nonvie":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 actuariat : Cours à prendre : probabilités, statistique, modèles linéaires généralisés, machine learning, Python/R et SQL · Niveau : recrutement sur dossier et entretiens techniques, stages en assurance très valorisés"],
 "m2act>act_vie":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 actuariat : Cours à prendre : probabilités, mathématiques financières, démographie, réglementation Solvabilité II, Python · Niveau : dossier et entretiens, stages en assurance vie valorisés"],
 "m2act>act_sante":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 actuariat : Cours à prendre : statistique, machine learning, analyse de données de santé, Python/R, sens du produit · Niveau : dossier et entretiens, profil data apprécié"],
 "m2act>act_reass":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 actuariat : Cours à prendre : probabilités, théorie des valeurs extrêmes, modèles catastrophes, finance, anglais courant · Niveau : sélectif, très bon niveau maths attendu"],
 "m2act>act_conseil":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 actuariat : Cours à prendre : probabilités, statistique, réglementation, Excel et Python, rédaction et présentation · Niveau : dossier et entretiens, aisance à l’oral importante"],
 "m2act>act_fin":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 actuariat : Cours à prendre : calcul stochastique, simulation Monte-Carlo, mathématiques financières, scénarios économiques, asset management, allocation d’actifs, gestion de portefeuille, gestion moderne de portefeuille, Python · Niveau : sélectif, niveau maths élevé"],
 "m2act>quant_risk":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 actuariat : Cours à prendre : probabilités, statistique, mesures de risque (VaR, expected shortfall), séries temporelles et théorie des valeurs extrêmes, réglementation · Niveau : sélectif, esprit critique et indépendance attendus"],
 "m2act>ds":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 actuariat : Cours à prendre : statistique, machine learning, Python, SQL, expérimentation A/B et communication des résultats · Niveau : sélectif, projets et stages data valorisés"],
 "m2act>gerant":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 actuariat : Cours à prendre : analyse financière, économie, connaissance des marchés, mathématiques financières, scénarios économiques, asset management, allocation d’actifs, gestion de portefeuille, gestion moderne de portefeuille, gestion actif-passif (ALM), statistique · Niveau : sélectif, stages en société de gestion ou chez un assureur valorisés"],
 "m2act>phd":["Sur dossier : directeur de thèse + financement (contrat doctoral, CIFRE…)","Depuis le M2 actuariat : Matières : le domaine de la thèse (probabilités, statistique, optimisation, informatique) et un mémoire de M2 solide · Niveau : très sélectif, il faut être dans le top de la promo pour obtenir un financement · Origine : le master ou l’école d’origine et les lettres de recommandation comptent beaucoup"],
 "mfin>act_fin":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 maths financières : Cours à prendre : calcul stochastique, simulation Monte-Carlo, mathématiques financières, scénarios économiques, asset management, allocation d’actifs, gestion de portefeuille, gestion moderne de portefeuille, Python · Niveau : sélectif, niveau maths élevé"],
 "mfin>quant_res":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 maths financières : Cours à prendre : très maths — probabilités, statistique, machine learning, optimisation, Python++ (et C++) ; moins de connaissances des marchés que les autres métiers de la salle · Niveau : très sélectif, tests techniques et brainteasers, doctorat fréquent"],
 "mfin>quant_trader":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 maths financières : Cours à prendre : probabilités, statistique, algorithmique, finance de marché, Python/C++ · Niveau : très sélectif, tests de calcul mental et de logique"],
 "mfin>quant_ana":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 maths financières : Cours à prendre : calcul stochastique, EDP, méthodes numériques, pricing de produits dérivés, C++ et Python · Niveau : très sélectif, niveau maths très élevé"],
 "mfin>quant_dev":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 maths financières : Cours à prendre : beaucoup de code — C++, Python, algorithmique et structures de données, plus finance et pricing de produits dérivés · Niveau : très sélectif, tests de code exigeants"],
 "mfin>quant_risk":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 maths financières : Cours à prendre : probabilités, statistique, mesures de risque (VaR, expected shortfall), séries temporelles et théorie des valeurs extrêmes, réglementation · Niveau : sélectif, esprit critique et indépendance attendus"],
 "mfin>struct":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 maths financières : Cours à prendre : produits dérivés et options, pricing, calcul stochastique, connaissance des marchés, aisance à l’oral · Niveau : sélectif, stages en salle de marché valorisés"],
 "mfin>trader":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 maths financières : Cours à prendre : connaissance des marchés financiers, produits dérivés, probabilités, calcul mental · Niveau : très sélectif, tests de calcul mental et stages en salle indispensables"],
 "mfin>sales":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 maths financières : Cours à prendre : finance de marché, produits financiers, anglais courant, relation client · Niveau : sélectif, stages en banque et aisance relationnelle décisifs"],
 "mfin>gerant":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 maths financières : Cours à prendre : analyse financière, économie, connaissance des marchés, mathématiques financières, scénarios économiques, asset management, allocation d’actifs, gestion de portefeuille, gestion moderne de portefeuille, statistique · Niveau : sélectif, stages en société de gestion valorisés"],
 "mfin>ds":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 maths financières : Cours à prendre : statistique, machine learning, Python, SQL, expérimentation A/B et communication des résultats · Niveau : sélectif, projets et stages data valorisés"],
 "mfin>phd":["Sur dossier : directeur de thèse + financement (contrat doctoral, CIFRE…)","Depuis le M2 maths financières : Matières : le domaine de la thèse (probabilités, statistique, optimisation, informatique) et un mémoire de M2 solide · Niveau : très sélectif, il faut être dans le top de la promo pour obtenir un financement · Origine : le master ou l’école d’origine et les lettres de recommandation comptent beaucoup"],
 "mia>data_analyst":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 IA / data science : Cours à prendre : SQL, Python, statistique descriptive, visualisation (Power BI, Tableau), compréhension métier · Niveau : accessible dès bac+3, projets et stages concrets décisifs"],
 "mia>ds":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 IA / data science : Cours à prendre : statistique, machine learning, Python, SQL, expérimentation A/B et communication des résultats · Niveau : sélectif, projets et stages data valorisés"],
 "mia>dataeng":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 IA / data science : Cours à prendre : programmation Python/Scala, SQL avancé, modélisation de données, pipelines ETL/ELT, systèmes distribués (Spark, Kafka), cloud, qualité et gouvernance des données, algorithmique · Niveau : sélectif, tests de code et de SQL, projets d’ingénierie valorisés"],
 "mia>ai_eng":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 IA / data science : Cours à prendre : informatique et génie logiciel, Python, fonctionnement des LLM (transformers, RAG, fine-tuning), évaluation de modèles, API et déploiement, pipelines CI/CD · Niveau : sélectif, projets IA concrets décisifs"],
 "mia>ml_eng":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 IA / data science : Cours à prendre : machine learning et deep learning, Python/PyTorch, algèbre linéaire, optimisation, informatique, pipelines CI/CD et déploiement à grande échelle, compréhension des LLM · Niveau : sélectif, tests de code et de ML"],
 "mia>quant_res":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 IA / data science : Cours à prendre : très maths — probabilités, statistique, machine learning, optimisation, Python++ (et C++) ; moins de connaissances des marchés que les autres métiers de la salle · Niveau : très sélectif, tests techniques et brainteasers, doctorat fréquent"],
 "mia>quant_dev":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 IA / data science : Cours à prendre : beaucoup de code — C++, Python, algorithmique et structures de données, plus finance et pricing de produits dérivés · Niveau : très sélectif, tests de code exigeants"],
 "mia>quant_risk":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 IA / data science : Cours à prendre : probabilités, statistique, mesures de risque (VaR, expected shortfall), séries temporelles et théorie des valeurs extrêmes, réglementation · Niveau : sélectif, esprit critique et indépendance attendus"],
 "mia>struct":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le M2 IA / data science : Cours à prendre : produits dérivés et options, pricing, calcul stochastique, connaissance des marchés, aisance à l’oral · Niveau : sélectif, stages en salle de marché valorisés"],
 "mia>phd":["Sur dossier : directeur de thèse + financement (contrat doctoral, CIFRE…)","Depuis le M2 IA / data science : Matières : le domaine de la thèse (probabilités, statistique, optimisation, informatique) et un mémoire de M2 solide · Niveau : très sélectif, il faut être dans le top de la promo pour obtenir un financement · Origine : le master ou l’école d’origine et les lettres de recommandation comptent beaucoup"],
 "spe_inge>act_nonvie":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : statistique, machine learning, finance et actuariat si possible, probabilités, modèles linéaires généralisés, Python/R et SQL · Niveau : recrutement sur dossier et entretiens techniques, stages en assurance très valorisés · Parcours actuariat à CentraleSupélec notamment, ou à l’ENSAE"],
 "spe_inge>act_vie":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : statistique, machine learning, finance et actuariat si possible, probabilités, mathématiques financières, démographie, réglementation Solvabilité II, Python · Niveau : dossier et entretiens, stages en assurance vie valorisés · Parcours actuariat à CentraleSupélec notamment, ou à l’ENSAE"],
 "spe_inge>act_sante":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : statistique, machine learning, finance et actuariat si possible, analyse de données de santé, Python/R, sens du produit · Niveau : dossier et entretiens, profil data apprécié · Parcours actuariat à CentraleSupélec notamment, ou à l’ENSAE"],
 "spe_inge>act_reass":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : statistique, machine learning, finance et actuariat si possible, probabilités, théorie des valeurs extrêmes, modèles catastrophes, anglais courant · Niveau : sélectif, très bon niveau maths attendu · Parcours actuariat à CentraleSupélec notamment, ou à l’ENSAE"],
 "spe_inge>act_conseil":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : statistique, machine learning, finance et actuariat si possible, probabilités, réglementation, Excel et Python, rédaction et présentation · Niveau : dossier et entretiens, aisance à l’oral importante · Parcours actuariat à CentraleSupélec notamment, ou à l’ENSAE"],
 "spe_inge>act_fin":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : statistique, machine learning, finance et actuariat si possible, calcul stochastique, simulation Monte-Carlo, mathématiques financières, scénarios économiques, asset management, allocation d’actifs, gestion de portefeuille, gestion moderne de portefeuille, Python · Niveau : sélectif, niveau maths élevé · Parcours actuariat à CentraleSupélec notamment, ou à l’ENSAE"],
 "spe_inge>quant_res":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : très maths — probabilités, statistique, machine learning, optimisation, Python++ (et C++) ; moins de connaissances des marchés que les autres métiers de la salle · Niveau : très sélectif, tests techniques et brainteasers, doctorat fréquent"],
 "spe_inge>quant_trader":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : probabilités, statistique, algorithmique, finance de marché, Python/C++ · Niveau : très sélectif, tests de calcul mental et de logique"],
 "spe_inge>quant_ana":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : calcul stochastique, EDP, méthodes numériques, pricing de produits dérivés, C++ et Python · Niveau : très sélectif, niveau maths très élevé"],
 "spe_inge>quant_dev":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : beaucoup de code — C++, Python, algorithmique et structures de données, plus finance et pricing de produits dérivés · Niveau : très sélectif, tests de code exigeants"],
 "spe_inge>quant_risk":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : probabilités, statistique, mesures de risque (VaR, expected shortfall), séries temporelles et théorie des valeurs extrêmes, réglementation · Niveau : sélectif, esprit critique et indépendance attendus"],
 "spe_inge>struct":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : produits dérivés et options, pricing, calcul stochastique, connaissance des marchés, aisance à l’oral · Niveau : sélectif, stages en salle de marché valorisés"],
 "spe_inge>trader":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : connaissance des marchés financiers, produits dérivés, probabilités, calcul mental · Niveau : très sélectif, tests de calcul mental et stages en salle indispensables"],
 "spe_inge>sales":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : finance de marché, produits financiers, anglais courant, relation client · Niveau : sélectif, stages en banque et aisance relationnelle décisifs"],
 "spe_inge>gerant":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : analyse financière, économie, connaissance des marchés, mathématiques financières, scénarios économiques, asset management, allocation d’actifs, gestion de portefeuille, gestion moderne de portefeuille, statistique · Niveau : sélectif, stages en société de gestion valorisés"],
 "spe_inge>data_analyst":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : SQL, Python, statistique descriptive, visualisation (Power BI, Tableau), compréhension métier · Niveau : accessible dès bac+3, projets et stages concrets décisifs"],
 "spe_inge>ds":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : statistique, machine learning, Python, SQL, expérimentation A/B et communication des résultats · Niveau : sélectif, projets et stages data valorisés"],
 "spe_inge>dataeng":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : programmation Python/Scala, SQL avancé, modélisation de données, pipelines ETL/ELT, systèmes distribués (Spark, Kafka), cloud, qualité et gouvernance des données, algorithmique · Niveau : sélectif, tests de code et de SQL, projets d’ingénierie valorisés"],
 "spe_inge>ai_eng":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : informatique et génie logiciel, Python, fonctionnement des LLM (transformers, RAG, fine-tuning), évaluation de modèles, API et déploiement, pipelines CI/CD · Niveau : sélectif, projets IA concrets décisifs"],
 "spe_inge>ml_eng":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école d’ingénieur : Cours à prendre : machine learning et deep learning, Python/PyTorch, algèbre linéaire, optimisation, informatique, pipelines CI/CD et déploiement à grande échelle, compréhension des LLM · Niveau : sélectif, tests de code et de ML"],
 "spe_inge>phd":["Sur dossier : directeur de thèse + financement (contrat doctoral, CIFRE…)","Depuis la dernière année d’école d’ingénieur : Matières : le domaine de la thèse (probabilités, statistique, optimisation, informatique) et un mémoire de M2 solide · Niveau : très sélectif, il faut être dans le top de la promo pour obtenir un financement · Origine : le master ou l’école d’origine et les lettres de recommandation comptent beaucoup"],
 "spe_co>trader":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école de commerce : Cours à prendre : connaissance des marchés financiers, produits dérivés, probabilités, calcul mental · Niveau : très sélectif, tests de calcul mental et stages en salle indispensables"],
 "spe_co>sales":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école de commerce : Cours à prendre : finance de marché, produits financiers, anglais courant, relation client · Niveau : sélectif, stages en banque et aisance relationnelle décisifs"],
 "spe_co>gerant":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école de commerce : Cours à prendre : analyse financière, économie, connaissance des marchés, mathématiques financières, scénarios économiques, asset management, allocation d’actifs, gestion de portefeuille, gestion moderne de portefeuille, statistique · Niveau : sélectif, stages en société de gestion valorisés"],
 "spe_co>data_analyst":["Recrutement : dossier, entretiens et tests selon le poste","Depuis la dernière année d’école de commerce : Cours à prendre : SQL, Python, statistique descriptive, visualisation (Power BI, Tableau), compréhension métier · Niveau : accessible dès bac+3, projets et stages concrets décisifs"],
 "phd>act_nonvie":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : probabilités, statistique, modèles linéaires généralisés, machine learning, Python/R et SQL · Niveau : recrutement sur dossier et entretiens techniques, stages en assurance très valorisés"],
 "phd>act_vie":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : probabilités, mathématiques financières, démographie, réglementation Solvabilité II, Python · Niveau : dossier et entretiens, stages en assurance vie valorisés"],
 "phd>act_sante":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : statistique, machine learning, analyse de données de santé, Python/R, sens du produit · Niveau : dossier et entretiens, profil data apprécié"],
 "phd>act_reass":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : probabilités, théorie des valeurs extrêmes, modèles catastrophes, finance, anglais courant · Niveau : sélectif, très bon niveau maths attendu"],
 "phd>act_conseil":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : probabilités, statistique, réglementation, Excel et Python, rédaction et présentation · Niveau : dossier et entretiens, aisance à l’oral importante"],
 "phd>act_fin":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : calcul stochastique, simulation Monte-Carlo, mathématiques financières, scénarios économiques, asset management, allocation d’actifs, gestion de portefeuille, gestion moderne de portefeuille, Python · Niveau : sélectif, niveau maths élevé"],
 "phd>quant_res":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : très maths — probabilités, statistique, machine learning, optimisation, Python++ (et C++) ; moins de connaissances des marchés que les autres métiers de la salle · Niveau : très sélectif, tests techniques et brainteasers, doctorat fréquent"],
 "phd>quant_trader":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : probabilités, statistique, algorithmique, finance de marché, Python/C++ · Niveau : très sélectif, tests de calcul mental et de logique"],
 "phd>quant_ana":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : calcul stochastique, EDP, méthodes numériques, pricing de produits dérivés, C++ et Python · Niveau : très sélectif, niveau maths très élevé"],
 "phd>quant_dev":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : beaucoup de code — C++, Python, algorithmique et structures de données, plus finance et pricing de produits dérivés · Niveau : très sélectif, tests de code exigeants"],
 "phd>quant_risk":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : probabilités, statistique, mesures de risque (VaR, expected shortfall), séries temporelles et théorie des valeurs extrêmes, réglementation · Niveau : sélectif, esprit critique et indépendance attendus"],
 "phd>struct":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : produits dérivés et options, pricing, calcul stochastique, connaissance des marchés, aisance à l’oral · Niveau : sélectif, stages en salle de marché valorisés"],
 "phd>trader":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : connaissance des marchés financiers, produits dérivés, probabilités, calcul mental · Niveau : très sélectif, tests de calcul mental et stages en salle indispensables"],
 "phd>sales":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : finance de marché, produits financiers, anglais courant, relation client · Niveau : sélectif, stages en banque et aisance relationnelle décisifs"],
 "phd>gerant":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : analyse financière, économie, connaissance des marchés, mathématiques financières, scénarios économiques, asset management, allocation d’actifs, gestion de portefeuille, gestion moderne de portefeuille, statistique · Niveau : sélectif, stages en société de gestion valorisés"],
 "phd>data_analyst":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : SQL, Python, statistique descriptive, visualisation (Power BI, Tableau), compréhension métier · Niveau : accessible dès bac+3, projets et stages concrets décisifs"],
 "phd>ds":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : statistique, machine learning, Python, SQL, expérimentation A/B et communication des résultats · Niveau : sélectif, projets et stages data valorisés"],
 "phd>dataeng":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : programmation Python/Scala, SQL avancé, modélisation de données, pipelines ETL/ELT, systèmes distribués (Spark, Kafka), cloud, qualité et gouvernance des données, algorithmique · Niveau : sélectif, tests de code et de SQL, projets d’ingénierie valorisés"],
 "phd>ai_eng":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : informatique et génie logiciel, Python, fonctionnement des LLM (transformers, RAG, fine-tuning), évaluation de modèles, API et déploiement, pipelines CI/CD · Niveau : sélectif, projets IA concrets décisifs"],
 "phd>ml_eng":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : machine learning et deep learning, Python/PyTorch, algèbre linéaire, optimisation, informatique, pipelines CI/CD et déploiement à grande échelle, compréhension des LLM · Niveau : sélectif, tests de code et de ML"],
 "phd>ai_res":["Recrutement : dossier, entretiens et tests selon le poste","Depuis le doctorat : Cours à prendre : optimisation, probabilités, deep learning, lecture d’articles de recherche, anglais scientifique · Niveau : très sélectif, doctorat et publications souvent nécessaires"]
};
const advFor=(from,i)=>NEXT_ADVICE[from+'>'+i]||ORIENT[i];
const STAGE=['Au lycée','Bac+1 à +2','Bac+3','Bac+4','Bac+5','Après bac+5','Métier'];
const STAGEC=['var(--c0)','var(--c1)','var(--c2)','var(--c3)','var(--cyan)','var(--pink)'];
const ncol=id=>{const n=N[id];return n.job?FAM[JOBS[id].fam].c:STAGEC[n.c]};
const mini=id=>{const n=N[id];if(n.c===0)return `<div class="mini static" style="--mc:${ncol(id)}"><small>${STAGE[n.c]}</small><b>${n.t}</b></div>`;return `<button class="mini" data-sel="${id}" style="--mc:${ncol(id)}"><small>${n.job?FAM[JOBS[id].fam].l:STAGE[n.c]}</small><b>${n.t}</b></button>`};
const focusPanel=()=>{};
function showPanel(id){
 const p=$('#mbox');if(!p)return;
 if(!id||id.startsWith('fam:')){if(p.classList.contains('wide'))closeModal();return}
 const n=N[id],col=ncol(id);
 if(!n.job){
  const grpLbl=ids=>{const st=[...new Set(ids.map(i=>N[i].job?'Métiers':STAGE[N[i].c]))];return st.length===1?st[0]:''};
  const chip=i=>{const m=N[i];return m.c===0?`<span class="fx-chip static" style="--mc:${ncol(i)}">${m.t}</span>`:`<button class="fx-chip" data-sel="${i}" style="--mc:${ncol(i)}">${m.t}</button>`};
  const prev=IN[id]||[],next=OUT[id]||[];
  const grp=(t,ids)=>ids.length?`<div class="fx-grp"><span class="fx-lbl">${t}${grpLbl(ids)?` <em>${grpLbl(ids)}</em>`:''}</span><div class="fx-chips">${ids.map(chip).join('')}</div></div>`:'';
  const grpNext=(ids,from)=>ids.length?`<div class="fx-grp"><span class="fx-lbl">Ensuite <em>coloration à donner à ton parcours</em></span><div class="fx-next">${from==='spe_inge'?`<div class="fx-nx" style="--mc:var(--coral)"><b>Actuariat</b><span class="ori"><em>Maths + finance</em> · la dernière année peut ouvrir les portes de l’actuariat, dans tous ses secteurs : statistique, machine learning, finance et actuariat si possible — parcours actuariat à CentraleSupélec notamment, et parcours actuariat classique à l’ENSAE</span></div>`:''}${ids.map(i=>`<button class="fx-nx" data-sel="${i}" style="--mc:${ncol(i)}"><b>${N[i].t}</b>${from==='commerce'&&i==='m1act'?`<span class="ori"><em>Partenariat ESSEC × ISUP</em> · principalement pour les élèves de l’ESSEC, via la filière actuariat commune avec l’ISUP</span>`:advFor(from,i)?`<span class="ori"><em>${advFor(from,i)[0]}</em> · ${advFor(from,i)[1]}</span>`:''}</button>`).join('')}</div></div>`:'';
  p.classList.add('wide','study');p.style.setProperty('--mc',col);
  p.innerHTML=`<button class="x" aria-label="Fermer">✕</button>
  <header class="fx-head"><span class="fx-stage">${STAGE[n.c]}</span><h3>${n.t}</h3><p>${n.d}</p></header>
  <div class="fx-flow">${grp('On y arrive après',prev)}${prev.length&&next.length?'<span class="fx-arrow">→</span>':''}${grpNext(next,id)}</div>
  ${SCHOOLS[id]?`<div class="fx-sch"><h4>Où étudier, et les passerelles pour y arriver</h4><div class="fx-sgrid">${SCHOOLS[id].map(k=>{const [nm,u]=SCH_U[k];return `<a class="fx-s" href="${u}" target="_blank" rel="noopener"><b>${nm}</b><small>${u.replace(/^https?:\/\/(www\.)?/,'').split('/')[0]} ↗</small></a>`}).join('')}</div></div>`:''}
  ${n.more?`<dl class="fx-dl">${n.more.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`:''}
  <div class="mactions"><button class="btn small" id="seeMap">Voir les chemins sur la carte</button></div>`;
  $('#modal').classList.add('open','light');document.body.style.overflow='hidden';
  p.querySelector('#seeMap').onclick=closeModal;p.querySelector('.x').onclick=closeModal;
  p.querySelectorAll('[data-sel]').forEach(b=>b.onclick=()=>openDetail(b.dataset.sel));
  p.scrollTop=0;return;
 }
 p.classList.remove('study');
 const head=`<div class="pv-main" style="--mc:${col}"><span class="stage-badge">${n.job?'Métier · '+FAM[JOBS[id].fam].l:STAGE[n.c]}</span><h3>${n.t}</h3>${n.tag?`<span class="pv-tag">${n.tag}</span>`:''}<p>${n.d}</p>${n.job?`<div class="pv-sal"><small>Salaire d’embauche</small><b>${JOBS[id].sal}</b></div>`:''}</div>`;
 let mid='',right='';
 if(n.job){
  mid=`<div class="pv-col"><h4>On y arrive après</h4><div class="minis">${(IN[id]||[]).map(mini).join('')}</div></div>`;
  right=`<div class="pv-col"><h4>Exemples d’employeurs</h4><p class="pv-txt">${JOBS[id].co}</p><button class="btn small primary" data-job="${id}" style="margin-top:14px">Fiche complète →</button></div>`;
 }else{
  const prev=IN[id]||[];
  mid=`<div class="pv-col">${prev.length?`<h4>On y arrive après</h4><div class="minis">${prev.map(mini).join('')}</div>`:''}<h4${prev.length?' style="margin-top:16px"':''}>Étape suivante</h4><div class="minis">${(OUT[id]||[]).map(mini).join('')}</div></div>`;
  right='';
 }
 p.classList.add('wide');p.style.removeProperty('--jc');p.innerHTML=`<button class="x" aria-label="Fermer">✕</button><div class="pv${right?'':' two'}">${head}${mid}${right}${n.more?`<dl class="pv-more">${n.more.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`:''}</div><div class="mactions"><button class="btn small" id="seeMap">Voir les chemins sur la carte</button></div>`;
 $('#modal').classList.add('open','light');document.body.style.overflow='hidden';
 p.querySelector('#seeMap').onclick=closeModal;
 p.querySelector('.x').onclick=closeModal;
 p.querySelectorAll('[data-sel]').forEach(b=>b.onclick=()=>openDetail(b.dataset.sel));
 p.querySelectorAll('[data-job]').forEach(b=>b.onclick=()=>openJob(b.dataset.job));
 p.querySelectorAll('[data-fam]').forEach(b=>b.onclick=()=>selectFam(b.dataset.fam));
 p.scrollTop=0;
}
function resetMap(){locked=null;filter=null;applyFilter();highlight(null);showPanel(null);syncChips()}
function renderShortcuts(){
 const box=$('#famChips');if(!box)return;
 box.innerHTML=`<button class="chip fam on" data-f="all" style="--fc:var(--text)">Tout voir</button>`+Object.entries(FAM).map(([f,F])=>`<button class="chip fam" data-f="${f}" style="--fc:${F.c}">${F.l} <small>${famJobs(f).length}</small></button>`).join('');
 box.querySelectorAll('.chip.fam').forEach(c=>c.onclick=()=>selectFam(c.dataset.f));
}

/* ================= PARCOURS (builder) ================= */
let mode='explore',chain=[];
const refresh=()=>mode==='build'?applyBuild():highlight(cur());
function setMode(m){
 if(!$('#mapInner'))return;
 mode=m;$$('#modes .mode').forEach(b=>b.classList.toggle('on',b.dataset.m===m));
 $('#famBar').style.display=m==='build'?'none':'';$('#subChips').style.display=m==='build'?'none':'';
 locked=null;chain=[];filter=null;applyFilter();syncChips();
 if(m==='build'){applyBuild();buildPanel()}else{highlight(null);showPanel(null)}
}
function buildClick(id){
 const last=chain[chain.length-1];
 if(!chain.length||N[id].c===0&&!chain.includes(id)){if(N[id].c!==0){nudge(id);return}chain=[id]}
 else if(chain.includes(id))chain=chain.slice(0,chain.indexOf(id)+1);
 else if((OUT[last]||[]).includes(id))chain.push(id);
 else{nudge(id);return}
 applyBuild();buildPanel();
}
function nudge(id){const e=nodeEl(id);e.classList.remove('nope');void e.offsetWidth;e.classList.add('nope');
 const h=$('#buildMsg');if(h){h.textContent=!chain.length?'Commence par une spécialité du lycée (1re colonne).':`Pas de passage direct depuis « ${N[chain[chain.length-1]].t} » vers « ${N[id].t} ». Choisis une case qui clignote.`;h.classList.add('show')}}
function applyBuild(){
 const inner=$('#mapInner');if(!inner)return;inner.classList.add('has-focus');
 $$('.node').forEach(n=>n.classList.remove('on','sel','next'));$$('.edge').forEach(e=>e.classList.remove('on','chain'));$$('.fam-head').forEach(h=>h.classList.remove('on'));
 const last=chain[chain.length-1];
 const next=chain.length?(OUT[last]||[]):NODES.filter(n=>n.c===0).map(n=>n.id);
 const reach=chain.length?bfs([last],OUT):new Set();
 reach.forEach(id=>{if(N[id].job)nodeEl(id).classList.add('on')});
 next.forEach(id=>nodeEl(id).classList.add('on','next'));
 chain.forEach(id=>nodeEl(id).classList.add('on','sel'));
 const pairs=new Set(chain.slice(1).map((b,i)=>chain[i]+'>'+b));
 $$('.edge').forEach(e=>{const k=e.dataset.a+'>'+e.dataset.b;if(pairs.has(k))e.classList.add('on','chain');else if(e.dataset.a===last&&next.includes(e.dataset.b))e.classList.add('on')});
}
function buildPanel(){
 const p=$('#panel');if(!p)return;p.classList.toggle('open',chain.length>0);document.body.classList.toggle('panel-open',chain.length>0);
 const last=chain[chain.length-1];
 const crumbs=chain.length?`<div class="crumbs">${chain.map((id,i)=>`<button class="crumb" data-i="${i}">${N[id].t}</button>`).join('<span class="arr">→</span>')}</div>`:'';
 let body;
 if(!chain.length){body=`<p>Choisis ta (ou tes) spécialité(s) au lycée dans la première colonne pour commencer.</p><div class="rows"><div><h4>Pour commencer</h4>${chipList(NODES.filter(n=>n.c===0).map(n=>n.id))}</div></div>`}
 else if(N[last].job){body=`<p class="arrived">🎯 Tu es arrivé·e : <b>${N[last].t}</b>. ${JOBS[last].sal}</p><div class="tbtns"><button class="btn small primary" data-job="${last}">Voir la fiche métier →</button></div>`}
 else{const next=OUT[last]||[];const jobs=[...bfs([last],OUT)].filter(x=>N[x].job);
  body=`<p>${N[last].d}</p><div class="rows"><div><h4>Étape suivante possible</h4>${chipList(next)}</div><div><h4>Métiers encore accessibles (${jobs.length})</h4>${chipList(jobs)}</div></div>`}
 p.innerHTML=`<button class="pclose" aria-label="Fermer">✕</button><span class="mono" style="color:var(--lime)">TON PARCOURS</span><h3>${chain.length?'Étape '+chain.length:'Par où commencer ?'}</h3>${crumbs}<p class="build-msg" id="buildMsg"></p>${body}
 ${chain.length?`<div class="tbtns" style="margin-top:18px"><button class="btn small" id="bUndo">← Retirer la dernière étape</button><button class="btn small" id="bReset">↺ Recommencer</button></div>`:''}`;
 p.querySelector('.pclose').onclick=()=>{chain=[];applyBuild();buildPanel()};
 p.querySelectorAll('[data-sel]').forEach(b=>b.onclick=()=>{const id=b.dataset.sel;if(N[id].job&&!(OUT[last]||[]).includes(id))openJob(id);else buildClick(id)});
 p.querySelectorAll('[data-job]').forEach(b=>b.onclick=()=>openJob(b.dataset.job));
 p.querySelectorAll('.crumb').forEach(b=>b.onclick=()=>{chain=chain.slice(0,+b.dataset.i+1);applyBuild();buildPanel()});
 if(chain.length){$('#bUndo').onclick=()=>{chain.pop();applyBuild();buildPanel()};$('#bReset').onclick=()=>{chain=[];applyBuild();buildPanel()}}
}
$$('#modes .mode').forEach(b=>b.onclick=()=>setMode(b.dataset.m));

/* ================= JOBS ================= */
function renderJobs(){
 const f=$('#filters');if(!f||!$('#jobs'))return;[['all','Tous'],...Object.entries(FAM).map(([k,v])=>[k,v.l])].forEach(([k,l],i)=>{const b=el('button','chip'+(i?'':' on'),l);b.onclick=()=>{$$('#filters .chip').forEach(x=>x.classList.remove('on'));b.classList.add('on');$$('.job').forEach(j=>j.classList.toggle('hide',k!=='all'&&j.dataset.fam!==k));$$('.job-group').forEach(g=>g.classList.toggle('hide',k!=='all'&&g.dataset.fam!==k))};f.appendChild(b)});
 const g=$('#jobs');
 Object.entries(FAM).forEach(([fk,F])=>{
  const h=el('h3','job-group',F.l);h.dataset.fam=fk;h.style.setProperty('--jc',F.c);g.appendChild(h);
  famJobs(fk).forEach(id=>{const j=JOBS[id];const T=TEEN[id]||{};const c=el('button','job',`<span class="tag">${F.l}</span><h3>${j.t}</h3><p>${HOOKS[id]||j.role}</p>${T.like?`<div class="job-like"><small>Pour toi si tu aimes</small>${T.like.map(x=>`<span>${x}</span>`).join('')}</div>`:''}<span class="sal">${T.s0?`Au début : <b>${T.s0}</b> brut / an${j.fam==='fin'&&id!=='gerant'?' + bonus':''}`:j.sal}</span><span class="more">Voir la fiche →</span>`);c.style.setProperty('--jc',F.c);c.dataset.fam=fk;c.onclick=()=>openJob(id);g.appendChild(c)});
 });
}
function openJob(id){
 const j=JOBS[id],F=FAM[j.fam],T=TEEN[id]||{};
 const box=$('#mbox');box.classList.remove('wide','study');$('#modal').classList.remove('light');box.style.setProperty('--jc',F.c);
 const paths=(IN[id]||[]).filter(x=>!N[x].job);
 const near=famJobs(j.fam).filter(x=>x!==id);
 box.innerHTML=`<button class="x" aria-label="Fermer">✕</button><span class="fiche-dom" style="color:${F.c}">${F.l}</span><h3>${j.t}</h3>
 ${HOOKS[id]?`<p class="job-hook">${HOOKS[id]}</p>`:''}
 ${SIMPLE[id]?`<div class="job-simple"><h4>En très simple</h4><p>${SIMPLE[id]}</p></div>`:''}
 <div class="mgrid">
  ${T.like?`<div><h4>Pour toi si tu aimes</h4><div class="job-tags">${T.like.map(x=>`<span>${x}</span>`).join('')}</div></div>`:''}
  ${T.lyc?`<div><h4>Ce que tu vois déjà au lycée</h4><div class="job-tags lyc">${T.lyc.map(x=>`<span>${x}</span>`).join('')}</div>${T.why?`<p class="job-why">${T.why}</p>`:''}</div>`:''}
  ${T.jour?`<div class="full"><h4>Une journée type</h4><ol class="job-day">${T.jour.map(([h,x])=>`<li><b>${h}</b><span>${x}</span></li>`).join('')}</ol></div>`:`<div class="full"><h4>Au quotidien</h4><p>${j.day}</p></div>`}
  ${j.ex?`<div class="full"><h4>Des exemples concrets</h4><div class="exs">${j.ex.map(([a,b])=>`<div class="exi"><b>${a}</b><span>${b}</span></div>`).join('')}</div></div>`:''}
  <div class="full salbox"><h4>Salaire</h4><p class="salv">${j.sal}</p><p class="saln">${SAL_NOTE}</p></div>
  <div><h4>Exemples d’employeurs</h4><p>${j.co}</p></div>
  <div><h4>Compétences clés</h4><p>${j.skills}</p></div>
  ${j.apps?`<div class="full"><h4>Applications de la recherche en IA</h4><div class="apps">${j.apps.map(([a,b])=>`<div class="app"><b>${a}</b><span>${b}</span></div>`).join('')}</div></div>`:''}
  <div class="full"><h4>Comment on y arrive</h4><p>Les étapes juste avant ce métier, sur la carte :</p><div class="fx-chips" style="margin-top:8px">${paths.map(x=>`<button class="fx-chip" data-path="${x}" style="--mc:${ncol(x)}">${N[x].t}</button>`).join('')}</div></div>
  <div class="full"><h4>Métiers proches en ${F.l}</h4><div class="fx-chips">${near.map(x=>`<button class="fx-chip" data-near="${x}" style="--mc:${F.c}">${JOBS[x].t}</button>`).join('')}</div></div>
 </div>
 <div class="mactions"><button class="btn primary" id="mPath">Voir les chemins sur la carte →</button><a class="btn" href="parcours.html">Voir des parcours réels</a></div>`;
 $('#modal').classList.add('open');document.body.style.overflow='hidden';
 box.querySelector('.x').onclick=closeModal;box.scrollTop=0;
 $('#mPath').onclick=()=>{if($('#carte')){closeModal();setMode('explore');$('#carte').scrollIntoView();setTimeout(()=>select(id,true),400)}else location.href='carte.html?sel='+encodeURIComponent(id)};
 box.querySelectorAll('[data-near]').forEach(b=>b.onclick=()=>openJob(b.dataset.near));
 box.querySelectorAll('[data-path]').forEach(b=>b.onclick=()=>{if($('#carte')){openDetail(b.dataset.path)}else location.href='carte.html?sel='+encodeURIComponent(b.dataset.path)});
}
function closeModal(){if(!$('#mbox')||!$('#modal'))return;$('#mbox').classList.remove('wide','study');$('#modal').classList.remove('open','light');document.body.style.overflow=''}
if($('#modal'))$('#modal').onclick=e=>{if(e.target.id==='modal')closeModal()};addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});


/* ================= SALAIRES ================= */
function setupSalary(){
 if(!$('#salBars')||!$('#salaires'))return;
 const ROWS=[['Actuariat','',45,55,'var(--coral)',''],['Data','',42,52,'var(--cyan)',''],['IA','',42,55,'var(--lime)',''],['Finance','en banque',48,70,'var(--amber)',''],['Finance','hedge funds, trading',70,100,'var(--amber)','+']];
 const MIN=30,MAX=115,pct=v=>(v-MIN)/(MAX-MIN)*100;
 const box=$('#salBars');
 box.innerHTML=ROWS.map(([l,sub,a,b,c,plus])=>`<div class="bar-row"><div class="blab">${l}${sub?`<small>${sub}</small>`:''}</div><div class="track"><div class="fill" style="--bc:${c};left:${pct(a)}%" data-w="${pct(b)-pct(a)}"></div><span class="val" style="${b>=95?`left:${pct(a)}%;width:${pct(b)-pct(a)}%;text-align:center;color:var(--bg);font-weight:500`:`left:calc(${pct(b)}% + 8px)`}">${a}–${b}${plus}${b>=95?'':' k€'}</span></div></div>`).join('')+
  `<div class="line50" style="left:calc(164px + (100% - 164px) * ${pct(50)/100})"><span>50 k€</span></div>`;
 const axis=el('div','axis',[30,50,70,90,110].map(v=>`<span>${v}</span>`).join(''));box.after(axis);
 const fix=()=>{const w=matchMedia('(max-width:860px)').matches?115:164;$('.line50').style.left=`calc(${w}px + (100% - ${w}px) * ${pct(50)/100})`};fix();addEventListener('resize',fix);
 let done=false;
 new IntersectionObserver(es=>{if(done||!es.some(e=>e.isIntersecting))return;done=true;$('.sal-chart').classList.add('go');
  $$('#salBars .fill').forEach((f,i)=>setTimeout(()=>f.style.width=f.dataset.w+'%',120*i));
  const t0=performance.now(),D=1400,c=$('#salCount');(function tick(t){const k=Math.min(1,(t-t0)/D);c.textContent=Math.round(50*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(tick)})(t0);
 },{threshold:.3}).observe($('#salaires'));
}

/* ================= PARCOURS (exemples) ================= */
const KIND={lycee:['Lycée','var(--c0)'],prepa:['Prépa','var(--c1)'],licence:['Licence','var(--c1)'],ecole:['Grande école','var(--c2)'],du:['Formation','var(--c2)'],master:['Master','var(--cyan)'],sante:['Médecine','var(--coral)'],stage:['Stage','var(--amber)'],these:['Thèse','var(--pink)'],job:['Métier','var(--lime)']};
/* Chaque étape : [type, titre, précision, petite explication, formation ou métier de la carte associé].
   metier : le métier de la carte associé à la personne. sum : lycée, prépa, écoles, stages. Sources : profils LinkedIn. */
const PARCOURS=[
 {name:'S. G.',hook:'De Polytechnique à l’assurance chez Alan',metier:'act_sante',
  sum:[['Lycée','École alsacienne, Paris'],['Prépa','MPSI au lycée Henri-IV, puis PSI* au lycée Louis-le-Grand'],['Écoles','École polytechnique · Mines Paris – PSL'],['Stages','Gendarmerie nationale · echOpen · MIT Sports Lab · ecosystem · Alan']],
  steps:[
   ['lycee','Bac','École alsacienne, Paris','Un bac général, avant la prépa.','spe-maths'],
   ['prepa','MPSI puis PSI*','Lycée Henri-IV, puis lycée Louis-le-Grand','Deux ans de classe préparatoire scientifique, pour les concours des grandes écoles.','mpsi'],
   ['ecole','École polytechnique','Diplôme d’ingénieur','Une grande école d’ingénieur généraliste, après la prépa.','inge'],
   ['stage','Stage de formation humaine','Gendarmerie nationale','La première année de Polytechnique commence par un stage de formation humaine.'],
   ['stage','Stage chief of staff','echOpen','Une start-up médicale qui développe des échographes accessibles.'],
   ['stage','Stage de recherche','MIT Sports Lab','Un stage de recherche aux États-Unis, sur les données du sport.'],
   ['ecole','Mines Paris – PSL','Double diplôme, après Polytechnique','Une deuxième école d’ingénieur, pour se spécialiser.','spe_inge'],
   ['stage','Stage en développement durable','ecosystem','Travailler sur la durabilité des équipements électroniques.'],
   ['stage','Stage de fin d’études','Alan · CEO Founder Associate','Un stage auprès de la direction d’Alan, sur des sujets stratégiques.','data_analyst'],
   ['job','Insurance Graduate Program','Alan · équipe Insurance','Un programme pour jeunes diplômés dans l’équipe assurance d’Alan.','act_sante']
  ],
  note:'Un parcours d’ingénieur très généraliste, de la recherche au MIT jusqu’à l’assurance chez Alan.'},
 {name:'H. L.',hook:'Des Mines à Alan, comme actuaire',metier:'act_sante',
  sum:[['Lycée','Non indiqué'],['Prépa','PCSI puis PSI*, Collège Stanislas (Paris)'],['Écoles','Mines Paris – PSL · Stanford University'],['Stages','Stanford University · La Maison Partners · Simon-Kucher · Alan']],
  steps:[
   ['prepa','PCSI puis PSI*','Collège Stanislas, Paris','Deux ans de classe préparatoire scientifique, pour les concours des grandes écoles.','mpsi'],
   ['ecole','Mines Paris – PSL','Diplôme d’ingénieur','Une grande école d’ingénieur généraliste, après la prépa.','inge'],
   ['stage','Stage de recherche','Stanford University · ingénierie aérospatiale','Un stage de recherche aux États-Unis, sur la simulation d’écoulements.'],
   ['stage','Stage en capital-risque','La Maison Partners','Investir dans des start-up.'],
   ['stage','Stage en conseil en stratégie','Simon-Kucher & Partners','Un passage en conseil, sur la croissance et les prix.'],
   ['stage','CEO Founder Associate','Alan · lancement d’Alan Canada','Un stage auprès de la direction d’Alan, pour lancer Alan au Canada.'],
   ['job','Actuaire','Alan','Le poste actuel, dans l’équipe produits d’assurance d’Alan.','act_sante']
  ],
  note:'Un parcours d’ingénieur des Mines, passé par Stanford, le capital-risque et le conseil, qui mène à l’assurance chez Alan.'},
 {name:'F. B.',hook:'De la fac à l’actuariat, avec l’IA en parallèle',metier:'act_conseil',
  sum:[['Lycée','Lycée Eugène-Ionesco, bac général spé maths et physique'],['Prépa','Non'],['Écoles','Sorbonne Université · ISUP'],['Stages','addactis · Nexialog Consulting']],
  steps:[
   ['lycee','Bac général, spé maths et physique','Lycée Eugène-Ionesco','Le point de départ : garder les maths au lycée pour ouvrir la suite.','spe-maths'],
   ['prepa','Pas de prépa','Direction la fac','Une licence à l’université plutôt qu’une classe préparatoire.'],
   ['licence','Licence maths-info','Sorbonne Université','Les premières années à la fac : maths, informatique et données.','dlic'],
   ['licence','L3 actuariat','ISUP (Sorbonne Université)','L’entrée dans une école d’actuariat, pour apprendre à mesurer les risques des assureurs.','l3act'],
   ['stage','Stage en ALM, actuariat financier','addactis','Modéliser l’actif et le passif d’un assureur pour piloter ses placements et ses engagements.','act_fin'],
   ['master','Deux M1 en parallèle','Actuariat à l’ISUP + maths appliquées à la Sorbonne','Deux masters en même temps : actuariat d’un côté, maths et data de l’autre.',['m1act','m1maths']],
   ['stage','Stage en finance quantitative et actuariat financier','Nexialog Consulting','Construire des modèles de marchés financiers pour les assureurs, dans un cabinet de conseil.',['quant_ana','act_fin']],
   ['master','M2 actuariat en alternance','ISUP','La dernière année du cursus d’actuaire, en travaillant en entreprise en parallèle.','m2act'],
   ['master','M2 maths & IA (MS2A)','Sorbonne Université','Un master en intelligence artificielle, en plus de l’actuariat.','mia'],
   ['job','Actuarial Consulting Associate, Financial Risk Modeling','PwC','Premier poste : modéliser les risques financiers pour des clients assureurs.','act_conseil'],
   ['job','Insurance Graduate Program','Alan · à partir de janvier 2027','Un programme pour jeunes diplômés chez Alan, l’assureur santé.','act_sante']
  ],
  note:'Sans prépa : la fac, une école d’actuariat, l’alternance, puis l’IA en parallèle.'},
 {name:'A. P.',hook:'De l’économie à la physique quantique',metier:'quant_ana',
  sum:[['Lycée','Institution Saint-Victor, bac ES spécialité maths'],['Prépa','Non'],['Écoles','Université Clermont Auvergne · UPEC · Université Paris Dauphine-PSL · École polytechnique · Observatoire de Paris'],['Stages','Mayane Labs · Nexialog Consulting · Allianz France']],
  steps:[
   ['lycee','Bac ES, spécialité maths','Institution Saint-Victor','Un départ en filière économique, pas scientifique.',['ses','spe-maths']],
   ['prepa','Pas de prépa','Direction la fac','Une licence à l’université plutôt qu’une classe préparatoire.'],
   ['licence','Licence d’économie','Université Clermont Auvergne, puis UPEC','Les premières années à la fac, en économie.'],
   ['master','M1 et M2 économie quantitative et data science','Université Paris Dauphine-PSL','Beaucoup de maths, de statistique et de programmation, appliquées à l’économie.',['m1data','mia']],
   ['stage','Stage en data science','Mayane Labs','Analyser des données climatiques pour mesurer des risques.','ds'],
   ['master','Master of Science, data et corporate finance','École polytechnique','Un master à Polytechnique, entre données et finance d’entreprise.'],
   ['du','DU d’astronomie et astrophysique','Observatoire de Paris-PSL','Une formation courte sur l’espace, en parallèle, loin de la finance.'],
   ['stage','Stage en finance quantitative et actuariat','Nexialog Consulting','Construire des modèles de marchés financiers pour les assureurs.','quant_ana'],
   ['stage','Stage en data science, risque inondation','Allianz France','Modéliser les dégâts d’une crue de la Seine pour un assureur.','act_nonvie'],
   ['job','Chargé de recherche','Nexialog Consulting','Un premier poste en R&D, sur des modèles financiers pour les assureurs.','act_fin'],
   ['these','Thèse en physique quantique chez IBM','Appliquée à la cryptographie','Un doctorat de recherche : la physique quantique pour sécuriser les communications.','phd']
  ],
  note:'Parti d’un bac éco, il fait aujourd’hui une thèse en physique quantique : avec des maths, on peut bifurquer à chaque étape.'},
 {name:'V. L.',hook:'D’un bac STMG au master actuariat',metier:'act_fin',
  sum:[['Lycée','Bac STMG'],['Prépa','Non'],['Écoles','Université de Lille · Université Paris Dauphine-PSL'],['Stages','Nexialog Consulting']],
  steps:[
   ['lycee','Bac STMG','Bac technologique','Un bac technologique, pas un bac général.'],
   ['prepa','Pas de prépa','Direction la fac','Une licence à l’université plutôt qu’une classe préparatoire.'],
   ['licence','Licence MIASHS, maths, économie et finance','Université de Lille','Une licence de maths appliquées aux sciences sociales, ouverte à tous les bacs.',['miashs','l3maths']],
   ['master','M1 maths appliquées','Université Paris Dauphine-PSL','Probabilités, statistique et finance, avant de se spécialiser.','m1maths'],
   ['master','M2 actuariat','Université Paris Dauphine-PSL','La dernière année du cursus d’actuaire.','m2act'],
   ['stage','Stage en ALM, actuariat financier','Nexialog Consulting','Modéliser l’actif et le passif d’un assureur, avec les règles de Solvabilité II.','act_fin']
  ],
  note:'Un bac technologique n’empêche pas les maths : la licence MIASHS mène jusqu’au master actuariat.'},
 {name:'A. C.',hook:'De la prépa ECS à actuaire produit chez Alan',metier:'act_sante',
  sum:[['Lycée','Non indiqué'],['Prépa','ECS, lycée Albert-Schweitzer (Le Raincy)'],['Écoles','HEC Paris · ENSAE Paris'],['Stages','+Simple · Swiss Life France · Balance Re · AXA France (alternance)']],
  steps:[
   ['prepa','Prépa ECS','Lycée Albert-Schweitzer, Le Raincy','La classe préparatoire économique et commerciale, avant les grandes écoles.','ecg'],
   ['ecole','Double diplôme HEC Paris & ENSAE Paris','Spécialisation actuariat à l’ENSAE','Deux grandes écoles en même temps : commerce à HEC, maths appliquées et actuariat à l’ENSAE.',['commerce','inge']],
   ['stage','Stage en data science','+Simple','Un premier stage dans une start-up de l’assurance.','ds'],
   ['stage','Stage en actuariat','Swiss Life France','Des études actuarielles chez un assureur vie.','act_vie'],
   ['stage','Stage en réassurance','Balance Re, Londres','La réassurance : assurer les assureurs.','act_reass'],
   ['stage','Alternance en réassurance','AXA France','L’alternance en fin d’études, dans l’équipe rentabilité et réassurance.','act_reass'],
   ['job','Actuaire','EB Partners','Un premier poste d’actuaire dans un cabinet de conseil.','act_conseil'],
   ['job','Actuaire produit','Alan','Le poste actuel : actuaire produit chez Alan.','act_sante']
  ],
  note:'Le double diplôme HEC-ENSAE : commerce et maths appliquées, jusqu’à diriger l’actuariat chez Alan.'},
 {name:'J. M.',hook:'De Polytechnique et Columbia à Alan',metier:'act_sante',
  sum:[['Lycée','Non indiqué'],['Prépa','Maths, lycée Hoche (Versailles)'],['Écoles','École polytechnique · Columbia Engineering'],['Stages','Collège Lamartine · Naval Group · Faurecia · Northeast Big Data Innovation Hub']],
  steps:[
   ['prepa','Prépa maths','Lycée Hoche, Versailles','Deux ans de classe préparatoire scientifique, pour les concours des grandes écoles.','mpsi'],
   ['ecole','École polytechnique','Diplôme d’ingénieur, data science','Une grande école d’ingénieur généraliste, après la prépa.','inge'],
   ['stage','Stage d’enseignement','Collège Lamartine, Bischheim','Enseigner les maths et la physique à des collégiens.'],
   ['stage','Stage ingénieur','Naval Group','Modéliser numériquement un équipement de sous-marin.'],
   ['stage','Stage de recherche','Faurecia','Analyser des données de production et construire des tableaux de bord.','data_analyst'],
   ['master','MS in Data Science','Columbia Engineering','Un master de science des données dans une université américaine.','mia'],
   ['stage','Projet data science','Columbia · Northeast Big Data Innovation Hub','Un projet de data science appliqué, pendant le master.','ds'],
   ['job','Actuaire','Alan','Le premier poste, chez l’assureur santé Alan.','act_sante']
  ],
  note:'Un parcours international, entre la France et les États-Unis, qui mène chez Alan.'},
 {name:'A. R.',hook:'De la biologie à Polytechnique, puis Alan',metier:'act_sante',
  sum:[['Lycée','Non indiqué'],['Prépa','BCPST, lycée Marcelin-Berthelot'],['Écoles','École polytechnique · AgroParisTech'],['Stages','Cité éducative de Creil · Eurofins · Institut Helmholtz · Symrise · Collège de France']],
  steps:[
   ['prepa','Prépa BCPST','Lycée Marcelin-Berthelot','La classe préparatoire biologie, chimie, physique et sciences de la Terre.'],
   ['ecole','École polytechnique','Diplôme d’ingénieur, biologie','Une grande école d’ingénieur, avec une spécialisation en biologie.','inge'],
   ['stage','Stage de formation humaine','Cité éducative de Creil','La première année de Polytechnique commence par un stage de formation humaine.'],
   ['stage','Stage sécurité et environnement','Eurofins','Améliorer la sécurité d’un site de production.'],
   ['stage','Stage de recherche','Institut Helmholtz, Sarrebruck','Chercher de nouvelles molécules antibactériennes.'],
   ['ecole','AgroParisTech','Double diplôme, biotechnologies','Une deuxième école, spécialisée en biotechnologies.','spe_inge'],
   ['stage','Stage en financement de l’innovation','Symrise','Financer les projets de recherche d’une entreprise d’arômes et parfums.'],
   ['stage','Stage en statistique','Collège de France','Analyser statistiquement des données cliniques.','data_analyst'],
   ['job','Insurance Graduate Program','Alan','Un programme pour jeunes diplômés chez Alan, l’assureur santé.','act_sante']
  ],
  note:'Partie de la biologie en prépa BCPST, passée par Polytechnique et AgroParisTech, jusqu’à l’assurance chez Alan.'},
 {name:'F. M.',hook:'De l’ENSAE à Alan, via la finance quantitative et la data',metier:'act_sante',
  sum:[['Lycée','Lycée Alain (Le Vésinet), bac spécialité maths'],['Prépa','MPSI puis MP*, lycée Pasteur (Neuilly-sur-Seine)'],['Écoles','ENSAE Paris · UC Berkeley'],['Stages','IG · Exane BNP Paribas · Milliman · AXA · American Century Investments']],
  steps:[
   ['lycee','Bac, spécialité maths','Lycée Alain, Le Vésinet','Un lycée en section européenne allemand, avec les maths comme point fort.','spe-maths'],
   ['prepa','MPSI puis MP*','Lycée Pasteur, Neuilly-sur-Seine','Deux ans de classe préparatoire maths-physique, pour les concours des grandes écoles.','mpsi'],
   ['ecole','ENSAE Paris','Statistique, maths appliquées et économie','Une grande école de statistique, qui forme des actuaires, des data scientists et des quants.','inge'],
   ['stage','Stage d’été en analyse de données','IG · Düsseldorf','Un premier contact avec les marchés : étudier en statistique l’activité de trading des clients.','data_analyst'],
   ['stage','Projet d’un an en gestion de portefeuille','Exane BNP Paribas','Un projet d’école avec une banque : stratégies de trading et méthodes de classement.','gerant'],
   ['stage','Stage en R&D, modélisation financière','Milliman','Construire un générateur de scénarios économiques : simuler taux, inflation et marchés pour les assureurs.','act_fin'],
   ['stage','Stage en gestion des risques','AXA France','Améliorer les outils qui projettent les engagements d’un assureur en prévoyance et en retraite.','act_sante'],
   ['master','Master of Financial Engineering','UC Berkeley, Haas School of Business','Un master de finance quantitative en Californie, en parallèle de la fin de l’ENSAE.','mfin'],
   ['stage','Stage en allocation d’actifs','American Century Investments · Mountain View','Un modèle pour prédire si les petites entreprises feront mieux que les grandes en bourse.','quant_res'],
   ['job','Quantitative Analyst','American Century Investments · Mountain View','Prévoir les marchés avec l’économétrie et le machine learning, et répartir un portefeuille multi-actifs.','quant_res'],
   ['job','Data Scientist & Consultant','Milliman France','Retour à Paris : des missions de data science pour des assureurs, dans un cabinet de conseil en actuariat.','ds'],
   ['job','Data Lead, puis Head of Data & Insurance','Gaia · Paris et Londres','Diriger la data et l’assurance d’une start-up qui assure les parcours de fertilité.',['ds','act_sante']],
   ['job','Actuaire','Alan','Le poste actuel, dans l’équipe produits d’assurance d’Alan.','act_sante']
  ],
  note:'Prépa, ENSAE et Berkeley, puis la finance quantitative en Californie, la data science et l’assurance santé : un parcours qui montre à quel point ces métiers sont reliés.'},
 {name:'A. V.',hook:'De la médecine aux maths, en passant par Centrale',
  steps:[
   ['sante','PACES, première année de médecine','Université Paris Cité (ex-Descartes) · plutôt qu’une double licence maths-physique à Cergy','Sur Parcoursup, il cède à la pression de son entourage et choisit la médecine.'],
   ['sante','Deuxième année de médecine','Université Paris Cité · redoublée','Plus que du par-cœur, plus de réflexion scientifique : il décide de se réorienter.'],
   ['licence','Licence MIASHS, parcours économie','Réorientation après la médecine','Refusé dans les licences de sciences, il est accepté en MIASHS et y découvre qu’il adore les maths.','miashs'],
   ['licence','L2 maths','Sorbonne Université (Jussieu)','L’économie l’intéresse moins que les maths : il passe en licence de maths.','lmaths'],
   ['licence','L3 maths','Sorbonne Université · top 20 sur plus de 200 élèves','Il travaille sérieusement, et apprend seul la physique de prépa MPSI puis MP en parallèle.','l3maths'],
   ['ecole','CentraleSupélec','Admis par le concours universitaire · première année validée','Une grande école d’ingénieur généraliste, accessible après une licence.','inge'],
   ['master','M1 maths','Sorbonne Université (Jussieu) · retour à la fac','Il préfère la rigueur scientifique de la fac et y revient après Centrale.','m1maths'],
   ['master','M2 maths & IA (MS2A)','Sorbonne Université','Un master en intelligence artificielle.','mia']
  ],
  words:[
   'Je me sentais très bien à la fac : l’enseignement y était de haut niveau, contrairement aux idées reçues sur la fac et la prépa.',
   'Renseigne-toi sur les formations et les passerelles, et fais plus confiance à ton instinct qu’à ton entourage. À l’époque, je ne connaissais que la prépa et je voyais les licences comme des voies de garage, ce qui était stupide. Pour la médecine comme pour Centrale, je sentais que ça ne me correspondait pas, mais la pression familiale m’a fait reculer. J’y ai perdu un temps fou.',
   'Prends en compte le milieu dans lequel tu vas évoluer. En France, il y a une forte mentalité de castes et de prestige liée au nom des écoles, comme des titres de noblesse, bien moins forte dans le reste du monde. Si c’était à refaire, j’aurais postulé en master à l’étranger plutôt que de perdre mon temps à préparer les concours universitaires.',
   'Sois toujours ouvert à l’inconnu. Pour se spécialiser sans risquer de se tromper, il faut avoir exploré. Si j’avais appris à programmer au lycée, et si je m’étais renseigné sur les cours de maths, de physique ou d’info à la fac, j’aurais su plus tôt ce que je voulais faire et j’aurais économisé trois années. Quand on vient d’un milieu ouvrier, on n’a souvent personne pour nous faire découvrir les choses : c’est à nous de nous bouger. Il ne faut pas être passif dans son orientation, comme je l’ai été.'
  ],
  note:'Parti en médecine sous la pression de son entourage, il trouve sa voie en maths à la fac, passe par CentraleSupélec et revient à l’université pour un master en IA.'},
 {name:'F. O.',hook:'Du Cameroun à l’ENSAE, de la statistique à l’actuariat',metier:'act_fin',
  steps:[
   ['prepa','Classes préparatoires, sciences de l’ingénieur','ENSP de Yaoundé, Cameroun','Deux ans de maths, physique, informatique et chimie.','mpsi'],
   ['ecole','Diplôme de professeur de maths','ENS de Yaoundé','En parallèle, une école qui forme les professeurs du secondaire.'],
   ['stage','Enseignant stagiaire de maths','Lycées du Cameroun · de la seconde à la terminale','Enseigner les maths à des lycéens.'],
   ['ecole','Technicien supérieur de la statistique','ISSEA-CEMAC, Yaoundé · major de promotion','Une école de statistique pour l’Afrique centrale.'],
   ['stage','Analyste de données','Ministère des Finances du Cameroun · Trésor public','Prévoir les dettes de l’État avec des séries temporelles.','data_analyst'],
   ['licence','Licence ingénierie économique','Université de Dschang · major de L3','Économie, statistique, économétrie et maths financières.'],
   ['ecole','Ingénieur statisticien économiste','ISSEA-CEMAC','Le diplôme d’ingénieur de l’école, en statistique et en économie.','inge'],
   ['stage','Statisticien','Ministère de la Fonction publique du Cameroun','Cartographier les postes de la fonction publique et construire des tableaux de bord.','data_analyst'],
   ['master','Master en ingénierie financière, à distance','WorldQuant University','Un master en ligne de finance quantitative.','mfin'],
   ['ecole','ENSAE Paris','Actuariat, finance et data science','Une grande école de statistique, en France.','inge'],
   ['stage','Projet de statistique appliquée','BNP Paribas Cardif · assurance vie','Prédire les arbitrages des clients en assurance vie.','act_vie'],
   ['stage','Modélisation du risque de taux','Bpifrance','Simuler des taux d’intérêt, même négatifs, pour les fonds de garantie.','act_fin'],
   ['master','Master de maths appliquées, finance quantitative et actuariat','Institut Polytechnique de Paris','Un master de recherche, en parallèle de la fin de l’ENSAE.','mfin'],
   ['stage','Stage R&D en actuariat : risque cyber et IA','Nexialog Consulting','Mesurer le risque cyber avec des scénarios et de l’IA.','act_nonvie'],
   ['job','Consultant actuaire, ALM et data science','Nexialog Consulting','Piloter l’actif et le passif des assureurs, avec Solvabilité II.','act_fin']
  ],
  note:'Prof de maths, statisticien puis ingénieur au Cameroun, avant l’ENSAE et l’actuariat à Paris.'},
 {name:'L. M.',hook:'De la prépa MP* à actuaire chez SCOR',metier:'act_reass',
  steps:[
   ['lycee','Bac, spé maths et physique','Lycée Condorcet, Paris','Avec l’option informatique.','spe-maths'],
   ['prepa','MPSI puis MP*','Lycée Chaptal, Paris','Deux ans de classe préparatoire maths-physique, option informatique.','mpsi'],
   ['stage','Assistante juridique, assurance vie','Prévoir · un mois d’été','Participer à la rédaction de contrats d’assurance vie.'],
   ['licence','L3 actuariat','ISUP (Sorbonne Université) · après la prépa','L’entrée à l’école d’actuariat, directement après la prépa.','l3act'],
   ['master','M1 actuariat','ISUP','La suite du cursus d’actuaire.','m1act'],
   ['stage','Stage en actuariat vie','SCOR · Life & Health, tarification','La réassurance vie et santé : assurer les assureurs.','act_reass'],
   ['master','M2 actuariat en alternance','ISUP · alternance chez SCOR','La dernière année, en entreprise et à l’école, en présidant le BDE de l’ISUP.','m2act'],
   ['job','Actuaire vie','SCOR · Life & Health, tarification et analyse d’expérience','Le premier poste, dans l’équipe de son alternance.',['act_vie','act_reass']]
  ],
  note:'Prépa MP*, école d’actuariat puis alternance : le chemin le plus direct vers l’actuariat.'},
 {name:'S. C.',hook:'Ingénieur à Télécom Paris et actuaire à l’ISUP, en même temps',metier:'act_reass',
  steps:[
   ['lycee','Bac S, section européenne','Sévigné, Paris · mention très bien','Un bac scientifique.','spe-maths'],
   ['prepa','Prépa maths','Lycée Saint-Louis, Paris','Deux ans de classe préparatoire scientifique.','mpsi'],
   ['ecole','Télécom Paris','Diplôme d’ingénieur : cloud, réseaux, sécurité, data et IA','Une grande école d’ingénieur du numérique.','inge'],
   ['master','Cursus d’actuaire en parallèle','ISUP (Sorbonne Université) · jusqu’au M2','En même temps que Télécom : la réassurance, les risques climatiques et cyber.',['l3act','m2act']],
   ['stage','Stage en sécurité informatique','Groupama Asset Management','Analyser les risques cyber et la nouvelle réglementation DORA.'],
   ['stage','Stage en modélisation du risque cyber','Dattak','Modéliser les catastrophes cyber à partir des sinistres passés.','act_nonvie'],
   ['master','Semestre en informatique','Polytechnique Montréal, Canada','Sécurité du cloud et intelligence artificielle, au Québec.'],
   ['stage','Stage de fin d’études en réassurance dommages','SCOR · P&C Analytics','Mesurer l’accumulation des risques d’ouragan aux États-Unis.','act_reass'],
   ['job','Analyste en réassurance dommages','Aon · P&C Reinsurance Analytics','Tarifer la réassurance (cyber, dommages, auto) et diriger la modélisation du risque cyber.','act_reass'],
   ['job','Chargé de cours en maths actuarielles','Sorbonne Université','En parallèle, enseigner l’introduction aux maths actuarielles.']
  ],
  note:'Deux diplômes en même temps, informatique et actuariat, pour se spécialiser dans le risque cyber.'}
,
 {name:'Y. Y.',hook:'De la physique en Chine à Polytechnique et l’IA',metier:'ai_res',
  steps:[
   ['licence','Licence de physique','Université Huazhong (HUST), Wuhan, Chine','Une formation tournée vers la physique théorique, avec un double cursus complet en philosophie.'],
   ['licence','Semestre d’échange en physique','Leibniz Universität Hannover, Allemagne','Quelques mois de physique en Allemagne, pendant la licence.'],
   ['ecole','École polytechnique','Diplôme d’ingénieur, maths et informatique','Maths appliquées, informatique et deep learning, en France.','inge'],
   ['stage','Stage en IA générative','Tiime','Régler automatiquement un assistant qui répond aux mails grâce à l’IA.','ai_eng'],
   ['stage','Stage en data science et IA','L’Oréal','Regrouper automatiquement des milliers de textes et construire des assistants IA.',['ds','ai_eng']],
   ['master','M2 maths & IA (MS2A)','Sorbonne Université · label maths-info intensif','En parallèle de la dernière année à Polytechnique.','mia']
  ],
  note:'Physicien en Chine, puis Polytechnique et la Sorbonne : les maths mènent de la physique à l’IA.'},
 {name:'B. H.',hook:'D’une école d’ingé post-bac à l’actuariat',metier:'act_fin',
  steps:[
   ['lycee','Bac S','Collège-lycée Paul-Claudel-d’Hulst, Paris','Un bac scientifique.','spe-maths'],
   ['prepa','Pas de prépa','Une école d’ingénieur dès le bac','L’ESILV recrute directement après le bac, pour 5 ans.'],
   ['ecole','ESILV','École d’ingénieur post-bac, Paris-La Défense','Une école d’ingénieur en 5 ans, avec une majeure actuariat.','ingepb'],
   ['stage','Assistant logistique','Monoprix','Un premier stage, loin des maths.'],
   ['stage','Assistant manager','Café Joyeux','Encadrer une équipe d’une dizaine de personnes en situation de handicap.'],
   ['licence','Semestre d’échange','Chung-Ang University, Séoul, Corée du Sud','Un semestre d’ingénierie en Corée du Sud.'],
   ['stage','Chargé d’études actuarielles','Crédit Agricole Assurances','Analyser la rentabilité des contrats de grandes entreprises, puis l’effet de nouvelles mesures sur le portefeuille.'],
   ['master','DUAS, diplôme d’actuaire','Université de Strasbourg · double diplôme avec l’ESILV','Le cursus d’actuaire de Strasbourg, en parallèle de la fin de l’ESILV.',['m1act','m2act']],
   ['stage','Stage en R&D actuariat, modélisation ALM','Nexialog Consulting','Modéliser l’actif et le passif des assureurs.','act_fin'],
   ['stage','Alternance en R&D actuariat','Nexialog Consulting · métamodélisation et ALM','La dernière année du DUAS, en entreprise et à l’université.','act_fin']
  ],
  note:'Une école d’ingé post-bac, un double diplôme d’actuaire à Strasbourg, puis l’alternance en conseil.'},
 {name:'A. M.',hook:'Ingénieur des Mines, école de commerce, puis l’actuariat',metier:'act_nonvie',
  steps:[
   ['lycee','Bac','Lycée Saint-Jean-de-Passy, Paris','Un bac général.','spe-maths'],
   ['prepa','MP2I puis PSI*','Lycée Fénelon Sainte-Marie, Paris','Deux ans de classe préparatoire scientifique, pour les concours des grandes écoles.','mpsi'],
   ['ecole','Double diplôme Mines Saint-Étienne & emlyon','Ingénieur civil des Mines + Programme Grande École','Deux écoles en même temps : une école d’ingénieur et une école de commerce.',['inge','commerce']],
   ['stage','Assistant service après-vente','Bell & Ross · horlogerie','Démonter et remonter des montres.'],
   ['stage','Stage en audit financier','Deloitte, Londres','Auditer les filiales britanniques d’entreprises françaises.'],
   ['stage','Data scientist','Exiom Partners','Créer une assurance qui protège les revenus publicitaires des sites web, et la tarifer par simulation.',['ds','act_nonvie']],
   ['stage','Stage en data science','Allianz Trade, Hambourg','Prédire les annulations de factures d’un assureur-crédit.','ds'],
   ['master','Master en actuariat','ISUP (Sorbonne Université) · à partir de 2026','Le cursus d’actuaire, en fin de double diplôme.',['m1act','m2act']]
  ],
  note:'Prépa, Mines et école de commerce, puis l’actuariat : les maths et la finance se combinent.'}
];
/* Logos : nom tel qu'écrit dans les étapes → fichier dans img/logos. */
const LOGOS=[['Sorbonne','sorbonne','Sorbonne Université'],['ISUP','isup'],['Université Clermont Auvergne','uca'],['UPEC','upec'],['Dauphine','dauphine','Université Paris Dauphine-PSL'],['École polytechnique','polytechnique'],['Observatoire de Paris','obspm'],['Université de Lille','lille'],['HEC','hec','HEC Paris'],['ENSAE','ensae','ENSAE Paris'],['Mines Paris','mines','Mines Paris – PSL'],['Columbia','columbia','Columbia University'],['Stanford','stanford','Stanford University'],['AgroParisTech','agroparistech'],['Collège de France','cdf'],['Berkeley','berkeley','UC Berkeley'],['Université Paris Cité','uparis'],['CentraleSupélec','centrale'],['MIT','mit'],['Helmholtz','helmholtz','Institut Helmholtz'],
 ['addactis','addactis'],['Nexialog','nexialog','Nexialog Consulting'],['PwC','pwc'],['Alan','alan'],['Mayane','mayane','Mayane Labs'],['Allianz','allianz'],['+Simple','plussimple'],['Swiss Life','swisslife'],['Balance Re','balancere'],['AXA','axa'],['EB Partners','ebpartners'],['IBM','ibm','IBM','svg'],['Gendarmerie','gendarmerie','Gendarmerie nationale'],['echOpen','echopen'],['ecosystem','ecosystem'],['Naval Group','naval'],['Faurecia','faurecia'],['Northeast Big Data','nebdhub','Northeast Big Data Innovation Hub'],['La Maison Partners','lamaison'],['Simon-Kucher','simonkucher','Simon-Kucher'],['Eurofins','eurofins'],['Symrise','symrise'],['IG','ig'],['Exane','exane','Exane BNP Paribas'],['Milliman','milliman'],['American Century','aci','American Century Investments'],['Gaia','gaia'],
 ['ENSP de Yaoundé','ensp','École nationale supérieure polytechnique de Yaoundé'],['ENS de Yaoundé','ensy','École normale supérieure de Yaoundé'],['Université de Dschang','dschang'],['WorldQuant','wqu','WorldQuant University'],['Institut Polytechnique de Paris','ipparis'],['BNP Paribas','exane','BNP Paribas'],['Bpifrance','bpi','Bpifrance','svg'],['SCOR','scor'],['Télécom Paris','telecom'],['Polytechnique Montréal','polymtl'],['Aon','aon'],['Dattak','dattak'],['Groupama','groupama'],['Hannover','hannover','Leibniz Universität Hannover'],['Tiime','tiime'],['L’Oréal','loreal','L’Oréal','svg'],['ESILV','esilv'],['Université de Strasbourg','unistra'],['Chung-Ang','cau','Chung-Ang University'],['Crédit Agricole Assurances','caa'],['Café Joyeux','cafejoyeux'],['Monoprix','monoprix'],['Mines Saint-Étienne','minesse'],['emlyon','emlyon','emlyon business school'],['Bell & Ross','bellross'],['Deloitte','deloitte'],['Exiom','exiom','Exiom Partners']]
 .map(([k,f,n,ext])=>({re:new RegExp('(?<![\\p{L}+])'+k.replace(/[+]/g,'\\+')+'(?![\\p{L}])','u'),f,n:n||k,src:`img/logos/${f}.${ext||'png'}`}));
/* Les logos d'un texte, dans l'ordre où les noms apparaissent, sans doublon. */
function logosOf(txt){const seen=new Set();return LOGOS.map(L=>{const m=txt.match(L.re);return m?{L,i:m.index}:null}).filter(Boolean).sort((a,b)=>a.i-b.i).map(x=>x.L).filter(L=>!seen.has(L.f)&&seen.add(L.f))}
/* Les écoles et universités affichées en haut de la page Parcours, dans cet ordre. */
const P_SCHOOLS=['polytechnique','mines','hec','ensae','isup','sorbonne','dauphine','columbia','stanford','mit','berkeley','centrale','agroparistech','telecom','ipparis','polymtl','esilv','minesse','emlyon'];
const logoImg=L=>`<img src="${L.src}" alt="${L.n}" title="${L.n}" loading="lazy">`;
const pSlug=n=>'parcours-'+n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
const pInit=n=>n.replace(/\./g,'').split(' ').filter(w=>w&&w[0]===w[0].toUpperCase()).map(w=>w[0]).join('');
function pOpen(id){if(N[id].job){openJob(id);return}if($('#carte'))openDetail(id);else location.href='carte.html?sel='+encodeURIComponent(id)}
const pTo=to=>(to?[].concat(to):[]).filter(id=>N[id]).map(id=>`<button class="plink" data-open="${id}" style="--mc:${ncol(id)}" title="Voir sur la carte">${N[id].job?'Métier : ':''}${N[id].t}</button>`).join('');
function renderParcours(){
 if(!$('#pcards'))return;
 const nav=`<div class="pnav reveal">${PARCOURS.map(p=>{const J=JOBS[p.metier];return `<a class="pperson" href="#${pSlug(p.name)}" style="--fc:${J?FAM[J.fam].c:'var(--coral)'}"><span class="pav sm">${pInit(p.name)}</span><span><b>${p.name}</b><small>${J?J.t:'Témoignage'}</small></span></a>`}).join('')}</div>`;
 const by={};PARCOURS.forEach(p=>logosOf(p.steps.map(([,t,d])=>t+' · '+(d||'')).join(' · ')).forEach(L=>{if(P_SCHOOLS.includes(L.f))(by[L.f]=by[L.f]||{L,ps:[]}).ps.push(p)}));
 const schools=`<div class="pschools reveal"><p class="pschools-intro">Voici quelques parcours venant de différentes écoles, qui mènent aux métiers des maths appliquées : actuariat, data et finance quantitative.</p><div class="pschool-list">${P_SCHOOLS.filter(f=>by[f]).map(f=>{const {L,ps}=by[f];return `<a class="pschool" href="#${pSlug(ps[0].name)}" title="${ps.map(p=>p.name).join(', ')}">${logoImg(L)}<b>${L.n}</b></a>`}).join('')}</div></div>`;
 $('#pcards').innerHTML=schools+nav+PARCOURS.map(p=>{const J=JOBS[p.metier],F=J&&FAM[J.fam];return `<article class="pcard reveal" id="${pSlug(p.name)}">
  <header><div class="pav">${pInit(p.name)}</div><div class="phead"><h3>${p.name}</h3><p>${p.hook}</p>${(()=>{const ls=logosOf(p.steps.map(([,t,d])=>t+' · '+(d||'')).join(' · '));return ls.length?`<div class="prow">${ls.map(logoImg).join('')}</div>`:''})()}</div>
   ${J?`<button class="pmet" data-open="${p.metier}" style="--fc:${F.c}"><small>Métier associé · ${F.l}</small><b>${J.t}</b><span>Voir la fiche →</span></button>`:''}</header>
  <ol class="psteps">${p.steps.map(([k,t,d,e,to])=>`<li style="--kc:${KIND[k][1]}"><span class="pk">${KIND[k][0]}</span>${(()=>{const ls=logosOf(t+' · '+(d||''));return ls.length?`<p class="haslogo"><span class="plogos">${ls.map(logoImg).join('')}</span><span><b>${t}</b>${d?` · ${d}`:''}</span></p>`:`<p><b>${t}</b>${d?` · ${d}`:''}</p>`})()}<span class="plinks">${pTo(to)}</span></li>`).join('')}</ol>
  ${p.words?`<div class="pwords"><h4>Son témoignage</h4>${p.words.map(w=>`<blockquote>« ${w} »</blockquote>`).join('')}</div>`:''}
 </article>`}).join('');
 $('#pcards').querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>pOpen(b.dataset.open));
}
/* ================= GLOBAL ================= */
function setupReveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.reveal').forEach(r=>io.observe(r))}
function setupNav(){
 const page=location.pathname.split('/').pop()||'index.html';
 $$('nav .links a').forEach(l=>l.classList.toggle('active',l.getAttribute('href').split('?')[0]===page));
 addEventListener('scroll',()=>{const h=document.documentElement,p=$('#progress');if(p)p.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
}
function setupQR(){
 if(!$('#qr')||!$('#qrurl'))return;
 const url=location.protocol.startsWith('http')?new URL('index.html',location.href).href:DEFAULT_URL;$('#qrurl').textContent=url.replace(/^https?:\/\//,'');
 if(window.QRCode)new QRCode($('#qr'),{text:url,width:200,height:200,colorDark:'#0a0b14',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});else $('#qr').style.display='none';
}

/* ================= TESTE-TOI ================= */
function setupBT(){
 const cards=$$('.ad.bt');if(!cards.length)return;
 const eq=()=>{cards.forEach(c=>c.style.minHeight='');const h=Math.max(...cards.map(c=>c.offsetHeight));cards.forEach(c=>c.style.minHeight=h+'px')};
 cards.forEach(c=>{const d=c.querySelector('details');if(!d)return;d.querySelector('summary').addEventListener('click',e=>{e.preventDefault();
  const box=$('#mbox');box.classList.remove('wide','study');$('#modal').classList.remove('light');
  box.innerHTML=`<button class="x" aria-label="Fermer">✕</button><span class="fiche-dom" style="color:var(--lime)">Question ${c.querySelector('.n').textContent}</span><h3 class="bt-q">${c.querySelector('h3').innerHTML}</h3><div class="bt-ans"><h4>Réponse</h4><p>${d.querySelector('p').innerHTML}</p></div>`;
  $('#modal').classList.add('open');document.body.style.overflow='hidden';box.querySelector('.x').onclick=closeModal;box.scrollTop=0})});
 eq();let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(eq,120)});if(document.fonts)document.fonts.ready.then(eq);addEventListener('load',eq);
}
renderMap();applyFold();renderShortcuts();renderParcours();renderJobs();showPanel(null);setupSalary();setupReveal();setupNav();setupQR();setupBT();
const selParam=new URLSearchParams(location.search).get('sel');if(selParam&&N[selParam]&&$('#mapInner'))setTimeout(()=>select(selParam,true),400);
function syncTheme(){$('#theme').textContent=document.documentElement.dataset.theme==='light'?'☾':'☀'}
syncTheme();
$('#theme').onclick=()=>{const t=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}syncTheme()};
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(drawEdges,120)});
requestAnimationFrame(drawEdges);if(document.fonts)document.fonts.ready.then(drawEdges);addEventListener('load',drawEdges);
