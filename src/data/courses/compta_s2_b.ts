import { CourseChapter } from '../../types';

export const COMPTA_S2_B: CourseChapter[] = [
  {
    id: 'cg-s2-9',
    subjectId: 'comptabilite',
    order: 9,
    semester: 2,
    title: 'Les dépréciations et les provisions',
    readTimeMinutes: 19,
    introduction:
      'En vertu de la convention de prudence du SYSCOHADA révisé, une entreprise ne doit jamais fermer les yeux sur une perte probable : un client qui ne répond plus depuis 6 mois, un lot de tissus passé de mode en réserve, ou un procès prud’homal engagé par un ancien employé. Ce chapitre vous apprend à distinguer la dépréciation (perte réversible sur un actif) de la provision (dette probable au passif), à calculer leurs dotations et reprises et à les enregistrer avec les comptes exacts du SYSCOHADA révisé.',
    objectives: [
      'Distinguer amortissement (irréversible), dépréciation (réversible sur actif) et provision (risque/dette probable au passif)',
      'Reclasser un client douteux (416) et calculer sa dépréciation toujours sur la créance HORS TAXE (HT)',
      'Enregistrer les dépréciations sur stocks (6593/391) et créances (6594/491) ainsi que les provisions pour risques (6911/191)',
      'Traiter les ajustements de fin d’exercice : dotation complémentaire, reprise partielle ou totale (7593, 7594, 7911) et perte définitive'
    ],
    sections: [
      {
        heading: 'I. Dépréciation vs provision vs amortissement',
        paragraphs: [
          'En fin d’exercice (travaux d’inventaire au 31 décembre), le SYSCOHADA révisé applique la convention de prudence avec une terminologie très précise qu’il ne faut jamais confondre.'
        ],
        subsections: [
          {
            title: '1. La dépréciation (perte réversible d’un élément d’Actif)',
            paragraphs: [
              'La dépréciation constate que la valeur actuelle d’un actif (terrain, stock de marchandises, créance client, titre financier) est devenue inférieure à sa valeur comptable, pour une raison qui N’EST PAS définitive (la situation peut encore s’améliorer).',
              'Codes bilantiels : on insère un « 9 » en deuxième position du compte d’actif concerné → 311 Marchandises → 391 Dépréciations des stocks de marchandises ; 411/416 Clients → 491 Dépréciations des comptes clients ; 261 Titres → 296 Dépréciations des titres de participation.',
              'Dans le SYSCOHADA révisé, les dépréciations à court terme sur actif circulant (stocks et créances) utilisent la famille 659 (Charges pour dépréciations et provisions pour risques à court terme d’exploitation) et 759 (Reprises de charges pour dépréciations).'
            ]
          },
          {
            title: '2. La provision (dette probable inscrite au Passif)',
            paragraphs: [
              'La provision pour risques et charges couvre une obligation probable (procès/litige avec un salarié ou un client, amende fiscale attendue, garantie donnée aux clients) dont le montant ou l’échéance n’est pas encore certain.',
              'Elle s’inscrit au Passif dans le compte 191 Provisions pour litiges (ou 19x, long terme) avec la contrepartie 6911 Dotations aux provisions pour risques et charges (reprise en 7911). Pour un risque à court terme (< 1 an), le SYSCOHADA révisé utilise 6591 / 4991.'
            ]
          }
        ]
      },
      {
        heading: 'II. Les créances douteuses et litigieuses (416 / 491)',
        paragraphs: [
          'C’est le cas le plus fréquemment testé en examen DUT1. Lorsqu’un client ne paie pas à l’échéance et présente un risque réel de non-recouvrement, on suit deux étapes obligatoires.'
        ],
        subsections: [
          {
            title: '1. Reclassement en client douteux (sur le TTC)',
            paragraphs: [
              'On isole le montant TTC total dû dans un sous-compte spécifique : Débit 416 Clients, créances litigieuses ou douteuses / Crédit 411 Clients. Attention : le reclassement se fait TOUJOURS pour le montant TTC !'
            ]
          },
          {
            title: '2. Calcul et enregistrement de la dépréciation (sur le HT !)',
            paragraphs: [
              'Pourquoi calcule-t-on le taux de perte probable UNIQUEMENT sur la créance Hors Taxe (HT) ? Parce que si le client ne paie définitivement jamais, l’entreprise pourra récupérer la TVA déjà reversée à l’État (compte 4431). Le risque économique réel pour l’entreprise ne porte donc que sur le montant HT !',
              'Créance HT = Créance TTC / 1,18 (au Sénégal). Dépréciation nécessaire = Créance HT × % de perte probable.',
              'Écriture de constitution : Débit 6594 Charges pour dépréciations sur créances / Crédit 491 Dépréciations des comptes clients.'
            ]
          },
          {
            title: '3. Ajustement annuel (N+1) et perte définitive (irrécouvrable)',
            paragraphs: [
              'Chaque 31 décembre suivant, on compare la Dépréciation nécessaire (nouveau risque estimé) à la Dépréciation existante (déjà enregistrée en 491) : si Nécessaire > Existante → Dotation complémentaire (D 6594 / C 491) ; si Nécessaire < Existante → Reprise de l’excédent (D 491 / C 7594).',
              'Si la créance devient définitivement irrécouvrable (faillite clôturée) : (1) on solde la perte définitive : D 6511 Pertes sur créances clients (montant HT) + D 4431 TVA facturée (TVA régularisée) / C 416 (montant TTC) ; (2) on annule la dépréciation devenue sans objet : D 491 / C 7594.'
            ]
          }
        ]
      },
      {
        heading: 'III. Les dépréciations sur stocks et les provisions pour litiges',
        paragraphs: [
          'En fin d’année, un inventaire physique permet d’évaluer si certains stocks ont perdu de la valeur (avarie, humidité, date de péremption proche, mode dépassée) et si des litiges juridiques exigent une provision.'
        ],
        subsections: [
          {
            title: '1. Méthode d’annulation / constatation sur les stocks (391)',
            paragraphs: [
              'En général, pour les stocks, on annule intégralement la dépréciation du stock initial (Débit 391 / Crédit 7593 Reprises sur dépréciations des stocks), puis on constate la nouvelle dépréciation du stock final s’il y a lieu (Débit 6593 Charges pour dépréciations sur stocks / Crédit 391).'
            ]
          },
          {
            title: '2. Provisions pour risques et charges (litiges : 191)',
            paragraphs: [
              'Constitution au 31/12/N : Débit 6911 Dotations aux provisions pour risques et charges / Crédit 191 Provisions pour litiges. Lorsque le tribunal rend son jugement en N+1, on paie la condamnation réelle (charge d’exploitation ou HAO) et on reprend la totalité de la provision antérieure (Débit 191 / Crédit 7911 Reprises de provisions).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Dépréciation (391 / 491 / 29x)',
        meaning: 'Constatation comptable d’un amoindrissement probable et réversible de la valeur d’un élément d’actif (stock, créance, titre).'
      },
      {
        term: 'Provision pour litige (191)',
        meaning: 'Passif externe probable destiné à couvrir un risque (procès, garantie, amende) dont le montant ou l’échéance reste incertain.'
      },
      {
        term: 'Client douteux (416)',
        meaning: 'Compte isolant une créance TTC dont le recouvrement devient incertain (retard grave, cessation de paiement).'
      },
      {
        term: 'Reprise sur dépréciation (7593 / 7594 / 7911)',
        meaning: 'Produit qui diminue ou annule une dépréciation ou provision antérieure devenue trop élevée ou sans objet.'
      },
      {
        term: 'Perte sur créance irrécouvrable (6511)',
        meaning: 'Charge définitive constatée lorsqu’un client est insolvable et qu’il est certain qu’il ne paiera jamais.'
      }
    ],
    formulas: [
      {
        label: 'Dépréciation d’une créance douteuse (au Sénégal, TVA 18 %)',
        expression: 'Dépréciation = (Créance TTC / 1,18) × % de perte probable',
        note: 'Toujours calculer sur le HT, jamais sur le TTC !',
        symbols: [
          { symbol: 'Créance TTC', meaning: 'Montant total restant dû au compte 416' },
          { symbol: '% perte', meaning: 'Estimation prudente du risque d’impayé (ex. 40 %)' }
        ]
      },
      {
        label: 'Ajustement annuel d’une dépréciation',
        expression: 'Ajustement = Dépréciation nécessaire (N+1) − Dépréciation existante (N)',
        note: 'Si > 0 : Dotation (6594/491). Si < 0 : Reprise (491/7594).',
        symbols: [
          { symbol: 'Nécessaire', meaning: 'Nouvelle estimation calculée au 31/12/N+1' },
          { symbol: 'Existante', meaning: 'Solde actuel créditeur du compte 491 avant inventaire' }
        ]
      }
    ],
    syscohadaAccounts: [
      '191 Provisions pour litiges',
      '391 Dépréciations des stocks de marchandises',
      '411 Clients',
      '416 Clients, créances douteuses ou litigieuses',
      '4431 TVA facturée sur ventes',
      '491 Dépréciations des comptes clients',
      '6511 Pertes sur créances clients',
      '6593 Charges pour dépréciations sur stocks',
      '6594 Charges pour dépréciations sur créances',
      '6911 Dotations aux provisions pour risques et charges',
      '7593 Reprises de charges pour dépréciations sur stocks',
      '7594 Reprises de charges pour dépréciations sur créances',
      '7911 Reprises de provisions pour risques et charges'
    ],
    journalEntries: [
      {
        title: 'Écriture 1 : Reclassement client douteux (590 000 TTC) et dépréciation 40 % (sur HT 500 000)',
        description: 'Créance HT = 590 000 / 1,18 = 500 000 FCFA. Dépréciation = 500 000 × 0,40 = 200 000 FCFA.',
        rows: [
          { date: '31/12/N', account: '416', label: 'Clients douteux ou litigieux', debit: '590 000' },
          { date: '31/12/N', account: '411', label: 'Clients', credit: '590 000' },
          { date: '31/12/N', account: '6594', label: 'Charges pour dépréciations sur créances', debit: '200 000' },
          { date: '31/12/N', account: '491', label: 'Dépréciations des comptes clients', credit: '200 000' }
        ]
      },
      {
        title: 'Écriture 2 : Dépréciation d’un stock de marchandises détérioré',
        description: 'Lot acheté 400 000 FCFA, valeur probable de revente estimée à 280 000 FCFA → perte probable = 120 000 FCFA.',
        rows: [
          { date: '31/12/N', account: '6593', label: 'Charges pour dépréciations sur stocks', debit: '120 000' },
          { date: '31/12/N', account: '391', label: 'Dépréciations des stocks de marchandises', credit: '120 000' }
        ]
      },
      {
        title: 'Écriture 3 : Constitution d’une provision pour litige prud’homal',
        description: 'Un ancien salarié réclame des indemnités ; l’avocat estime le risque probable à 800 000 FCFA.',
        rows: [
          { date: '31/12/N', account: '6911', label: 'Dotations aux provisions pour risques et charges', debit: '800 000' },
          { date: '31/12/N', account: '191', label: 'Provisions pour litiges', credit: '800 000' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Exemple 1 : Créance impayée chez « Sénégazelle Boutique » (Dakar)',
        statement:
          'Le client « Alpha » doit 590 000 FCFA TTC. En difficulté, il ne paiera probablement que 60 % de sa dette. Calculer la perte probable et la dépréciation.',
        steps: [
          'Créance HT = 590 000 / 1,18 = 500 000 FCFA.',
          'Pourcentage de perte probable = 100 % − 60 % = 40 %.',
          'Dépréciation à constituer = 500 000 × 0,40 = 200 000 FCFA.'
        ],
        result: 'Reclassement 416/411 = 590 000 TTC ; dépréciation 6594/491 = 200 000 FCFA.'
      },
      {
        title: 'Exemple 2 : Ajustement en N+1 (baisse du risque client)',
        statement:
          'Fin N, une créance de 1 000 000 HT avait une dépréciation de 500 000 FCFA (50 %). En N+1, la situation s’améliore et la perte probable est ramenée à 20 %. Passer l’écriture d’ajustement.',
        steps: [
          'Dépréciation nécessaire fin N+1 = 1 000 000 × 0,20 = 200 000 FCFA.',
          'Dépréciation existante = 500 000 FCFA.',
          'Ajustement = 200 000 − 500 000 = −300 000 FCFA (reprise).'
        ],
        result: 'Écriture de reprise : Débit 491 (300 000) / Crédit 7594 (300 000).'
      },
      {
        title: 'Exemple 3 : Client devenu totalement irrécouvrable en N+1',
        statement:
          'Le client « Alpha » (590 000 TTC = 500 000 HT + 90 000 TVA, déprécié de 200 000 fin N) est mis en liquidation judiciaire sans actif. Enregistrer la perte définitive et l’annulation de 491.',
        steps: [
          'Perte définitive : Débit 6511 (500 000 HT) + Débit 4431 (90 000 TVA) / Crédit 416 (590 000 TTC).',
          'Reprise de la dépréciation devenue sans objet : Débit 491 (200 000) / Crédit 7594 (200 000).'
        ],
        result: 'Impact net sur le résultat N+1 = −500 000 (charge 6511) + 200 000 (reprise 7594) = −300 000 FCFA (le complément non provisionné).'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Calculer le pourcentage de dépréciation client sur le montant TTC',
        why: 'On oublie que la TVA n’est pas une perte pour l’entreprise assujettie.',
        tip: 'Reclassement 416 = TTC ; Dépréciation 6594/491 = toujours HT × % perte !'
      },
      {
        mistake: 'Confondre « taux de recouvrement » (ce qu’on va encaisser) et « taux de perte »',
        why: 'Lecture trop rapide de l’énoncé.',
        tip: 'Si on espère récupérer 70 %, la perte probable est 30 % : on déprécie pour 30 % (pas 70 % !).'
      },
      {
        mistake: 'Passer la dépréciation totale au lieu de l’ajustement en N+1',
        why: 'On oublie la dépréciation déjà présente dans le compte 491.',
        tip: 'Toujours calculer : Nécessaire − Existante = Dotation (+) ou Reprise (−).'
      }
    ],
    tdExercise: {
      title: 'TD 9 : Portefeuille de créances douteuses de « Thiès Matériaux SARL » (31/12/N+1)',
      scenario:
        'Au 31/12/N+1, on vous présente l’état des créances douteuses de la PME (TVA 18 % incluse) :',
      data: [
        { label: 'Client Fall (ancien douteux) — Solde TTC : 708 000 | Dépréciation N : 240 000', value: 'Perte probable fin N+1 : 60 %' },
        { label: 'Client Ndiaye (ancien douteux) — Solde TTC : 354 000 | Dépréciation N : 150 000', value: 'Perte probable fin N+1 : 20 %' },
        { label: 'Client Diagne (nouveau douteux) — Solde TTC : 472 000 | Dépréciation N : 0', value: 'Espère recouvrer : 75 %' },
        { label: 'Client Mbaye (ancien douteux) — Solde TTC : 236 000 | Dépréciation N : 100 000', value: 'Totalement irrécouvrable' }
      ],
      questions: [
        '1. Calculer la créance HT et la dépréciation nécessaire fin N+1 pour chacun des 4 clients.',
        '2. Déterminer la dotation ou la reprise nécessaire pour Fall, Ndiaye et Diagne.',
        '3. Passer les écritures d’inventaire complètes au 31/12/N+1 (y compris reclassement de Diagne et perte définitive de Mbaye).'
      ],
      correction: [
        '1. Créances HT : Fall = 708 000 / 1,18 = 600 000 (nécessaire 60 % = 360 000) ; Ndiaye = 354 000 / 1,18 = 300 000 (nécessaire 20 % = 60 000) ; Diagne = 472 000 / 1,18 = 400 000 (perte = 100 % − 75 % = 25 % → nécessaire = 100 000) ; Mbaye = 236 000 / 1,18 = 200 000 (TVA = 36 000, irrécouvrable → nécessaire = 0).',
        '2. Ajustements : Fall = 360 000 − 240 000 = +120 000 (dotation) ; Ndiaye = 60 000 − 150 000 = −90 000 (reprise) ; Diagne = +100 000 (constitution) ; Mbaye = reprise totale de 100 000.',
        '3. Écritures : (a) Reclassement Diagne : D 416 472 000 / C 411 472 000 ; (b) Dotations (Fall + Diagne = 220 000) : D 6594 220 000 / C 491 220 000 ; (c) Reprises (Ndiaye + Mbaye = 190 000) : D 491 190 000 / C 7594 190 000 ; (d) Perte définitive Mbaye : D 6511 200 000, D 4431 36 000 / C 416 236 000.'
      ]
    },
    example: {
      title: 'Créance impayée d’un client de « Sénégazelle Boutique »',
      context:
        'Client reclassé en 416 pour 590 000 FCFA TTC ; dépréciation de 40 % calculée sur le HT (500 000) = 200 000 FCFA (D 6594 / C 491).',
      conclusion: 'On applique la prudence sans surévaluer la perte (la TVA n’est pas dépréciée).'
    },
    takeaways: [
      'Dépréciation = perte probable et réversible d’un actif (391 stocks, 491 clients, 29x immo/titres).',
      'Provision = dette probable inscrite au passif (191 litiges via 6911 / 7911).',
      'Reclassement client douteux (416 / 411) = TTC ; Dépréciation (6594 / 491) = toujours HT × % de perte.',
      'Si le client espère payer 70 %, la perte probable est 30 % (on déprécie 30 %).',
      'À l’inventaire suivant : Ajustement = Nécessaire − Existante (Dotation 6594 si > 0, Reprise 7594 si < 0).',
      'Créance irrécouvrable : D 6511 (HT) + D 4431 (TVA) / C 416 (TTC), puis reprise totale de 491.'
    ],
    quizQuestions: [
      { id: 'c-cgs9-1', subjectId: 'comptabilite', question: 'Sur quelle base calcule-t-on la dépréciation d’une créance client douteuse ?', options: ['Le montant TTC', 'Le montant Hors Taxe (HT)', 'La TVA seule', 'Le double du HT'], correctIndex: 1, explanation: 'En cas de non-paiement définitif, l’entreprise récupère la TVA ; la perte réelle porte donc sur le HT.' },
      { id: 'c-cgs9-2', subjectId: 'comptabilite', question: 'Quel compte enregistre le reclassement d’un client devenu douteux ?', options: ['416', '491', '401', '6594'], correctIndex: 0, explanation: 'On vire le montant TTC de 411 vers 416 Clients, créances douteuses ou litigieuses.' },
      { id: 'c-cgs9-3', subjectId: 'comptabilite', question: 'Un client doit 236 000 FCFA TTC (TVA 18 %) et risque de perdre 50 %. Quel est le montant de la dépréciation ?', options: ['118 000 FCFA', '100 000 FCFA', '200 000 FCFA', '50 000 FCFA'], correctIndex: 1, explanation: 'HT = 236 000 / 1,18 = 200 000 ; 200 000 × 0,50 = 100 000 FCFA.' },
      { id: 'c-cgs9-4', subjectId: 'comptabilite', question: 'Un client estime pouvoir récupérer 75 % de sa créance. Quel taux de perte utilise-t-on ?', options: ['75 %', '25 %', '100 %', '18 %'], correctIndex: 1, explanation: 'Si on recouvre 75 %, la perte probable est de 100 % − 75 % = 25 %.' },
      { id: 'c-cgs9-5', subjectId: 'comptabilite', question: 'En SYSCOHADA révisé, quel compte est débité lors de la dépréciation d’une créance client ?', options: ['68174', '6594 Charges pour dépréciations sur créances', '491', '7594'], correctIndex: 1, explanation: '6594 constate la charge pour dépréciation des créances à court terme.' },
      { id: 'c-cgs9-6', subjectId: 'comptabilite', question: 'Dépréciation existante = 300 000, nécessaire fin N+1 = 180 000. Quelle écriture passe-t-on ?', options: ['Dotation de 120 000', 'Reprise de 120 000 (D 491 / C 7594)', 'Reprise de 180 000', 'Aucune écriture'], correctIndex: 1, explanation: 'La dépréciation diminue de 120 000 FCFA → reprise au crédit de 7594.' },
      { id: 'c-cgs9-7', subjectId: 'comptabilite', question: 'Un procès probable avec un salarié donne lieu à la constitution d’une :', options: ['Provision pour litige (6911 / 191)', 'Dépréciation de stock (391)', 'Amortissement (2845)', 'Facture d’avoir'], correctIndex: 0, explanation: 'Il s’agit d’une dette probable au passif : compte 191 Provisions pour litiges.' },
      { id: 'c-cgs9-8', subjectId: 'comptabilite', question: 'Quel compte constate la dépréciation d’un stock de marchandises ?', options: ['391 Dépréciations des stocks de marchandises', '491', '191', '2831'], correctIndex: 0, explanation: 'Un 9 en 2e position de 311 donne 391 (contre débit 6593).' },
      { id: 'c-cgs9-9', subjectId: 'comptabilite', question: 'Quelle convention comptable justifie les dépréciations et provisions ?', options: ['Le coût historique', 'La convention de prudence', 'La continuité d’exploitation seule', 'La permanence des méthodes'], correctIndex: 1, explanation: 'La prudence impose de comptabiliser toutes les pertes probables dès qu’elles sont connues.' },
      { id: 'c-cgs9-10', subjectId: 'comptabilite', question: 'Quel compte constate la perte HT lorsqu’une créance devient définitivement irrécouvrable ?', options: ['6511 Pertes sur créances clients', '416', '7594', '491'], correctIndex: 0, explanation: '6511 enregistre définitivement le montant HT perdu (avec D 4431 pour la TVA et C 416 TTC).' }
    ]
  },
  {
    id: 'cg-s2-10',
    subjectId: 'comptabilite',
    order: 10,
    semester: 2,
    title: 'La régularisation des charges et des produits',
    readTimeMinutes: 18,
    introduction:
      'Le 1er octobre N, l’imprimerie « Almadies Print » paie son assurance annuelle de 600 000 FCFA couvrant du 1er octobre N au 30 septembre N+1. Doit-elle laisser les 600 000 FCFA entièrement dans les charges de l’année N alors que 9 mois concernent l’année N+1 ? Non ! En vertu du postulat de spécialisation (indépendance) des exercices, chaque exercice comptable de 12 mois ne doit supporter QUE les charges et produits qui lui appartiennent réellement. C’est le rôle des comptes de régularisation (476, 477, 408, 418) et de la variation des stocks (6031 / 311).',
    objectives: [
      'Appliquer le postulat de spécialisation (indépendance) des exercices lors des travaux de clôture',
      'Maîtriser les 4 régularisations : CCA (476), PCA (477), FNP (408) et FAE (418)',
      'Calculer exactement la part rattachée à l’exercice N+1 au prorata des mois ou jours',
      'Comptabiliser l’annulation du stock initial et la constatation du stock final via 6031 / 311'
    ],
    sections: [
      {
        heading: 'I. Charges et produits constatés d’avance (476 / 477)',
        paragraphs: [
          'Dans ces deux situations, la facture ou l’opération a DÉJÀ été enregistrée durant l’exercice N, mais tout ou partie de la livraison ou du service concerne en réalité l’exercice N+1. Il faut donc « sortir » la part de N+1 des comptes de gestion de N.'
        ],
        subsections: [
          {
            title: '1. Charges Constatées d’Avance — CCA (compte 476)',
            paragraphs: [
              'Exemples fréquents : prime d’assurance annuelle payée en octobre N, loyer trimestriel payé d’avance en décembre, fournitures achetées mais non encore consommées au 31/12.',
              'Écriture au 31/12/N : Débit 476 Charges constatées d’avance (actif) / Crédit compte de charge concerné (ex. 625 Primes d’assurance, 622 Locations) — pour la part HT relative à N+1.'
            ]
          },
          {
            title: '2. Produits Constatés d’Avance — PCA (compte 477)',
            paragraphs: [
              'Exemples fréquents : loyer encaissé d’avance d’un locataire, abonnement annuel vendu le 1er novembre N, facture de vente émise le 28/12 alors que les marchandises ne seront livrées qu’en janvier N+1.',
              'Écriture au 31/12/N : Débit compte de produit concerné (ex. 701, 706, 7073) / Crédit 477 Produits constatés d’avance (passif) — pour la part HT relative à N+1.'
            ]
          }
        ]
      },
      {
        heading: 'II. Charges à payer et produits à recevoir (408 / 418)',
        paragraphs: [
          'Ici, c’est l’inverse : le bien a été livré ou le service a été consommé en N, mais la facture officielle n’est pas encore parvenue ou pas encore établie au 31 décembre. Il faut donc « rattacher » cette opération à l’exercice N.'
        ],
        subsections: [
          {
            title: '1. Fournisseurs, factures non parvenues — FNP (compte 408)',
            paragraphs: [
              'Exemples : facture d’électricité Senelec ou d’eau Sen’Eau de décembre pas encore reçue, marchandises livrées fin décembre sans facture.',
              'Écriture au 31/12/N : Débit compte de charge HT (ex. 6051 Eau, 6052 Électricité, 601 Marchandises) + Débit 4455 TVA sur factures non parvenues (si TVA récupérable) / Crédit 408 Fournisseurs, factures non parvenues (TTC).'
            ]
          },
          {
            title: '2. Clients, factures à établir — FAE (compte 418)',
            paragraphs: [
              'Exemples : marchandise livrée à un client le 29 décembre N dont la facture sera éditée le 4 janvier N+1.',
              'Écriture au 31/12/N : Débit 418 Clients, produits à recevoir (TTC) / Crédit compte de produit HT (ex. 701, 706) + Crédit 4435 TVA sur factures à établir.'
            ]
          }
        ]
      },
      {
        heading: 'III. La variation des stocks (6031 / 311) et la contre-passation',
        paragraphs: [
          'En inventaire intermittent (méthode la plus courante en PME), le compte 311 Marchandises ne bouge pas pendant l’année. En fin d’exercice, l’inventaire physique permet de mettre le stock à jour.'
        ],
        subsections: [
          {
            title: '1. Annulation du stock initial (SI) et constatation du stock final (SF)',
            paragraphs: [
              '(1) Annulation du SI : Débit 6031 Variations des stocks de marchandises / Crédit 311 Marchandises (pour le montant du SI).',
              '(2) Constatation du SF : Débit 311 Marchandises / Crédit 6031 Variations des stocks de marchandises (pour le montant du SF).',
              'Interprétation économique : Variation de stock = SF − SI (ou SI − SF dans le compte de résultat en charge consommée : Coût d’achat des marchandises vendues = Achats 601 + SI − SF). Si SF > SI, on a stocké (la charge diminue) ; si SF < SI, on a déstocké (la charge augmente).'
            ]
          },
          {
            title: '2. Contre-passation au 1er janvier N+1',
            paragraphs: [
              'Dès le premier jour de l’exercice suivant (01/01/N+1), les écritures de régularisation (476, 477, 408, 418) sont contre-passées (passées à l’envers) afin que la part reportée impacte bien N+1 et que les comptes de régularisation soient remis à zéro.'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Spécialisation des exercices',
        meaning: 'Postulat comptable imposant de rattacher à chaque exercice (12 mois) toutes les charges et tous les produits qui le concernent, indépendamment de la date de paiement ou de facturation.'
      },
      {
        term: '476 Charges constatées d’avance (CCA)',
        meaning: 'Compte d’actif enregistrant des charges déjà comptabilisées en N mais correspondant à des biens/services de N+1.'
      },
      {
        term: '477 Produits constatés d’avance (PCA)',
        meaning: 'Compte de passif enregistrant des produits déjà comptabilisés en N mais se rapportant à N+1.'
      },
      {
        term: '408 Fournisseurs, factures non parvenues (FNP)',
        meaning: 'Compte de passif constatant une dette TTC pour un bien ou service reçu en N dont la facture n’est pas encore arrivée.'
      },
      {
        term: '418 Clients, factures à établir (FAE)',
        meaning: 'Compte d’actif constatant une créance TTC pour une livraison effectuée en N non encore facturée.'
      }
    ],
    formulas: [
      {
        label: 'Part de charge/produit constaté d’avance (N+1)',
        expression: 'Part N+1 = Montant HT × (Mois appartenant à N+1 / Durée totale en mois)',
        note: 'Si l’exercice se clôture au 31/12/N, on retire la part concernant N+1.',
        symbols: [
          { symbol: 'Montant HT', meaning: 'Montant initialement comptabilisé en classe 6 ou 7' }
        ]
      },
      {
        label: 'Coût d’achat des marchandises vendues (CAMV)',
        expression: 'CAMV = Achats nets (601) + Stock initial (SI) − Stock final (SF)',
        note: 'La variation (SI − SF) apparaît directement dans le solde du compte 6031.',
        symbols: [
          { symbol: 'SI', meaning: 'Stock au 01/01/N' },
          { symbol: 'SF', meaning: 'Stock réel inventorié au 31/12/N' }
        ]
      }
    ],
    syscohadaAccounts: [
      '311 Marchandises',
      '408 Fournisseurs, factures non parvenues',
      '418 Clients, factures à établir',
      '4435 État, TVA sur factures à établir',
      '4455 État, TVA récupérable sur factures non parvenues',
      '476 Charges constatées d’avance',
      '477 Produits constatés d’avance',
      '6031 Variations des stocks de marchandises',
      '6052 Fournitures non stockables — Électricité',
      '625 Primes d’assurances',
      '701 Ventes de marchandises'
    ],
    journalEntries: [
      {
        title: 'Écriture 1 : Assurance annuelle 600 000 FCFA payée le 01/10/N (9 mois sur N+1)',
        description: 'Part N+1 = 600 000 × 9/12 = 450 000 FCFA (CCA).',
        rows: [
          { date: '31/12/N', account: '476', label: 'Charges constatées d’avance', debit: '450 000' },
          { date: '31/12/N', account: '625', label: 'Primes d’assurances', credit: '450 000' }
        ]
      },
      {
        title: 'Écriture 2 : Facture Senelec de décembre non parvenue (180 000 HT, TVA 18 %)',
        description: 'TVA = 32 400 FCFA ; Total TTC = 212 400 FCFA.',
        rows: [
          { date: '31/12/N', account: '6052', label: 'Électricité (consommation décembre)', debit: '180 000' },
          { date: '31/12/N', account: '4455', label: 'TVA sur factures non parvenues', debit: '32 400' },
          { date: '31/12/N', account: '408', label: 'Fournisseurs, factures non parvenues', credit: '212 400' }
        ]
      },
      {
        title: 'Écriture 3 : Annulation du SI (1 200 000) et constatation du SF (1 500 000)',
        description: 'Variation favorable de stock (stockage de 300 000 FCFA).',
        rows: [
          { date: '31/12/N', account: '6031', label: 'Variations des stocks (annulation SI)', debit: '1 200 000' },
          { date: '31/12/N', account: '311', label: 'Marchandises (SI)', credit: '1 200 000' },
          { date: '31/12/N', account: '311', label: 'Marchandises (SF)', debit: '1 500 000' },
          { date: '31/12/N', account: '6031', label: 'Variations des stocks (constatation SF)', credit: '1 500 000' }
        ]
      },
      {
        title: 'Écriture 4 : Livraison client effectuée le 29/12/N, facture à établir (500 000 HT)',
        description: 'TVA = 90 000 FCFA ; Total TTC = 590 000 FCFA.',
        rows: [
          { date: '31/12/N', account: '418', label: 'Clients, factures à établir', debit: '590 000' },
          { date: '31/12/N', account: '701', label: 'Ventes de marchandises', credit: '500 000' },
          { date: '31/12/N', account: '4435', label: 'TVA sur factures à établir', credit: '90 000' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Exemple 1 : Clôture de l’imprimerie « Almadies Print » (assurance)',
        statement:
          'Une police d’assurance incendie de 600 000 FCFA couvre du 01/10/N au 30/09/N+1. Quelle charge reste en N et quelle charge est reportée en N+1 ?',
        steps: [
          'Part consommée en N (octobre, novembre, décembre = 3 mois) : 600 000 × 3/12 = 150 000 FCFA.',
          'Part concernant N+1 (janvier à septembre = 9 mois) : 600 000 × 9/12 = 450 000 FCFA.'
        ],
        result: 'CCA (476) = 450 000 FCFA. Charge nette laissée dans l’exercice N = 150 000 FCFA.'
      },
      {
        title: 'Exemple 2 : Produit constaté d’avance (abonnement de maintenance)',
        statement:
          'Une société informatique de Plateau facture le 01/11/N un contrat annuel de maintenance de 1 200 000 FCFA HT (couvrant jusqu’au 31/10/N+1). Quel est le PCA ?',
        steps: [
          'Durée en N (nov, déc) = 2 mois → produit réel de N = 200 000 FCFA.',
          'Durée en N+1 (10 mois) → PCA = 1 200 000 × 10/12 = 1 000 000 FCFA.'
        ],
        result: 'Écriture : Débit 706 Services vendus 1 000 000 / Crédit 477 PCA 1 000 000.'
      },
      {
        title: 'Exemple 3 : Calcul du CAMV à partir des stocks et des achats',
        statement:
          'Une alimentation générale a : SI = 800 000 FCFA, achats 601 de l’année = 5 000 000 FCFA, SF inventorié = 1 100 000 FCFA. Calculer le solde de 6031 et le CAMV.',
        steps: [
          '6031 : Débit SI (800 000) / Crédit SF (1 100 000) → Solde créditeur de 300 000 FCFA (variation −300 000 en charges).',
          'CAMV = Achats + SI − SF = 5 000 000 + 800 000 − 1 100 000 = 4 700 000 FCFA.'
        ],
        result: 'L’entreprise a augmenté son stock de 300 000 FCFA ; seules 4 700 000 FCFA de marchandises ont été vendues.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Calculer la CCA sur les mois écoulés en N au lieu des mois restant en N+1',
        why: 'On confond ce qu’on garde en N et ce qu’on retire vers N+1.',
        tip: 'Pour une CCA ou un PCA, on écrit au 31/12/N le montant qui appartient à N+1.'
      },
      {
        mistake: 'Utiliser la TVA normale (4452/4431) au lieu des comptes transitoires (4455/4435) pour FNP/FAE',
        why: 'Inattention sur le statut de la facture.',
        tip: 'Pas de facture définitive = TVA en attente (4455 sur FNP, 4435 sur FAE).'
      },
      {
        mistake: 'Inverser le SI et le SF dans le compte 6031',
        why: 'On oublie que le SI s’annule au crédit de 311 et que le SF se crée au débit de 311.',
        tip: 'Un stock (actif) se vide au Crédit (SI : D 6031 / C 311) et se remplit au Débit (SF : D 311 / C 6031).'
      }
    ],
    tdExercise: {
      title: 'TD 10 : Travaux de régularisation de fin d’exercice (« Boutique Saint-Louis »)',
      scenario:
        'Au 31 décembre N (clôture annuelle, TVA 18 %), vous disposez des informations suivantes :',
      data: [
        { label: 'Loyer trimestriel payé le 01/12/N (décembre N, janvier N+1, février N+1)', value: '450 000 FCFA HT' },
        { label: 'Abandon/facturation d’un loyer de sous-location encaissé le 01/11/N pour 6 mois', value: '300 000 FCFA HT' },
        { label: 'Livraison de marchandises reçue le 27/12/N sans facture fournisseur', value: '500 000 FCFA HT' },
        { label: 'Prestation de service terminée le 28/12/N, facture à établir au client', value: '200 000 FCFA HT' },
        { label: 'Stock initial de marchandises (SI) : 1 400 000 | Stock final (SF)', value: '1 150 000 FCFA' }
      ],
      questions: [
        '1. Identifier la nature de chacune des 4 régularisations (CCA, PCA, FNP, FAE) et calculer le montant exact.',
        '2. Passer les écritures de régularisation des 4 premiers points au 31/12/N.',
        '3. Passer les deux écritures de variation de stock et préciser s’il s’agit d’un stockage ou d’un déstockage.'
      ],
      correction: [
        '1. (a) Loyer payé d’avance : CCA = 450 000 × 2/3 (janv & fév N+1) = 300 000 FCFA ; (b) Sous-location encaissée d’avance : PCA = 300 000 × 4/6 (janv à avril N+1) = 200 000 FCFA ; (c) Livraison reçue sans facture : FNP = 500 000 HT + 90 000 TVA = 590 000 TTC ; (d) Prestation livrée sans facture émise : FAE = 200 000 HT + 36 000 TVA = 236 000 TTC.',
        '2. Journal 31/12/N : (a) D 476 300 000 / C 622 300 000 ; (b) D 7073 200 000 / C 477 200 000 ; (c) D 601 500 000, D 4455 90 000 / C 408 590 000 ; (d) D 418 236 000 / C 706 200 000, C 4435 36 000.',
        '3. Stocks : D 6031 1 400 000 / C 311 1 400 000 (annulation SI) ; D 311 1 150 000 / C 6031 1 150 000 (constatation SF). Solde 6031 débiteur de 250 000 FCFA : c’est un déstockage (on a puisé 250 000 FCFA dans le stock de départ).'
      ]
    },
    example: {
      title: 'Clôture d’exercice de l’imprimerie « Almadies Print »',
      context:
        'Assurance annuelle de 600 000 FCFA payée le 01/10/N (9 mois sur N+1 → CCA 450 000 via 476) et facture Senelec non parvenue (180 000 HT via 408).',
      conclusion: 'Chaque exercice ne supporte exactement que ses propres charges et produits.'
    },
    takeaways: [
      'La spécialisation des exercices rattache chaque charge et chaque produit à son année réelle (12 mois).',
      '476 CCA (actif) retire une charge déjà saisie qui concerne N+1 : D 476 / C 6xx.',
      '477 PCA (passif) retire un produit déjà saisi qui concerne N+1 : D 7xx / C 477.',
      '408 FNP (passif) ajoute une charge consommée en N sans facture reçue : D 6xx (+ 4455) / C 408.',
      '418 FAE (actif) ajoute un produit livré en N sans facture émise : D 418 / C 7xx (+ 4435).',
      'Variation des stocks : annuler SI (D 6031 / C 311) et constater SF (D 311 / C 6031).'
    ],
    quizQuestions: [
      { id: 'c-cgs10-1', subjectId: 'comptabilite', question: 'Une assurance annuelle de 1 200 000 FCFA est payée le 01/09/N (clôture 31/12/N). Quel montant est en CCA (476) ?', options: ['400 000 FCFA', '800 000 FCFA', '1 200 000 FCFA', '600 000 FCFA'], correctIndex: 1, explanation: '8 mois (janvier à août N+1) concernent N+1 : 1 200 000 × 8/12 = 800 000 FCFA.' },
      { id: 'c-cgs10-2', subjectId: 'comptabilite', question: 'Quel compte enregistre une facture d’électricité Senelec de décembre non encore reçue ?', options: ['476 CCA', '408 Fournisseurs, factures non parvenues', '418 FAE', '477 PCA'], correctIndex: 1, explanation: 'La charge est consommée en N mais la facture manque : on crédite 408 FNP.' },
      { id: 'c-cgs10-3', subjectId: 'comptabilite', question: 'Quel compte enregistre une livraison déjà faite au client le 29/12 mais pas encore facturée ?', options: ['418 Clients, factures à établir', '408', '476', '477'], correctIndex: 0, explanation: 'Le produit appartient à N : on débite 418 FAE (contre 701 + 4435).' },
      { id: 'c-cgs10-4', subjectId: 'comptabilite', question: 'Un produit encaissé et facturé d’avance pour N+1 s’enregistre au crédit du compte :', options: ['477 Produits constatés d’avance', '476', '408', '418'], correctIndex: 0, explanation: 'D 7xx / C 477 PCA retire le produit de l’exercice N.' },
      { id: 'c-cgs10-5', subjectId: 'comptabilite', question: 'Quelle écriture annule le Stock initial (SI) de marchandises en fin d’exercice ?', options: ['Débit 311 / Crédit 6031', 'Débit 6031 / Crédit 311', 'Débit 601 / Crédit 311', 'Débit 311 / Crédit 701'], correctIndex: 1, explanation: 'On vide l’ancien stock au crédit de 311 par le débit de 6031.' },
      { id: 'c-cgs10-6', subjectId: 'comptabilite', question: 'Quelle écriture constate le Stock final (SF) inventorié au 31/12/N ?', options: ['Débit 311 / Crédit 6031', 'Débit 6031 / Crédit 311', 'Débit 601 / Crédit 311', 'Débit 476 / Crédit 311'], correctIndex: 0, explanation: 'Le nouveau stock est entré à l’actif au débit de 311 face au crédit de 6031.' },
      { id: 'c-cgs10-7', subjectId: 'comptabilite', question: 'SI = 500 000, Achats = 3 000 000, SF = 700 000. Que vaut le coût d’achat des marchandises vendues (CAMV) ?', options: ['3 200 000 FCFA', '2 800 000 FCFA', '3 700 000 FCFA', '2 300 000 FCFA'], correctIndex: 1, explanation: 'CAMV = 3 000 000 + 500 000 − 700 000 = 2 800 000 FCFA (stockage de 200 000).' },
      { id: 'c-cgs10-8', subjectId: 'comptabilite', question: 'Dans le bilan, où se classe le compte 476 Charges constatées d’avance ?', options: ['À l’Actif', 'Au Passif', 'Dans le compte de résultat', 'Hors bilan'], correctIndex: 0, explanation: '476 est une créance de service sur l’exercice suivant (Actif circulant).' },
      { id: 'c-cgs10-9', subjectId: 'comptabilite', question: 'Quel compte de TVA accompagne les factures non parvenues (408) ?', options: ['4455 TVA sur factures non parvenues', '4431 TVA facturée', '4435', '4441'], correctIndex: 0, explanation: 'On isole la TVA non encore définitivement facturée dans 4455.' },
      { id: 'c-cgs10-10', subjectId: 'comptabilite', question: 'Que fait-on des écritures 476, 477, 408 et 418 au 1er janvier N+1 ?', options: ['On les contre-passe (écritures inverses)', 'On les laisse indéfiniment', 'On les multiplie par 2', 'On les passe en capital'], correctIndex: 0, explanation: 'La contre-passation remet les comptes de régularisation à zéro et impute le montant en N+1.' }
    ]
  }
];
