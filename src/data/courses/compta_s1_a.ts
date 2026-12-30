import { CourseChapter } from '../../types';

export const COMPTA_S1_A: CourseChapter[] = [
  {
    id: 'cg-s1-1',
    subjectId: 'comptabilite',
    order: 1,
    semester: 1,
    title: 'Éléments introductifs à la comptabilité générale',
    readTimeMinutes: 16,
    introduction:
      'Pourquoi toute boutique, PME, banque ou société de transport au Sénégal tient-elle une comptabilité ? Sans mémoire chiffrée fiable, un dirigeant ignore s’il gagne vraiment de l’argent, combien ses clients lui doivent, ou s’il pourra payer ses fournisseurs et l’État le mois prochain. Ce chapitre répond à une question fondamentale : qu’est-ce que la comptabilité générale, à qui sert-elle et selon quelles règles officielles (le SYSCOHADA révisé) fonctionne-t-elle dans l’espace OHADA ?',
    objectives: [
      'Définir la comptabilité générale et expliquer son triple rôle (information, contrôle, preuve)',
      'Identifier les utilisateurs internes et externes de l’information financière',
      'Maîtriser l’architecture du SYSCOHADA révisé (classes 1 à 9) et les principaux postulats/conventions',
      'Distinguer les flux réels, les flux monétaires et les flux financiers et lire un bilan d’ouverture simplifié'
    ],
    sections: [
      {
        heading: 'I. Définition, rôle et utilisateurs de la comptabilité générale',
        paragraphs: [
          'La comptabilité générale (appelée comptabilité financière dans le SYSCOHADA révisé) est un système d’organisation de l’information financière permettant de saisir, classer, enregistrer et traiter des données chiffrées de base, afin de fournir, après traitement approprié, un ensemble d’informations conforme aux besoins des divers utilisateurs intéressés.',
          'Au quotidien, elle ne consiste pas à « inventer » des chiffres : elle traduit en langage monétaire (en francs CFA au Sénégal) toutes les opérations juridiques et économiques réalisées entre l’entreprise et son environnement (clients, fournisseurs, banques, salariés, État, associés).'
        ],
        subsections: [
          {
            title: '1. Les trois fonctions essentielles',
            paragraphs: [
              'Fonction d’information et de gestion : la comptabilité permet au gérant de connaître la valeur exacte de son patrimoine (ce qu’il possède et ce qu’il doit) et son résultat (bénéfice ou perte). Elle éclaire les décisions : embaucher, investir, demander un crédit bancaire ou ajuster les prix.',
              'Fonction de contrôle et d’évaluation : elle vérifie que les stocks physiques, la caisse et le relevé bancaire correspondent aux traces enregistrées. Elle constitue une base de contrôle fiscal (calcul de la TVA, de l’impôt sur les sociétés) et social (cotisations IPRES/CSS).',
              'Fonction juridique de preuve : en cas de litige commercial devant un tribunal sénégalais (fournisseur contesté, client refusant de payer), une comptabilité régulièrement tenue et appuyée sur des pièces justificatives (factures, reçus, contrats, relevés) est un moyen de preuve légal.'
            ]
          },
          {
            title: '2. Les parties prenantes (utilisateurs de l’information)',
            paragraphs: [
              'Utilisateurs internes : le chef d’entreprise, les dirigeants et les associés s’en servent pour piloter la rentabilité, rémunérer le capital (dividendes) et préparer le budget de l’exercice suivant.',
              'Utilisateurs externes : les banques (CBAO, SGBS, BOA, Ecobank…) analysent la solvabilité avant d’accorder un emprunt. L’administration fiscale (DGID au Sénégal) contrôle l’impôt. Les fournisseurs évaluent le risque d’impayé avant d’accorder un délai de paiement. Les salariés et syndicats suivent la santé de l’employeur. Les investisseurs potentiels étudient la performance durable.'
            ]
          }
        ]
      },
      {
        heading: 'II. Le cadre normatif : le SYSCOHADA révisé',
        paragraphs: [
          'Le Sénégal fait partie des 17 États membres de l’OHADA (Organisation pour l’Harmonisation en Afrique du Droit des Affaires). Depuis le 1er janvier 2018, toutes les entités soumises au droit comptable OHADA appliquent obligatoirement l’Acte Uniforme relatif au Droit Comptable et à l’Information Financière (AUDCIF), communément appelé SYSCOHADA révisé.',
          'Son objectif est d’harmoniser les règles comptables entre le Sénégal, la Côte d’Ivoire, le Mali, le Cameroun, le Bénin, etc., afin que deux bilans établis à Dakar et à Abidjan soient immédiatement comparables.'
        ],
        subsections: [
          {
            title: '1. L’organisation du plan comptable en 9 classes',
            paragraphs: [
              'Comptes de bilan (classes 1 à 5) : Classe 1 (Ressources durables : capital, réserves, emprunts), Classe 2 (Actif immobilisé : bâtiments, matériel, logiciels), Classe 3 (Stocks : marchandises, matières premières, produits finis), Classe 4 (Tiers : fournisseurs, clients, personnel, État, organismes sociaux), Classe 5 (Trésorerie : banques locales 521, caisse 571, monnaie électronique 551).',
              'Comptes de gestion (classes 6 à 8) : Classe 6 (Charges des activités ordinaires : achats, loyers, salaires, dotations), Classe 7 (Produits des activités ordinaires : ventes de marchandises, services vendus, produits financiers), Classe 8 (Autres charges et produits HAO — Hors Activités Ordinaires, ainsi que la participation des travailleurs et l’impôt sur le résultat).',
              'Classe 9 : Comptes des engagements hors bilan (cautions données/reçues) et de la comptabilité analytique de gestion.'
            ]
          },
          {
            title: '2. Système normal et Système Minimal de Trésorerie (SMT)',
            paragraphs: [
              'Les grandes et moyennes entités relèvent du Système normal et doivent produire quatre états financiers annuels : le Bilan, le Compte de résultat, le Tableau des flux de trésorerie (TFT) et les Notes annexes (36 notes).',
              'Les très petites entreprises (boutiques de quartier, artisans, petits commerçants) dont le chiffre d’affaires reste sous les seuils légaux OHADA (par exemple 60 millions FCFA pour le négoce, 40 millions pour l’artisanat, 30 millions pour les services) peuvent tenir un Système Minimal de Trésorerie (SMT), basé sur les encaissements et décaissements.'
            ]
          },
          {
            title: '3. Les postulats et conventions comptables clés',
            paragraphs: [
              'Cinq postulats fondent le système : l’entité (le patrimoine de l’entreprise est distinct de celui du propriétaire), la comptabilité d’engagement (on enregistre dès la naissance de la créance/dette, pas seulement au paiement), la spécialisation des exercices (chaque exercice de 12 mois supporte uniquement ses propres charges et produits), la permanence des méthodes (on conserve les mêmes méthodes d’évaluation d’une année sur l’autre pour rester comparable) et la prééminence de la réalité économique sur l’apparence juridique.',
              'Cinq conventions orientent l’évaluation : coût historique (les biens restent enregistrés à leur valeur d’entrée), prudence (on constate les pertes probables mais jamais les gains latents), régularité et transparence, correspondance bilan de clôture / bilan d’ouverture, et importance significative.'
            ]
          }
        ]
      },
      {
        heading: 'III. Les flux économiques, l’entreprise et le bilan initial',
        paragraphs: [
          'Toute opération entre l’entreprise et un partenaire s’analyse comme un flux économique. On classe les flux selon leur nature (réels ou financiers) et leur sens (entrants ou sortants).'
        ],
        subsections: [
          {
            title: '1. Flux réels, flux monétaires et flux financiers',
            paragraphs: [
              'Flux réel : circulation d’un bien physique (marchandises, ordinateur, gasoil) ou d’un service (transport, publicité, réparation, loyer).',
              'Flux monétaire : circulation immédiate de monnaie (espèces en caisse 571, virement/chèque bancaire 521, transfert Wave ou Orange Money 551).',
              'Flux financier (quasi-monétaire) : naissance d’une créance sur un client (411) ou d’une dette envers un fournisseur (401) lorsque le règlement est différé (opération à crédit).',
              'En règle générale, un échange économique comporte deux flux de sens opposés et de même valeur : un flux réel (ex. achat de sacs de riz) et un flux monétaire ou financier en contrepartie (paiement ou dette fournisseur).'
            ]
          },
          {
            title: '2. Le bilan d’ouverture et l’équation patrimoniale',
            paragraphs: [
              'Le bilan est une photographie instantanée du patrimoine de l’entreprise à une date donnée. À gauche figure l’Actif (les emplois : ce que l’entreprise possède et utilise). À droite figure le Passif (les ressources : l’origine du financement, capitaux propres et dettes).',
              'L’équilibre fondamental est inviolable : Total Actif = Total Passif. En particulier, lorsque des associés créent une société et empruntent pour acheter du matériel et alimenter la banque, chaque franc investi à l’Actif provient nécessairement d’une ressource du Passif.'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Comptabilité générale (financière)',
        meaning: 'Système d’information normalisé qui recense les opérations économiques d’une entité en vue d’établir des états financiers donnant une image fidèle du patrimoine, de la situation financière et du résultat.'
      },
      {
        term: 'SYSCOHADA révisé',
        meaning: 'Référentiel comptable obligatoire depuis 2018 dans les 17 pays membres de l’OHADA, dont le Sénégal, organisé en 9 classes de comptes.'
      },
      {
        term: 'Pièce justificative',
        meaning: 'Document écrit (facture, reçu, contrat, chèque, relevé bancaire, bulletin de paie) attestant la réalité d’une opération. Sans pièce justificative, aucune écriture n’est légale.'
      },
      {
        term: 'Postulat de l’entité',
        meaning: 'Séparation stricte entre le patrimoine personnel des associés (ou du commerçant) et le patrimoine propre de l’entreprise.'
      },
      {
        term: 'Flux économique',
        meaning: 'Mouvement de valeur mesuré en monnaie entre deux agents économiques : flux réel (bien/service), flux monétaire (règlement immédiat) ou flux financier (créance/dette).'
      }
    ],
    formulas: [
      {
        label: 'Équation fondamentale du bilan',
        expression: 'Total Actif = Total Passif',
        note: 'Soit Emplois = Ressources à tout instant.',
        symbols: [
          { symbol: 'Actif', meaning: 'Ensemble des biens et créances contrôlés par l’entreprise (immobilisations, stocks, créances clients, trésorerie positive)' },
          { symbol: 'Passif', meaning: 'Ensemble des ressources finançant l’actif (capitaux propres, emprunts, dettes fournisseurs, sociales et fiscales)' }
        ]
      },
      {
        label: 'Capitaux propres (Situation nette comptable)',
        expression: 'CP = Total Actif − Total Dettes',
        note: 'Représente la richesse nette appartenant réellement aux propriétaires.',
        symbols: [
          { symbol: 'CP', meaning: 'Capitaux propres (capital social, réserves, report à nouveau, résultat net)' },
          { symbol: 'Total Dettes', meaning: 'Dettes financières (emprunts 16x), dettes circulantes (401, 422, 431, 44x) et trésorerie passif' }
        ]
      },
      {
        label: 'Résultat global par le bilan',
        expression: 'Résultat = Total Actif − (Capital + Réserves + Dettes)',
        note: 'Si positif : bénéfice (compte 131). Si négatif : perte (compte 139).',
        symbols: [
          { symbol: '131', meaning: 'Résultat net : Bénéfice (solde créditeur)' },
          { symbol: '139', meaning: 'Résultat net : Perte (solde débiteur)' }
        ]
      }
    ],
    syscohadaAccounts: [
      '101 Capital social',
      '162 Emprunts et dettes auprès des établissements de crédit',
      '241 Matériel et outillage industriel et commercial',
      '244 Matériel et mobilier',
      '245 Matériel de transport',
      '311 Marchandises',
      '401 Fournisseurs, dettes en compte',
      '411 Clients',
      '521 Banques locales',
      '551 Monnaie électronique',
      '571 Caisse'
    ],
    journalEntries: [
      {
        title: 'Écriture 1 : Apport initial en capital versé à la CBAO',
        description: 'Deux associés créent « Teranga Tech SARL » à Dakar avec un apport en numéraire de 6 000 000 FCFA déposé en banque.',
        rows: [
          { date: '02/01', account: '521', label: 'Banques locales', debit: '6 000 000' },
          { date: '02/01', account: '101', label: 'Capital social', credit: '6 000 000' }
        ]
      },
      {
        title: 'Écriture 2 : Acquisition de mobilier de bureau et d’ordinateurs payée par chèque',
        description: 'Achat de rayonnages et postes informatiques pour 1 800 000 FCFA HT (exemple simplifié hors TVA).',
        rows: [
          { date: '04/01', account: '244', label: 'Matériel et mobilier', debit: '1 800 000' },
          { date: '04/01', account: '521', label: 'Banques locales', credit: '1 800 000' }
        ]
      },
      {
        title: 'Écriture 3 : Retrait d’espèces de la banque pour alimenter la caisse',
        description: 'Le gérant retire 500 000 FCFA de la banque (521) pour disposer d’un fonds de caisse (571).',
        rows: [
          { date: '05/01', account: '571', label: 'Caisse', debit: '500 000' },
          { date: '05/01', account: '521', label: 'Banques locales', credit: '500 000' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Exemple 1 : Constitution et bilan d’ouverture de « Teranga Tech » (Dakar)',
        statement:
          'M. Diop et Mme Fall créent une boutique informatique à Médina. Ils apportent 6 000 000 FCFA (déposés en banque 521) et obtiennent un prêt bancaire de 2 000 000 FCFA viré aussi en banque. Ils achètent du mobilier pour 1 800 000 FCFA, un stock de marchandises pour 3 200 000 FCFA et retirent 500 000 FCFA pour la caisse. Dresser le bilan d’ouverture.',
        steps: [
          'Calcul des Ressources (Passif) : Capital social (101) = 6 000 000 FCFA ; Emprunt bancaire (162) = 2 000 000 FCFA. Total Passif = 8 000 000 FCFA.',
          'Calcul du solde disponible en banque (521) : 6 000 000 + 2 000 000 − 1 800 000 − 3 200 000 − 500 000 = 2 500 000 FCFA.',
          'Recensement des Emplois (Actif) : Matériel et mobilier (244) = 1 800 000 ; Marchandises (311) = 3 200 000 ; Banques locales (521) = 2 500 000 ; Caisse (571) = 500 000.',
          'Vérification de l’équilibre : Total Actif = 1 800 000 + 3 200 000 + 2 500 000 + 500 000 = 8 000 000 FCFA = Total Passif.'
        ],
        result: 'Bilan parfaitement équilibré à 8 000 000 FCFA. Capitaux propres = 6 000 000 FCFA.'
      },
      {
        title: 'Exemple 2 : Analyse de flux chez « Boulangerie Touba Matin » (Thiès)',
        statement:
          'La boulangerie achète 10 sacs de farine à crédit pour 210 000 FCFA chez les Grands Moulins de Dakar, puis vend du pain au comptant contre 85 000 FCFA en espèces et 45 000 FCFA via Wave. Identifier chaque flux.',
        steps: [
          'Achat de farine à crédit (210 000 FCFA) : flux réel entrant (farine) + flux financier sortant (naissance d’une dette fournisseur 401 de 210 000 FCFA).',
          'Vente au comptant en espèces (85 000 FCFA) : flux réel sortant (pain) + flux monétaire entrant (caisse 571 +85 000 FCFA).',
          'Vente payée par Wave (45 000 FCFA) : flux réel sortant (pain) + flux monétaire entrant (monnaie électronique 551 +45 000 FCFA).'
        ],
        result: 'Aucune opération ne reste isolée : chaque flux réel trouve exactement sa contrepartie monétaire ou financière.'
      },
      {
        title: 'Exemple 3 : Calcul de la situation nette d’un commerçant à Sandaga',
        statement:
          'Au 31 décembre, M. Ndiaye détient un local commercial estimé à 12 000 000 FCFA, des marchandises pour 4 500 000 FCFA, des créances clients de 900 000 FCFA et 600 000 FCFA en banque. Il doit encore 3 500 000 FCFA à la banque et 1 200 000 FCFA à ses fournisseurs. Calculer ses capitaux propres.',
        steps: [
          'Total Actif = 12 000 000 + 4 500 000 + 900 000 + 600 000 = 18 000 000 FCFA.',
          'Total Dettes = 3 500 000 + 1 200 000 = 4 700 000 FCFA.',
          'Capitaux propres = Total Actif − Total Dettes = 18 000 000 − 4 700 000 = 13 300 000 FCFA.'
        ],
        result: 'Les capitaux propres (richesse nette) de l’entreprise s’élèvent à 13 300 000 FCFA.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Confondre les numéros de comptes SYSCOHADA révisé avec le plan français (PCG)',
        why: 'Beaucoup de manuels en ligne citent 512 (banque) ou 607 (achats marchandises) qui sont du PCG français.',
        tip: 'Au Sénégal (OHADA), retenez par cœur : 521 = Banques locales, 571 = Caisse, 601 = Achats de marchandises, 701 = Ventes de marchandises.'
      },
      {
        mistake: 'Mélanger les dépenses personnelles du gérant avec les charges de la boutique',
        why: 'Le postulat de l’entité est souvent oublié dans les PME familiales.',
        tip: 'Le loyer de la maison familiale ou les frais scolaires des enfants ne sont jamais des charges (classe 6) de l’entreprise.'
      },
      {
        mistake: 'Enregistrer une facture sur simple appel téléphonique ou promesse orale',
        why: 'L’envie d’aller vite fait oublier la règle de la pièce justificative.',
        tip: 'Vérifiez toujours la présence d’une facture, d’un reçu, d’un relevé ou d’un contrat daté et numéroté avant toute saisie.'
      }
    ],
    tdExercise: {
      title: 'TD 1 : Patrimoine, flux et bilan initial de « Transport Ndar Express » (Saint-Louis)',
      scenario:
        'Le 1er février N, M. Sow lance une PME de transport interurbain reliant Saint-Louis à Dakar. Il dispose des éléments suivants au moment de démarrer :',
      data: [
        { label: 'Apport personnel en capital', value: '10 000 000 FCFA' },
        { label: 'Emprunt contracté auprès de la SGBS', value: '8 000 000 FCFA' },
        { label: 'Achat de 2 minibus (matériel de transport)', value: '13 000 000 FCFA' },
        { label: 'Mobilier et matériel informatique de l’agence', value: '1 200 000 FCFA' },
        { label: 'Fournisseurs de pièces détachées à crédit', value: '600 000 FCFA' },
        { label: 'Stock de pièces de rechange et huiles', value: '600 000 FCFA' },
        { label: 'Espèces placées dans la caisse de l’agence', value: '800 000 FCFA' }
      ],
      questions: [
        '1. Quel est le référentiel comptable applicable à « Transport Ndar Express » et quelle classe regroupe les minibus ?',
        '2. Déterminer le solde restant sur le compte 521 Banques locales.',
        '3. Établir le bilan d’ouverture classé par grandes masses et vérifier l’égalité Total Actif = Total Passif.',
        '4. Passer l’écriture d’apport en capital et celle d’obtention de l’emprunt bancaire.'
      ],
      correction: [
        '1. Référentiel : SYSCOHADA révisé (espace OHADA). Les minibus sont des immobilisations corporelles enregistrées en classe 2 (compte 245 Matériel de transport).',
        '2. Financements reçus en banque = Apport capital (10 000 000) + Emprunt (8 000 000) = 18 000 000 FCFA. Décaissements initiaux = Minibus (13 000 000) + Mobilier (1 200 000) + Caisse (800 000) = 15 000 000 FCFA. (Le stock de 600 000 est financé à crédit par le fournisseur 401, donc aucune sortie de banque.) Solde 521 = 18 000 000 − 15 000 000 = 3 000 000 FCFA.',
        '3. ACTIF : Immobilisations = 245 (13 000 000) + 244 (1 200 000) = 14 200 000 ; Actif circulant = Stock 31x/32x (600 000) ; Trésorerie-Actif = Banque 521 (3 000 000) + Caisse 571 (800 000) = 3 800 000. Total Actif = 14 200 000 + 600 000 + 3 800 000 = 18 600 000 FCFA. PASSIF : Capital 101 (10 000 000) + Emprunt 162 (8 000 000) + Fournisseurs 401 (600 000). Total Passif = 18 600 000 FCFA. Égalité vérifiée !',
        '4. Écritures : Débit 521 Banques locales 10 000 000 / Crédit 101 Capital social 10 000 000 ; puis Débit 521 Banques locales 8 000 000 / Crédit 162 Emprunts bancaires 8 000 000.'
      ]
    },
    example: {
      title: 'Création de la boutique « Teranga Tech » à Dakar',
      context:
        'Deux associés apportent 6 000 000 FCFA déposés à la CBAO (521), achètent du mobilier (1 800 000 FCFA) et retirent 500 000 FCFA en caisse (571).',
      conclusion: 'Chaque flux laisse une trace comptable vérifiable et équilibrée (Total Actif = Total Passif).'
    },
    takeaways: [
      'Au Sénégal et dans les 17 pays de l’OHADA, seul le SYSCOHADA révisé (entré en vigueur en 2018) s’applique.',
      'Le plan comptable comporte 9 classes : 1 à 5 pour le bilan, 6 à 8 pour la gestion/HAO, 9 pour le hors-bilan/analytique.',
      'Comptes essentiels : 101 Capital, 162 Emprunts, 244/245 Matériel, 311 Marchandises, 401 Fournisseurs, 411 Clients, 521 Banques locales, 551 Monnaie électronique, 571 Caisse.',
      'La comptabilité remplit trois fonctions : information de gestion, contrôle fiscal/social et preuve juridique.',
      'Le postulat de l’entité impose de séparer strictement patrimoine de l’entreprise et patrimoine privé du dirigeant.',
      'Une pièce justificative (facture, reçu, relevé) est indispensable avant toute écriture.',
      'À tout moment : Total Actif (Emplois) = Total Passif (Ressources), et Capitaux propres = Actif − Dettes.'
    ],
    quizQuestions: [
      { id: 'c-cgs1-1', subjectId: 'comptabilite', question: 'Quel référentiel comptable est obligatoire au Sénégal depuis 2018 ?', options: ['Le SYSCOHADA révisé', 'Le Plan Comptable Général français', 'Le plan US GAAP uniquement', 'Aucun référentiel imposé'], correctIndex: 0, explanation: 'En tant que membre de l’OHADA, le Sénégal applique obligatoirement le SYSCOHADA révisé (AUDCIF).' },
      { id: 'c-cgs1-2', subjectId: 'comptabilite', question: 'Combien de classes comporte le plan comptable SYSCOHADA révisé ?', options: ['7 classes', '8 classes', '9 classes (1 à 9)', '10 classes'], correctIndex: 2, explanation: 'Classes 1 à 5 (bilan), classes 6 à 8 (gestion et HAO), classe 9 (engagements hors bilan et analytique).' },
      { id: 'c-cgs1-3', subjectId: 'comptabilite', question: 'Quel compte enregistre les avoirs en « Banques locales » dans le SYSCOHADA révisé ?', options: ['512', '521', '571', '551'], correctIndex: 1, explanation: 'En SYSCOHADA révisé, 521 désigne Banques locales (ne jamais utiliser le 512 du PCG français).' },
      { id: 'c-cgs1-4', subjectId: 'comptabilite', question: 'Quel compte correspond aux espèces détenues dans le tiroir-caisse ?', options: ['571', '530', '521', '411'], correctIndex: 0, explanation: 'Le compte 571 Caisse enregistre tous les mouvements d’espèces.' },
      { id: 'c-cgs1-5', subjectId: 'comptabilite', question: 'Une vente de marchandise payée via Wave ou Orange Money mobilise le compte :', options: ['571 Caisse', '551 Monnaie électronique', '401 Fournisseurs', '101 Capital social'], correctIndex: 1, explanation: 'Le SYSCOHADA révisé a créé le compte 551 pour la monnaie électronique (mobile money).' },
      { id: 'c-cgs1-6', subjectId: 'comptabilite', question: 'Quel postulat interdit de passer les frais scolaires du gérant en charges de sa boutique ?', options: ['La prudence', 'Le postulat de l’entité', 'La permanence des méthodes', 'Le coût historique'], correctIndex: 1, explanation: 'Le postulat de l’entité sépare strictement le patrimoine de l’entreprise de celui de ses propriétaires.' },
      { id: 'c-cgs1-7', subjectId: 'comptabilite', question: 'Une entreprise possède 15 000 000 FCFA d’actif et 4 500 000 FCFA de dettes. Ses capitaux propres valent :', options: ['19 500 000 FCFA', '10 500 000 FCFA', '4 500 000 FCFA', '15 000 000 FCFA'], correctIndex: 1, explanation: 'Capitaux propres = Actif − Dettes = 15 000 000 − 4 500 000 = 10 500 000 FCFA.' },
      { id: 'c-cgs1-8', subjectId: 'comptabilite', question: 'Quel document est obligatoire pour justifier l’enregistrement d’une opération ?', options: ['Une pièce justificative (facture, reçu, relevé)', 'Un SMS informel', 'Une autorisation orale', 'Un brouillon sans date'], correctIndex: 0, explanation: 'Sans pièce justificative probante, une écriture est irrégulière et perd sa force de preuve légale.' },
      { id: 'c-cgs1-9', subjectId: 'comptabilite', question: 'Un achat de farine à crédit chez un fournisseur crée :', options: ['Un flux réel entrant et une dette financière (401)', 'Deux flux monétaires', 'Une réduction de capital', 'Aucun flux'], correctIndex: 0, explanation: 'La farine est un flux réel entrant ; le paiement différé crée un flux financier (dette 401).' },
      { id: 'c-cgs1-10', subjectId: 'comptabilite', question: 'Quel principe impose d’enregistrer les pertes probables mais pas les gains incertains ?', options: ['La convention de prudence', 'Le coût historique', 'La spécialisation des exercices', 'L’importance significative'], correctIndex: 0, explanation: 'La prudence protège les tiers contre une surévaluation du patrimoine et du résultat.' }
    ]
  },
  {
    id: 'cg-s1-2',
    subjectId: 'comptabilite',
    order: 2,
    semester: 1,
    title: 'Les fondements de la comptabilité',
    readTimeMinutes: 18,
    introduction:
      'Comment une entreprise qui réalise des centaines d’opérations par semaine fait-elle pour ne jamais perdre le fil ni commettre d’erreur d’addition ? Tout repose sur une mécanique simple mais infaillible : le compte en T, le principe de la partie double et la chaîne comptable (Journal → Grand-livre → Balance → États financiers). Ce chapitre donne les automatismes indispensables pour savoir sans hésiter quand débiter et quand créditer n’importe quel compte SYSCOHADA révisé.',
    objectives: [
      'Comprendre la structure d’un compte en T et calculer son solde (débiteur, créditeur ou nul)',
      'Appliquer avec certitude les règles de fonctionnement (Débit/Crédit) des classes 1 à 8',
      'Respecter le principe de la partie double (Total Débit = Total Crédit) sur chaque écriture',
      'Décrire et vérifier la chaîne comptable : pièce → journal → grand-livre → balance → états financiers'
    ],
    sections: [
      {
        heading: 'I. Le compte et la règle de la partie double',
        paragraphs: [
          'Le compte est l’unité de base du classement comptable. Il regroupe toutes les opérations de même nature (par exemple toutes les entrées et sorties de la caisse dans le compte 571). Par convention universelle, il se représente schématiquement sous forme d’un « T » : la partie gauche s’appelle le Débit (D) et la partie droite le Crédit (C).',
          'Attention au piège du langage courant : en comptabilité, « débiter » un compte ne veut pas dire « perdre de l’argent » et « créditer » ne veut pas dire « gagner ». Cela dépend exclusivement de la nature du compte (Actif, Passif, Charge ou Produit).'
        ],
        subsections: [
          {
            title: '1. Calcul et nature du solde d’un compte',
            paragraphs: [
              'Le solde d’un compte est la différence entre le total de ses mouvements inscrits au Débit et le total de ses mouvements inscrits au Crédit.',
              'Si Total Débit > Total Crédit : le solde est débiteur (SD = D − C). On l’inscrit du côté droit (Crédit) lors de l’arrêté pour équilibrer le T, mais sa nature reste débitrice.',
              'Si Total Crédit > Total Débit : le solde est créditeur (SC = C − D). Si Total Débit = Total Crédit : le solde est nul (on dit que le compte est soldé).'
            ]
          },
          {
            title: '2. Règles d’augmentation et de diminution par classe',
            paragraphs: [
              'Comptes d’Actif (classes 2, 3, 4 débiteur comme 411 Clients, 5 débiteur comme 521/571) et comptes de Charges (classes 6 et 8 impaires) : ils AUGMENTENT au Débit et DIMINUENT au Crédit. Leur solde normal est Débiteur.',
              'Comptes de Passif (classe 1, 4 créditeur comme 401 Fournisseurs, 5 créditeur comme découvert bancaire 561) et comptes de Produits (classes 7 et 8 paires) : ils AUGMENTENT au Crédit et DIMINUENT au Débit. Leur solde normal est Créditeur.',
              'Un truc mnémotechnique infaillible : « Les Emplois (Actif et Charges) vont à gauche (Débit) ; les Ressources (Passif et Produits) vont à droite (Crédit). »'
            ]
          },
          {
            title: '3. Le principe de la partie double',
            paragraphs: [
              'Inventée par Luca Pacioli dès 1494, la partie double signifie que toute opération comptable est enregistrée simultanément dans au moins deux comptes : un ou plusieurs comptes débités (Emploi / Destination) et un ou plusieurs comptes crédités (Ressource / Origine).',
              'L’égalité absolue doit toujours être vérifiée pour chaque écriture : Somme des montants débités = Somme des montants crédités.'
            ]
          }
        ]
      },
      {
        heading: 'II. La chaîne comptable classique',
        paragraphs: [
          'Du ticket de caisse jusqu’au bilan annuel, l’information suit un circuit rigoureux en quatre étapes légales appelé système classique. Chaque étape sert de contrôle à la précédente.'
        ],
        subsections: [
          {
            title: '1. Le Livre-journal (enregistrement chronologique)',
            paragraphs: [
              'Le journal recense jour par jour, dans l’ordre chronologique strict, toutes les opérations de l’entreprise. Il est obligatoire, tenu sans blanc ni rature ni altération. Chaque écriture (ou article) comporte : la date, les numéros et intitulés des comptes débités et crédités, les montants, et un libellé explicatif citant la référence de la pièce justificative (ex. Facture n° F-042).'
            ]
          },
          {
            title: '2. Le Grand-livre (classement méthodique par compte)',
            paragraphs: [
              'Le grand-livre est l’ensemble de tous les comptes ouverts par l’entreprise (représentés en T ou en tableaux colonnes). Il résulte du simple report des écritures du journal dans chaque compte concerné. Il permet de connaître à tout moment le solde exact d’un client (411), d’un fournisseur (401) ou de la banque (521).'
            ]
          },
          {
            title: '3. La Balance de vérification (instrument de contrôle)',
            paragraphs: [
              'La balance est un tableau récapitulatif listant tous les comptes par ordre croissant du SYSCOHADA (de la classe 1 à la classe 8). Elle présente généralement 6 colonnes : Solde initial (D/C), Mouvements de la période (D/C), Solde final (D/C).',
              'Trois égalités fondamentales doivent toujours y être vérifiées : Total Soldes initiaux Débit = Total Soldes initiaux Crédit ; Total Mouvements Débit = Total Mouvements Crédit (et égal aux totaux du Journal) ; Total Soldes finaux Débit = Total Soldes finaux Crédit.'
            ]
          }
        ]
      },
      {
        heading: 'III. Du compte de résultat et du bilan à la clôture',
        paragraphs: [
          'À la fin de l’exercice, la balance de vérification permet de construire les deux grands tableaux de synthèse : le Bilan (comptes de classes 1 à 5) et le Compte de résultat (comptes de classes 6 à 8).'
        ],
        subsections: [
          {
            title: '1. Séparation stricte des comptes de bilan et de gestion',
            paragraphs: [
              'Les comptes des classes 1 à 5 (patrimoine) ne sont jamais remis à zéro en fin d’année : leur solde de clôture devient le solde d’ouverture de l’exercice suivant (« à-nouveaux »). Par exemple, si la caisse contient 450 000 FCFA le 31 décembre N, elle contient toujours 450 000 FCFA le 1er janvier N+1.',
              'Les comptes des classes 6, 7 et 8 (charges et produits) mesurent l’activité d’une seule année : on les vire au compte de résultat en fin d’exercice afin de calculer le bénéfice (131) ou la perte (139), puis ils repartent à zéro le 1er janvier N+1.'
            ]
          },
          {
            title: '2. Le lien entre Compte de résultat et Bilan',
            paragraphs: [
              'Le résultat calculé dans le compte de résultat (Produits − Charges) vient exactement équilibrer le Bilan (Actif − Passif avant résultat). Si les produits dépassent les charges, le bénéfice enrichit les capitaux propres (Passif, compte 131). Dans le cas contraire, la perte vient en diminution des capitaux propres (Passif avec signe négatif, compte 139).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Compte en T',
        meaning: 'Représentation schématique d’un compte comprenant le Débit à gauche, le Crédit à droite, et le solde calculé par différence.'
      },
      {
        term: 'Partie double',
        meaning: 'Principe fondamental selon lequel chaque opération affecte au moins deux comptes avec une égalité stricte : Total Débit = Total Crédit.'
      },
      {
        term: 'Livre-journal',
        meaning: 'Registre légal obligatoire enregistrant chronologiquement et sans altération toutes les opérations appuyées par une pièce justificative.'
      },
      {
        term: 'Grand-livre',
        meaning: 'Regroupement de l’ensemble des comptes de l’entreprise alimenté par le report systématique du journal.'
      },
      {
        term: 'Balance de vérification',
        meaning: 'Tableau de contrôle classant tous les comptes (soldes initiaux, mouvements, soldes finaux) pour vérifier l’équilibre de la partie double.'
      }
    ],
    formulas: [
      {
        label: 'Solde d’un compte',
        expression: 'Solde = Total Débit − Total Crédit',
        note: 'Positif → Solde Débiteur (SD). Négatif → Solde Créditeur (SC).',
        symbols: [
          { symbol: 'Total Débit', meaning: 'Somme des sommes inscrites dans la colonne de gauche' },
          { symbol: 'Total Crédit', meaning: 'Somme des sommes inscrites dans la colonne de droite' }
        ]
      },
      {
        label: 'Égalité du Journal',
        expression: 'Σ Débits du journal = Σ Crédits du journal',
        note: 'Vérifiée écriture par écriture et sur l’ensemble de la période.',
        symbols: [
          { symbol: 'Σ Débits', meaning: 'Total des montants portés au débit' },
          { symbol: 'Σ Crédits', meaning: 'Total des montants portés au crédit' }
        ]
      },
      {
        label: 'Contrôle de la Balance',
        expression: 'Σ Mouvements D = Σ Mouvements C = Total Journal',
        note: 'Si l’égalité échoue, un report du journal vers le grand-livre a été omis ou inversé.',
        symbols: [
          { symbol: 'Σ Mouvements D', meaning: 'Total des mouvements débiteurs de tous les comptes' },
          { symbol: 'Σ Mouvements C', meaning: 'Total des mouvements créditeurs de tous les comptes' }
        ]
      },
      {
        label: 'Résultat net par les comptes de gestion',
        expression: 'Résultat = Σ Produits (7 et 8 paires) − Σ Charges (6 et 8 impaires)',
        note: 'Identique au résultat issu du bilan (Actif − Passif hors résultat).',
        symbols: [
          { symbol: 'Produits', meaning: 'Ventes, services, produits financiers et HAO (soldes créditeurs)' },
          { symbol: 'Charges', meaning: 'Achats, loyers, salaires, dotations, intérêts et HAO (soldes débiteurs)' }
        ]
      }
    ],
    syscohadaAccounts: [
      '101 Capital social',
      '131 Résultat net : Bénéfice',
      '162 Emprunts et dettes auprès des établissements de crédit',
      '245 Matériel de transport',
      '401 Fournisseurs, dettes en compte',
      '411 Clients',
      '521 Banques locales',
      '571 Caisse',
      '601 Achats de marchandises',
      '622 Locations et charges locatives',
      '701 Ventes de marchandises'
    ],
    journalEntries: [
      {
        title: 'Écriture 1 : Obtention d’un emprunt bancaire viré sur le compte 521',
        description: 'La PME « Niayes Express » (Thiès) reçoit 3 000 000 FCFA de la BOA.',
        rows: [
          { date: '10/01', account: '521', label: 'Banques locales', debit: '3 000 000' },
          { date: '10/01', account: '162', label: 'Emprunts et dettes bancaires', credit: '3 000 000' }
        ]
      },
      {
        title: 'Écriture 2 : Paiement du loyer mensuel de la boutique par chèque',
        description: 'Charge de location du mois de janvier : 250 000 FCFA (chèque n° 114).',
        rows: [
          { date: '12/01', account: '622', label: 'Locations et charges locatives', debit: '250 000' },
          { date: '12/01', account: '521', label: 'Banques locales', credit: '250 000' }
        ]
      },
      {
        title: 'Écriture 3 : Règlement d’une dette fournisseur par virement bancaire',
        description: 'Paiement partiel de la facture du fournisseur de pièces : 750 000 FCFA.',
        rows: [
          { date: '15/01', account: '401', label: 'Fournisseurs, dettes en compte', debit: '750 000' },
          { date: '15/01', account: '521', label: 'Banques locales', credit: '750 000' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Exemple 1 : Suivi du compte 571 Caisse de la boutique « Keur Maman »',
        statement:
          'Au 1er mars, la caisse a un solde initial débiteur de 120 000 FCFA. Opérations de la semaine : vente au comptant +340 000 FCFA, paiement facture d’eau −35 000 FCFA, achat de fournitures −25 000 FCFA, encaissement d’un client − règlement de créance +100 000 FCFA. Calculer le solde final.',
        steps: [
          'Total Débit (solde initial + entrées d’espèces) = 120 000 + 340 000 + 100 000 = 560 000 FCFA.',
          'Total Crédit (sorties d’espèces) = 35 000 + 25 000 = 60 000 FCFA.',
          'Solde final = Total Débit − Total Crédit = 560 000 − 60 000 = 500 000 FCFA (Solde Débiteur).'
        ],
        result: 'Le compte 571 Caisse présente un solde débiteur de 500 000 FCFA (ne peut jamais être créditeur en réalité).'
      },
      {
        title: 'Exemple 2 : Règle Débit/Crédit sur 4 opérations chez « Niayes Express »',
        statement:
          'Analyser Emploi (Débit) et Ressource (Crédit) pour : (a) achat de marchandises à crédit 400 000 FCFA ; (b) vente de marchandises au comptant par chèque 650 000 FCFA ; (c) paiement d’un salaire par banque 180 000 FCFA ; (d) règlement reçu d’un client en espèces 150 000 FCFA.',
        steps: [
          '(a) Charge en hausse → Débit 601 (400 000) ; Dette fournisseur en hausse → Crédit 401 (400 000).',
          '(b) Actif banque en hausse → Débit 521 (650 000) ; Produit vente en hausse → Crédit 701 (650 000).',
          '(c) Charge personnel en hausse → Débit 661 (180 000) ; Actif banque en baisse → Crédit 521 (180 000).',
          '(d) Actif caisse en hausse → Débit 571 (150 000) ; Créance client en baisse → Crédit 411 (150 000).'
        ],
        result: 'Total Débits = Total Crédits = 1 380 000 FCFA.'
      },
      {
        title: 'Exemple 3 : Détecter une erreur dans une balance de vérification',
        statement:
          'À fin avril, le comptable d’un restaurant à Plateau trouve : Total journal = 4 250 000 FCFA. Sur sa balance : Σ Mouvements Débit = 4 250 000 FCFA et Σ Mouvements Crédit = 4 190 000 FCFA. Quelle est l’erreur probable ?',
        steps: [
          'Écart = 4 250 000 − 4 190 000 = 60 000 FCFA manquant au Crédit.',
          'Comme Σ Débits = Total Journal, le journal est juste mais un report au crédit d’un compte dans le grand-livre (ou la balance) de 60 000 FCFA a été oublié.'
        ],
        result: 'Il faut rechercher un mouvement créditeur de 60 000 FCFA non reporté (ou une inversion de chiffres de même écart).'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Croire qu’un règlement fournisseur « augmente » le compte 401 au crédit',
        why: 'Confusion entre la naissance de la dette (Crédit 401) et son remboursement.',
        tip: 'Quand on paye un fournisseur, la dette DIMINUE : un compte de passif diminue au Débit (D 401 / C 521).'
      },
      {
        mistake: 'Enregistrer un retrait de la banque vers la caisse comme une charge',
        why: 'On voit « sortie de banque » et on pense automatiquement à la classe 6.',
        tip: 'C’est un simple transfert interne de trésorerie (D 571 / C 521) : le patrimoine ne s’appauvrit pas.'
      },
      {
        mistake: 'Penser que la balance équilibrée garantit zéro erreur',
        why: 'Si on a imputé 601 au lieu de 605 ou oublié toute une facture, la balance reste équilibrée !',
        tip: 'La balance détecte les erreurs de calcul/report, mais pas les erreurs d’imputation de compte ni les omissions complètes.'
      }
    ],
    tdExercise: {
      title: 'TD 2 : Du journal à la balance de « Fatou Épicerie Fine » (Mermoz, Dakar)',
      scenario:
        'En juin N, Mme Fatou effectue les 5 opérations suivantes (toutes supposées hors TVA pour cet exercice d’initiation) :',
      data: [
        { label: '01/06 — Apport en espèces dans la caisse', value: '1 500 000 FCFA' },
        { label: '03/06 — Ouverture de compte et dépôt bancaire depuis la caisse', value: '1 000 000 FCFA' },
        { label: '06/06 — Achat de marchandises à crédit (Fournisseur Diallo)', value: '600 000 FCFA' },
        { label: '10/06 — Vente de marchandises réglée par virement bancaire', value: '900 000 FCFA' },
        { label: '15/06 — Règlement de la moitié de la dette fournisseur par banque', value: '300 000 FCFA' }
      ],
      questions: [
        '1. Enregistrer les 5 écritures au livre-journal.',
        '2. Établir les comptes en T de 571 Caisse, 521 Banques locales et 401 Fournisseurs et calculer leurs soldes.',
        '3. Calculer le total des mouvements de la balance de vérification et vérifier la partie double.',
        '4. Déterminer le résultat provisoire (701 − 601) de ces opérations.'
      ],
      correction: [
        '1. Journal : (01/06) D 571 1 500 000 / C 101 1 500 000 ; (03/06) D 521 1 000 000 / C 571 1 000 000 ; (06/06) D 601 600 000 / C 401 600 000 ; (10/06) D 521 900 000 / C 701 900 000 ; (15/06) D 401 300 000 / C 521 300 000.',
        '2. Soldes : 571 Caisse (D = 1 500 000 ; C = 1 000 000) → Solde débiteur 500 000 FCFA. 521 Banques locales (D = 1 900 000 ; C = 300 000) → Solde débiteur 1 600 000 FCFA. 401 Fournisseurs (D = 300 000 ; C = 600 000) → Solde créditeur 300 000 FCFA.',
        '3. Total des mouvements Débit = 1 500 000 + 1 000 000 + 600 000 + 900 000 + 300 000 = 4 300 000 FCFA. Total des mouvements Crédit = 4 300 000 FCFA. Soldes débiteurs = 571 (500 000) + 521 (1 600 000) + 601 (600 000) = 2 700 000 FCFA. Soldes créditeurs = 101 (1 500 000) + 401 (300 000) + 701 (900 000) = 2 700 000 FCFA. Équilibre parfait !',
        '4. Résultat provisoire = Produits (701 : 900 000) − Charges (601 : 600 000) = +300 000 FCFA (bénéfice).'
      ]
    },
    example: {
      title: 'Équilibre de la PME « Niayes Express » (Thiès)',
      context:
        'Un emprunt bancaire de 3 000 000 FCFA augmente l’Actif (521) et le Passif (162) ; le règlement d’un fournisseur (750 000 FCFA) baisse la dette (401) et la banque (521).',
      conclusion: 'Dans tous les cas, Total Débit = Total Crédit et la balance reste équilibrée.'
    },
    takeaways: [
      'Un compte en T présente le Débit à gauche et le Crédit à droite.',
      'Actif (2, 3, 4D, 5D) et Charges (6) augmentent au Débit ; Passif (1, 4C, 5C) et Produits (7) augmentent au Crédit.',
      'Chaque écriture au journal respecte strictement Total Débit = Total Crédit.',
      'La chaîne comptable s’exécute dans l’ordre : Pièce → Journal → Grand-livre → Balance → États financiers.',
      'Un compte de bilan conserve son solde d’une année sur l’autre ; un compte de gestion (6, 7, 8) repart à zéro chaque année.',
      'Le résultat net est identique qu’il soit calculé par les comptes de gestion (7 − 6) ou par le bilan (Actif − Passif avant résultat).'
    ],
    quizQuestions: [
      { id: 'c-cgs2-1', subjectId: 'comptabilite', question: 'Un compte de charges (classe 6) augmente du côté :', options: ['Débit (gauche)', 'Crédit (droite)', 'Des deux côtés', 'Ni l’un ni l’autre'], correctIndex: 0, explanation: 'Les Emplois (Actif et Charges) augmentent toujours au Débit.' },
      { id: 'c-cgs2-2', subjectId: 'comptabilite', question: 'Quel est le sens normal du solde d’un compte de Produits (classe 7) ?', options: ['Débiteur', 'Créditeur', 'Toujours nul', 'Variable selon le mois'], correctIndex: 1, explanation: 'Les Produits représentent une ressource qui augmente au Crédit (solde créditeur).' },
      { id: 'c-cgs2-3', subjectId: 'comptabilite', question: 'Une entreprise paie un fournisseur par chèque bancaire. Quelle écriture passe-t-on ?', options: ['Débit 401 / Crédit 521', 'Débit 521 / Crédit 401', 'Débit 601 / Crédit 521', 'Débit 401 / Crédit 701'], correctIndex: 0, explanation: 'La dette 401 diminue (Débit) et le compte banque 521 diminue (Crédit).' },
      { id: 'c-cgs2-4', subjectId: 'comptabilite', question: 'Quel est le bon ordre de la chaîne comptable classique ?', options: ['Journal → Grand-livre → Balance → États financiers', 'Balance → Journal → Bilan → Grand-livre', 'Grand-livre → Journal → Facture → Balance', 'Bilan → Balance → Journal'], correctIndex: 0, explanation: 'Les écritures saisies au journal sont reportées au grand-livre, synthétisées en balance puis en états financiers.' },
      { id: 'c-cgs2-5', subjectId: 'comptabilite', question: 'Le compte 571 Caisse a 400 000 au Débit et 150 000 au Crédit. Son solde est :', options: ['Créditeur de 250 000', 'Débiteur de 250 000', 'Débiteur de 550 000', 'Nul'], correctIndex: 1, explanation: 'Débit (400 000) > Crédit (150 000) → Solde débiteur de 250 000 FCFA.' },
      { id: 'c-cgs2-6', subjectId: 'comptabilite', question: 'Le livre-journal est un document :', options: ['Obligatoire, tenu chronologiquement sans rature', 'Facultatif réservé aux banques', 'Tenu uniquement en fin d’année', 'Sans besoin de dates'], correctIndex: 0, explanation: 'Le droit OHADA impose la tenue chronologique sans blanc ni rature du livre-journal.' },
      { id: 'c-cgs2-7', subjectId: 'comptabilite', question: 'Que vérifie la balance de vérification à 6 colonnes ?', options: ['Total Débit = Total Crédit pour soldes initiaux, mouvements et soldes finaux', 'La qualité du marketing', 'Le montant de la TVA sénégalaise', 'La présence physique des stocks'], correctIndex: 0, explanation: 'La balance contrôle l’équilibre arithmétique de la partie double à trois niveaux.' },
      { id: 'c-cgs2-8', subjectId: 'comptabilite', question: 'Quels comptes repartent obligatoirement à zéro au début d’un nouvel exercice ?', options: ['Les comptes de classes 1 à 5', 'Les comptes de gestion (classes 6, 7 et 8)', 'Le compte 521 Banques locales', 'Le compte 101 Capital social'], correctIndex: 1, explanation: 'Les charges et produits sont virés au résultat en fin d’exercice et repartent à zéro au 1er janvier.' },
      { id: 'c-cgs2-9', subjectId: 'comptabilite', question: 'Quelle erreur N’EST PAS détectée par une balance équilibrée ?', options: ['Un report oublié au crédit', 'Une inversion d’imputation (601 au lieu de 605) pour le même montant', 'Une addition fausse sur une écriture', 'Un montant débité différent du crédit'], correctIndex: 1, explanation: 'Tant que Débit = Crédit, la balance reste équilibrée même si le mauvais compte a été utilisé.' },
      { id: 'c-cgs2-10', subjectId: 'comptabilite', question: 'Si les produits (7) valent 5 200 000 FCFA et les charges (6) valent 4 650 000 FCFA :', options: ['Perte de 550 000 FCFA (compte 139)', 'Bénéfice de 550 000 FCFA (compte 131)', 'Bénéfice de 9 850 000 FCFA', 'Résultat nul'], correctIndex: 1, explanation: 'Résultat = Produits − Charges = 5 200 000 − 4 650 000 = +550 000 FCFA (bénéfice, 131).' }
    ]
  },
  {
    id: 'cg-s1-3',
    subjectId: 'comptabilite',
    order: 3,
    semester: 1,
    title: 'Achats et ventes de biens',
    readTimeMinutes: 20,
    introduction:
      'Chaque jour, une entreprise commerciale achète des marchandises pour les revendre avec marge. Mais une vraie facture sénégalaise ne s’arrête jamais au seul prix brut : elle comporte souvent des réductions commerciales (RRR), une réduction financière (escompte), des frais de port et surtout la TVA à 18 %. Ce chapitre vous apprend à décompter parfaitement une facture de doit et une facture d’avoir, puis à passer les écritures exactes chez le fournisseur et chez le client selon le SYSCOHADA révisé.',
    objectives: [
      'Calculer en cascade le net commercial, le net financier, la base HT, la TVA (18 %) et le net à payer TTC',
      'Appliquer la règle d’or : les réductions commerciales sur facture de doit ne s’enregistrent jamais séparément',
      'Enregistrer l’escompte de règlement (673 / 773) et les frais de transport (611 / 7071)',
      'Maîtriser les factures d’avoir (retours de marchandises et RRR accordés hors facture)'
    ],
    sections: [
      {
        heading: 'I. Structure d’une facture de doit et calcul en cascade',
        paragraphs: [
          'La facture de doit est le document émis par le vendeur (fournisseur) qui constate la créance sur l’acheteur (client). Son décompte suit un ordre impératif appelé calcul en cascade : chaque réduction se calcule sur le montant obtenu à la ligne précédente, jamais sur le brut de départ.'
        ],
        subsections: [
          {
            title: '1. Réductions commerciales vs réduction financière',
            paragraphs: [
              'Les réductions commerciales sont au nombre de trois (les « 3 R ») : le Rabais (défaut de qualité ou retard), la Remise (achat en gros ou client fidèle) et la Ristourne (prime de fin d’année sur un volume cumulé d’achats).',
              'La réduction financière est l’Escompte de règlement : elle récompense un paiement anticipé ou au comptant (par exemple 2 % d’escompte si la facture est réglée sous 8 jours).',
              'Règle comptable capitale : sur une facture de DOIT, les réductions commerciales ne se comptabilisent JAMAIS dans un compte spécifique. On enregistre directement le dernier Net commercial dans 601 (acheteur) ou 701 (vendeur). En revanche, l’escompte de règlement s’enregistre toujours : 773 Escomptes obtenus chez l’acheteur (produit financier) et 673 Escomptes accordés chez le vendeur (charge financière).'
            ]
          },
          {
            title: '2. Les frais de port (transport) et la TVA au Sénégal (18 %)',
            paragraphs: [
              'Lorsque le vendeur assure la livraison (port forfaitaire facturé au client), le port s’ajoute au Net financier pour former la base Hors Taxe (HT) soumise à la TVA. Chez le vendeur, il s’enregistre au crédit du compte 7071 Ports, emballages perdus et autres frais facturés. Chez l’acheteur, il s’inscrit au débit du compte 6015 (frais sur achats de marchandises, inclus ou rattaché au coût d’achat selon le SYSCOHADA révisé) ou 611 Transports sur achats.',
              'Au Sénégal, le taux normal de la TVA (Taxe sur la Valeur Ajoutée) est de 18 %. La TVA est un impôt neutre pour l’entreprise assujettie : elle la collecte pour le compte de l’État sur ses ventes (4431 TVA facturée sur ventes) et la récupère sur ses achats (4452 TVA récupérable sur achats). Elle reverse ensuite la différence : TVA due (4441) = TVA facturée − TVA récupérable.'
            ]
          }
        ]
      },
      {
        heading: 'II. Les écritures comptables sur facture de doit',
        paragraphs: [
          'Une même facture génère des écritures symétriques (en miroir) chez l’acheteur et chez le vendeur. En SYSCOHADA révisé, n’oubliez jamais de distinguer 601/701 (marchandises) de 602/702 (matières premières / produits finis).'
        ],
        subsections: [
          {
            title: '1. Chez le client (acheteur)',
            paragraphs: [
              'On débite : 601 Achats de marchandises (pour le dernier Net commercial), 611 Transports sur achats (si port facturé) et 4452 TVA récupérable sur achats (18 % de la base HT).',
              'On crédite : 773 Escomptes obtenus (si escompte présent) et 401 Fournisseurs, dettes en compte (pour le Net à payer TTC, ou 521/571 si paiement immédiat).'
            ]
          },
          {
            title: '2. Chez le fournisseur (vendeur)',
            paragraphs: [
              'On débite : 411 Clients (pour le Net à payer TTC, ou 521/571 si encaissement immédiat) et 673 Escomptes accordés (si escompte présent).',
              'On crédite : 701 Ventes de marchandises (pour le dernier Net commercial), 7071 Ports facturés (si port présent) et 4431 TVA facturée sur ventes (18 % de la base HT).'
            ]
          }
        ]
      },
      {
        heading: 'III. Les factures d’avoir : retours et RRR hors facture',
        paragraphs: [
          'Après la livraison, le client peut retourner une partie des marchandises non conformes ou négocier un rabais/ristourne supplémentaire. Le vendeur émet alors une facture d’avoir qui diminue la créance sur le client.'
        ],
        subsections: [
          {
            title: '1. Avoir pour retour de marchandises',
            paragraphs: [
              'Le retour annule une partie de la vente initiale en reprenant les mêmes taux de remise, escompte et TVA que la facture de doit d’origine. L’écriture consiste simplement à inverser l’écriture de la facture de doit pour la partie retournée.'
            ]
          },
          {
            title: '2. Avoir pour RRR accordés hors facture (après facturation)',
            paragraphs: [
              'Contrairement à la facture de doit, les RRR accordés sur une facture d’avoir s’enregistrent dans des comptes spécifiques : chez le client au crédit de 6019 Rabais, remises et ristournes obtenus (non ventilés), et chez le vendeur en diminution de 701 Ventes de marchandises (débit 701, compte soustractif 7019). On ajuste toujours proportionnellement la TVA (4452 / 4431).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Facture de doit',
        meaning: 'Pièce comptable établie par le vendeur constatant la vente d’un bien ou d’un service et la somme due par l’acheteur.'
      },
      {
        term: 'Net commercial',
        meaning: 'Montant brut diminué successivement des réductions commerciales (rabais, remises, ristournes). C’est le montant comptabilisé en 601 / 701 sur facture de doit.'
      },
      {
        term: 'Escompte de règlement',
        meaning: 'Réduction financière liée au paiement comptant ou anticipé. Toujours comptabilisée : 773 (produit) chez l’acheteur et 673 (charge) chez le vendeur.'
      },
      {
        term: 'TVA (18 % au Sénégal)',
        meaning: 'Taxe sur la Valeur Ajoutée collectée par l’entreprise sur ses ventes (4431) et récupérée sur ses achats (4452). Elle ne constitue ni une charge ni un produit pour l’entreprise assujettie.'
      },
      {
        term: 'Facture d’avoir',
        meaning: 'Document émis par le vendeur pour constater une diminution de sa créance suite à un retour de marchandises ou à un RRR supplémentaire.'
      }
    ],
    formulas: [
      {
        label: 'Calcul en cascade d’une facture',
        expression: 'NC = Brut × (1 − r₁) × (1 − r₂)  →  NF = NC × (1 − e)',
        note: 'Toujours appliquer les taux les uns après les autres, jamais en les additionnant !',
        symbols: [
          { symbol: 'NC', meaning: 'Net commercial (dernier montant après rabais/remises)' },
          { symbol: 'r₁, r₂', meaning: 'Taux successifs de réductions commerciales' },
          { symbol: 'NF', meaning: 'Net financier (base hors port après escompte)' },
          { symbol: 'e', meaning: 'Taux d’escompte de règlement' }
        ]
      },
      {
        label: 'Passage du HT au TTC (TVA sénégalaise 18 %)',
        expression: 'Base HT = NF + Port HT  |  TVA = Base HT × 0,18  |  TTC = Base HT × 1,18',
        note: 'Pour retrouver le HT à partir d’un montant TTC : HT = TTC / 1,18.',
        symbols: [
          { symbol: 'Base HT', meaning: 'Net financier augmenté des frais de transport hors taxe' },
          { symbol: 'TTC', meaning: 'Net à payer toutes taxes comprises' }
        ]
      },
      {
        label: 'Liquidation mensuelle de la TVA',
        expression: 'TVA due (4441) = TVA facturée (4431) − TVA récupérable (445x)',
        note: 'Si le résultat est négatif, l’entreprise dégage un Crédit de TVA à reporter (compte 4449).',
        symbols: [
          { symbol: '4431', meaning: 'TVA facturée sur ventes' },
          { symbol: '445x', meaning: 'TVA récupérable (4451 immo, 4452 achats, 4454 services)' }
        ]
      }
    ],
    syscohadaAccounts: [
      '401 Fournisseurs, dettes en compte',
      '411 Clients',
      '4431 TVA facturée sur ventes',
      '4441 État, TVA due',
      '4452 TVA récupérable sur achats',
      '601 Achats de marchandises',
      '6019 RRR obtenus sur achats de marchandises',
      '611 Transports sur achats',
      '673 Escomptes accordés',
      '701 Ventes de marchandises',
      '7071 Ports, emballages perdus et autres frais facturés',
      '773 Escomptes obtenus'
    ],
    journalEntries: [
      {
        title: 'Écriture 1 (chez le client) : Achat à crédit — Brut 1 000 000, remise 10 %, TVA 18 %',
        description: 'Net commercial = 900 000 FCFA. TVA 18 % = 162 000 FCFA. Net à payer TTC = 1 062 000 FCFA.',
        rows: [
          { date: '08/02', account: '601', label: 'Achats de marchandises', debit: '900 000' },
          { date: '08/02', account: '4452', label: 'TVA récupérable sur achats', debit: '162 000' },
          { date: '08/02', account: '401', label: 'Fournisseurs, dettes en compte', credit: '1 062 000' }
        ]
      },
      {
        title: 'Écriture 2 (chez le vendeur) : Vente avec escompte 2 % et port 20 000 HT',
        description: 'Brut = 500 000, escompte 2 % = 10 000, NF = 490 000, port HT = 20 000, Base HT = 510 000, TVA 18 % = 91 800, TTC = 601 800.',
        rows: [
          { date: '10/02', account: '411', label: 'Clients', debit: '601 800' },
          { date: '10/02', account: '673', label: 'Escomptes accordés', debit: '10 000' },
          { date: '10/02', account: '701', label: 'Ventes de marchandises', credit: '500 000' },
          { date: '10/02', account: '7071', label: 'Ports facturés', credit: '20 000' },
          { date: '10/02', account: '4431', label: 'TVA facturée sur ventes', credit: '91 800' }
        ]
      },
      {
        title: 'Écriture 3 (chez le client) : Facture d’avoir pour retour de 200 000 HT (TVA 18 %)',
        description: 'Retour de marchandises défectueuses de 200 000 FCFA HT, TVA 36 000 FCFA, total TTC 236 000 FCFA.',
        rows: [
          { date: '14/02', account: '401', label: 'Fournisseurs, dettes en compte', debit: '236 000' },
          { date: '14/02', account: '601', label: 'Achats de marchandises', credit: '200 000' },
          { date: '14/02', account: '4452', label: 'TVA récupérable sur achats', credit: '36 000' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Exemple 1 : Remises successives en cascade chez « Touba Distribution »',
        statement:
          'Le grossiste vend 2 000 000 FCFA brut de riz et d’huile à un détaillant de Pikine avec une remise de 10 % puis une seconde remise de 5 %, TVA 18 %. Calculer le Net commercial et le Net à payer TTC.',
        steps: [
          'Montant brut = 2 000 000 FCFA.',
          'Première remise (10 %) = 200 000 → Net commercial 1 = 1 800 000 FCFA.',
          'Deuxième remise (5 % sur 1 800 000) = 90 000 → Net commercial 2 = 1 710 000 FCFA. (Attention : 10 % + 5 % ne donne PAS 15 %, mais 14,5 % !)',
          'TVA 18 % = 1 710 000 × 0,18 = 307 800 FCFA.',
          'Net à payer TTC = 1 710 000 + 307 800 = 2 017 800 FCFA.'
        ],
        result: 'Montant enregistré en 701 (vendeur) et 601 (acheteur) = 1 710 000 FCFA ; Net à payer TTC = 2 017 800 FCFA.'
      },
      {
        title: 'Exemple 2 : Retrouver le HT à partir d’un ticket TTC',
        statement:
          'Un commerçant de Rufisque paie une facture TTC de 590 000 FCFA. Quel était le montant Hors Taxe et la TVA récupérable (taux 18 %) ?',
        steps: [
          'Montant HT = 590 000 / 1,18 = 500 000 FCFA.',
          'TVA récupérable = 590 000 − 500 000 = 90 000 FCFA (vérification : 500 000 × 0,18 = 90 000).'
        ],
        result: 'HT = 500 000 FCFA et TVA récupérable (4452) = 90 000 FCFA.'
      },
      {
        title: 'Exemple 3 : Calcul de la TVA due mensuelle d’une PME dakaroise',
        statement:
          'En mars, la société « Dakar Confort » a réalisé 4 500 000 FCFA HT de ventes (soumises à 18 %), acheté 2 200 000 FCFA HT de marchandises et payé 300 000 FCFA HT de services extérieurs (TVA 18 % récupérable sur 4454). Calculer la TVA due.',
        steps: [
          'TVA facturée (4431) = 4 500 000 × 0,18 = 810 000 FCFA.',
          'TVA récupérable sur achats (4452) = 2 200 000 × 0,18 = 396 000 FCFA.',
          'TVA récupérable sur services (4454) = 300 000 × 0,18 = 54 000 FCFA.',
          'Total TVA récupérable = 396 000 + 54 000 = 450 000 FCFA.',
          'TVA due (4441) = 810 000 − 450 000 = 360 000 FCFA.'
        ],
        result: 'La PME devra déclarer et verser 360 000 FCFA de TVA à la DGID.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Additionner deux remises (10 % + 5 % = 15 %)',
        why: 'On oublie que la 2e remise porte sur le Net commercial 1 et non sur le Brut.',
        tip: 'Multipliez toujours en cascade : 2 000 000 × 0,90 × 0,95 = 1 710 000 (soit 14,5 % réel).'
      },
      {
        mistake: 'Enregistrer les achats TTC dans le compte 601',
        why: 'Confusion entre le montant à payer au fournisseur (TTC) et le coût réel de la marchandise (HT).',
        tip: 'Pour une entreprise assujettie à la TVA, la charge 601 est toujours HT et la TVA va dans 4452.'
      },
      {
        mistake: 'Calculer la TVA sur un montant TTC en faisant TTC × 0,18',
        why: 'Piège classique en devoir : la TVA est 18 % du HT, pas du TTC !',
        tip: 'Divisez d’abord par 1,18 pour retrouver le HT, puis faites TTC − HT.'
      }
    ],
    tdExercise: {
      title: 'TD 3 : Facture de doit complète et facture d’avoir (« Sénégal Agro » → « Boutique Liberté »)',
      scenario:
        'Le 12 mars N, le fournisseur « Sénégal Agro » vend à crédit à « Boutique Liberté » (Dakar) des marchandises aux conditions suivantes :',
      data: [
        { label: 'Montant brut des marchandises', value: '3 000 000 FCFA' },
        { label: 'Remise commerciale', value: '10 %' },
        { label: 'Escompte de règlement (paiement sous 10 jours)', value: '2 %' },
        { label: 'Port forfaitaire facturé HT', value: '44 000 FCFA' },
        { label: 'TVA (taux normal Sénégal)', value: '18 %' },
        { label: 'Le 18 mars — Avoir pour retour partiel (valeur brute)', value: '500 000 FCFA (mêmes remise et escompte)' }
      ],
      questions: [
        '1. Présenter le décompte complet de la facture de doit du 12 mars jusqu’au Net à payer TTC.',
        '2. Enregistrer la facture de doit chez le fournisseur « Sénégal Agro ».',
        '3. Enregistrer la facture de doit chez le client « Boutique Liberté ».',
        '4. Calculer le montant de l’avoir du 18 mars (sans remboursement du port) et passer l’écriture chez le client.'
      ],
      correction: [
        '1. Décompte facture de doit : Brut = 3 000 000 ; Remise 10 % = 300 000 ; Net commercial = 2 700 000 ; Escompte 2 % = 54 000 ; Net financier = 2 646 000 ; Port HT = +44 000 ; Base HT = 2 690 000 ; TVA 18 % = 484 200 ; Net à payer TTC = 3 174 200 FCFA.',
        '2. Chez « Sénégal Agro » (vendeur) : Débit 411 Clients 3 174 200 ; Débit 673 Escomptes accordés 54 000 / Crédit 701 Ventes de marchandises 2 700 000 ; Crédit 7071 Ports facturés 44 000 ; Crédit 4431 TVA facturée 484 200. (Total D = Total C = 3 228 200.)',
        '3. Chez « Boutique Liberté » (client) : Débit 601 Achats de marchandises 2 700 000 ; Débit 611 Transports sur achats 44 000 ; Débit 4452 TVA récupérable 484 200 / Crédit 773 Escomptes obtenus 54 000 ; Crédit 401 Fournisseurs 3 174 200. (Total D = Total C = 3 228 200.)',
        '4. Avoir du 18 mars : Brut retourné = 500 000 ; Remise 10 % = 50 000 ; Net commercial = 450 000 ; Escompte 2 % = 9 000 ; Net financier HT = 441 000 ; TVA 18 % = 79 380 ; Net à déduire TTC = 520 380 FCFA. Chez le client : Débit 401 Fournisseurs 520 380 ; Débit 773 Escomptes obtenus 9 000 / Crédit 601 Achats 450 000 ; Crédit 4452 TVA récupérable 79 380. (Total D = Total C = 529 380.)'
      ]
    },
    example: {
      title: 'Grossiste alimentaire « Touba Distribution »',
      context:
        'Achat de 1 000 000 FCFA brut, remise 10 % (NC = 900 000), TVA 18 % (162 000) : montant TTC dû = 1 062 000 FCFA.',
      conclusion: 'Le compte 601 enregistre le Net commercial HT (900 000) et le compte 4452 récupère la TVA (162 000).'
    },
    takeaways: [
      'Sur une facture de doit, les réductions commerciales (RRR) se calculent en cascade et ne s’enregistrent pas dans un compte distinct.',
      'Le Net commercial entre dans 601 (acheteur) et 701 (vendeur).',
      'L’escompte de règlement s’enregistre toujours : 773 chez l’acheteur et 673 chez le vendeur.',
      'Au Sénégal, la TVA normale est de 18 % sur la base HT (Net financier + Port HT).',
      'Pour retrouver le HT depuis un TTC : HT = TTC / 1,18.',
      'La TVA facturée (4431) moins la TVA récupérable (4451/4452/4454) donne la TVA due (4441) ou un crédit de TVA (4449).',
      'Sur facture d’avoir pour RRR hors facture, on utilise 6019 chez l’acheteur et 7019 (soustractif de 701) chez le vendeur.'
    ],
    quizQuestions: [
      { id: 'c-cgs3-1', subjectId: 'comptabilite', question: 'Quel est le taux normal de la TVA au Sénégal ?', options: ['10 %', '18 %', '20 %', '15 %'], correctIndex: 1, explanation: 'Le Sénégal applique un taux normal de TVA de 18 % (code général des impôts).' },
      { id: 'c-cgs3-2', subjectId: 'comptabilite', question: 'Sur un brut de 1 000 000 FCFA, deux remises successives de 10 % puis 5 % donnent un Net commercial de :', options: ['850 000 FCFA', '855 000 FCFA', '900 000 FCFA', '950 000 FCFA'], correctIndex: 1, explanation: 'Calcul en cascade : 1 000 000 × 0,90 = 900 000 ; 900 000 × 0,95 = 855 000 FCFA.' },
      { id: 'c-cgs3-3', subjectId: 'comptabilite', question: 'Comment comptabilise-t-on une remise de 10 % figurant sur une facture de doit ?', options: ['On ne l’enregistre pas séparément : on saisit le Net commercial', 'Au crédit du compte 701', 'Au débit du compte 673', 'Au débit du compte 4452'], correctIndex: 0, explanation: 'Les réductions commerciales sur facture de doit ne sont jamais isolées en comptabilité.' },
      { id: 'c-cgs3-4', subjectId: 'comptabilite', question: 'Chez le vendeur, quel compte enregistre l’escompte accordé au client ?', options: ['773 Escomptes obtenus', '673 Escomptes accordés', '701 Ventes', '4431 TVA facturée'], correctIndex: 1, explanation: 'Pour le vendeur qui accorde un escompte, c’est une charge financière (compte 673).' },
      { id: 'c-cgs3-5', subjectId: 'comptabilite', question: 'Quel compte enregistre la TVA collectée sur les ventes dans le SYSCOHADA révisé ?', options: ['44571', '4431', '4452', '4441'], correctIndex: 1, explanation: 'En SYSCOHADA révisé, 4431 = TVA facturée sur ventes.' },
      { id: 'c-cgs3-6', subjectId: 'comptabilite', question: 'Une facture TTC vaut 236 000 FCFA (TVA 18 %). Son montant HT est :', options: ['193 520 FCFA', '200 000 FCFA', '210 000 FCFA', '196 000 FCFA'], correctIndex: 1, explanation: 'HT = TTC / 1,18 = 236 000 / 1,18 = 200 000 FCFA.' },
      { id: 'c-cgs3-7', subjectId: 'comptabilite', question: 'TVA facturée = 600 000 FCFA et TVA récupérable = 420 000 FCFA. L’entreprise doit :', options: ['180 000 FCFA (4441 TVA due)', '1 020 000 FCFA', 'Crédit de TVA de 180 000', 'Rien du tout'], correctIndex: 0, explanation: 'TVA due = 600 000 − 420 000 = 180 000 FCFA à reverser à l’État.' },
      { id: 'c-cgs3-8', subjectId: 'comptabilite', question: 'Chez l’acheteur, la TVA récupérable sur achat de marchandises va au débit de :', options: ['4452', '4431', '44566', '601'], correctIndex: 0, explanation: 'En SYSCOHADA révisé, 4452 désigne la TVA récupérable sur achats.' },
      { id: 'c-cgs3-9', subjectId: 'comptabilite', question: 'Une facture de vente de marchandises à crédit mobilise en SYSCOHADA révisé le compte :', options: ['707', '701', '601', '607'], correctIndex: 1, explanation: 'En SYSCOHADA révisé, 701 = Ventes de marchandises (601 = Achats de marchandises).' },
      { id: 'c-cgs3-10', subjectId: 'comptabilite', question: 'Un RRR obtenu sur une facture d’avoir (hors facture initiale) s’enregistre chez l’acheteur au :', options: ['Crédit de 6019', 'Débit de 601', 'Débit de 673', 'Crédit de 411'], correctIndex: 0, explanation: 'Le compte 6019 réduit la charge d’achat de marchandises lorsqu’un RRR est accordé après facturation.' }
    ]
  }
];
