import { CourseChapter } from '../../types';

export const COMPTA_S1_B: CourseChapter[] = [
  {
    id: 'cg-s1-4',
    subjectId: 'comptabilite',
    order: 4,
    semester: 1,
    title: 'Les opérations de trésorerie',
    readTimeMinutes: 17,
    introduction:
      'Une entreprise peut être rentable sur le papier et faire faillite faute de liquidités pour payer ses salaires ou ses fournisseurs à l’échéance. Au Sénégal, les paiements ne passent plus seulement par les espèces ou le chèque bancaire : la monnaie électronique (Wave, Orange Money, Free Money) occupe une place centrale dans le quotidien des pharmacies, boutiques et PME. Ce chapitre maîtrise tous les instruments de trésorerie de la classe 5 du SYSCOHADA révisé, les virements internes (585) et les effets de commerce (412 / 402).',
    objectives: [
      'Distinguer et utiliser correctement les comptes 571 (Caisse), 521 (Banques locales), 551 (Monnaie électronique) et 513/514 (Chèques)',
      'Utiliser le compte de transit 585 Virements de fonds pour éviter tout double enregistrement',
      'Enregistrer les frais bancaires (631) et les règlements par mobile money',
      'Comprendre la création et le règlement des effets de commerce (lettre de change, billet à ordre) via 412 et 402'
    ],
    sections: [
      {
        heading: 'I. Les comptes de trésorerie dans le SYSCOHADA révisé',
        paragraphs: [
          'La classe 5 regroupe les liquidités immédiatement disponibles et les instruments de règlement à très court terme. Une comptabilité rigoureuse sépare chaque support de paiement afin de faciliter les contrôles quotidiens (comptage de caisse, relevé Wave Business, relevé bancaire).'
        ],
        subsections: [
          {
            title: '1. Caisse (571), Banques locales (521) et Monnaie électronique (551)',
            paragraphs: [
              '571 Caisse : retrace exclusivement les mouvements d’espèces (billets et pièces en FCFA). Son solde doit TOUJOURS être débiteur ou nul : on ne peut physiquement pas sortir plus de billets que ce que contient la caisse.',
              '521 Banques locales : enregistre les opérations réalisées par chèque, virement, carte bancaire ou prélèvement sur le compte courant ouvert dans une banque de la zone UEMOA. Contrairement à la caisse, son solde peut devenir créditeur en cas de découvert autorisé (classé en trésorerie-passif au bilan).',
              '551 Monnaie électronique (nouveauté du SYSCOHADA révisé) : indispensable au Sénégal pour suivre les soldes Wave, Orange Money ou Free Money. Les commissions facturées par l’opérateur s’enregistrent au débit du compte 631 Frais bancaires (ou 6318 Autres frais bancaires/commissions).'
            ]
          },
          {
            title: '2. Chèques à encaisser (513) et à l’encaissement (514)',
            paragraphs: [
              'Lorsqu’un client remet un chèque au magasin, l’argent n’est pas encore disponible sur le compte bancaire. On passe donc par deux étapes de sécurité : (1) à la réception, Débit 513 Chèques à encaisser / Crédit 411 Clients ; (2) à la remise à la banque, Débit 514 Chèques à l’encaissement / Crédit 513 ; (3) à la réception de l’avis de crédit bancaire, Débit 521 Banques locales / Crédit 514.'
            ]
          }
        ]
      },
      {
        heading: 'II. Les virements de fonds internes (compte 585)',
        paragraphs: [
          'Dans une entreprise disposant de plusieurs journaux auxiliaires (un journal de Caisse et un journal de Banque), un dépôt d’espèces de la caisse vers la banque risque d’être comptabilisé deux fois : une fois par le caissier et une fois par le comptable banque.',
          'Le SYSCOHADA révisé impose l’utilisation du compte transitoire 585 Virements de fonds (qui doit toujours finir à solde nul une fois les deux journaux enregistrés).'
        ],
        subsections: [
          {
            title: '1. Mécanisme du compte 585',
            paragraphs: [
              'Dans le journal de Caisse (sortie des billets) : Débit 585 Virements de fonds / Crédit 571 Caisse.',
              'Dans le journal de Banque (arrivée des fonds selon bordereau) : Débit 521 Banques locales / Crédit 585 Virements de fonds.',
              'Si les deux écritures sont bien passées, le compte 585 est exactement soldé (D = C). Un solde non nul en fin de mois révèle immédiatement un dépôt oublié ou une erreur de saisie (ou un vol/écart de remise !).'
            ]
          }
        ]
      },
      {
        heading: 'III. Les effets de commerce (412 et 402)',
        paragraphs: [
          'Dans le commerce B2B au Sénégal (grossistes, distributeurs, industriels), le crédit inter-entreprises à 30, 60 ou 90 jours est souvent sécurisé par un titre juridique négociable appelé effet de commerce.'
        ],
        subsections: [
          {
            title: '1. Lettre de change (traite) et billet à ordre',
            paragraphs: [
              'La lettre de change (ou traite) est créée par le vendeur (tireur) qui donne l’ordre à son client (tiré) de payer une somme précise à une date d’échéance fixée.',
              'Le billet à ordre est rédigé par le client (souscripteur) qui s’engage lui-même à payer son fournisseur (bénéficiaire) à l’échéance.'
            ]
          },
          {
            title: '2. Comptabilisation de la création et de l’échéance',
            paragraphs: [
              'Chez le fournisseur : la créance ordinaire (411) est transformée en créance mobilisable (412 Clients, effets à recevoir) : Débit 412 / Crédit 411. À l’échéance, lorsqu’elle est encaissée : Débit 521 / Crédit 412 (moins d’éventuelles commissions d’encaissement en 631).',
              'Chez le client : la dette ordinaire (401) est transformée en dette matérialisée (402 Fournisseurs, effets à payer) : Débit 401 / Crédit 402. À l’échéance, au paiement : Débit 402 / Crédit 521.',
              'Note : si le fournisseur a besoin d’argent avant l’échéance, il peut remettre l’effet à l’escompte auprès de sa banque, ce qui génère des intérêts d’escompte (675) et des commissions (631).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Trésorerie nette',
        meaning: 'Ensemble des liquidités disponibles (521 + 551 + 571) diminué des crédits de trésorerie/découverts bancaires (561, 565).'
      },
      {
        term: '551 Monnaie électronique',
        meaning: 'Compte créé par le SYSCOHADA révisé pour enregistrer les soldes détenus sur les plateformes mobiles (Wave, Orange Money, Free Money).'
      },
      {
        term: '585 Virements de fonds',
        meaning: 'Compte transitoire utilisé lors des transferts entre comptes de trésorerie (caisse ↔ banque, banque A ↔ banque B). Son solde final doit être nul.'
      },
      {
        term: 'Effet de commerce (412 / 402)',
        meaning: 'Titre de paiement négociable à échéance (lettre de change ou billet à ordre) garantissant le règlement d’une créance commerciale.'
      },
      {
        term: 'Frais bancaires (631)',
        meaning: 'Commissions prélevées par la banque ou l’opérateur mobile money (tenue de compte, virement, encaissement de chèque ou d’effet).'
      }
    ],
    formulas: [
      {
        label: 'Solde théorique de caisse',
        expression: 'Solde 571 = Solde initial + Encaissements − Décaissements ≥ 0',
        note: 'Un solde de caisse ne peut jamais être négatif (créditeur).',
        symbols: [
          { symbol: '571', meaning: 'Compte Caisse (billets et pièces FCFA)' }
        ]
      },
      {
        label: 'Contrôle du compte 585',
        expression: 'Σ Débits 585 − Σ Crédits 585 = 0',
        note: 'Tout écart signale un transfert en transit non encore confirmé par la banque ou un oubli de saisie.',
        symbols: [
          { symbol: '585', meaning: 'Compte de passage pour virements internes de fonds' }
        ]
      },
      {
        label: 'Trésorerie nette globale',
        expression: 'TN = Trésorerie-Actif (51x, 521, 551, 571) − Trésorerie-Passif (56x)',
        note: 'Si TN < 0, l’entreprise est en situation de découvert bancaire.',
        symbols: [
          { symbol: 'TN', meaning: 'Trésorerie nette de l’entreprise' },
          { symbol: '56x', meaning: 'Banques, crédits d’escompte et crédits de trésorerie' }
        ]
      }
    ],
    syscohadaAccounts: [
      '402 Fournisseurs, effets à payer',
      '411 Clients',
      '412 Clients, effets à recevoir',
      '513 Chèques à encaisser',
      '514 Chèques à l’encaissement',
      '521 Banques locales',
      '551 Monnaie électronique',
      '571 Caisse',
      '585 Virements de fonds',
      '631 Frais bancaires',
      '675 Escompte des effets de commerce'
    ],
    journalEntries: [
      {
        title: 'Écriture 1 : Dépôt de 500 000 FCFA de la caisse vers la banque via 585',
        description: 'Journal de caisse puis journal de banque afin d’éviter tout double comptage.',
        rows: [
          { date: '05/04', account: '585', label: 'Virements de fonds (sortie caisse)', debit: '500 000' },
          { date: '05/04', account: '571', label: 'Caisse', credit: '500 000' },
          { date: '06/04', account: '521', label: 'Banques locales (avis de crédit)', debit: '500 000' },
          { date: '06/04', account: '585', label: 'Virements de fonds (réception)', credit: '500 000' }
        ]
      },
      {
        title: 'Écriture 2 : Encaissement client via Wave avec commission de 1 %',
        description: 'Un client règle sa facture de 200 000 FCFA sur le compte Wave Business. Commission opérateur : 2 000 FCFA.',
        rows: [
          { date: '08/04', account: '551', label: 'Monnaie électronique (net reçu)', debit: '198 000' },
          { date: '08/04', account: '631', label: 'Frais bancaires et commissions', debit: '2 000' },
          { date: '08/04', account: '411', label: 'Clients', credit: '200 000' }
        ]
      },
      {
        title: 'Écriture 3 : Création d’une lettre de change sur un client (effet à recevoir)',
        description: 'Le client « Diop BTP » accepte une traite de 1 200 000 FCFA à échéance 60 jours.',
        rows: [
          { date: '10/04', account: '412', label: 'Clients, effets à recevoir', debit: '1 200 000' },
          { date: '10/04', account: '411', label: 'Clients', credit: '1 200 000' }
        ]
      },
      {
        title: 'Écriture 4 : Encaissement d’un chèque reçu de client (513 → 514 → 521)',
        description: 'Remise et crédit en compte d’un chèque de 350 000 FCFA.',
        rows: [
          { date: '12/04', account: '513', label: 'Chèques à encaisser (réception)', debit: '350 000' },
          { date: '12/04', account: '411', label: 'Clients', credit: '350 000' },
          { date: '14/04', account: '521', label: 'Banques locales (encaissement)', debit: '350 000' },
          { date: '14/04', account: '513', label: 'Chèques à encaisser', credit: '350 000' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Exemple 1 : Recettes journalières de la pharmacie « Santé Plus » (Mermoz)',
        statement:
          'En une journée, la pharmacie réalise 750 000 FCFA de ventes : 300 000 en espèces (571), 250 000 par Wave (551, net après 2 500 de frais) et 200 000 par chèque client (513). Ventiler les comptes de trésorerie (hors TVA pharmaceutique exonérée).',
        steps: [
          'Caisse (571) : +300 000 FCFA au débit.',
          'Monnaie électronique (551) : +247 500 FCFA au débit ; Frais (631) : +2 500 FCFA au débit.',
          'Chèques à encaisser (513) : +200 000 FCFA au débit.',
          'Total débité = 300 000 + 247 500 + 2 500 + 200 000 = 750 000 FCFA = Crédit 701 Ventes de marchandises.'
        ],
        result: 'Chaque support de trésorerie reflète le montant exact disponible ou en attente.'
      },
      {
        title: 'Exemple 2 : Règlement d’un fournisseur par effet de commerce à 60 jours',
        statement:
          'La boutique « Electro Dakar » doit 900 000 FCFA à un importateur. Le 1er mai, elle souscrit un billet à ordre payable le 30 juin. Enregistrer l’opération le 1er mai et le 30 juin chez Electro Dakar.',
        steps: [
          'Le 1er mai (souscription) : Débit 401 Fournisseurs 900 000 / Crédit 402 Fournisseurs, effets à payer 900 000.',
          'Le 30 juin (échéance payée par banque) : Débit 402 Fournisseurs, effets à payer 900 000 / Crédit 521 Banques locales 900 000.'
        ],
        result: 'La dette 401 est d’abord remplacée par 402, puis soldée définitivement lors du prélèvement bancaire.'
      },
      {
        title: 'Exemple 3 : Vérification d’un écart de caisse en fin de journée',
        statement:
          'Un caissier de supermarché à Sacré-Cœur ouvre avec 50 000 FCFA. Recettes espèces du jour : 415 000 FCFA. Dépense autorisée (glace) : 15 000 FCFA. Au comptage physique, le tiroir contient 447 000 FCFA. Calculer l’écart de caisse.',
        steps: [
          'Solde comptable théorique = 50 000 + 415 000 − 15 000 = 450 000 FCFA.',
          'Comptage réel = 447 000 FCFA.',
          'Écart (manquant de caisse) = 450 000 − 447 000 = 3 000 FCFA.'
        ],
        result: 'Un manquant de 3 000 FCFA doit être constaté (charge diverse ou retenue selon règlement intérieur) pour aligner le compte 571 sur le réel.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Débiter 521 et créditer 571 directement dans deux journaux auxiliaires séparés',
        why: 'On finit par enregistrer le dépôt deux fois (une fois dans le journal de caisse, une fois dans celui de banque).',
        tip: 'Passez systématiquement par le compte transitoire 585 Virements de fonds.'
      },
      {
        mistake: 'Mettre les encaissements Wave / Orange Money dans la caisse (571)',
        why: 'On mélange espèces physiques et solde numérique.',
        tip: 'Utilisez le compte dédié 551 Monnaie électronique du SYSCOHADA révisé.'
      },
      {
        mistake: 'Oublier d’enregistrer les frais bancaires ou de commission mobile money',
        why: 'On enregistre le brut facturé dans 551/521 au lieu du net crédité.',
        tip: 'Séparez toujours le net reçu (551/521) et les frais (631) pour que le solde corresponde au relevé réel.'
      }
    ],
    tdExercise: {
      title: 'TD 4 : Gestion de trésorerie de « Sunu Café Distribution » (Kaolack)',
      scenario:
        'Durant la première semaine de mai N, la PME réalise les opérations de trésorerie suivantes :',
      data: [
        { label: '02/05 — Solde initial caisse (571) : 180 000 | Banque (521) : 2 400 000 | Wave (551)', value: '120 000 FCFA' },
        { label: '03/05 — Retrait d’espèces de la banque vers la caisse (via 585)', value: '300 000 FCFA' },
        { label: '04/05 — Encaissement client « Hôtel Saloum » par Wave (frais opérateur 1 %)', value: '400 000 FCFA' },
        { label: '05/05 — Réception d’un chèque d’un client (mis en attente d’encaissement)', value: '650 000 FCFA' },
        { label: '06/05 — Prélèvement frais bancaires mensuels (avis de débit)', value: '14 500 FCFA' },
        { label: '07/05 — Acceptation d’une lettre de change sur le client « Boutique Centre »', value: '500 000 FCFA' }
      ],
      questions: [
        '1. Journaliser chacune des opérations du 03/05 au 07/05 en utilisant les comptes SYSCOHADA révisé.',
        '2. Vérifier que le compte 585 Virements de fonds est soldé au 07/05.',
        '3. Calculer les soldes finaux des comptes 571, 521 et 551.',
        '4. Quelle est la trésorerie disponible totale (hors chèques à encaisser et effets) ?'
      ],
      correction: [
        '1. Journal : (03/05) D 585 300 000 / C 521 300 000 puis D 571 300 000 / C 585 300 000 ; (04/05) D 551 396 000 + D 631 4 000 / C 411 400 000 ; (05/05) D 513 650 000 / C 411 650 000 ; (06/05) D 631 14 500 / C 521 14 500 ; (07/05) D 412 500 000 / C 411 500 000.',
        '2. Compte 585 : Débit = 300 000 FCFA ; Crédit = 300 000 FCFA → Solde nul (0 FCFA).',
        '3. Soldes finaux : 571 Caisse = 180 000 + 300 000 = 480 000 FCFA ; 521 Banques locales = 2 400 000 − 300 000 − 14 500 = 2 085 500 FCFA ; 551 Monnaie électronique = 120 000 + 396 000 = 516 000 FCFA.',
        '4. Trésorerie immédiatement disponible = 480 000 + 2 085 500 + 516 000 = 3 081 500 FCFA. (Les 650 000 en 513 et 500 000 en 412 ne sont pas encore encaissés.)'
      ]
    },
    example: {
      title: 'Recettes journalières de la pharmacie « Santé Plus » (Mermoz)',
      context:
        'Dépôt d’espèces de 500 000 FCFA via 585, encaissement Wave avec 1 % de commission (631) et remise de chèque via 513.',
      conclusion: 'Séparer 571, 521, 551 et 513 rend le contrôle de trésorerie immédiat et sans erreur.'
    },
    takeaways: [
      'En SYSCOHADA révisé : 521 = Banques locales, 551 = Monnaie électronique (Wave/Orange Money), 571 = Caisse.',
      'Le solde du compte 571 Caisse ne peut jamais être créditeur.',
      'Un chèque reçu passe par 513 (Chèques à encaisser) puis 514 avant d’arriver en 521.',
      'Le compte 585 Virements de fonds évite le double enregistrement lors d’un transfert interne et doit être soldé (solde = 0).',
      'Les frais bancaires et commissions mobile money s’enregistrent au débit du compte 631.',
      'Les effets de commerce transforment 411 → 412 (chez le fournisseur) et 401 → 402 (chez le client).'
    ],
    quizQuestions: [
      { id: 'c-cgs4-1', subjectId: 'comptabilite', question: 'Quel compte enregistre un virement interne entre la caisse et la banque ?', options: ['585 Virements de fonds', '551 Monnaie électronique', '401 Fournisseurs', '631 Frais bancaires'], correctIndex: 0, explanation: 'Le compte 585 évite de comptabiliser deux fois un même transfert entre journaux auxiliaires.' },
      { id: 'c-cgs4-2', subjectId: 'comptabilite', question: 'Un solde du compte 571 Caisse peut-il être créditeur ?', options: ['Oui, en cas de vente à crédit', 'Non, jamais', 'Oui, en fin d’exercice', 'Uniquement les jours fériés'], correctIndex: 1, explanation: 'On ne peut physiquement pas sortir plus d’espèces que ce que contient la caisse.' },
      { id: 'c-cgs4-3', subjectId: 'comptabilite', question: 'Quel compte du SYSCOHADA révisé est dédié à Wave ou Orange Money ?', options: ['521', '571', '551', '513'], correctIndex: 2, explanation: '551 Monnaie électronique suit les portefeuilles numériques professionnels.' },
      { id: 'c-cgs4-4', subjectId: 'comptabilite', question: 'Dans quel compte enregistre-t-on les frais de tenue de compte et commissions bancaires ?', options: ['631 Frais bancaires', '601 Achats', '661 Salaires', '521 Banques locales'], correctIndex: 0, explanation: 'Le compte 631 regroupe les services et commissions bancaires.' },
      { id: 'c-cgs4-5', subjectId: 'comptabilite', question: 'À la réception d’un chèque d’un client (pas encore déposé), quel compte débite-t-on ?', options: ['513 Chèques à encaisser', '571 Caisse', '401 Fournisseurs', '701 Ventes'], correctIndex: 0, explanation: 'On isole le chèque en 513 jusqu’à son dépôt et encaissement effectif sur 521.' },
      { id: 'c-cgs4-6', subjectId: 'comptabilite', question: 'Chez le fournisseur, l’acceptation d’une lettre de change par un client transfère 411 vers :', options: ['402', '412 Clients, effets à recevoir', '521', '4191'], correctIndex: 1, explanation: 'La créance ordinaire (411) devient un effet à recevoir (412).' },
      { id: 'c-cgs4-7', subjectId: 'comptabilite', question: 'Chez le client qui accepte de payer par billet à ordre, quelle écriture passe-t-on ?', options: ['Débit 401 / Crédit 402', 'Débit 412 / Crédit 411', 'Débit 402 / Crédit 521', 'Débit 571 / Crédit 401'], correctIndex: 0, explanation: 'La dette fournisseur (401) est remplacée par une dette matérialisée en effet à payer (402).' },
      { id: 'c-cgs4-8', subjectId: 'comptabilite', question: 'Quel doit être le solde du compte 585 après comptabilisation complète des deux journaux ?', options: ['Nul (0)', 'Toujours créditeur', 'Égal au capital social', 'Égal au montant de la caisse'], correctIndex: 0, explanation: '585 est un compte de passage : débité d’un côté et crédité de l’autre du même montant.' },
      { id: 'c-cgs4-9', subjectId: 'comptabilite', question: 'Si un client paie 100 000 FCFA via mobile money avec 1 000 FCFA de frais retenus, combien débite-t-on en 551 ?', options: ['100 000 FCFA', '99 000 FCFA', '101 000 FCFA', '1 000 FCFA'], correctIndex: 1, explanation: '551 reçoit le net encaissé (99 000) et 631 enregistre la commission (1 000), face à Crédit 411 (100 000).' },
      { id: 'c-cgs4-10', subjectId: 'comptabilite', question: 'À l’échéance d’un effet à payer, quelle écriture solde la dette chez le client ?', options: ['Débit 402 / Crédit 521', 'Débit 521 / Crédit 402', 'Débit 401 / Crédit 571', 'Débit 631 / Crédit 402'], correctIndex: 0, explanation: 'Le paiement éteint l’effet à payer (Débit 402) par sortie de banque (Crédit 521).' }
    ]
  },
  {
    id: 'cg-s1-5',
    subjectId: 'comptabilite',
    order: 5,
    semester: 1,
    title: 'La comptabilité des emballages',
    readTimeMinutes: 18,
    introduction:
      'Quand une boutique de Yoff achète 20 casiers de boissons à la SOBOA, elle achète le liquide à l’intérieur, mais pas les bouteilles ni les casiers en plastique : elle verse une consigne qu’elle récupérera en rapportant les casiers vides. Cette situation très fréquente au Sénégal (gaz butane, boissons, palettes industrielles, fûts) obéit à des règles comptables précises dans le SYSCOHADA révisé : comptes 4094 / 4194, bonis (7074) et malis (6582 ou 6082).',
    objectives: [
      'Distinguer emballages perdus, emballages récupérables identifiables et non identifiables',
      'Comptabiliser l’achat d’emballages et la consignation (4194 chez le fournisseur, 4094 chez le client)',
      'Enregistrer la déconsignation au prix identique ou à un prix inférieur (boni 7074 chez le vendeur, mali chez l’acheteur)',
      'Traiter la non-restitution (emballages conservés ou détruits) comme une vente/achat ferme avec TVA 18 %'
    ],
    sections: [
      {
        heading: 'I. Classification des emballages en SYSCOHADA révisé',
        paragraphs: [
          'Tous les emballages n’ont pas la même durée de vie ni le même traitement comptable. Il faut commencer par identifier leur catégorie exacte.'
        ],
        subsections: [
          {
            title: '1. Emballages perdus (non récupérables)',
            paragraphs: [
              'Ils sont livrés définitivement avec la marchandise (cartons, sachets, bouteilles d’eau minérale jetables, canettes). Ils ne sont pas consignés : leur prix est inclus dans la marchandise ou facturé en 7071 chez le vendeur. À l’achat, ils s’enregistrent en 6081 Emballages perdus.'
            ]
          },
          {
            title: '2. Emballages récupérables identifiables',
            paragraphs: [
              'Ils sont individualisés par un numéro de série ou une plaque (conteneurs maritimes, grandes citernes, cuves). Leur durée d’utilisation dépasse un an : ils constituent des immobilisations corporelles (compte 241 ou 244 / 243) et s’amortissent.'
            ]
          },
          {
            title: '3. Emballages récupérables non identifiables (les plus courants)',
            paragraphs: [
              'Casiers de boissons, bouteilles en verre consignées, bouteilles de gaz butane 6 kg ou 9 kg, palettes en bois standard. Ils ne portent pas de numéro unique et s’enregistrent à l’achat dans le compte de charge 6082 Emballages récupérables non identifiables (et en stock 3352 à l’inventaire).',
              'Point important : la consignation n’est PAS une vente définitive, mais une caution temporaire. Elle est donc facturée HORS TVA (pas de TVA sur la consigne elle-même) !'
            ]
          }
        ]
      },
      {
        heading: 'II. Consignation et déconsignation normale',
        paragraphs: [
          'La consignation crée simultanément une dette conditionnelle chez le vendeur (4194) et une créance conditionnelle chez le client (4094). Retenez l’astuce des deux chiffres : le 9 en 3e position indique toujours une opération de sens inversé par rapport à 401/411.'
        ],
        subsections: [
          {
            title: '1. Lors de la consignation (sur facture de doit)',
            paragraphs: [
              'Chez le fournisseur (vendeur) : le compte 4194 Clients, dettes pour emballages et matériels consignés est crédité (il doit cette caution au client s’il ramène les casiers). Contrepartie au débit de 411 Clients.',
              'Chez le client (acheteur) : le compte 4094 Fournisseurs, créances pour emballages et matériels à rendre est débité (il a le droit de récupérer sa caution). Contrepartie au crédit de 401 Fournisseurs.'
            ]
          },
          {
            title: '2. Déconsignation au prix de consignation (retour intact)',
            paragraphs: [
              'Si le client rapporte les emballages en bon état et dans le délai convenu, on solde exactement les comptes 4194 et 4094 pour le montant initial : chez le fournisseur Débit 4194 / Crédit 411 ; chez le client Débit 401 / Crédit 4094.'
            ]
          }
        ]
      },
      {
        heading: 'III. Reprise à prix inférieur (boni/mali) et non-restitution',
        paragraphs: [
          'Dans la réalité commerciale, les casiers reviennent parfois abîmés, en retard, ou ne sont jamais retournés.'
        ],
        subsections: [
          {
            title: '1. Reprise à un prix inférieur au prix de consignation',
            paragraphs: [
              'Exemple : un casier consigné 2 500 FCFA est repris seulement 2 000 FCFA. La différence de 500 FCFA est un gain pour le fournisseur appelé BONI sur reprises d’emballages consignés (Crédit 7074 — soumis ou non à TVA selon législation ; souvent étudié TTC/HT en TD, ici HT hors TVA simplifiée ou avec TVA précisée) et une perte/charge pour le client appelée MALI (Débit 6082 ou 6224 Malis sur emballages rendus / 6582 selon manuel — en SYSCOHADA révisé le mali est un coût d’utilisation d’emballages en 6224 Malis sur emballages).'
            ]
          },
          {
            title: '2. Non-restitution des emballages consignés',
            paragraphs: [
              'Si le client déclare conserver les emballages (ou les a perdus/cassés), la consigne se transforme en vente définitive chez le fournisseur et en achat définitif chez le client. Le fournisseur solde 4194 (Débit), constate le produit en 7074 Ventes/bonis d’emballages (ou 7071) et applique la TVA à 18 % en 4431. Le client solde 4094 (Crédit), constate la charge en 6082 (ou 6081) et récupère la TVA en 4452.'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: '4194 Clients, dettes pour emballages consignés',
        meaning: 'Compte de passif (chez le vendeur) représentant la caution qu’il s’engage à rembourser si le client retourne les emballages.'
      },
      {
        term: '4094 Fournisseurs, créances pour emballages à rendre',
        meaning: 'Compte d’actif (chez l’acheteur) représentant la caution qu’il récupérera lors du retour des emballages au fournisseur.'
      },
      {
        term: 'Boni sur reprise d’emballages (7074)',
        meaning: 'Produit accessoire réalisé par le fournisseur lorsqu’il reprend un emballage consigné à un prix inférieur au prix de consignation.'
      },
      {
        term: 'Mali sur emballages rendus (6224)',
        meaning: 'Charge supportée par le client lorsque le fournisseur lui rembourse moins que la caution versée initialement.'
      },
      {
        term: 'Emballage récupérable non identifiable',
        meaning: 'Emballage consignable sans numéro individuel (casiers, bouteilles, palettes) suivi en charge 6082 / stock 3352.'
      }
    ],
    formulas: [
      {
        label: 'Montant de la consignation (hors TVA)',
        expression: 'Consignation = Nombre d’emballages × Prix unitaire de consigne',
        note: 'La consignation est une caution : pas de TVA au moment du dépôt.',
        symbols: [
          { symbol: 'Prix unitaire', meaning: 'Montant unitaire fixé par le fournisseur (ex. 2 500 FCFA / casier)' }
        ]
      },
      {
        label: 'Boni (fournisseur) / Mali (client)',
        expression: 'Boni ou Mali = Prix de consignation − Prix de reprise',
        note: 'Si Prix de reprise < Prix de consignation, la différence est un boni (7074) chez le vendeur et un mali (6224) chez l’acheteur.',
        symbols: [
          { symbol: '7074', meaning: 'Bonis sur reprises et cessions d’emballages' },
          { symbol: '6224', meaning: 'Malis sur emballages' }
        ]
      },
      {
        label: 'Stock final d’emballages à ne pas oublier',
        expression: 'Stock total appartenant = Emballages en magasin + Emballages consignés chez clients',
        note: 'Les emballages consignés restent la propriété du fournisseur tant qu’ils ne sont pas facturés définitivement.',
        symbols: [
          { symbol: '3352', meaning: 'Emballages récupérables non identifiables en stock' }
        ]
      }
    ],
    syscohadaAccounts: [
      '335 Emballages en stock',
      '401 Fournisseurs, dettes en compte',
      '4094 Fournisseurs, créances pour emballages à rendre',
      '411 Clients',
      '4194 Clients, dettes pour emballages consignés',
      '4431 TVA facturée sur ventes',
      '4452 TVA récupérable sur achats',
      '6081 Achats d’emballages perdus',
      '6082 Achats d’emballages récupérables non identifiables',
      '6224 Malis sur emballages',
      '7074 Bonis sur reprises et cessions d’emballages'
    ],
    journalEntries: [
      {
        title: 'Écriture 1 (chez le fournisseur) : Consignation de 20 casiers à 2 500 FCFA',
        description: 'Consignation totale = 50 000 FCFA (hors TVA).',
        rows: [
          { date: '03/05', account: '411', label: 'Clients', debit: '50 000' },
          { date: '03/05', account: '4194', label: 'Clients, dettes pour emballages consignés', credit: '50 000' }
        ]
      },
      {
        title: 'Écriture 2 (chez le fournisseur) : Reprise de 20 casiers à 2 000 FCFA/unité (boni 500/casier)',
        description: 'Sortie de 4194 = 50 000 ; crédit client 411 = 40 000 ; boni HT = 10 000 (sans TVA ici pour simplicité ou avec TVA si imposable).',
        rows: [
          { date: '10/05', account: '4194', label: 'Clients, dettes pour emballages consignés', debit: '50 000' },
          { date: '10/05', account: '411', label: 'Clients', credit: '40 000' },
          { date: '10/05', account: '7074', label: 'Bonis sur reprises d’emballages', credit: '10 000' }
        ]
      },
      {
        title: 'Écriture 3 (chez le client) : Même déconsignation à 2 000 FCFA/unité (mali 10 000)',
        description: 'Créance 4094 annulée pour 50 000 ; avoir reçu = 40 000 ; mali = 10 000.',
        rows: [
          { date: '10/05', account: '401', label: 'Fournisseurs, dettes en compte', debit: '40 000' },
          { date: '10/05', account: '6224', label: 'Malis sur emballages', debit: '10 000' },
          { date: '10/05', account: '4094', label: 'Fournisseurs, emballages à rendre', credit: '50 000' }
        ]
      },
      {
        title: 'Écriture 4 (chez le fournisseur) : Non-restitution de 10 casiers (vente ferme + TVA 18 %)',
        description: 'Valeur HT = 25 000 FCFA ; TVA 18 % = 4 500 FCFA ; Total TTC dû = 29 500 FCFA. (Le 4194 de 25 000 couvre le HT ; le client doit encore la TVA de 4 500.)',
        rows: [
          { date: '20/05', account: '4194', label: 'Clients, dettes pour emballages consignés', debit: '25 000' },
          { date: '20/05', account: '411', label: 'Clients (complément TVA)', debit: '4 500' },
          { date: '20/05', account: '7074', label: 'Cessions d’emballages', credit: '25 000' },
          { date: '20/05', account: '4431', label: 'TVA facturée sur ventes', credit: '4 500' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Exemple 1 : Dépôt de boissons « SOBOA » et boutique de Yoff',
        statement:
          'Le 1er juin, le dépôt livre 30 casiers de boissons à une boutique : marchandises 150 000 FCFA HT (TVA 18 % = 27 000 FCFA) + consignation de 30 casiers à 2 500 FCFA (75 000 FCFA). Quel est le Net à payer total de la facture ?',
        steps: [
          'Marchandises TTC = 150 000 + 27 000 = 177 000 FCFA.',
          'Consignation (hors TVA) = 30 × 2 500 = 75 000 FCFA.',
          'Net à payer total = 177 000 + 75 000 = 252 000 FCFA.'
        ],
        result: 'Chez le vendeur : D 411 (252 000) / C 701 (150 000), C 4431 (27 000), C 4194 (75 000).'
      },
      {
        title: 'Exemple 2 : Retour partiel avec casse chez « Gaz Teranga »',
        statement:
          'Un restaurateur a consigné 10 bouteilles de gaz vides à 15 000 FCFA chacune (150 000 FCFA). Il en rapporte 8 intactes reprises à 15 000 FCFA, 1 en retard reprise à 12 000 FCFA, et 1 est perdue (non restituée, prix considéré HT avec TVA 18 %). Calculer le remboursement net (avoir).',
        steps: [
          '8 intactes : 8 × 15 000 = 120 000 FCFA déconsignés.',
          '1 en retard : reprise à 12 000 FCFA → mali de 3 000 FCFA pour le client (boni pour le fournisseur).',
          '1 perdue : transformée en achat ferme de 15 000 HT → le client perd sa caution de 15 000 et doit en plus la TVA de 15 000 × 0,18 = 2 700 FCFA.',
          'Montant net restitué au client = 120 000 + 12 000 − 2 700 = 129 300 FCFA.'
        ],
        result: 'Soldage total de 4094/4194 (150 000) et remboursement effectif net au client de 129 300 FCFA.'
      },
      {
        title: 'Exemple 3 : Inventaire des palettes de « Dakar Logistique »',
        statement:
          'L’entreprise possède 400 palettes en entrepôt et 150 palettes actuellement consignées chez des clients (valeur unitaire 4 000 FCFA). Quelle valeur figure au patrimoine ?',
        steps: [
          'Les palettes consignées appartiennent toujours à l’entreprise tant qu’elles ne sont pas conservées définitivement.',
          'Nombre total = 400 + 150 = 550 palettes.',
          'Valeur comptable du stock d’emballages = 550 × 4 000 = 2 200 000 FCFA.'
        ],
        result: 'L’inventaire doit inclure les 150 palettes consignées (mentionnées dans l’annexe/fiche de suivi).'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Calculer la TVA sur le montant de la consignation',
        why: 'On applique mécaniquement × 0,18 sur le bas de facture.',
        tip: 'La consignation est une caution remboursable : jamais de TVA au moment de la consignation (TVA uniquement si l’emballage n’est pas rendu).'
      },
      {
        mistake: 'Inverser les comptes 4094 et 4194',
        why: 'Ils se ressemblent beaucoup visuellement.',
        tip: 'Mémorisez la racine : 40 = Fournisseurs (donc 4094 s’utilise chez le CLIENT qui traite avec son fournisseur) ; 41 = Clients (donc 4194 s’utilise chez le FOURNISSEUR qui traite avec son client).'
      },
      {
        mistake: 'Oublier que le mali est une charge et le boni un produit',
        why: 'On confond qui gagne et qui perd lors d’une reprise inférieure.',
        tip: 'Boni = « bon » pour le fournisseur (7074, classe 7) ; Mali = « mauvais » pour le client (6224, classe 6).'
      }
    ],
    tdExercise: {
      title: 'TD 5 : Cycle complet d’emballages (« Sobodis Dakar » → « Alimentation Almadies »)',
      scenario:
        'Suivez les opérations d’emballages récupérables non identifiables du mois de juin N entre le fournisseur Sobodis et son client :',
      data: [
        { label: '02/06 — Facture F-210 : marchandises HT 400 000 (TVA 18 %) + consignation 40 casiers à', value: '3 000 FCFA / casier' },
        { label: '10/06 — Retour de 25 casiers en parfait état (déconsignation normale)', value: '3 000 FCFA / casier' },
        { label: '15/06 — Retour de 10 casiers abîmés repris à prix réduit', value: '2 400 FCFA / casier' },
        { label: '25/06 — Le client décide de conserver définitivement les 5 derniers casiers (HT + TVA 18 %)', value: '3 000 FCFA / casier' }
      ],
      questions: [
        '1. Calculer le total TTC à payer sur la facture F-210 du 02/06.',
        '2. Passer l’écriture du 02/06 chez Sobodis (fournisseur) et chez Alimentation Almadies (client).',
        '3. Enregistrer les retours du 10/06 et du 15/06 chez le fournisseur et chez le client (hors TVA sur boni pour cet exercice).',
        '4. Passer l’écriture du 25/06 (non-restitution avec TVA 18 %) chez le fournisseur et vérifier que le solde du compte 4194 est nul.'
      ],
      correction: [
        '1. Marchandises HT = 400 000 ; TVA 18 % = 72 000 ; Consignation (hors TVA) = 40 × 3 000 = 120 000 ; Net à payer = 400 000 + 72 000 + 120 000 = 592 000 FCFA.',
        '2. (02/06) Fournisseur : D 411 592 000 / C 701 400 000, C 4431 72 000, C 4194 120 000. Client : D 601 400 000, D 4452 72 000, D 4094 120 000 / C 401 592 000.',
        '3. (10/06) 25 × 3 000 = 75 000. Fournisseur : D 4194 75 000 / C 411 75 000. Client : D 401 75 000 / C 4094 75 000. (15/06) 10 casiers consignés 30 000, repris 24 000 → boni/mali = 6 000. Fournisseur : D 4194 30 000 / C 411 24 000, C 7074 6 000. Client : D 401 24 000, D 6224 6 000 / C 4094 30 000.',
        '4. (25/06) 5 casiers conservés = 15 000 HT ; TVA 18 % = 2 700. Fournisseur : D 4194 15 000, D 411 2 700 / C 7074 15 000, C 4431 2 700. Vérification 4194 : Crédit initial 120 000 − Débits (75 000 + 30 000 + 15 000) = 0 FCFA. Le compte 4194 est intégralement soldé !'
      ]
    },
    example: {
      title: 'Dépôt de boissons « SOBOA » & boutique de quartier à Yoff',
      context:
        'Consignation de 20 casiers à 2 500 FCFA (50 000 FCFA hors TVA) via 4194 chez le vendeur et 4094 chez l’acheteur, puis reprise à prix normal ou inférieur.',
      conclusion: 'Une consigne n’est pas une vente : elle est hors TVA tant que l’emballage peut être restitué.'
    },
    takeaways: [
      'On distingue emballages perdus (6081), récupérables identifiables (immobilisations 24x) et non identifiables (6082 / 335).',
      'La consignation est une caution temporaire facturée HORS TVA.',
      '4194 = Clients, dettes pour emballages consignés (chez le fournisseur) ; 4094 = Fournisseurs, créances pour emballages à rendre (chez le client).',
      'Lors d’une reprise à prix inférieur : Boni au crédit de 7074 (fournisseur) et Mali au débit de 6224 (client).',
      'Si l’emballage n’est pas rendu, la consigne devient une vente/achat ferme soumise à la TVA (18 % au Sénégal).',
      'En fin d’opération, les comptes 4194 et 4094 doivent être soldés pour les lots traités.'
    ],
    quizQuestions: [
      { id: 'c-cgs5-1', subjectId: 'comptabilite', question: 'La consignation de casiers de boissons sur une facture de doit est-elle soumise à la TVA ?', options: ['Oui, toujours à 18 %', 'Non, elle est facturée hors TVA car c’est une caution', 'Oui, à 10 %', 'Uniquement pour les grandes surfaces'], correctIndex: 1, explanation: 'La consignation n’est pas un transfert définitif de propriété ; la TVA n’intervient qu’en cas de non-restitution.' },
      { id: 'c-cgs5-2', subjectId: 'comptabilite', question: 'Chez le fournisseur, quel compte enregistre les emballages consignés au client ?', options: ['4094', '4194 Clients, dettes pour emballages consignés', '6082', '701'], correctIndex: 1, explanation: '4194 traduit la dette de caution du vendeur envers son client.' },
      { id: 'c-cgs5-3', subjectId: 'comptabilite', question: 'Chez le client, la consigne versée s’enregistre au débit de :', options: ['4094 Fournisseurs, emballages à rendre', '4194', '7074', '601'], correctIndex: 0, explanation: '4094 est une créance conditionnelle de l’acheteur sur son fournisseur.' },
      { id: 'c-cgs5-4', subjectId: 'comptabilite', question: 'Un casier consigné 3 000 FCFA est repris 2 500 FCFA. Que représente la différence de 500 FCFA pour le fournisseur ?', options: ['Un mali (6224)', 'Un boni (7074)', 'Une TVA due (4441)', 'Une immobilisation (245)'], correctIndex: 1, explanation: 'Le fournisseur rembourse moins que la caution reçue : c’est un gain (boni 7074).' },
      { id: 'c-cgs5-5', subjectId: 'comptabilite', question: 'Dans la même situation, que représente la différence de 500 FCFA pour le client ?', options: ['Un mali sur emballages (6224)', 'Un boni (7074)', 'Un produit financier (773)', 'Un emprunt (162)'], correctIndex: 0, explanation: 'Le client récupère moins que ce qu’il a versé : c’est une charge (mali 6224).' },
      { id: 'c-cgs5-6', subjectId: 'comptabilite', question: 'Comment classe-t-on des conteneurs maritimes numérotés utilisés pendant 10 ans ?', options: ['Emballages perdus (6081)', 'Emballages récupérables identifiables (immobilisations)', 'Stocks de marchandises (311)', 'Charges financières (671)'], correctIndex: 1, explanation: 'Identifiables et durables (> 1 an), ils entrent en immobilisations (classe 2) et s’amortissent.' },
      { id: 'c-cgs5-7', subjectId: 'comptabilite', question: 'Que se passe-t-il comptablement quand un client conserve définitivement des casiers consignés ?', options: ['On transforme la consignation en vente ferme soumise à la TVA', 'On annule tout sans TVA', 'On enregistre un emprunt bancaire', 'Rien n’est enregistré'], correctIndex: 0, explanation: 'La propriété étant transférée, la TVA à 18 % devient exigible et le fournisseur crédite 7074/4431.' },
      { id: 'c-cgs5-8', subjectId: 'comptabilite', question: 'Dans quel compte achète-t-on des cartons et sachets jetables (emballages perdus) ?', options: ['6081', '4194', '4094', '7074'], correctIndex: 0, explanation: '6081 enregistre les achats d’emballages perdus.' },
      { id: 'c-cgs5-9', subjectId: 'comptabilite', question: 'À la déconsignation normale de 20 casiers à 2 500 FCFA, quelle écriture passe le client ?', options: ['Débit 401 / Crédit 4094 (50 000)', 'Débit 4094 / Crédit 401 (50 000)', 'Débit 6224 / Crédit 4094 (50 000)', 'Débit 4194 / Crédit 411 (50 000)'], correctIndex: 0, explanation: 'Le client récupère sa caution en réduction de sa dette 401 et solde sa créance 4094.' },
      { id: 'c-cgs5-10', subjectId: 'comptabilite', question: 'À l’inventaire, les casiers consignés chez les clients appartiennent toujours à :', options: ['L’État', 'Le fournisseur (propriétaire)', 'La banque', 'Le transporteur'], correctIndex: 1, explanation: 'Tant qu’ils ne sont pas facturés définitivement, ils restent la propriété juridique du fournisseur.' }
    ]
  }
];
