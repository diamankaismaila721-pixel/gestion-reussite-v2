import { CourseChapter } from '../../types';

export const INFO_STOCKS_CHAPTERS: CourseChapter[] = [
  // =========================================================================
  // INFORMATIQUE ET EXCEL (4 chapitres)
  // =========================================================================
  {
    id: 'info-ch1',
    subjectId: 'informatique',
    order: 1,
    title: 'Bases de l’informatique',
    readTimeMinutes: 4,
    objectives: [
      'Distinguer matériel (hardware) et logiciel (software)',
      'Comprendre l’organisation des fichiers, sauvegardes et sécurité',
      'Reconnaître les risques courants (phishing, perte de données)'
    ],
    sections: [
      {
        heading: 'Matériel et logiciels en entreprise',
        paragraphs: [
          'Le matériel (hardware) comprend les composants physiques : unité centrale, disque SSD, mémoire vive (RAM), écran et imprimante. Les logiciels (software) comprennent le système d’exploitation (Windows, macOS) et les applications métier (Excel, logiciel de facturation ou de comptabilité).'
        ]
      },
      {
        heading: 'Sauvegarde et cybersécurité de base',
        paragraphs: [
          'La règle du 3-2-1 protège l’entreprise : 3 copies de ses données, sur 2 supports différents (disque dur externe + cloud), dont 1 hors des locaux. La vigilance contre les emails frauduleux (phishing) et les mots de passe solides évitent les vols de comptes.'
        ]
      }
    ],
    definitions: [
      { term: 'RAM (Mémoire vive)', meaning: 'Mémoire rapide mais temporaire utilisée par l’ordinateur pour exécuter les programmes ouverts (effacée à l’extinction).' },
      { term: 'Phishing (Hameçonnage)', meaning: 'Arnaque par email ou SMS imitant une banque ou un service officiel pour dérober des identifiants.' },
      { term: 'Cloud (Nuage)', meaning: 'Stockage et services accessibles via Internet sur des serveurs distants sécurisés.' }
    ],
    example: {
      title: 'Protection des fichiers d’un cabinet comptable à Dakar',
      context: 'Un PC de bureau tombe en panne avant la clôture fiscale de 15 PME clientes.',
      data: [
        { label: 'Copie 1', value: 'Disque SSD du PC principal' },
        { label: 'Copie 2', value: 'Disque dur externe au bureau' },
        { label: 'Copie 3', value: 'Sauvegarde cloud chiffrée quotidienne' }
      ],
      conclusion: 'Grâce à la règle 3-2-1, aucune déclaration ni facture n’est perdue.'
    },
    takeaways: [
      'Hardware = composants physiques ; Software = programmes et systèmes.',
      'La RAM est temporaire ; le SSD/disque dur conserve les fichiers durablement.',
      'Appliquer la règle de sauvegarde 3-2-1 pour protéger les données vitales.',
      'Ne jamais cliquer sur un lien suspect demandant un mot de passe (phishing).',
      'Utiliser des mots de passe longs, uniques et la double authentification.'
    ],
    quizQuestions: [
      { id: 'c-info1-1', subjectId: 'informatique', question: 'Laquelle de ces propositions désigne du matériel (hardware) ?', options: ['Un tableur Excel', 'La mémoire vive (RAM)', 'Un antivirus', 'Un système d’exploitation'], correctIndex: 1, explanation: 'La RAM est un composant physique de l’ordinateur.' },
      { id: 'c-info1-2', subjectId: 'informatique', question: 'Que signifie la règle de sauvegarde 3-2-1 ?', options: ['3 copies, 2 supports différents, 1 copie hors site', '3 mots de passe identiques', 'Sauvegarder tous les 3 ans', 'Éteindre le PC à 1h'], correctIndex: 0, explanation: 'C’est le standard simple pour éviter toute perte totale de données.' },
      { id: 'c-info1-3', subjectId: 'informatique', question: 'Un faux email de banque vous réclame votre code secret sous 24h. C’est :', options: ['Du phishing (hameçonnage)', 'Une mise à jour normale', 'Une sauvegarde cloud', 'Un tableur'], correctIndex: 0, explanation: 'Aucune banque ne demande un code secret par email.' },
      { id: 'c-info1-4', subjectId: 'informatique', question: 'Que se passe-t-il pour les données stockées uniquement en RAM quand l’ordinateur s’éteint ?', options: ['Elles sont effacées', 'Elles sont imprimées', 'Elles vont sur Internet', 'Elles doublent'], correctIndex: 0, explanation: 'La RAM est une mémoire volatile.' },
      { id: 'c-info1-5', subjectId: 'informatique', question: 'Lequel est un logiciel d’application bureautique ?', options: ['Microsoft Excel', 'Le câble HDMI', 'L’écran', 'La souris'], correctIndex: 0, explanation: 'Excel est un logiciel permettant de réaliser des calculs et tableaux.' }
    ]
  },
  {
    id: 'info-ch2',
    subjectId: 'informatique',
    order: 2,
    title: 'Excel : formules de base',
    readTimeMinutes: 5,
    objectives: [
      'Maîtriser les formules SOMME, MOYENNE, MIN, MAX, NB et SI',
      'Comprendre la différence entre référence relative (A1) et absolue ($A$1)',
      'Automatiser une facture simple sur tableur'
    ],
    sections: [
      {
        heading: 'Écrire une formule propre',
        paragraphs: [
          'Toute formule Excel commence obligatoirement par le signe « = ». On privilégie les fonctions intégrées comme =SOMME(B2:B10), =MOYENNE(B2:B10), =NB.SI(C2:C20; "Payée") pour éviter de recopier des calculs manuels.'
        ]
      },
      {
        heading: 'Figer une cellule avec le signe $',
        paragraphs: [
          'Quand on étire une formule vers le bas, B2 devient B3 (référence relative). Pour garder fixe un taux de TVA placé en E1, on écrit $E$1 (référence absolue, raccourci touche F4).'
        ]
      }
    ],
    definitions: [
      { term: 'Référence absolue ($E$1)', meaning: 'Coordonnée de cellule verrouillée qui ne change pas lorsqu’on recopie la formule vers d’autres lignes ou colonnes.' },
      { term: 'Fonction SI', meaning: 'Fonction logique testant une condition : =SI(test; valeur_si_vrai; valeur_si_faux).' }
    ],
    formulas: [
      { label: 'Total d’une colonne', expression: '=SOMME(B2:B15)' },
      { label: 'Condition de remise', expression: '=SI(B2>=100000; B2*0,05; 0)' },
      { label: 'Prix TTC avec TVA figée en E1', expression: '=B2*(1+$E$1)' }
    ],
    example: {
      title: 'Feuille de caisse journalière d’une boutique à Dakar',
      context: 'La gérante saisit 30 ventes dans B2:B31 et place le taux de TVA (18 %) dans la cellule E1.',
      data: [
        { label: 'CA total HT', value: '=SOMME(B2:B31)' },
        { label: 'Vente moyenne', value: '=MOYENNE(B2:B31)' },
        { label: 'Plus grosse vente', value: '=MAX(B2:B31)' },
        { label: 'TTC de la ligne 2', value: '=B2*(1+$E$1)' }
      ],
      conclusion: 'Si le taux de TVA change un jour, il suffit de modifier la seule cellule E1 pour mettre à jour les 30 lignes instantanément.'
    },
    takeaways: [
      'Une formule Excel commence toujours par « = ».',
      'Utiliser les points-virgules (;) en version française d’Excel.',
      'La touche F4 ajoute les $ pour figer une cellule ($E$1).',
      'NB.SI compte selon un critère ; SOMME.SI additionne selon un critère.',
      'Ne jamais taper un chiffre en dur dans 50 lignes s’il peut être dans une cellule paramètre.'
    ],
    quizQuestions: [
      { id: 'c-info2-1', subjectId: 'informatique', question: 'Par quel caractère commence obligatoirement une formule Excel ?', options: ['=', '#', '@', '$'], correctIndex: 0, explanation: 'Sans le signe =, Excel traite la saisie comme un simple texte.' },
      { id: 'c-info2-2', subjectId: 'informatique', question: 'Quelle référence reste figée quand on recopie la formule vers le bas ?', options: ['E1', '$E$1', '1E', 'E#1'], correctIndex: 1, explanation: 'Le double $ verrouille colonne et ligne.' },
      { id: 'c-info2-3', subjectId: 'informatique', question: 'Quelle formule affiche « OK » si la note en A2 est ≥ 10, sinon « Revoir » ?', options: ['=SI(A2>=10; "OK"; "Revoir")', '=SOMME(A2; "OK")', '=NB(A2>=10)', '=MAX(A2; 10)'], correctIndex: 0, explanation: 'Syntaxe : =SI(condition; valeur_si_vrai; valeur_si_faux).' },
      { id: 'c-info2-4', subjectId: 'informatique', question: 'Quelle fonction compte combien de cellules contiennent « Impayé » dans C2:C50 ?', options: ['=NB.SI(C2:C50; "Impayé")', '=MOYENNE(C2:C50)', '=SOMME(C2:C50)', '=MIN(C2:C50)'], correctIndex: 0, explanation: 'NB.SI compte le nombre de cellules correspondant au critère.' },
      { id: 'c-info2-5', subjectId: 'informatique', question: 'Quelle touche raccourci ajoute rapidement les symboles $ autour d’une cellule ?', options: ['F4', 'Échap', 'Espace', 'Suppr'], correctIndex: 0, explanation: 'F4 bascule entre référence relative, absolue et mixte.' }
    ]
  },
  {
    id: 'info-ch3',
    subjectId: 'informatique',
    order: 3,
    title: 'Excel : tableaux et graphiques',
    readTimeMinutes: 4,
    objectives: [
      'Structurer proprement une base de données Excel (sans lignes vides)',
      'Utiliser les filtres, le tri et le Tableau Croisé Dynamique (TCD)',
      'Choisir le bon graphique selon le message à montrer'
    ],
    sections: [
      {
        heading: 'Tableau Croisé Dynamique (TCD)',
        paragraphs: [
          'Un TCD permet d’analyser en quelques secondes des milliers de lignes de ventes (par produit, par magasin, par mois) sans écrire aucune formule. Il suffit que la table source ait des en-têtes clairs sur la 1re ligne et aucune ligne vide.'
        ]
      },
      {
        heading: 'Choisir le bon graphique',
        paragraphs: [
          '• Histogramme / Barres : comparer des catégories (ventes par boutique).\n• Courbe : montrer une évolution dans le temps (CA sur 12 mois).\n• Secteurs (camembert) : montrer des parts d’un total (peu de catégories, ex. 3 à 5).'
        ]
      }
    ],
    definitions: [
      { term: 'Tableau Croisé Dynamique (TCD)', meaning: 'Outil de synthèse interactif regroupant, sommant et filtrant automatiquement un grand tableau de données.' },
      { term: 'Filtre automatique', meaning: 'Option permettant d’afficher temporairement uniquement les lignes répondant à un critère choisi.' }
    ],
    example: {
      title: 'Suivi mensuel de 4 agences commerciales au Sénégal',
      context: 'Une entreprise exporte 1 200 lignes de commandes (Dakar, Thiès, Saint-Louis, Mbour).',
      data: [
        { label: 'Comparer les 4 villes', value: 'Histogramme vertical' },
        { label: 'Suivre le CA mois par mois', value: 'Graphique en courbe' },
        { label: 'Totaliser par ville et par commercial', value: 'Tableau Croisé Dynamique' }
      ],
      conclusion: 'En 30 secondes, la direction repère quelle ville génère le plus de chiffre d’affaires.'
    },
    takeaways: [
      'Toujours mettre un titre clair sur chaque colonne de la base source.',
      'Éviter les cellules fusionnées dans une table servant à trier ou filtrer.',
      'Courbe = évolution temporelle ; Barres = comparaison ; Secteurs = répartition.',
      'Un TCD synthétise de grands volumes sans modifier les données brutes.',
      'Mettre des titres explicites et unités (FCFA, %) sur tous les graphiques.'
    ],
    quizQuestions: [
      { id: 'c-info3-1', subjectId: 'informatique', question: 'Quel graphique est le plus adapté pour montrer l’évolution du chiffre d’affaires sur 12 mois ?', options: ['Une courbe', 'Un nuage de mots', 'Un camembert à 12 parts', 'Aucun graphique'], correctIndex: 0, explanation: 'La courbe met parfaitement en valeur une tendance dans le temps.' },
      { id: 'c-info3-2', subjectId: 'informatique', question: 'Quel outil Excel résume rapidement 3 000 ventes par boutique et par produit ?', options: ['Le Tableau Croisé Dynamique (TCD)', 'La couleur de police', 'La correction orthographique', 'Le zoom arrière'], correctIndex: 0, explanation: 'Le TCD agrège instantanément les données selon plusieurs axes.' },
      { id: 'c-info3-3', subjectId: 'informatique', question: 'Que faut-il éviter dans une table Excel destinée au tri et aux filtres ?', options: ['Les lignes vides et cellules fusionnées', 'Les en-têtes en gras', 'Les dates correctes', 'Les nombres alignés à droite'], correctIndex: 0, explanation: 'Les cellules fusionnées et lignes vides cassent le fonctionnement des tris et TCD.' },
      { id: 'c-info3-4', subjectId: 'informatique', question: 'Quel graphique montre le mieux la part de chaque produit (3 catégories) sur le CA total ?', options: ['Secteurs (camembert)', 'Courbe de température', 'Organigramme', 'Plan de métro'], correctIndex: 0, explanation: 'Le graphique en secteurs illustre bien les proportions quand il y a peu de catégories.' },
      { id: 'c-info3-5', subjectId: 'informatique', question: 'Trier un tableau sur la colonne « CA » du plus grand au plus petit s’appelle un tri :', options: ['Décroissant', 'Croissant', 'Alphabétique inverse des lettres', 'Aléatoire'], correctIndex: 0, explanation: 'Du plus grand au plus petit = ordre décroissant.' }
    ]
  },
  {
    id: 'info-ch4',
    subjectId: 'informatique',
    order: 4,
    title: 'Système d’information de gestion',
    readTimeMinutes: 4,
    objectives: [
      'Définir un Système d’Information (SI) et ses 4 composantes',
      'Comprendre le rôle d’un ERP / PGI dans une PME',
      'Voir comment le SI aide les managers à prendre de meilleures décisions'
    ],
    sections: [
      {
        heading: 'Collecter, stocker, traiter et diffuser',
        paragraphs: [
          'Le Système d’Information (SI) rassemble les moyens humains, les procédures, les données et les outils informatiques permettant à l’entreprise de transformer des faits bruts en informations utiles pour décider.'
        ]
      },
      {
        heading: 'L’intérêt d’un PGI (ERP)',
        paragraphs: [
          'Un Progiciel de Gestion Intégré (PGI / ERP) relie tous les services dans une seule base de données : lorsqu’une vente est validée en caisse, le stock se met à jour, la facture est émise et l’écriture comptable est préparée automatiquement.'
        ]
      }
    ],
    definitions: [
      { term: 'Système d’Information (SI)', meaning: 'Ensemble organisé de ressources (personnes, données, logiciels, matériels) permettant d’acquérir, traiter, stocker et diffuser l’information.' },
      { term: 'PGI / ERP', meaning: 'Logiciel unique et modulaire qui centralise les données de tous les services (ventes, stocks, achats, compta, RH).' }
    ],
    example: {
      title: 'Passage d’une supérette de Dakar au logiciel intégré',
      context: 'Avant, la caisse, le stock et la comptabilité étaient sur 3 cahiers séparés, créant des écarts chaque mois.',
      data: [
        { label: 'Vente scannée en caisse', value: '1 sac de riz (25 kg)' },
        { label: 'Action automatique SI', value: 'Stock −1 · Recette enregistrée · Facture archivée' }
      ],
      conclusion: 'Le gérant connaît chaque soir son stock exact et son chiffre d’affaires sans ressaisie manuelle.'
    },
    takeaways: [
      '4 fonctions du SI : collecter, stocker, traiter, diffuser.',
      'Le SI ne se limite pas aux ordinateurs : il inclut les humains et les méthodes.',
      'Un PGI (ERP) supprime les doublons et erreurs de ressaisie.',
      'Des données fiables et rapides permettent de meilleures décisions de gestion.',
      'Les accès aux données doivent être protégés selon le rôle de chaque salarié.'
    ],
    quizQuestions: [
      { id: 'c-info4-1', subjectId: 'informatique', question: 'Un Système d’Information repose uniquement sur des ordinateurs ?', options: ['Non, il inclut aussi les personnes, les données et les procédures', 'Oui uniquement', 'Oui, juste le Wi-Fi', 'Uniquement les factures papier'], correctIndex: 0, explanation: 'Un SI combine humain, organisation, données et technologies.' },
      { id: 'c-info4-2', subjectId: 'informatique', question: 'Quel est le principal avantage d’un ERP (PGI) ?', options: ['Centraliser les données pour éviter les doubles saisies', 'Remplacer tous les clients', 'Augmenter les erreurs de stock', 'Couper l’électricité'], correctIndex: 0, explanation: 'Tous les services partagent la même base de données à jour.' },
      { id: 'c-info4-3', subjectId: 'informatique', question: 'Quelle n’est PAS une des 4 fonctions d’un SI ?', options: ['Collecter', 'Stocker', 'Traiter', 'Détruire les ventes'], correctIndex: 3, explanation: 'Le SI collecte, stocke, traite et diffuse l’information.' },
      { id: 'c-info4-4', subjectId: 'informatique', question: 'Dans un logiciel de gestion relié, qu’entraîne l’encaissement d’un produit en caisse ?', options: ['La baisse automatique du stock', 'La suppression de la TVA', 'L’annulation du client', 'La fermeture de la banque'], correctIndex: 0, explanation: 'Le module ventes met instantanément à jour le module stocks.' },
      { id: 'c-info4-5', subjectId: 'informatique', question: 'Une information utile pour un décideur doit être :', options: ['Fiable, pertinente et disponible à temps', 'Arrivée 2 ans trop tard', 'Invérifiable', 'Secrète pour le directeur'], correctIndex: 0, explanation: 'La qualité de décision dépend de la fiabilité et de la rapidité de l’info.' }
    ]
  },

  // =========================================================================
  // GESTION DES STOCKS (4 chapitres)
  // =========================================================================
  {
    id: 'stk-ch1',
    subjectId: 'stocks',
    order: 1,
    title: 'Pourquoi gérer les stocks',
    readTimeMinutes: 4,
    objectives: [
      'Identifier les différents types de stocks en entreprise',
      'Comprendre l’arbitrage entre rupture de stock et surstock',
      'Repérer les principaux coûts liés au stockage'
    ],
    sections: [
      {
        heading: 'Le rôle tampon du stock',
        paragraphs: [
          'Le stock permet de répondre immédiatement à la demande des clients même si les livraisons fournisseurs prennent plusieurs jours. Il existe des stocks de matières premières, de produits en cours, de produits finis et de marchandises.'
        ]
      },
      {
        heading: 'Trouver le juste milieu',
        paragraphs: [
          'Trop peu de stock = rupture de stock (ventes perdues, clients mécontents qui partent chez le concurrent). Trop de stock = surstock (argent immobilisé, coûts d’entrepôt, risque de péremption ou de vol).'
        ]
      }
    ],
    definitions: [
      { term: 'Rupture de stock', meaning: 'Indisponibilité temporaire d’un article demandé par un client, provoquant une perte de chiffre d’affaires et d’image.' },
      { term: 'Coût de possession', meaning: 'Ensemble des charges liées à la garde des stocks (loyer entrepôt, assurance, électricité, casse, péremption).' }
    ],
    example: {
      title: 'Gestion de la glace et des boissons à une supérette à Saly',
      context: 'Pendant un grand week-end touristique, la boutique connaît deux erreurs possibles.',
      data: [
        { label: 'Erreur 1 : sous-stockage', value: 'Plus de boissons dès samedi 14h → ventes perdues' },
        { label: 'Erreur 2 : surstockage massif', value: 'Trésorerie bloquée et risque de péremption' }
      ],
      conclusion: 'Bien gérer ses stocks, c’est avoir la bonne quantité au bon moment au moindre coût.'
    },
    takeaways: [
      'Le stock évite d’attendre le fournisseur à chaque vente.',
      'Rupture = perte de ventes et déception client.',
      'Surstock = trésorerie immobilisée + coûts de possession + pertes.',
      'Coût de passation = frais pour passer et recevoir une commande.',
      'L’objectif est d’équilibrer disponibilité client et maîtrise des coûts.'
    ],
    quizQuestions: [
      { id: 'c-stk1-1', subjectId: 'stocks', question: 'Quelle conséquence directe provoque un surstock permanent ?', options: ['Trésorerie bloquée et hausse des frais de stockage', 'Rupture immédiate', 'Baisse des loyers d’entrepôt', 'Suppression des impôts'], correctIndex: 0, explanation: 'Un stock excessif immobilise de l’argent et augmente les risques de perte/péremption.' },
      { id: 'c-stk1-2', subjectId: 'stocks', question: 'Que signifie une rupture de stock ?', options: ['Le produit est épuisé alors que le client veut l’acheter', 'Le stock est trop plein', 'Le produit est en promotion', 'Le fournisseur est en retard de paiement'], correctIndex: 0, explanation: 'La rupture cause des ventes perdues et nuit à la fidélité client.' },
      { id: 'c-stk1-3', subjectId: 'stocks', question: 'Quel frais fait partie du coût de possession d’un stock ?', options: ['Loyer de l’entrepôt et assurance', 'Publicité radio', 'Bonus du PDG', 'Taux d’intérêt de la BCEAO'], correctIndex: 0, explanation: 'Le coût de possession regroupe tout ce que coûte le fait de conserver les produits.' },
      { id: 'c-stk1-4', subjectId: 'stocks', question: 'Les denrées périssables (lait, yaourt) exigent un stock :', options: ['Très faible et à rotation rapide', 'Immense sur 2 ans', 'Sans date limite', 'Jamais renouvelé'], correctIndex: 0, explanation: 'Plus la durée de vie est courte, plus le stock doit tourner vite.' },
      { id: 'c-stk1-5', subjectId: 'stocks', question: 'Quel est le but final d’une bonne gestion des stocks ?', options: ['Éviter à la fois la rupture et le surstock', 'Garder les rayons vides', 'Commander un maximum sans compter', 'Ignorer les ventes'], correctIndex: 0, explanation: 'On recherche l’équilibre optimal entre service client et coût.' }
    ]
  },
  {
    id: 'stk-ch2',
    subjectId: 'stocks',
    order: 2,
    title: 'Stock moyen et rotation',
    readTimeMinutes: 5,
    objectives: [
      'Calculer le stock moyen et le CAMV',
      'Calculer et interpréter le coefficient de rotation des stocks',
      'Calculer la durée moyenne de stockage en jours'
    ],
    sections: [
      {
        heading: 'Mesurer la vitesse d’écoulement',
        paragraphs: [
          'Le coefficient de rotation indique combien de fois le stock moyen a été renouvelé pendant l’année. Plus la rotation est élevée, plus les marchandises se vendent rapidement et moins la trésorerie reste immobilisée.'
        ]
      },
      {
        heading: 'Traduire en nombre de jours',
        paragraphs: [
          'La durée moyenne de stockage (ou temps d’écoulement) est encore plus parlante : elle indique pendant combien de jours en moyenne un article reste en rayon ou en entrepôt avant d’être vendu.'
        ]
      }
    ],
    definitions: [
      { term: 'CAMV', meaning: 'Coût d’Achat des Marchandises Vendues : Stock initial + Achats de la période − Stock final.' },
      { term: 'Coefficient de rotation', meaning: 'Nombre de fois où l’entreprise renouvelle intégralement son stock sur une année.' }
    ],
    formulas: [
      { label: 'Stock moyen (SM)', expression: 'SM = (Stock initial + Stock final) ÷ 2' },
      { label: 'CAMV', expression: 'CAMV = SI + Achats − SF' },
      { label: 'Rotation', expression: 'R = CAMV ÷ Stock moyen' },
      { label: 'Durée moyenne de stockage', expression: 'D = 360 ÷ R  (en jours)' }
    ],
    example: {
      title: 'Boutique d’électroménager à Rufisque',
      context: 'Sur l’année commerciale (360 jours), la boutique relève les données suivantes.',
      data: [
        { label: 'Stock initial (SI)', value: '8 000 000 FCFA' },
        { label: 'Achats de l’année', value: '62 000 000 FCFA' },
        { label: 'Stock final (SF)', value: '10 000 000 FCFA' }
      ],
      calculation: [
        'Stock moyen = (8 000 000 + 10 000 000) ÷ 2 = 9 000 000 FCFA',
        'CAMV = 8 000 000 + 62 000 000 − 10 000 000 = 60 000 000 FCFA',
        'Rotation = 60 000 000 ÷ 9 000 000 ≈ 6,67 fois / an',
        'Durée = 360 ÷ 6,67 ≈ 54 jours'
      ],
      conclusion: 'En moyenne, un appareil reste 54 jours en stock avant d’être vendu.'
    },
    takeaways: [
      'Stock moyen = (SI + SF) ÷ 2.',
      'CAMV = SI + Achats − SF.',
      'Rotation = CAMV ÷ Stock moyen (en nombre de fois).',
      'Durée moyenne = 360 ÷ Rotation (en jours).',
      'Plus la rotation augmente, plus la durée de stockage diminue.'
    ],
    quizQuestions: [
      { id: 'c-stk2-1', subjectId: 'stocks', question: 'SI = 4 000 000 FCFA et SF = 6 000 000 FCFA. Quel est le stock moyen ?', options: ['5 000 000 FCFA', '10 000 000 FCFA', '2 000 000 FCFA', '4 500 000 FCFA'], correctIndex: 0, explanation: '(4 000 000 + 6 000 000) ÷ 2 = 5 000 000 FCFA.' },
      { id: 'c-stk2-2', subjectId: 'stocks', question: 'Avec CAMV = 40 000 000 FCFA et Stock moyen = 5 000 000 FCFA, quelle est la rotation ?', options: ['8 fois / an', '5 fois / an', '45 jours', '4 fois / an'], correctIndex: 0, explanation: 'Rotation = 40 000 000 ÷ 5 000 000 = 8.' },
      { id: 'c-stk2-3', subjectId: 'stocks', question: 'Si la rotation est de 12 fois par an (base 360 j), quelle est la durée moyenne de stockage ?', options: ['12 jours', '30 jours', '60 jours', '90 jours'], correctIndex: 1, explanation: '360 ÷ 12 = 30 jours.' },
      { id: 'c-stk2-4', subjectId: 'stocks', question: 'SI = 10, Achats = 90, SF = 20. Que vaut le CAMV ?', options: ['80', '100', '120', '70'], correctIndex: 0, explanation: 'CAMV = 10 + 90 − 20 = 80.' },
      { id: 'c-stk2-5', subjectId: 'stocks', question: 'Pour un commerce, est-il généralement préférable d’avoir une rotation élevée ?', options: ['Oui, les produits se vendent vite et la trésorerie circule mieux', 'Non, mieux vaut garder les produits 10 ans', 'Cela n’a aucun effet', 'Non, ça empêche de vendre'], correctIndex: 0, explanation: 'Une forte rotation réduit les coûts de possession et libère du cash.' }
    ]
  },
  {
    id: 'stk-ch3',
    subjectId: 'stocks',
    order: 3,
    title: 'Seuil d’alerte et stock de sécurité',
    readTimeMinutes: 4,
    objectives: [
      'Comprendre la différence entre stock minimum, stock de sécurité et stock d’alerte',
      'Calculer précisément quand déclencher une nouvelle commande fournisseur',
      'Anticiper les retards de livraison et pics de ventes'
    ],
    sections: [
      {
        heading: 'Ne jamais attendre que le rayon soit vide',
        paragraphs: [
          'Comme un fournisseur met plusieurs jours à livrer, il faut commander avant d’arriver à zéro. Le stock minimum couvre la consommation normale pendant le délai de livraison.'
        ]
      },
      {
        heading: 'Ajouter une marge : le stock de sécurité',
        paragraphs: [
          'Pour faire face aux imprévus (panne de camion, hausse soudaine des clients), on ajoute un stock de sécurité. Le total forme le stock d’alerte (point de commande) : dès qu’il est atteint, on passe la commande immédiatement.'
        ]
      }
    ],
    definitions: [
      { term: 'Stock de sécurité', meaning: 'Réserve supplémentaire destinée à éviter une rupture en cas de retard de livraison ou de demande exceptionnelle.' },
      { term: 'Stock d’alerte (Point de commande)', meaning: 'Niveau de stock qui déclenche automatiquement le passage de la commande au fournisseur.' }
    ],
    formulas: [
      { label: 'Stock minimum', expression: 'Stock min = Consommation moyenne × Délai de livraison' },
      { label: 'Stock d’alerte', expression: 'Stock d’alerte = Stock minimum + Stock de sécurité' }
    ],
    example: {
      title: 'Commande de sacs de farine d’une boulangerie à Mbour',
      context: 'La boulangerie utilise 8 sacs de farine par jour. Le fournisseur livre en 4 jours. Par prudence, le boulanger garde 10 sacs de sécurité.',
      data: [
        { label: 'Consommation quotidienne', value: '8 sacs / jour' },
        { label: 'Délai de livraison', value: '4 jours' },
        { label: 'Stock de sécurité', value: '10 sacs' }
      ],
      calculation: [
        'Stock minimum = 8 × 4 = 32 sacs',
        'Stock d’alerte = 32 + 10 = 42 sacs'
      ],
      conclusion: 'Dès qu’il ne reste plus que 42 sacs en réserve, le gérant appelle le fournisseur pour commander.'
    },
    takeaways: [
      'Stock minimum = conso moyenne × délai fournisseur (mêmes unités de temps !).',
      'Stock de sécurité protège des retards et pics de demande.',
      'Stock d’alerte = Stock minimum + Stock de sécurité.',
      'Passer la commande dès le seuil d’alerte atteint évite les ruptures.',
      'Plus le fournisseur est lent ou peu fiable, plus le stock de sécurité doit être élevé.'
    ],
    quizQuestions: [
      { id: 'c-stk3-1', subjectId: 'stocks', question: 'Une boutique vend 5 articles/jour, délai = 6 jours, stock de sécurité = 10. Quel est le stock d’alerte ?', options: ['30', '40', '20', '60'], correctIndex: 1, explanation: '(5 × 6) + 10 = 30 + 10 = 40 articles.' },
      { id: 'c-stk3-2', subjectId: 'stocks', question: 'À quoi sert exactement le stock de sécurité ?', options: ['Absorber un retard de livraison ou un pic de ventes imprévu', 'Remplacer le bilan', 'Décorer la vitrine', 'Doubler les impôts'], correctIndex: 0, explanation: 'Il joue le rôle de coussin contre les aléas.' },
      { id: 'c-stk3-3', subjectId: 'stocks', question: 'Quel signal déclenche l’envoi de la commande fournisseur ?', options: ['Atteindre le stock d’alerte', 'Attendre d’être à 0 depuis 3 jours', 'Attendre Noël', 'Vendre le local'], correctIndex: 0, explanation: 'Le stock d’alerte est le point de commande.' },
      { id: 'c-stk3-4', subjectId: 'stocks', question: 'Si le délai de livraison double, que devient le stock minimum ?', options: ['Il double', 'Il est divisé par 2', 'Il tombe à 0', 'Rien ne change'], correctIndex: 0, explanation: 'Stock min = conso moyenne × délai.' },
      { id: 'c-stk3-5', subjectId: 'stocks', question: 'Consommation = 20 unités/jour et délai = 3 jours (sans sécurité). Quel est le stock minimum ?', options: ['23 unités', '60 unités', '17 unités', '40 unités'], correctIndex: 1, explanation: '20 × 3 = 60 unités.' }
    ]
  },
  {
    id: 'stk-ch4',
    subjectId: 'stocks',
    order: 4,
    title: 'Valorisation des stocks (FIFO, coût moyen)',
    readTimeMinutes: 5,
    objectives: [
      'Comprendre pourquoi il faut valoriser les sorties quand les prix d’achat varient',
      'Appliquer la méthode PEPS (FIFO)',
      'Calculer le Coût Moyen Unitaire Pondéré (CMUP)'
    ],
    sections: [
      {
        heading: 'Le problème des lots achetés à des prix différents',
        paragraphs: [
          'En période de variation des prix, une boutique achète des marchandises identiques à des coûts différents selon les semaines. Pour connaître la valeur exacte du stock restant et des sorties, on utilise des méthodes normalisées.'
        ]
      },
      {
        heading: 'PEPS (FIFO) et CMUP',
        paragraphs: [
          'PEPS / FIFO (Premier Entré, Premier Sorti) : les lots les plus anciens sortent en premier. Idéal pour les denrées périssables.\nCMUP (Coût Moyen Unitaire Pondéré) : on calcule une moyenne pondérée par les quantités pour lisser les écarts de prix.'
        ]
      }
    ],
    definitions: [
      { term: 'PEPS / FIFO', meaning: '« Premier Entré, Premier Sorti » : les unités vendues sont valorisées au coût d’achat des lots les plus anciens.' },
      { term: 'CMUP', meaning: 'Coût Moyen Unitaire Pondéré : valeur totale des quantités en stock divisée par le nombre total d’unités.' }
    ],
    formulas: [
      { label: 'CMUP après chaque entrée (ou fin de période)', expression: 'CMUP = (Valeur SI + Valeur des entrées) ÷ (Qté SI + Qté des entrées)' }
    ],
    example: {
      title: 'Valorisation d’un stock d’huile chez un grossiste à Dakar',
      context: 'Stock initial : 10 bidons à 15 000 FCFA. Nouvelle entrée : 30 bidons à 17 000 FCFA. Vente : 15 bidons.',
      data: [
        { label: 'Valeur SI (10 × 15 000)', value: '150 000 FCFA' },
        { label: 'Entrée (30 × 17 000)', value: '510 000 FCFA' },
        { label: 'Quantité totale disponible', value: '40 bidons' }
      ],
      calculation: [
        'En FIFO (15 vendus) : 10 × 15 000 + 5 × 17 000 = 235 000 FCFA',
        'En CMUP : (150 000 + 510 000) ÷ 40 = 660 000 ÷ 40 = 16 500 FCFA / bidon',
        'Sortie CMUP (15 vendus) : 15 × 16 500 = 247 500 FCFA'
      ],
      conclusion: 'En période de hausse des prix, le CMUP lisse les variations tandis que FIFO fait sortir les coûts les plus anciens en premier.'
    },
    takeaways: [
      'PEPS / FIFO = Premier Entré, Premier Sorti (idéal périssables).',
      'CMUP = Valeur totale ÷ Quantité totale (moyenne pondérée, pas moyenne simple !).',
      'Le choix de la méthode modifie la valeur du stock final et le résultat comptable.',
      'Le SYSCOHADA autorise FIFO et CMUP (pas LIFO).',
      'Garder la même méthode d’une année sur l’autre (permanence des méthodes).'
    ],
    quizQuestions: [
      { id: 'c-stk4-1', subjectId: 'stocks', question: 'Que signifie l’acronyme FIFO (PEPS) ?', options: ['Premier Entré, Premier Sorti', 'Dernier Entré, Premier Sorti', 'Fixation Interne Financière', 'Facture Imédiate Fournisseur'], correctIndex: 0, explanation: 'First In, First Out : les lots les plus anciens sortent en premier.' },
      { id: 'c-stk4-2', subjectId: 'stocks', question: 'Un stock contient 10 unités à 100 FCFA et 10 unités à 200 FCFA. Quel est le CMUP ?', options: ['150 FCFA', '100 FCFA', '200 FCFA', '300 FCFA'], correctIndex: 0, explanation: '(1 000 + 2 000) ÷ 20 = 150 FCFA.' },
      { id: 'c-stk4-3', subjectId: 'stocks', question: 'Un stock a 10 unités à 100 FCFA puis 30 unités à 200 FCFA. Quel est le CMUP ?', options: ['150 FCFA', '175 FCFA', '200 FCFA', '160 FCFA'], correctIndex: 1, explanation: '(1 000 + 6 000) ÷ 40 = 7 000 ÷ 40 = 175 FCFA (moyenne pondérée !).' },
      { id: 'c-stk4-4', subjectId: 'stocks', question: 'Pour un stock de médicaments avec date de péremption, quelle méthode physique est obligatoire ?', options: ['PEPS (FIFO)', 'DEPS (LIFO)', 'Au hasard', 'Les plus récents d’abord'], correctIndex: 0, explanation: 'Il faut écouler les lots les plus anciens avant qu’ils n’expirent.' },
      { id: 'c-stk4-5', subjectId: 'stocks', question: 'Le principe de permanence des méthodes impose en gestion des stocks :', options: ['De conserver la même méthode de valorisation d’un exercice à l’autre', 'De changer de méthode chaque lundi', 'De ne jamais compter le stock', 'D’ignorer les entrées'], correctIndex: 0, explanation: 'Cela garantit la comparabilité des bilans d’une année sur l’autre.' }
    ]
  }
];
