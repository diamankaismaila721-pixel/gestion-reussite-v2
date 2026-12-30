import { CourseChapter } from '../../types';

export const FINANCE_CHAPTERS: CourseChapter[] = [
  // =========================================================================
  // FISCALITÉ (4 chapitres)
  // =========================================================================
  {
    id: 'fisc-ch1',
    subjectId: 'fiscalite',
    order: 1,
    title: 'Introduction aux impôts',
    readTimeMinutes: 4,
    objectives: [
      'Distinguer impôt, taxe et cotisation sociale',
      'Comprendre la différence entre impôt direct et impôt indirect',
      'Connaître le rôle économique et social de la fiscalité'
    ],
    sections: [
      {
        heading: 'À quoi sert l’impôt ?',
        paragraphs: [
          'L’impôt finance les services publics essentiels : routes, écoles, hôpitaux, sécurité, justice. C’est un prélèvement obligatoire et définitif effectué par l’État ou les collectivités territoriales sans contrepartie directe individuelle.'
        ]
      },
      {
        heading: 'Impôt direct et impôt indirect',
        paragraphs: [
          'L’impôt direct est supporté et payé directement par le contribuable (exemple : impôt sur les sociétés IS, impôt sur le revenu IR). L’impôt indirect est payé par le consommateur lors d’un achat, mais collecté et reversé à l’État par le commerçant (exemple : TVA).'
        ]
      }
    ],
    definitions: [
      {
        term: 'Impôt',
        meaning: 'Prélèvement obligatoire effectué sans contrepartie directe immédiate pour couvrir les charges publiques.'
      },
      {
        term: 'Taxe',
        meaning: 'Prélèvement lié à un service public rendu (ex. taxe d’enlèvement des ordures ménagères).'
      },
      {
        term: 'Assiette fiscale',
        meaning: 'Base de calcul sur laquelle s’applique le taux d’impôt (bénéfice, salaire, prix HT, loyer).'
      }
    ],
    formulas: [
      { label: 'Calcul général d’un impôt', expression: 'Impôt = Base imposable (assiette) × Taux' }
    ],
    example: {
      title: 'Obligations d’une boutique de tissus à Kaolack',
      context: 'Sur un trimestre, une boutique paie différents prélèvements obligatoires.',
      data: [
        { label: 'TVA sur ventes de tissus', value: 'Impôt indirect (collecté sur clients)' },
        { label: 'Impôt sur le bénéfice (IS)', value: 'Impôt direct (payé par la société)' },
        { label: 'Taxe municipale d’étalage', value: 'Taxe locale (service/espace)' }
      ],
      conclusion: 'Identifier la nature de chaque impôt aide le gestionnaire à ne pas confondre ce qui est une charge réelle (IS) et ce qui ne fait que transiter (TVA).'
    },
    takeaways: [
      'L’impôt est obligatoire et sans contrepartie directe individuelle.',
      'Impôt direct : supporté et versé par la même personne (IS, IR).',
      'Impôt indirect : payé par le client mais reversé par le vendeur (TVA).',
      'L’assiette est la base de calcul ; la liquidation est le calcul du montant.',
      'Au Sénégal, la DGID gère l’administration et le contrôle fiscal.'
    ],
    quizQuestions: [
      {
        id: 'c-fisc1-1',
        subjectId: 'fiscalite',
        question: 'Lequel de ces prélèvements est un impôt INDIRECT ?',
        options: ['L’impôt sur les sociétés (IS)', 'La TVA', 'L’impôt sur le revenu', 'La taxe foncière'],
        correctIndex: 1,
        explanation: 'La TVA est supportée par le consommateur mais collectée et reversée par l’entreprise.'
      },
      {
        id: 'c-fisc1-2',
        subjectId: 'fiscalite',
        question: 'Que désigne l’« assiette fiscale » ?',
        options: ['Le bureau des impôts', 'La base sur laquelle l’impôt est calculé', 'Une amende de retard', 'La date limite de paiement'],
        correctIndex: 1,
        explanation: 'L’assiette est le montant servant de base (ex. bénéfice imposable ou prix HT).'
      },
      {
        id: 'c-fisc1-3',
        subjectId: 'fiscalite',
        question: 'Quelle différence existe-t-il entre impôt et taxe ?',
        options: ['La taxe correspond à un service rendu, pas l’impôt', 'L’impôt est facultatif', 'Il n’y a aucune différence', 'La taxe ne va jamais à l’État'],
        correctIndex: 0,
        explanation: 'Une taxe rémunère un service public précis (ex. ordures ménagères).'
      },
      {
        id: 'c-fisc1-4',
        subjectId: 'fiscalite',
        question: 'Quel impôt frappe directement le bénéfice annuel d’une société commerciale (SARL, SA) ?',
        options: ['La TVA', 'L’Impôt sur les Sociétés (IS)', 'La taxe de séjour', 'Les droits de douane'],
        correctIndex: 1,
        explanation: 'Les sociétés de capitaux sont soumises à l’IS sur leur résultat fiscal.'
      },
      {
        id: 'c-fisc1-5',
        subjectId: 'fiscalite',
        question: 'Pourquoi l’impôt est-il indispensable à l’économie ?',
        options: ['Pour financer les infrastructures et services publics', 'Pour bloquer toutes les entreprises', 'Pour remplacer les banques', 'Pour supprimer les salaires'],
        correctIndex: 0,
        explanation: 'Les recettes fiscales financent routes, santé, éducation et sécurité.'
      }
    ]
  },
  {
    id: 'fisc-ch2',
    subjectId: 'fiscalite',
    order: 2,
    title: 'La TVA',
    readTimeMinutes: 5,
    objectives: [
      'Passer sans erreur d’un montant HT à TTC et inversement',
      'Comprendre le mécanisme TVA collectée − TVA déductible',
      'Identifier une TVA à payer ou un crédit de TVA'
    ],
    sections: [
      {
        heading: 'Le principe de neutralité pour l’entreprise',
        paragraphs: [
          'La Taxe sur la Valeur Ajoutée est neutre pour l’entreprise assujettie. Elle joue un rôle de collecteur : elle ajoute la TVA sur ses factures clients (TVA collectée), déduit celle qu’elle a payée à ses fournisseurs (TVA déductible), et reverse uniquement la différence à l’État.'
        ]
      },
      {
        heading: 'Passer du TTC au HT sans se tromper',
        paragraphs: [
          'Erreur très fréquente en devoir : pour passer d’un prix TTC à un prix HT, il ne faut JAMAIS multiplier par (1 − taux). Il faut toujours DIVISER par (1 + taux). Par exemple au Sénégal (TVA 18 %), on divise par 1,18.'
        ]
      }
    ],
    definitions: [
      {
        term: 'TVA collectée',
        meaning: 'TVA facturée aux clients sur les ventes de la période (dette envers l’État).'
      },
      {
        term: 'TVA déductible',
        meaning: 'TVA payée sur les achats professionnels, frais et immobilisations (créance sur l’État).'
      },
      {
        term: 'Crédit de TVA',
        meaning: 'Situation où la TVA déductible est supérieure à la TVA collectée : l’État doit la différence (reportée sur le mois suivant).'
      }
    ],
    formulas: [
      { label: 'Passage HT → TTC (TVA 18 %)', expression: 'TTC = HT × 1,18' },
      { label: 'Passage TTC → HT (TVA 18 %)', expression: 'HT = TTC ÷ 1,18', note: 'Fonctionne avec tout taux : HT = TTC ÷ (1 + t)' },
      { label: 'TVA nette due', expression: 'TVA à payer = TVA collectée − TVA déductible − Crédit antérieur' }
    ],
    example: {
      title: 'Déclaration mensuelle d’un distributeur informatique à Dakar',
      context: 'En mars, la société a réalisé des ventes HT de 10 000 000 FCFA et des achats HT de 6 500 000 FCFA (TVA 18 %).',
      data: [
        { label: 'TVA collectée (18 % de 10 M)', value: '1 800 000 FCFA' },
        { label: 'TVA déductible (18 % de 6,5 M)', value: '1 170 000 FCFA' }
      ],
      calculation: [
        'TVA à payer = 1 800 000 − 1 170 000 = 630 000 FCFA'
      ],
      conclusion: 'L’entreprise reverse 630 000 FCFA au Trésor public. Cela correspond exactement à 18 % de sa valeur ajoutée (3 500 000 FCFA).'
    },
    takeaways: [
      'Le consommateur final supporte réellement la TVA.',
      'Au Sénégal le taux normal de TVA est de 18 % (10 % pour l’hébergement/restauration touristique).',
      'Pour retrouver le HT depuis le TTC : diviser par (1 + taux).',
      'TVA à payer = TVA collectée − TVA déductible.',
      'Si la déductible dépasse la collectée, l’entreprise obtient un crédit de TVA.'
    ],
    quizQuestions: [
      {
        id: 'c-fisc2-1',
        subjectId: 'fiscalite',
        question: 'Un article est vendu 118 000 FCFA TTC (TVA 18 %). Quel est son prix HT ?',
        options: ['96 760 FCFA', '100 000 FCFA', '108 000 FCFA', '95 000 FCFA'],
        correctIndex: 1,
        explanation: 'HT = 118 000 ÷ 1,18 = 100 000 FCFA.'
      },
      {
        id: 'c-fisc2-2',
        subjectId: 'fiscalite',
        question: 'Ce mois-ci, TVA collectée = 850 000 FCFA et TVA déductible = 1 050 000 FCFA. Quelle est la situation ?',
        options: ['TVA à payer de 200 000 FCFA', 'Crédit de TVA de 200 000 FCFA', 'TVA nulle', 'Amende de 200 000 FCFA'],
        correctIndex: 1,
        explanation: 'La TVA déductible dépasse la collectée : l’entreprise a un crédit de TVA de 200 000 FCFA.'
      },
      {
        id: 'c-fisc2-3',
        subjectId: 'fiscalite',
        question: 'Qui supporte définitivement la charge de la TVA ?',
        options: ['Le fabricant', 'Le grossiste', 'Le consommateur final', 'Le banquier'],
        correctIndex: 2,
        explanation: 'Seul le consommateur final ne peut pas déduire la TVA qu’il paie.'
      },
      {
        id: 'c-fisc2-4',
        subjectId: 'fiscalite',
        question: 'Comment calcule-t-on un montant TTC à partir d’un HT de 400 000 FCFA (TVA 18 %) ?',
        options: ['400 000 × 1,18 = 472 000 FCFA', '400 000 ÷ 1,18 = 338 983 FCFA', '400 000 × 0,18 = 72 000 FCFA', '400 000 + 18 = 400 018 FCFA'],
        correctIndex: 0,
        explanation: 'TTC = HT × (1 + 0,18) = 472 000 FCFA.'
      },
      {
        id: 'c-fisc2-5',
        subjectId: 'fiscalite',
        question: 'Quel est le taux normal de TVA en vigueur au Sénégal ?',
        options: ['10 %', '15 %', '18 %', '25 %'],
        correctIndex: 2,
        explanation: 'Le taux normal de TVA au Sénégal est fixé à 18 %.'
      }
    ]
  },
  {
    id: 'fisc-ch3',
    subjectId: 'fiscalite',
    order: 3,
    title: 'L’impôt sur les sociétés et l’impôt sur le revenu',
    readTimeMinutes: 5,
    objectives: [
      'Identifier quelles entreprises relèvent de l’IS et lesquelles relèvent de l’IR',
      'Passer du résultat comptable au résultat fiscal',
      'Calculer un montant d’impôt sur les sociétés simple'
    ],
    sections: [
      {
        heading: 'IS ou IR selon le statut juridique',
        paragraphs: [
          'Les sociétés de capitaux (SA, SAS, SARL) paient en principe l’Impôt sur les Sociétés (IS) sur leur bénéfice annuel. Au Sénégal, le taux normal de l’IS est de 30 % (en France : 25 %, avec un taux réduit PME de 15 % jusqu’à 42 500 €).',
          'Les entrepreneurs individuels sont en principe soumis à l’Impôt sur le Revenu (IR), calculé selon un barème progressif par tranches sur le revenu du foyer.'
        ]
      },
      {
        heading: 'Du résultat comptable au résultat fiscal',
        paragraphs: [
          'Le fisc n’accepte pas toujours toutes les charges comptables (amendes fiscales, dépenses somptuaires). On les réintègre (on les ajoute) au résultat comptable. À l’inverse, certains produits déjà exonérés sont déduits.'
        ]
      }
    ],
    definitions: [
      {
        term: 'Résultat fiscal',
        meaning: 'Bénéfice imposable servant de base au calcul de l’IS, obtenu après réintégrations et déductions fiscales.'
      },
      {
        term: 'Réintégration fiscale',
        meaning: 'Charge comptabilisée mais non déductible fiscalement (ex. amende), que l’on rajoute au bénéfice imposable.'
      },
      {
        term: 'Impôt progressif',
        meaning: 'Impôt dont le taux augmente par tranches à mesure que le revenu s’élève (caractéristique de l’IR).'
      }
    ],
    formulas: [
      { label: 'Résultat fiscal', expression: 'RF = Résultat comptable + Réintégrations − Déductions' },
      { label: 'IS au Sénégal (taux normal)', expression: 'IS = Résultat fiscal × 30 %' }
    ],
    example: {
      title: 'Calcul de l’IS d’une SARL de transport à Thiès',
      context: 'La SARL réalise un résultat comptable de 10 000 000 FCFA mais a enregistré une pénalité fiscale de 500 000 FCFA (non déductible).',
      data: [
        { label: 'Résultat comptable', value: '10 000 000 FCFA' },
        { label: 'Réintégration (pénalité)', value: '+ 500 000 FCFA' },
        { label: 'Déductions fiscales', value: '0 FCFA' }
      ],
      calculation: [
        'Résultat fiscal = 10 000 000 + 500 000 = 10 500 000 FCFA',
        'IS (30 %) = 10 500 000 × 0,30 = 3 150 000 FCFA'
      ],
      conclusion: 'Même si la pénalité a diminué la trésorerie, elle ne réduit pas l’impôt dû.'
    },
    takeaways: [
      'SA, SAS, SARL → Impôt sur les Sociétés (taux proportionnel).',
      'Entreprise individuelle → Impôt sur le Revenu (barème progressif).',
      'Résultat fiscal = Résultat comptable + Réintégrations − Déductions.',
      'Les amendes et pénalités fiscales ne sont jamais déductibles.',
      'Un exercice déficitaire reporte généralement son déficit sur les bénéfices futurs.'
    ],
    quizQuestions: [
      {
        id: 'c-fisc3-1',
        subjectId: 'fiscalite',
        question: 'Comment calcule-t-on le résultat fiscal à partir du résultat comptable ?',
        options: ['RC + Réintégrations − Déductions', 'RC − Réintégrations + Déductions', 'RC × TVA', 'RC ÷ 2'],
        correctIndex: 0,
        explanation: 'On rajoute les charges non déductibles (réintégrations) et on retire les produits exonérés (déductions).'
      },
      {
        id: 'c-fisc3-2',
        subjectId: 'fiscalite',
        question: 'Une amende fiscale de 200 000 FCFA comptabilisée en charges doit être :',
        options: ['Doublée', 'Réintégrée au résultat fiscal', 'Passée en stock', 'Ignorée'],
        correctIndex: 1,
        explanation: 'Les amendes ne sont pas déductibles fiscalement : il faut les réintégrer.'
      },
      {
        id: 'c-fisc3-3',
        subjectId: 'fiscalite',
        question: 'Quel type de barème caractérise l’Impôt sur le Revenu (IR) ?',
        options: ['Progressif par tranches', 'Identique en francs pour tous', 'Toujours nul', 'Aléatoire'],
        correctIndex: 0,
        explanation: 'Plus le revenu augmente, plus les tranches supérieures sont taxées à un taux élevé.'
      },
      {
        id: 'c-fisc3-4',
        subjectId: 'fiscalite',
        question: 'Au Sénégal, quel est le taux normal de l’IS appliqué au bénéfice fiscal d’une SARL ?',
        options: ['10 %', '18 %', '30 %', '50 %'],
        correctIndex: 2,
        explanation: 'Le taux normal de l’Impôt sur les Sociétés au Sénégal est de 30 %.'
      },
      {
        id: 'c-fisc3-5',
        subjectId: 'fiscalite',
        question: 'Un bénéfice fiscal de 8 000 000 FCFA soumis à 30 % d’IS génère quel impôt ?',
        options: ['2 400 000 FCFA', '1 600 000 FCFA', '3 000 000 FCFA', '800 000 FCFA'],
        correctIndex: 0,
        explanation: 'IS = 8 000 000 × 0,30 = 2 400 000 FCFA.'
      }
    ]
  },
  {
    id: 'fisc-ch4',
    subjectId: 'fiscalite',
    order: 4,
    title: 'Les obligations fiscales de l’entreprise',
    readTimeMinutes: 4,
    objectives: [
      'Connaître les principales déclarations mensuelles et annuelles',
      'Comprendre le rôle du calendrier fiscal et de la conservation des pièces',
      'Identifier les sanctions encourues en cas de retard ou de fraude'
    ],
    sections: [
      {
        heading: 'Déclarer et payer à bonne date',
        paragraphs: [
          'Toute entreprise immatriculée (NINEA au Sénégal) doit respecter un calendrier fiscal précis : déclarations mensuelles de TVA et retenues sur salaires (généralement avant le 15 du mois suivant), acomptes d’IS, et dépôt des états financiers annuels (avant le 30 avril).'
        ]
      },
      {
        heading: 'Conserver les justificatifs',
        paragraphs: [
          'Factures d’achats, factures de ventes, relevés bancaires et journaux comptables doivent être archivés pendant 10 ans. En cas de contrôle fiscal, chaque charge ou déduction de TVA doit être appuyée par une pièce régulière.'
        ]
      }
    ],
    definitions: [
      {
        term: 'NINEA',
        meaning: 'Numéro d’Identification Nationale des Entreprises et des Associations au Sénégal, indispensable sur toutes les factures et déclarations.'
      },
      {
        term: 'Contrôle fiscal',
        meaning: 'Vérification menée par l’administration fiscale pour s’assurer de l’exactitude des déclarations et paiements.'
      },
      {
        term: 'Pénalité de retard',
        meaning: 'Majoration et intérêts appliqués automatiquement lorsque l’impôt est déclaré ou payé après l’échéance légale.'
      }
    ],
    example: {
      title: 'Retard de paiement de TVA d’une agence événementielle',
      context: 'Une PME devait reverser 1 200 000 FCFA de TVA au plus tard le 15 du mois. Suite à un oubli, elle paie avec 10 % de pénalité.',
      data: [
        { label: 'TVA due', value: '1 200 000 FCFA' },
        { label: 'Majoration de retard (10 %)', value: '120 000 FCFA' }
      ],
      calculation: [
        'Total payé = 1 200 000 + 120 000 = 1 320 000 FCFA'
      ],
      conclusion: 'Tenir un simple échéancier fiscal évite de perdre inutilement 120 000 FCFA en pénalités.'
    },
    takeaways: [
      'Respecter le calendrier fiscal évite les majorations et intérêts de retard.',
      'Déclaration de TVA : mensuelle (ou trimestrielle pour les petites structures).',
      'Le numéro NINEA identifie officiellement l’entreprise au Sénégal.',
      'Conserver toutes les pièces comptables et factures pendant 10 ans.',
      'Les pénalités de retard alourdissent la trésorerie et ne sont pas déductibles.'
    ],
    quizQuestions: [
      {
        id: 'c-fisc4-1',
        subjectId: 'fiscalite',
        question: 'Combien de temps faut-il en principe conserver les livres comptables et factures ?',
        options: ['1 an', '3 ans', '10 ans', '2 mois'],
        correctIndex: 2,
        explanation: 'La durée légale de conservation des documents comptables et justificatifs est de 10 ans.'
      },
      {
        id: 'c-fisc4-2',
        subjectId: 'fiscalite',
        question: 'Au Sénégal, quel identifiant officiel figure sur les factures d’une entreprise déclarée ?',
        options: ['Le NINEA', 'Le numéro de passeport', 'La carte de bus', 'Le code postal seul'],
        correctIndex: 0,
        explanation: 'Le NINEA identifie officiellement chaque entreprise auprès des impôts et partenaires.'
      },
      {
        id: 'c-fisc4-3',
        subjectId: 'fiscalite',
        question: 'Quel risque court une entreprise qui paie sa TVA après la date limite ?',
        options: ['Une réduction d’impôt', 'Des pénalités et intérêts de retard', 'Un bonus fiscal', 'Aucun risque'],
        correctIndex: 1,
        explanation: 'Tout retard entraîne des majorations et intérêts facturés par l’administration.'
      },
      {
        id: 'c-fisc4-4',
        subjectId: 'fiscalite',
        question: 'Quel justificatif est indispensable pour déduire la TVA sur un achat ?',
        options: ['Un SMS du vendeur', 'Une facture conforme avec montant HT, TVA et identifiant du fournisseur', 'Un simple mot manuscrit', 'Une photo du produit'],
        correctIndex: 1,
        explanation: 'Seule une facture réglementaire permet de justifier la déduction de la TVA.'
      },
      {
        id: 'c-fisc4-5',
        subjectId: 'fiscalite',
        question: 'Quelle bonne pratique protège le dirigeant contre les oublis fiscaux ?',
        options: ['Mettre en place un calendrier/échéancier fiscal', 'Déclarer une fois tous les 5 ans', 'Supprimer les vieilles factures', 'Payer uniquement en espèces'],
        correctIndex: 0,
        explanation: 'Un calendrier mensuel des échéances assure des déclarations et paiements dans les temps.'
      }
    ]
  }
];
