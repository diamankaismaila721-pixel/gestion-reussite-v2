import { CourseChapter } from '../../types';

export const MANAGEMENT_ORG_A: CourseChapter[] = [
  // =========================================================================
  // ORGANISATION & MANAGEMENT — CHAPITRE 1
  // =========================================================================
  {
    id: 'mgt-ch1',
    subjectId: 'management',
    order: 1,
    title: 'Comprendre les organisations et les formes d’entreprise',
    readTimeMinutes: 14,
    introduction:
      'Qu’y a-t-il de commun entre une boutique de quartier à Médina, la Sonatel, un hôpital public à Dakar, une coopérative de pêcheurs à Mbour et une ONG éducative ? Toutes sont des ORGANISATIONS : des collectifs humains coordonnés qui mobilisent des ressources pour atteindre un but commun. Ce chapitre permet de classifier n’importe quelle organisation selon sa finalité, son secteur, sa taille et sa forme juridique OHADA afin d’en comprendre le fonctionnement réel.',
    objectives: [
      'Définir une organisation et identifier ses 4 composantes clés (finalité, ressources, division du travail, règles de coordination).',
      'Distinguer entreprises privées lucratives, organisations publiques et organisations de l’économie sociale et solidaire (ONG, associations, coopératives).',
      'Classer les entreprises par secteur d’activité (primaire, secondaire, tertiaire, quaternaire) et par taille (TPE, PME, GE).',
      'Comparer les principales formes juridiques dans l’espace OHADA (entreprise individuelle, GIE, SARL, SA, SAS).'
    ],
    sections: [
      {
        heading: 'I. Qu’est-ce qu’une organisation ?',
        paragraphs: [
          'Une organisation est un ensemble structuré et durable de personnes qui unissent et coordonnent leurs efforts à l’aide de ressources matérielles, financières et informationnelles pour atteindre des objectifs communs qu’un individu isolé ne pourrait pas réaliser seul. Quatre traits caractérisent toute organisation : un but ou une finalité précise, une division des tâches, une structure de pouvoir/coordination et des règles durables.',
          'On distingue trois grands types d’organisations selon leur finalité :\n• Entreprises privées (finalité lucrative) : créer de la richesse et dégager un profit durable tout en satisfaisant un besoin client (ex. boutique, boulangerie, PME industrielle, banque).\n• Organisations publiques (finalité d’intérêt général) : fournir des services publics non marchands (écoles publiques, hôpitaux, mairie, armée) ou gérer des missions stratégiques.\n• Associations, ONG et coopératives (finalité non lucrative ou sociale) : défendre une cause, aider une communauté ou partager équitablement les bénéfices entre membres (coopératives agricoles).'
        ]
      },
      {
        heading: 'II. Classifications économiques et statut juridique OHADA',
        paragraphs: [
          'Classification par secteur (Colin Clark) : primaire (agriculture, pêche, élevage, mines : arachide, phosphate), secondaire (industrie, transformation, BTP : Sococim, huilerie), tertiaire (commerce, transport, banques, télécoms, santé). On ajoute souvent le quaternaire (numérique, recherche, IA).',
          'Classification par taille au Sénégal/UEMOA : TPE (très petite entreprise, micro-commerce), PME/PMI (jusqu’à quelques centaines de salariés, véritable poumon de l’emploi local), Grande Entreprise (GE, fort capital et présence régionale ou internationale).',
          'Formes juridiques OHADA (Acte uniforme sur le droit des sociétés commerciales) :\n• Entreprise individuelle : pas de société distincte ; le patrimoine personnel du commerçant est en principe engagé (gestion simple, mais risque élevé).\n• GIE (Groupement d’Intérêt Économique) : très courant au Sénégal pour mutualiser les moyens entre artisans, commerçantes ou pêcheurs.\n• SARL (Société à Responsabilité Limitée) : forme reine des PME ; responsabilité limitée aux apports, gérée par un ou plusieurs gérants.\n• SA (Société Anonyme) : adaptée aux grands projets et à la cotation sur la BRVM ; capital minimal important, actionnaires, conseil d’administration ou administrateur général.\n• SAS (Société par Actions Simplifiée) : grande liberté statutaire, très prisée par les startups innovantes.'
        ]
      },
      {
        heading: 'III. Les parties prenantes et la finalité sociétale',
        paragraphs: [
          'Une entreprise ne rend pas compte uniquement à ses propriétaires (actionnaires). Selon la théorie des parties prenantes (Edward Freeman), elle interagit avec des parties prenantes internes (salariés, dirigeants, syndicats, associés) et externes (clients, fournisseurs, banques, État, collectivités locales, riverains). Intégrer les attentes sociales et environnementales s’appelle la Responsabilité Sociétale des Entreprises (RSE), aujourd’hui devenue un avantage concurrentiel majeur.'
        ]
      }
    ],
    definitions: [
      { term: 'Organisation', meaning: 'Collectif structuré de personnes mobilisant des ressources coordonnées pour atteindre un objectif commun durable.' },
      { term: 'Finalité lucrative / non lucrative', meaning: 'Lucrative : recherche de profit pour rémunérer les associés et réinvestir. Non lucrative : intérêt général, social ou communautaire.' },
      { term: 'Partie prenante (stakeholder)', meaning: 'Tout individu ou groupe pouvant affecter ou être affecté par les décisions d’une organisation (clients, salariés, État, riverains...).' },
      { term: 'RSE', meaning: 'Responsabilité Sociétale des Entreprises : intégration volontaire des préoccupations sociales, éthiques et écologiques dans la stratégie.' }
    ],
    workedExamples: [
      {
        title: 'Qualification complète d’une boulangerie SARL à Thiès',
        statement: 'La société « Pain Doré SARL » emploie 18 personnes, transforme la farine en pain vendu aux habitants et réalise 180 M FCFA de CA. Caractérisez-la sur tous les critères.',
        steps: [
          'Type : entreprise privée à finalité lucrative.',
          'Secteur : secondaire (fabrication/transformation alimentaire) avec activité de vente au détail.',
          'Taille : PME (18 salariés).',
          'Statut juridique : SARL (responsabilité limitée aux apports des associés).'
        ],
        result: 'Entreprise privée lucrative · Secteur secondaire · PME · SARL'
      },
      {
        title: 'Choix de forme juridique pour 3 jeunes entrepreneurs tech à Dakar',
        statement: 'Trois diplômés de DUT1 lancent une plateforme e-commerce avec 1 500 000 FCFA d’apport et prévoient l’entrée future d’investisseurs. Quelle forme privilégier ?',
        steps: [
          'Entreprise individuelle : exclue car il y a 3 associés.',
          'SARL : possible, protège les patrimoines personnels, mais statuts plus rigides pour lever des fonds.',
          'SAS : idéale car elle protège les patrimoines personnels ET offre une grande souplesse pour accueillir des investisseurs.'
        ],
        result: 'SAS (ou SARL pour démarrer simplement à moindre coût juridique)'
      },
      {
        title: 'Distinction entre parties prenantes internes et externes d’une banque',
        statement: 'Une banque commerciale à Dakar ouvre une nouvelle agence. Classez : guichetiers, BCEAO, clients déposants, actionnaires, quartier riverain.',
        steps: [
          'Internes : guichetiers (salariés) et actionnaires (propriétaires).',
          'Externes : BCEAO (régulateur), clients déposants, quartier riverain.'
        ],
        result: 'Internes : guichetiers, actionnaires | Externes : BCEAO, clients, riverains'
      }
    ],
    commonMistakes: [
      { mistake: 'Dire qu’une organisation publique ne crée pas de valeur.', why: 'Les écoles, routes et hôpitaux créent une valeur sociale indispensable même sans vendre au prix du marché.', tip: 'Distingue « production marchande » (prix) et « production non marchande » (impôts).' },
      { mistake: 'Confondre responsabilité limitée (SARL/SA) et absence totale de risque.', why: 'En cas de faillite, les associés perdent tout de même le montant de leur apport au capital.', tip: '« Limitée » signifie limitée AUX apports (le patrimoine privé personnel est protégé).' },
      { mistake: 'Classer une ONG dans le secteur privé lucratif.', why: 'Une ONG est privée mais à but NON lucratif (réinvestissement intégral dans la mission).', tip: 'Vérifie toujours qui s’approprie l’éventuel excédent.' }
    ],
    tdExercise: {
      title: 'Classification croisée de 4 organisations sénégalaises',
      scenario: 'On observe : (A) Mairie de Saint-Louis ; (B) Groupement des femmes transformatrices de céréales (GIE) ; (C) Sococim Industries SA ; (D) Boutique individuelle « Chez Ibrahima ».',
      data: [{ label: 'Critères', value: 'Type · Finalité · Secteur · Statut' }],
      questions: [
        'Classer chacune des 4 organisations selon son type et sa finalité.',
        'Préciser le secteur économique principal de B, C et D.',
        'Indiquer quelle organisation protège le moins le patrimoine personnel du créateur et expliquer pourquoi.'
      ],
      correction: [
        '1. A : publique, intérêt général. B : économie sociale/collective (GIE), mutualisation des moyens. C : privée, lucrative. D : privée, lucrative.',
        '2. B : secondaire (transformation). C : secondaire (industrie du ciment). D : tertiaire (commerce de détail).',
        '3. D (boutique individuelle) : en l’absence de société commerciale à responsabilité limitée, les dettes professionnelles peuvent exposer le patrimoine personnel de l’exploitant.'
      ]
    },
    example: {
      title: 'Synthèse — Typologie d’une PME industrielle',
      context: 'Qualification d’une boulangerie SARL de 18 salariés à Thiès.',
      data: [{ label: 'Statut', value: 'SARL OHADA' }, { label: 'Secteur', value: 'Secondaire' }],
      calculation: ['Lucrative + PME + Responsabilité limitée aux apports'],
      conclusion: 'Le choix de la forme juridique dépend du nombre d’associés, du capital et du risque.'
    },
    takeaways: [
      'Une organisation réunit des personnes coordonnées et des ressources vers un objectif commun.',
      'Trois familles : entreprises privées lucratives, organisations publiques, économie sociale (ONG/coopératives).',
      'Secteurs : primaire (nature), secondaire (transformation), tertiaire (services), quaternaire (numérique).',
      'Dans l’espace OHADA : entreprise individuelle, GIE, SARL, SA, SAS.',
      'SARL/SA/SAS limitent le risque financier des associés au montant de leurs apports.',
      'Le GIE est très utilisé au Sénégal pour regrouper les forces d’artisans ou commerçants.',
      'Les parties prenantes incluent acteurs internes (salariés, associés) et externes (clients, État, banques).',
      'La RSE intègre les dimensions sociale et environnementale dans la stratégie.'
    ],
    quizQuestions: [
      { id: 'mgt1-q1', subjectId: 'management', question: 'Une mairie est une organisation :', options: ['Privée lucrative', 'Publique à finalité d’intérêt général', 'Commerciale SA', 'Industrielle'], correctIndex: 1, explanation: 'Elle fournit des services publics non marchands.' },
      { id: 'mgt1-q2', subjectId: 'management', question: 'Quelle forme juridique est idéale pour une grande entreprise cotée sur la BRVM ?', options: ['Entreprise individuelle', 'SA (Société Anonyme)', 'Association', 'GIE'], correctIndex: 1, explanation: 'La SA permet de lever de vastes capitaux par émission d’actions.' },
      { id: 'mgt1-q3', subjectId: 'management', question: 'Une usine qui transforme l’arachide en huile appartient au secteur :', options: ['Primaire', 'Secondaire', 'Tertiaire', 'Public'], correctIndex: 1, explanation: 'Toute activité de transformation industrielle relève du secteur secondaire.' },
      { id: 'mgt1-q4', subjectId: 'management', question: 'Que signifie « responsabilité limitée aux apports » dans une SARL ?', options: ['On ne paie jamais ses fournisseurs', 'Les associés ne risquent que le capital investi (sauf faute grave)', 'L’État paie les dettes', 'Le profit est plafonné'], correctIndex: 1, explanation: 'Protection du patrimoine personnel.' },
      { id: 'mgt1-q5', subjectId: 'management', question: 'Lequel est une partie prenante EXTERNE ?', options: ['Un salarié', 'Le directeur général', 'Un fournisseur', 'Un associé'], correctIndex: 2, explanation: 'Le fournisseur est hors du périmètre juridique de l’entreprise.' },
      { id: 'mgt1-q6', subjectId: 'management', question: 'La forme très répandue au Sénégal permettant à des commerçantes de mutualiser leurs moyens est :', options: ['Le GIE', 'La banque centrale', 'La multinationale', 'La holding'], correctIndex: 0, explanation: 'Groupement d’Intérêt Économique.' },
      { id: 'mgt1-q7', subjectId: 'management', question: 'Le commerce de détail et le transport relèvent du secteur :', options: ['Primaire', 'Secondaire', 'Tertiaire', 'Agricole'], correctIndex: 2, explanation: 'Services et distribution.' },
      { id: 'mgt1-q8', subjectId: 'management', question: 'La RSE désigne :', options: ['Un impôt fiscal', 'La Responsabilité Sociétale des Entreprises', 'Un logiciel comptable', 'Un contrat de travail'], correctIndex: 1, explanation: 'Prise en compte des impacts sociaux, éthiques et environnementaux.' },
      { id: 'mgt1-q9', subjectId: 'management', question: 'Une ONG éducative poursuit une finalité :', options: ['Lucrative', 'Non lucrative / sociale', 'Boursière', 'Industrielle'], correctIndex: 1, explanation: 'Aucun bénéfice distribué à des propriétaires.' },
      { id: 'mgt1-q10', subjectId: 'management', question: 'Quelle forme est très souple pour des startups avec entrée future d’investisseurs ?', options: ['SAS', 'Entreprise individuelle', 'Coopérative', 'Mairie'], correctIndex: 0, explanation: 'La Société par Actions Simplifiée offre une grande liberté statutaire.' }
    ]
  },

  // =========================================================================
  // ORGANISATION & MANAGEMENT — CHAPITRE 2
  // =========================================================================
  {
    id: 'mgt-ch2',
    subjectId: 'management',
    order: 2,
    title: 'Analyser les activités et le fonctionnement de l’entreprise : activités principales et de soutien, chaîne de valeur de Porter, interactions entre production, marketing, RH, finance et comptabilité, processus organisationnels et création de valeur à l’ère du numérique',
    readTimeMinutes: 16,
    introduction:
      'Pourquoi deux entreprises qui achètent les mêmes matières premières obtiennent-elles des marges totalement différentes ? Parce que la valeur se crée à chaque maillon — de l’approvisionnement au service après-vente — et grâce à la coordination entre les fonctions internes. Ce chapitre présente la célèbre chaîne de valeur de Michael Porter, les synergies entre fonctions clés et l’impact transformateur du numérique (e-commerce, mobile money, ERP) au Sénégal.',
    objectives: [
      'Distinguer les 5 activités principales et les 4 activités de soutien dans la chaîne de valeur de Porter.',
      'Identifier où se crée la marge et l’avantage concurrentiel d’une PME.',
      'Expliquer les interactions concrètes entre Production, Marketing, RH, Finance et Comptabilité.',
      'Analyser comment les processus et outils numériques (Wave, ERP, WhatsApp Business, e-commerce) transforment la création de valeur.'
    ],
    sections: [
      {
        heading: 'I. La chaîne de valeur de Michael Porter',
        paragraphs: [
          'En 1985, Michael Porter propose un outil puissant pour décomposer toute entreprise en maillons créateurs de valeur. La MARGE est la différence entre la valeur totale perçue par le client (le prix qu’il accepte de payer) et le coût cumulé de toutes les activités nécessaires pour produire et livrer l’offre.',
          'Les 5 activités principales (le cœur du flux produit/client) :\n1. Logistique interne (entrante) : réception, stockage et manutention des matières premières.\n2. Production (opérations) : transformation des intrants en produits finis ou services.\n3. Logistique externe (sortante) : stockage fini, préparation des commandes, livraison aux clients.\n4. Commercialisation et ventes (marketing) : prix, publicité, force de vente, canaux de distribution.\n5. Services : installation, garantie, service après-vente (SAV), fidélisation.',
          'Les 4 activités de soutien (transversales, elles appuient tout le reste) :\n1. Infrastructure de l’entreprise : direction générale, comptabilité, finance, contrôle de gestion, juridique.\n2. Gestion des ressources humaines (GRH) : recrutement, formation, rémunération, climat social.\n3. Développement technologique : R&D, systèmes d’information, logiciels, automatisation.\n4. Approvisionnements : négociation et achat des matières, machines et prestations.'
        ]
      },
      {
        heading: 'II. Interactions entre fonctions clés de l’entreprise',
        paragraphs: [
          'Une entreprise ne fonctionne jamais en silos étanches : chaque fonction dépend des autres.\n• Marketing ↔ Production : le marketing prévoit la demande (ex. pic de ventes avant la Tabaski) et transmet les attentes qualité ; la production ajuste les capacités et les délais.\n• RH ↔ Toutes les fonctions : la GRH recrute les techniciens qualifiés, forme les commerciaux et motive les équipes.\n• Finance / Comptabilité ↔ Toutes les fonctions : la comptabilité enregistre fidèlement chaque opération (SYSCOHADA révisé) et calcule les coûts ; la finance veille à la trésorerie et valide les budgets marketing ou investissements industriels.'
        ]
      },
      {
        heading: 'III. Processus organisationnels et création de valeur à l’ère du numérique',
        paragraphs: [
          'Un processus est un enchaînement coordonné d’activités (ex. processus « commande → livraison → encaissement ») qui traverse plusieurs services pour délivrer un résultat à un client. Le numérique bouleverse chaque maillon de la chaîne de valeur au Sénégal : les paiements mobiles (Wave, Orange Money) accélèrent l’encaissement et réduisent le risque de caisse ; les ERP/logiciels de gestion relient instantanément ventes, stocks et comptabilité ; les réseaux sociaux (WhatsApp Business, Instagram, TikTok) permettent aux PME locales de vendre sans vitrine physique coûteuse ; les données clients permettent une personnalisation fine de l’offre.'
        ]
      }
    ],
    definitions: [
      { term: 'Chaîne de valeur (Porter)', meaning: 'Outil d’analyse décomposant l’entreprise en 5 activités principales et 4 activités de soutien pour identifier les sources d’avantage concurrentiel.' },
      { term: 'Activités principales / de soutien', meaning: 'Principales : créent directement le produit/service livré au client. Soutien : fournissent les ressources, outils et pilotage transversaux.' },
      { term: 'Processus organisationnel', meaning: 'Suite logique d’activités transversales transformant des intrants en résultat créateur de valeur pour le client.' },
      { term: 'Transformation numérique', meaning: 'Intégration des technologies digitales (paiement mobile, ERP, e-commerce, data) pour gagner en rapidité, coût et expérience client.' }
    ],
    workedExamples: [
      {
        title: 'Chaîne de valeur d’une PME de livraison de repas à Dakar',
        statement: 'Classez ces activités selon Porter : achat de légumes frais, cuisine centrale, livraison par scooter, gestion de la paie, application mobile de commande, service client WhatsApp.',
        steps: [
          'Achat de légumes : Approvisionnements (soutien).',
          'Cuisine centrale : Production / Opérations (principale).',
          'Livraison par scooter : Logistique externe (principale).',
          'Gestion de la paie : GRH (soutien).',
          'Application mobile : Développement technologique (soutien).',
          'Service client WhatsApp : Services / SAV (principale).'
        ],
        result: '3 activités principales + 3 activités de soutien clairement identifiées'
      },
      {
        title: 'Diagnostic d’un dysfonctionnement inter-fonctions',
        statement: 'Un magasin d’électronique lance une grande campagne Instagram (−25 %) sans prévenir les achats ni la comptabilité. Résultat : rupture de stock au bout de 2 jours et trésorerie tendue. Quelle leçon de coordination ?',
        steps: [
          'Rupture Marketing ↔ Approvisionnements/Production : le marketing doit partager ses prévisions avant la campagne.',
          'Tension Finance : une remise forte réduit la marge unitaire et exige un volume accru.',
          'Action corrective : mettre en place un processus mensuel S&OP réunissant Marketing, Stocks et Finance.'
        ],
        result: 'La performance globale dépend de l’alignement transversal des fonctions'
      },
      {
        title: 'Gain de valeur grâce au paiement mobile (Wave / Orange Money)',
        statement: 'Une boutique qui encaissait 100 % en espèces perdait 1 h/jour en comptage/dépôt banque et subissait des erreurs de caisse de 50 000 FCFA/mois. Quel est l’impact du numérique ?',
        steps: [
          'Gain de temps sur la logistique financière interne (~26 h/mois).',
          'Suppression quasi totale des erreurs de rendu monnaie et vol interne.',
          'Traçabilité immédiate facilitant la tenue comptable (compte 551 SYSCOHADA révisé).'
        ],
        result: 'Baisse des coûts de transaction + sécurité + traçabilité accrue'
      }
    ],
    commonMistakes: [
      { mistake: 'Classer la comptabilité et les RH parmi les activités principales de Porter.', why: 'Elles n’entrent pas directement en contact avec la fabrication ou la livraison du produit.', tip: 'Retiens les 4 activités de soutien : Infrastructure (compta/finance/DG), RH, Tech, Approvisionnements.' },
      { mistake: 'Confondre « Approvisionnements » et « Logistique interne ».', why: 'L’approvisionnement est l’acte de négocier et acheter (soutien) ; la logistique interne est la réception physique et le stockage (principale).', tip: 'Contrat/prix = Approvisionnement ; camion/entrepôt = Logistique.' },
      { mistake: 'Penser que le numérique se résume à avoir une page Facebook.', why: 'La vraie création de valeur numérique optimise aussi les processus internes (stocks, ERP, encaissements, suivi client).', tip: 'Regarde comment le digital améliore coût, délai ET satisfaction client.' }
    ],
    tdExercise: {
      title: 'Audit de la chaîne de valeur d’une usine de jus locaux à Thiès',
      scenario: 'La PME « Jus du Terroir » produit des jus de bissap et mangue. Elle constate que ses coûts de livraison (logistique externe) représentent 22 % du prix de vente et que ses ruptures de bouteilles ralentissent l’usine. Elle envisage un logiciel de gestion des stocks intégré et un partenariat avec des livreurs mutualisés.',
      data: [{ label: 'Coût livraison actuel', value: '22 % du prix' }],
      questions: [
        'Identifier les maillons principaux et de soutien concernés par ces deux problèmes.',
        'Expliquer pourquoi la mutualisation des livreurs renforce la marge de Porter.',
        'Expliquer comment un logiciel de stock améliore la coordination entre Production, Ventes et Comptabilité.'
      ],
      correction: [
        '1. Coût de livraison = Logistique externe (principale). Ruptures de bouteilles = Approvisionnements (soutien) impactant la Production (principale).',
        '2. En mutualisant les tournées, le coût unitaire de livraison baisse : l’écart entre la valeur perçue (prix) et le coût total s’élargit, donc la marge augmente.',
        '3. Le logiciel fournit un stock unique en temps réel : les Ventes savent ce qui est disponible, la Production planifie ses commandes d’emballages avant la rupture, et la Comptabilité valorise exactement les stocks (compte 335 / 361).'
      ]
    },
    example: {
      title: 'Synthèse — Chaîne de valeur de Porter',
      context: 'Décomposition d’une PME agroalimentaire sénégalaise.',
      data: [{ label: 'Principales', value: '5 maillons' }, { label: 'Soutien', value: '4 maillons' }],
      calculation: ['Marge = Valeur perçue par le client − Coût cumulé des maillons'],
      conclusion: 'Un avantage concurrentiel se construit sur un ou plusieurs maillons clés.'
    },
    takeaways: [
      'La chaîne de valeur de Porter comprend 5 activités principales et 4 activités de soutien.',
      'Activités principales : logistique interne, production, logistique externe, marketing/ventes, services.',
      'Activités de soutien : infrastructure, RH, développement technologique, approvisionnements.',
      'La marge résulte de l’écart entre la valeur perçue par le client et les coûts cumulés.',
      'Les fonctions (Production, Marketing, RH, Finance, Compta) doivent coopérer autour des processus.',
      'Approvisionnement (achat/contrat) ≠ Logistique interne (réception/stockage).',
      'Le numérique (mobile money, ERP, e-commerce) crée de la valeur en réduisant coûts et délais.',
      'Une mauvaise coordination inter-services provoque ruptures, surcoûts et perte de clients.'
    ],
    quizQuestions: [
      { id: 'mgt2-q1', subjectId: 'management', question: 'Laquelle est une activité PRINCIPALE dans la chaîne de valeur de Porter ?', options: ['La gestion des ressources humaines', 'La comptabilité générale', 'La logistique externe (livraison)', 'La négociation des contrats d’achat'], correctIndex: 2, explanation: 'Livrer le produit au client appartient au flux principal.' },
      { id: 'mgt2-q2', subjectId: 'management', question: 'Dans Porter, la comptabilité et la direction générale appartiennent à :', options: ['La logistique interne', 'L’infrastructure de l’entreprise (soutien)', 'La commercialisation', 'Les services après-vente'], correctIndex: 1, explanation: 'Activité transversale de soutien.' },
      { id: 'mgt2-q3', subjectId: 'management', question: 'Combien compte-t-on d’activités principales et de soutien chez Porter ?', options: ['3 principales et 3 soutien', '5 principales et 4 soutien', '4 principales et 5 soutien', '6 principales et 2 soutien'], correctIndex: 1, explanation: '5 + 4 = 9 maillons créateurs de valeur.' },
      { id: 'mgt2-q4', subjectId: 'management', question: 'Le développement d’une application de commande mobile relève de :', options: ['La logistique interne', 'Le développement technologique (soutien)', 'La production brute', 'L’infrastructure comptable'], correctIndex: 1, explanation: 'Appuie toutes les autres activités.' },
      { id: 'mgt2-q5', subjectId: 'management', question: 'Quelle est la formule conceptuelle de la marge chez Porter ?', options: ['Salaires + Impôts', 'Valeur perçue par le client − Coût total des activités', 'Stock initial − Stock final', 'Nombre de salariés × prix'], correctIndex: 1, explanation: 'Créer plus de valeur que le coût mobilisé.' },
      { id: 'mgt2-q6', subjectId: 'management', question: 'Le service après-vente et la garantie appartiennent à :', options: ['Services (principale)', 'GRH (soutien)', 'Approvisionnements', 'Production'], correctIndex: 0, explanation: 'Dernière activité principale.' },
      { id: 'mgt2-q7', subjectId: 'management', question: 'Un ERP (progiciel de gestion intégré) sert principalement à :', options: ['Remplacer les clients', 'Connecter et coordonner les données de plusieurs fonctions en temps réel', 'Éviter la TVA', 'Supprimer la comptabilité'], correctIndex: 1, explanation: 'Relie ventes, stocks, RH et comptabilité.' },
      { id: 'mgt2-q8', subjectId: 'management', question: 'Quelle fonction calcule précisément le coût de revient et tient le bilan SYSCOHADA ?', options: ['La comptabilité', 'La logistique externe', 'Le SAV', 'La publicité'], correctIndex: 0, explanation: 'Pilier de l’infrastructure informationnelle.' },
      { id: 'mgt2-q9', subjectId: 'management', question: 'Le recrutement et la formation du personnel font partie de :', options: ['La GRH (soutien)', 'La logistique interne', 'La production', 'Les services'], correctIndex: 0, explanation: 'Gestion des Ressources Humaines.' },
      { id: 'mgt2-q10', subjectId: 'management', question: 'Un processus organisationnel est :', options: ['Un service isolé sans lien avec les autres', 'Un enchaînement transversal d’activités visant un résultat client', 'Un logiciel uniquement', 'Un impôt annuel'], correctIndex: 1, explanation: 'Traverse plusieurs fonctions de l’entreprise.' }
    ]
  },

  // =========================================================================
  // ORGANISATION & MANAGEMENT — CHAPITRE 3
  // =========================================================================
  {
    id: 'mgt-ch3',
    subjectId: 'management',
    order: 3,
    title: 'Comprendre les structures et les configurations organisationnelles : structure simple, fonctionnelle, divisionnelle, matricielle, configurations de Mintzberg',
    readTimeMinutes: 16,
    introduction:
      'Quand une boutique passe de 3 vendeurs à 150 employés répartis dans plusieurs régions du Sénégal, le patron ne peut plus tout décider seul : il faut organiser le travail, répartir l’autorité et coordonner les équipes. Ce chapitre décrit les grandes structures classiques (simple, fonctionnelle, divisionnelle, matricielle) et les configurations structurelles d’Henry Mintzberg, très souvent demandées en étude de cas de TD et d’examen.',
    objectives: [
      'Identifier les 4 structures classiques (simple, fonctionnelle, divisionnelle, matricielle) avec leurs avantages et limites.',
      'Connaître les 6 composantes de l’organisation selon Henry Mintzberg.',
      'Reconnaître les grandes configurations de Mintzberg (entrepreneuriale, mécaniste, professionnelle, divisionnalisée, adhocratie).',
      'Diagnostiquer la structure d’une entreprise à partir d’une description de TD.'
    ],
    sections: [
      {
        heading: 'I. Les quatre structures classiques de l’entreprise',
        paragraphs: [
          '• Structure simple (entrepreneuriale / soleil) : le dirigeant supervise directement tout le personnel, peu de niveaux hiérarchiques, grande réactivité. Idéale pour une TPE ou boutique naissante ; limite : saturation du patron dès que l’entreprise grandit.\n• Structure fonctionnelle (Fayol/Taylor) : découpage par métiers (Direction Production, Direction Commerciale, Direction Financière, DRH). Avantage : spécialisation forte et économies d’échelle. Limite : risque de cloisonnement (silos) et lenteur de coordination entre métiers.\n• Structure divisionnelle (Sloan) : découpage par produits, zones géographiques ou types de clients (ex. Division Afrique de l’Ouest, Division Boissons, Division Biscuits). Chaque division est quasi autonome avec ses propres ressources. Avantage : agilité locale et mesure claire de la performance. Limite : duplication des coûts (plusieurs services comptables ou RH).\n• Structure matricielle : double rattachement hiérarchique (un responsable métier/fonction + un chef de projet ou produit). Avantage : flexibilité maximale pour les grands projets (BTP, conseil, informatique). Limite : dualité de commandement pouvant créer des conflits entre les deux chefs.'
        ]
      },
      {
        heading: 'II. Les 6 composantes et mécanismes de Mintzberg',
        paragraphs: [
          'Henry Mintzberg représente toute organisation comme un schéma composé de 6 éléments : (1) le Sommet stratégique (direction générale) ; (2) la Ligne hiérarchique (cadres intermédiaires) ; (3) le Centre opérationnel (ceux qui fabriquent ou vendent directement) ; (4) la Technostructure (analystes qui standardisent les méthodes, contrôle de gestion, qualité) ; (5) le Support logistique (paie, cantine, juridique, informatique, sécurité) ; (6) l’Idéologie (culture et valeurs partagées).',
          'Il décrit 6 mécanismes de coordination : ajustement mutuel (discussion directe informelle), supervision directe (un chef donne les ordres), standardisation des procédés (règles strictes), standardisation des résultats (objectifs chiffrés), standardisation des qualifications (diplômes/formation) et standardisation des normes (valeurs).'
        ]
      },
      {
        heading: 'III. Les configurations structurelles de Mintzberg',
        paragraphs: [
          '• Organisation entrepreneuriale (structure simple) : sommet stratégique dominant, supervision directe (ex. PME récente à Dakar).\n• Organisation mécaniste (bureaucratique) : technostructure dominante, tâches très répétitives et standardisées (ex. usine industrielle, administration postale, fast-food standardisé).\n• Organisation professionnelle : centre opérationnel très qualifié dominant, standardisation des qualifications (ex. hôpital, université, cabinet d’avocats ou d’experts-comptables).\n• Organisation divisionnalisée : ligne hiérarchique intermédiaire dominante, standardisation des résultats (ex. grand groupe bancaire ou télécom présent dans plusieurs pays UEMOA).\n• Adhocratie (innovante) : ajustement mutuel en petites équipes projets mouvantes (ex. startup tech, agence de création digitale, bureau d’ingénierie).'
        ]
      }
    ],
    definitions: [
      { term: 'Organigramme', meaning: 'Représentation graphique de la structure formelle d’une entreprise (liens hiérarchiques et fonctionnels).' },
      { term: 'Structure matricielle', meaning: 'Organisation croisant deux logiques (fonctions + projets/zones), plaçant le salarié sous une double autorité.' },
      { term: 'Technostructure (Mintzberg)', meaning: 'Analystes et spécialistes chargés de planifier, contrôler et standardiser le travail des autres (qualité, méthodes, audit).' },
      { term: 'Adhocratie', meaning: 'Configuration très souple orientée innovation, coordonnée par ajustement mutuel entre experts.' }
    ],
    workedExamples: [
      {
        title: 'Cas TD 1 : Identifier la structure d’un groupe agroalimentaire régional',
        statement: '« SenFood » possède 3 filiales autonomes (Boissons, Produits laitiers, Biscuits). Chaque directeur de filiale dispose de son propre marketing, de sa production et doit atteindre un objectif annuel de rentabilité fixé par Dakar. Quelle structure et configuration ?',
        steps: [
          'Découpage par lignes de produits autonomes.',
          'Contrôle par objectifs de résultats (standardisation des résultats).',
          'Correspondance : Structure divisionnelle / Organisation divisionnalisée (Mintzberg).'
        ],
        result: 'Structure divisionnelle (organisation divisionnalisée de Mintzberg)'
      },
      {
        title: 'Cas TD 2 : Cabinet d’expertise comptable à Dakar-Plateau',
        statement: 'Les experts-comptables et auditeurs disposent d’une forte autonomie technique grâce à leur formation poussée, tandis qu’un petit service administratif gère l’accueil et la paie. Quelle configuration ?',
        steps: [
          'Le cœur de valeur repose sur des professionnels hautement diplômés (centre opérationnel qualifié).',
          'Mécanisme dominant : standardisation des qualifications.',
          'Configuration : Organisation professionnelle.'
        ],
        result: 'Organisation professionnelle (Mintzberg)'
      },
      {
        title: 'Cas TD 3 : Entreprise de BTP construisant simultanément 3 ponts',
        statement: 'Chaque ingénieur répond à la fois au Directeur Technique (son métier) et au Chef de Projet du pont auquel il est affecté temporairement. Quelle structure ?',
        steps: [
          'Double rattachement hiérarchique permanent (métier + projet).',
          'Risque typique : conflits de priorités entre les deux responsables.',
          'Structure : Matricielle.'
        ],
        result: 'Structure matricielle'
      }
    ],
    commonMistakes: [
      { mistake: 'Confondre structure fonctionnelle et structure divisionnelle.', why: 'Fonctionnelle = par métiers (Ventes, Compta, Production). Divisionnelle = par produits, marchés ou pays.', tip: 'Regarde le 1er niveau sous la DG : des métiers = fonctionnelle ; des pays/produits = divisionnelle.' },
      { mistake: 'Oublier la limite majeure de la structure matricielle.', why: 'La violation de l’unité de commandement de Fayol est son inconvénient numéro 1 en examen.', tip: 'Cite toujours : « risque de conflit entre double hiérarchie ».' },
      { mistake: 'Confondre technostructure et support logistique chez Mintzberg.', why: 'La technostructure standardise le travail (méthodes, qualité) ; le support logistique fournit des services annexes (cantine, sécurité, juridique).', tip: 'Règles/normes = technostructure ; services pratiques = support logistique.' }
    ],
    tdExercise: {
      title: 'Identifier 4 structures à partir de descriptions réelles',
      scenario: 'Analysez les cas suivants :\n1) Une quincaillerie familiale de 6 salariés où le fondateur répartit chaque matin les tâches et valide tous les achats.\n2) Une agence digitale de 25 développeurs/designers organisés en équipes éphémères changeant à chaque campagne.\n3) Une grande usine de mise en bouteille où chaque opérateur suit un manuel d’instructions à la seconde près.\n4) Une PME de cosmétiques structurée en 3 directions : Production, Ventes et Finance.',
      data: [{ label: 'Référentiel', value: 'Structures classiques & Mintzberg' }],
      questions: [
        'Nommer la structure et/ou configuration de Mintzberg pour chacun des 4 cas.',
        'Indiquer le mécanisme de coordination dominant pour chaque cas.',
        'Citer un avantage et une limite pour le cas n° 4.'
      ],
      correction: [
        '1. Structure simple / Organisation entrepreneuriale (supervision directe du dirigeant).',
        '2. Adhocratie (ajustement mutuel en équipes projets innovantes).',
        '3. Organisation mécaniste / bureaucratique (standardisation des procédés).',
        '4. Structure fonctionnelle (spécialisation par métier). Avantage : forte expertise technique et économies d’échelle. Limite : risque de cloisonnement (silos) entre Production et Ventes.'
      ]
    },
    example: {
      title: 'Synthèse — Diagnostic de structure',
      context: 'Reconnaître une structure à partir de son organigramme.',
      data: [{ label: 'Double autorité', value: 'Matricielle' }, { label: 'Par pays/produit', value: 'Divisionnelle' }],
      calculation: ['Identifier le critère de découpage + le mécanisme de coordination'],
      conclusion: 'Il n’existe pas de structure parfaite : elle dépend de la taille, stratégie et environnement.'
    },
    takeaways: [
      'Structure simple : réactive mais saturée quand la taille augmente.',
      'Structure fonctionnelle : spécialisation par métiers, risque de silos.',
      'Structure divisionnelle : par produits/régions, autonome mais duplique les coûts.',
      'Structure matricielle : double commandement (métier + projet), flexible mais conflictuelle.',
      'Mintzberg identifie 6 parties (sommet, ligne, centre opérationnel, technostructure, support, idéologie).',
      'Organisation mécaniste = standardisation des procédés (industrie de masse).',
      'Organisation professionnelle = standardisation des qualifications (hôpital, université, cabinet).',
      'Adhocratie = ajustement mutuel et innovation (startup, agence créative).'
    ],
    quizQuestions: [
      { id: 'mgt3-q1', subjectId: 'management', question: 'Une entreprise découpée en Direction Production, Commerciale et Financière a une structure :', options: ['Simple', 'Fonctionnelle', 'Divisionnelle', 'Matricielle'], correctIndex: 1, explanation: 'Découpage par grandes fonctions/métiers.' },
      { id: 'mgt3-q2', subjectId: 'management', question: 'Le principal inconvénient d’une structure matricielle est :', options: ['L’absence de chefs', 'Le risque de conflit dû à la double hiérarchie', 'L’impossibilité de gérer des projets', 'La taille trop petite'], correctIndex: 1, explanation: 'Chaque salarié a deux supérieurs.' },
      { id: 'mgt3-q3', subjectId: 'management', question: 'Selon Mintzberg, un hôpital ou une université correspond à une :', options: ['Organisation mécaniste', 'Organisation professionnelle', 'Organisation entrepreneuriale', 'Adhocratie'], correctIndex: 1, explanation: 'Standardisation des qualifications.' },
      { id: 'mgt3-q4', subjectId: 'management', question: 'Dans Mintzberg, quel élément standardise les méthodes et le contrôle qualité ?', options: ['Le support logistique', 'La technostructure', 'Le centre opérationnel', 'Le sommet stratégique'], correctIndex: 1, explanation: 'Les analystes planifient et normalisent.' },
      { id: 'mgt3-q5', subjectId: 'management', question: 'Une multinationale organisée par continents (Afrique, Europe, Asie) a une structure :', options: ['Simple', 'Fonctionnelle', 'Divisionnelle géographique', 'En soleil'], correctIndex: 2, explanation: 'Divisions autonomes par zone.' },
      { id: 'mgt3-q6', subjectId: 'management', question: 'Une startup tech innovante coordonnée par discussion directe en petites équipes est une :', options: ['Adhocratie', 'Bureaucratie mécaniste', 'Structure simple figée', 'Divisionnalisée'], correctIndex: 0, explanation: 'Ajustement mutuel et flexibilité maximale.' },
      { id: 'mgt3-q7', subjectId: 'management', question: 'La duplication des coûts (plusieurs services RH/compta) est une limite typique de la structure :', options: ['Simple', 'Divisionnelle', 'Fonctionnelle', 'Entrepreneuriale'], correctIndex: 1, explanation: 'Chaque division reproduit les fonctions support.' },
      { id: 'mgt3-q8', subjectId: 'management', question: 'Le mécanisme dominant dans une petite boutique de 5 vendeurs est :', options: ['La supervision directe', 'La standardisation des procédés', 'La standardisation des qualifications', 'Les normes industrielles'], correctIndex: 0, explanation: 'Le gérant coordonne directement.' },
      { id: 'mgt3-q9', subjectId: 'management', question: 'Laquelle fait partie du support logistique chez Mintzberg ?', options: ['La cantine et le service juridique', 'L’atelier d’assemblage', 'Le conseil d’administration', 'Les ingénieurs méthode'], correctIndex: 0, explanation: 'Services indirects facilitant le fonctionnement.' },
      { id: 'mgt3-q10', subjectId: 'management', question: 'La standardisation des résultats caractérise principalement :', options: ['L’organisation divisionnalisée', 'L’organisation entrepreneuriale', 'L’adhocratie', 'La boutique artisanale'], correctIndex: 0, explanation: 'Le siège fixe des objectifs de profit/CA aux divisions.' }
    ]
  }
];
