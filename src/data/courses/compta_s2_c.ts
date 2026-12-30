import { CourseChapter } from '../../types';

export const COMPTA_S2_C: CourseChapter[] = [
  {
    id: 'cg-s2-11',
    subjectId: 'comptabilite',
    order: 11,
    semester: 2,
    title: 'Les écritures de détermination du résultat',
    readTimeMinutes: 19,
    introduction:
      'Toutes les factures ont été enregistrées, la banque est rapprochée, les amortissements, dépréciations et régularisations sont passés : vient maintenant le moment de vérité de l’exercice comptable ! Comment l’entreprise calcule-t-elle son résultat net définitif (bénéfice ou perte), comment les comptes des classes 6, 7 et 8 sont-ils remis à zéro pour la nouvelle année, et comment lire les Soldes Intermédiaires de Gestion (SIG) du SYSCOHADA révisé ?',
    objectives: [
      'Comprendre la cascade des Soldes Intermédiaires de Gestion (Marge commerciale, Valeur ajoutée, EBE, Résultat net)',
      'Calculer et enregistrer l’impôt sur les sociétés (891) ou l’Impôt Minimum Forfaitaire (895)',
      'Passer les écritures de clôture qui soldent les classes 6, 7 et 8 vers les comptes 13x (131 bénéfice ou 139 perte)',
      'Vérifier la concordance parfaite entre le résultat du compte de résultat et celui du bilan'
    ],
    sections: [
      {
        heading: 'I. Les Soldes Intermédiaires de Gestion (SIG) en SYSCOHADA révisé',
        paragraphs: [
          'Le SYSCOHADA révisé ne se contente pas de soustraire toutes les charges de tous les produits en vrac : il décompose la formation du résultat en paliers successifs riches d’enseignements pour le gestionnaire et le banquier.'
        ],
        subsections: [
          {
            title: '1. De la Marge commerciale à l’Excédent Brut d’Exploitation (EBE)',
            paragraphs: [
              'Marge commerciale (MC, compte 132) = Ventes de marchandises (701) − Achats de marchandises (601) ± Variation des stocks (6031). Indicateur clé des boutiques et grossistes.',
              'Valeur Ajoutée (VA, compte 133) = Richesse économique réellement créée par l’entreprise après déduction des consommations intermédiaires (services extérieurs, électricité, transport, achats). Elle mesure le poids économique de la PME dans le PIB sénégalais.',
              'Excédent Brut d’Exploitation (EBE, compte 134) = VA − Charges de personnel (66). C’est la ressource fondamentale dégagée par l’exploitation courante AVANT politique d’amortissement, de financement et d’impôt.'
            ]
          },
          {
            title: '2. Du Résultat d’exploitation au Résultat net (131 / 139)',
            paragraphs: [
              'Résultat d’exploitation (RE, compte 135) = EBE + Reprises d’exploitation (781, 791, 759) − Dotations aux amortissements et provisions (681, 691, 659).',
              'Résultat financier (RF, compte 136) = Produits financiers (77) − Charges financières (67).',
              'Résultat des Activités Ordinaires (RAO, compte 137) = RE + RF.',
              'Résultat HAO (RHAO, compte 138) = Produits HAO (82, 84, 86, 88) − Charges HAO (81, 83, 85, 87).',
              'Résultat Net (RN) = RAO + RHAO − Participation des travailleurs (87) − Impôt sur le résultat (891 ou 895). Si RN > 0 → 131 Bénéfice ; si RN < 0 → 139 Perte.'
            ]
          }
        ]
      },
      {
        heading: 'II. L’impôt sur le résultat au Sénégal (891 / 895)',
        paragraphs: [
          'Pour les sociétés soumises à l’Impôt sur les Sociétés (IS au taux de droit commun de 30 % au Sénégal sur le bénéfice fiscal), l’impôt est une charge de clôture enregistrée en classe 8 (compte 891 Impôts sur les bénéfices de l’exercice).',
          'Si la société est déficitaire ou réalise un très faible bénéfice, elle reste redevable d’un Impôt Minimum Forfaitaire (IMF) comptabilisé au compte 895. Dans les deux cas, la contrepartie est le compte de dette fiscale 441 État, impôt sur les bénéfices.'
        ],
        subsections: [
          {
            title: '1. Écriture de constatation de l’IS ou de l’IMF',
            paragraphs: [
              'Débit 891 Impôts sur les bénéfices (ou 895 IMF) / Crédit 441 État, impôt sur les bénéfices.'
            ]
          }
        ]
      },
      {
        heading: 'III. Les écritures de virement et de solde des classes 6, 7 et 8',
        paragraphs: [
          'Au 31 décembre, après inventaire et calcul de l’impôt, les comptes de gestion (6, 7 et 8) doivent être remis à zéro afin que l’exercice N+1 démarre sur des compteurs neufs.'
        ],
        subsections: [
          {
            title: '1. Solde des produits (classes 7 et 8 paires)',
            paragraphs: [
              'Les produits ayant un solde créditeur, on les DÉBITE tous pour les ramener à zéro, par le CRÉDIT du compte de résultat (131 si bénéfice, 139 si perte — ou en passant par les sous-comptes SIG 132 à 138).'
            ]
          },
          {
            title: '2. Solde des charges (classes 6 et 8 impaires)',
            paragraphs: [
              'Les charges ayant un solde débiteur, on les CRÉDITE toutes pour les ramener à zéro (y compris 891/895), par le DÉBIT du compte de résultat (131 ou 139).'
            ]
          },
          {
            title: '3. Contrôle final du compte 131 / 139',
            paragraphs: [
              'Une fois toutes les charges et tous les produits virés : si le solde final est créditeur → Bénéfice inscrit en 131 (au Passif du bilan en +). Si le solde final est débiteur → Perte inscrite en 139 (au Passif du bilan en −, venant diminuer les capitaux propres).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Soldes Intermédiaires de Gestion (SIG)',
        meaning: 'Indicateurs progressifs (MC, VA, EBE, RE, RF, RAO, RHAO, RN) qui expliquent étape par étape comment l’entreprise a formé son bénéfice ou sa perte.'
      },
      {
        term: 'Excédent Brut d’Exploitation (EBE)',
        meaning: 'Richesse créée par l’exploitation pure après paiement du personnel (VA − Charges de personnel), avant amortissements, intérêts et impôt.'
      },
      {
        term: '891 Impôts sur les bénéfices',
        meaning: 'Charge fiscale de clôture correspondant à l’Impôt sur les Sociétés (IS, 30 % au Sénégal sur le résultat fiscal).'
      },
      {
        term: '895 Impôt Minimum Forfaitaire (IMF)',
        meaning: 'Impôt minimal dû par une société même lorsqu’elle clôture son exercice en perte ou avec un faible résultat.'
      },
      {
        term: '131 Bénéfice / 139 Perte',
        meaning: 'Comptes de capitaux propres accueillant le résultat net final de l’exercice (131 créditeur, 139 débiteur).'
      }
    ],
    formulas: [
      {
        label: 'Marge commerciale (négoce)',
        expression: 'MC = Ventes (701) − [Achats (601) ± Variation stocks (6031)]',
        note: 'Mesure la marge brute dégagée sur la revente en l’état.',
        symbols: [
          { symbol: 'MC', meaning: 'Marge commerciale (compte 132)' }
        ]
      },
      {
        label: 'Excédent Brut d’Exploitation (EBE)',
        expression: 'EBE = Valeur Ajoutée (VA) − Charges de personnel (66)',
        note: 'Indicateur clé de rentabilité opérationnelle analysé par les banques.',
        symbols: [
          { symbol: 'VA', meaning: 'Richesse brute créée (compte 133)' }
        ]
      },
      {
        label: 'Résultat net de l’exercice',
        expression: 'RN = Σ Produits (7 et 8 paires) − Σ Charges (6, 8 impaires et 891/895)',
        note: 'Positif → 131 Bénéfice. Négatif → 139 Perte.',
        symbols: [
          { symbol: 'RN', meaning: 'Résultat net après impôt inscrit aux capitaux propres du bilan' }
        ]
      }
    ],
    syscohadaAccounts: [
      '131 Résultat net : Bénéfice',
      '132 Marge commerciale',
      '133 Valeur ajoutée',
      '134 Excédent brut d’exploitation (EBE)',
      '137 Résultat des activités ordinaires (RAO)',
      '138 Résultat hors activités ordinaires (RHAO)',
      '139 Résultat net : Perte',
      '441 État, impôt sur les bénéfices',
      '891 Impôts sur les bénéfices de l’exercice',
      '895 Impôt minimum forfaitaire (IMF)'
    ],
    journalEntries: [
      {
        title: 'Écriture 1 : Constatation de l’Impôt sur les Sociétés (30 % sur 2 000 000)',
        description: 'IS calculé au taux légal sénégalais de 30 % = 600 000 FCFA.',
        rows: [
          { date: '31/12/N', account: '891', label: 'Impôts sur les bénéfices de l’exercice', debit: '600 000' },
          { date: '31/12/N', account: '441', label: 'État, impôt sur les bénéfices', credit: '600 000' }
        ]
      },
      {
        title: 'Écriture 2 : Virement des produits pour solde (clôture)',
        description: 'Regroupement des ventes de marchandises (701) et produits financiers (771) vers 131.',
        rows: [
          { date: '31/12/N', account: '701', label: 'Ventes de marchandises (solde)', debit: '12 000 000' },
          { date: '31/12/N', account: '771', label: 'Intérêts de placements (solde)', debit: '200 000' },
          { date: '31/12/N', account: '131', label: 'Résultat net : Bénéfice', credit: '12 200 000' }
        ]
      },
      {
        title: 'Écriture 3 : Virement des charges pour solde (y compris IS 891)',
        description: 'Remise à zéro de 601, 661, 6813 et 891. Résultat net final créditeur = 12 200 000 − 10 800 000 = 1 400 000 FCFA.',
        rows: [
          { date: '31/12/N', account: '131', label: 'Résultat net : Bénéfice', debit: '10 800 000' },
          { date: '31/12/N', account: '601', label: 'Achats de marchandises (solde)', credit: '7 500 000' },
          { date: '31/12/N', account: '661', label: 'Rémunérations du personnel (solde)', credit: '2 200 000' },
          { date: '31/12/N', account: '6813', label: 'Dotations aux amortissements (solde)', credit: '500 000' },
          { date: '31/12/N', account: '891', label: 'Impôts sur les bénéfices (solde)', credit: '600 000' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Exemple 1 : Clôture de la librairie « Baobab » (Saint-Louis)',
        statement:
          'Données annuelles : 701 Ventes = 18 000 000 ; 601 Achats = 10 500 000 ; 6031 (déstockage débiteur) = 500 000 ; Services extérieurs = 1 800 000 ; Salaires/charges 66 = 2 200 000 ; Amortissements 6813 = 600 000 ; Intérêts 671 = 400 000. Calculer MC, VA, EBE et Résultat avant impôt.',
        steps: [
          'Marge commerciale (MC) = 18 000 000 − (10 500 000 + 500 000) = 7 000 000 FCFA.',
          'Valeur ajoutée (VA) = 7 000 000 − 1 800 000 = 5 200 000 FCFA.',
          'EBE = 5 200 000 − 2 200 000 = 3 000 000 FCFA.',
          'Résultat d’exploitation (RE) = 3 000 000 − 600 000 = 2 400 000 FCFA.',
          'Résultat avant impôt (RAO) = 2 400 000 − 400 000 = 2 000 000 FCFA.'
        ],
        result: 'IS (30 %) = 600 000 FCFA → Résultat net (131) = 1 400 000 FCFA.'
      },
      {
        title: 'Exemple 2 : Cas d’un exercice déficitaire et Impôt Minimum Forfaitaire (895)',
        statement:
          'Une PME réalise un résultat avant impôt négatif de −800 000 FCFA. Elle reste redevable d’un IMF de 500 000 FCFA. Calculer le résultat net final (139).',
        steps: [
          'Écriture IMF : Débit 895 (500 000) / Crédit 441 (500 000).',
          'Résultat net final = −800 000 − 500 000 = −1 300 000 FCFA.'
        ],
        result: 'Perte nette inscrite au compte 139 (solde débiteur) = 1 300 000 FCFA.'
      },
      {
        title: 'Exemple 3 : Vérification de cohérence Bilan / Compte de résultat',
        statement:
          'Au 31/12/N avant affectation, le bilan d’une boutique montre : Total Actif = 14 400 000 FCFA ; Capital 101 = 10 000 000 FCFA ; Dettes totales = 3 000 000 FCFA. Vérifier si le résultat net correspond au 1 400 000 trouvé au compte de résultat.',
        steps: [
          'Résultat par le bilan = Total Actif − (Capital + Dettes) = 14 400 000 − (10 000 000 + 3 000 000) = 1 400 000 FCFA.'
        ],
        result: 'Accord parfait : +1 400 000 FCFA dans les deux états financiers !'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Oublier de solder le compte d’impôt 891 ou 895 lors du regroupement des charges',
        why: 'On ne solde que la classe 6 en oubliant la classe 8.',
        tip: '891 (ou 895) est une charge de l’exercice : elle doit être créditée pour solde comme tous les comptes de classe 6 et 8 impaires.'
      },
      {
        mistake: 'Ouvrir l’exercice N+1 avec les anciens soldes de ventes (701) et d’achats (601)',
        why: 'Confusion entre comptes de bilan et comptes de gestion.',
        tip: 'Après clôture, TOUS les comptes 6, 7 et 8 doivent avoir un solde rigoureusement nul (0 FCFA).'
      },
      {
        mistake: 'Confondre EBE et Résultat net',
        why: 'On néglige les amortissements, charges financières et impôts.',
        tip: 'L’EBE est un indicateur opérationnel AVANT amortissements, intérêts et impôt ; le RN tient compte de tout.'
      }
    ],
    tdExercise: {
      title: 'TD 11 : Formation du résultat et clôture de « Dakar Électronique SARL »',
      scenario:
        'Après inventaire au 31/12/N, la balance de gestion de la société présente les soldes suivants (en FCFA) :',
      data: [
        { label: '701 Ventes de marchandises (créditeur)', value: '25 000 000 FCFA' },
        { label: '601 Achats de marchandises (débiteur)', value: '15 000 000 FCFA' },
        { label: '6031 Variations de stocks (CRÉDITEUR = stockage)', value: '1 000 000 FCFA' },
        { label: '622/628 Services extérieurs et loyers (débiteur)', value: '2 500 000 FCFA' },
        { label: '661/664 Frais de personnel (débiteur)', value: '3 500 000 FCFA' },
        { label: '6813 Dotations aux amortissements (débiteur)', value: '1 000 000 FCFA' },
        { label: '671 Intérêts des emprunts (débiteur)', value: '500 000 FCFA' },
        { label: '822 Prix cession camion (C) / 812 VNC camion (D)', value: '2 000 000 / 1 500 000' }
      ],
      questions: [
        '1. Calculer : Marge commerciale, Valeur ajoutée, EBE, Résultat d’exploitation, RAO, RHAO et Résultat avant impôt.',
        '2. Calculer l’impôt sur les sociétés (IS = 30 % du résultat fiscal supposé égal au résultat comptable avant impôt).',
        '3. Passer l’écriture d’IS (891 / 441) puis les écritures de solde vers le compte 131.',
        '4. Quel est le résultat net définitif inscrit au bilan ?'
      ],
      correction: [
        '1. MC = 25 000 000 − (15 000 000 − 1 000 000) = 11 000 000 (attention : 6031 créditeur réduit les achats consommés !). VA = 11 000 000 − 2 500 000 = 8 500 000. EBE = 8 500 000 − 3 500 000 = 5 000 000. RE = 5 000 000 − 1 000 000 = 4 000 000. RF = −500 000 → RAO = 3 500 000. RHAO = 2 000 000 − 1 500 000 = +500 000. Résultat avant impôt = 3 500 000 + 500 000 = 4 000 000 FCFA.',
        '2. IS (30 %) = 4 000 000 × 0,30 = 1 200 000 FCFA.',
        '3. (a) IS : D 891 1 200 000 / C 441 1 200 000. (b) Solde des produits (701 + 6031C + 822 = 28 000 000) : D 701 25 000 000, D 6031 1 000 000, D 822 2 000 000 / C 131 28 000 000. (c) Solde des charges (15M + 2,5M + 3,5M + 1M + 0,5M + 1,5M + 1,2M = 25 200 000) : D 131 25 200 000 / C 601, 622/628, 661/664, 6813, 671, 812, 891.',
        '4. Résultat net définitif = 28 000 000 − 25 200 000 = +2 800 000 FCFA (compte 131 Bénéfice, au Passif).'
      ]
    },
    example: {
      title: 'Clôture d’exercice de la librairie « Baobab » (Saint-Louis)',
      context:
        'Résultat avant impôt = 2 000 000 FCFA → IS (30 %) = 600 000 FCFA (D 891 / C 441) → Résultat net (131) = 1 400 000 FCFA.',
      conclusion: 'En fin d’année, tous les comptes 6, 7 et 8 sont soldés vers 131 (bénéfice) ou 139 (perte).'
    },
    takeaways: [
      'Les SIG expliquent progressivement la formation du résultat : MC → VA → EBE → RE → RAO → RHAO → RN.',
      'Un compte 6031 créditeur (SF > SI, stockage) diminue les charges ; débiteur (déstockage) les augmente.',
      'Au Sénégal, l’IS est enregistré au débit de 891 (30 %) et l’IMF au débit de 895 contre Crédit 441.',
      'Les écritures de clôture débitent les produits (7 et 8 paires) et créditent les charges (6, 8 impaires et 891/895).',
      'Après clôture, tous les comptes de gestion sont à zéro ; seul le solde 131 (bénéfice) ou 139 (perte) passe au bilan.',
      'Le résultat calculé par le Compte de résultat est toujours strictement égal à Actif − (Capitaux propres avant résultat + Dettes).'
    ],
    quizQuestions: [
      { id: 'c-cgs11-1', subjectId: 'comptabilite', question: 'Quel compte accueille le résultat net lorsque l’entreprise réalise un bénéfice ?', options: ['139', '131 Résultat net : Bénéfice', '101', '162'], correctIndex: 1, explanation: '131 enregistre un bénéfice (solde créditeur) ; 139 enregistre une perte (solde débiteur).' },
      { id: 'c-cgs11-2', subjectId: 'comptabilite', question: 'Quel est le taux général de l’impôt sur les sociétés (IS) au Sénégal ?', options: ['18 %', '30 %', '10 %', '45 %'], correctIndex: 1, explanation: 'Le taux normal de l’IS au Sénégal est de 30 % du bénéfice fiscal.' },
      { id: 'c-cgs11-3', subjectId: 'comptabilite', question: 'Quel compte enregistre l’Impôt sur les bénéfices en SYSCOHADA révisé ?', options: ['695', '891 Impôts sur les bénéfices', '4441', '6413'], correctIndex: 1, explanation: 'En SYSCOHADA révisé, l’impôt sur le résultat est en classe 8 : 891 (IS) ou 895 (IMF).' },
      { id: 'c-cgs11-4', subjectId: 'comptabilite', question: 'Comment calcule-t-on l’Excédent Brut d’Exploitation (EBE) ?', options: ['Ventes − Achats', 'Valeur Ajoutée − Charges de personnel', 'RAO − Impôt', 'Actif − Passif'], correctIndex: 1, explanation: 'L’EBE représente la richesse restante après paiement des salaires et cotisations sociales.' },
      { id: 'c-cgs11-5', subjectId: 'comptabilite', question: 'Pour solder un compte de ventes (701, solde créditeur) en fin d’année, on le :', options: ['Débite', 'Crédite à nouveau', 'Supprime sans écriture', 'Transfère en 521'], correctIndex: 0, explanation: 'Pour ramener à zéro un compte créditeur, on inscrit son montant au Débit.' },
      { id: 'c-cgs11-6', subjectId: 'comptabilite', question: 'Un solde du compte 6031 créditeur (SF > SI) indique :', options: ['Un stockage qui diminue les charges', 'Un déstockage qui augmente les charges', 'Une perte bancaire', 'Un emprunt'], correctIndex: 0, explanation: 'On n’a pas consommé tous les achats de l’année : la charge consommée baisse.' },
      { id: 'c-cgs11-7', subjectId: 'comptabilite', question: 'Résultat avant impôt = 5 000 000 FCFA, IS = 30 %. Quel est le bénéfice net ?', options: ['1 500 000 FCFA', '3 500 000 FCFA', '4 100 000 FCFA', '5 000 000 FCFA'], correctIndex: 1, explanation: 'IS = 5 000 000 × 0,30 = 1 500 000 → RN = 5 000 000 − 1 500 000 = 3 500 000 FCFA.' },
      { id: 'c-cgs11-8', subjectId: 'comptabilite', question: 'En cas de résultat déficitaire, quel impôt minimal reste dû au Sénégal ?', options: ['La TVA due', 'L’IMF (compte 895)', 'Aucun impôt n’existe', 'La taxe de séjour'], correctIndex: 1, explanation: 'L’Impôt Minimum Forfaitaire (895) s’applique même si l’exercice est en perte.' },
      { id: 'c-cgs11-9', subjectId: 'comptabilite', question: 'Quel doit être le solde de tous les comptes 6, 7 et 8 juste après les écritures de clôture ?', options: ['Égal au capital social', 'Égal à zéro (0)', 'Égal à la caisse', 'Débiteur'], correctIndex: 1, explanation: 'Les comptes de gestion repartent vierges au 1er janvier suivant.' },
      { id: 'c-cgs11-10', subjectId: 'comptabilite', question: 'Où figure une perte nette (compte 139) dans le bilan ?', options: ['À l’Actif immobilisé', 'Au Passif, dans les capitaux propres avec un signe négatif', 'Dans les stocks', 'Hors bilan uniquement'], correctIndex: 1, explanation: 'Une perte diminue les capitaux propres au Passif du bilan.' }
    ]
  },
  {
    id: 'cg-s2-12',
    subjectId: 'comptabilite',
    order: 12,
    semester: 2,
    title: 'Les états financiers du SYSCOHADA révisé',
    readTimeMinutes: 20,
    introduction:
      'Tout le travail de l’année — des factures quotidiennes jusqu’aux amortissements, provisions et écritures de clôture — aboutit à un ensemble officiel de documents remis aux associés, aux banques et à la DGID : les états financiers annuels (la « liasse fiscale »). Depuis la réforme de 2018, le SYSCOHADA révisé impose dans le Système normal exactement quatre états financiers indissociables. Ce chapitre conclut le programme de DUT1 en vous apprenant à les lire, les relier et interpréter les grands équilibres financiers.',
    objectives: [
      'Identifier les 4 états financiers obligatoires du Système normal (Bilan, Compte de résultat, TFT, 36 Notes annexes)',
      'Distinguer le Système normal du Système Minimal de Trésorerie (SMT)',
      'Comprendre la structure en grandes masses du Bilan (Actif immobilisé, circulant, trésorerie / Ressources stables, passif circulant, trésorerie)',
      'Calculer et interpréter les trois indicateurs d’équilibre : FRNG, BFR et Trésorerie Nette (TN), et savoir affecter le bénéfice'
    ],
    sections: [
      {
        heading: 'I. Les 4 états financiers obligatoires du Système normal',
        paragraphs: [
          'En remplaçant le TAFIRE de l’ancien SYSCOHADA par le Tableau des Flux de Trésorerie (TFT), la réforme OHADA de 2018 a aligné les états financiers ouest-africains sur les standards internationaux (IFRS). Ils forment un tout indissociable.'
        ],
        subsections: [
          {
            title: '1. Le Bilan (photographie du patrimoine)',
            paragraphs: [
              'Il expose la situation patrimoniale au 31 décembre. À l’Actif (en 3 colonnes : Brut, Amortissements/Dépréciations, Net), on distingue : Actif immobilisé (classe 2), Actif circulant (classes 3 et 4 débiteur) et Trésorerie-Actif (classe 5 débitrice). Au Passif, on classe par durée d’exigibilité : Ressources stables (Capitaux propres + Dettes financières 16x), Passif circulant (401, 422, 431, 44x) et Trésorerie-Passif (56x découverts).'
            ]
          },
          {
            title: '2. Le Compte de résultat (film de l’activité)',
            paragraphs: [
              'Présenté en liste verticale dans le SYSCOHADA révisé (un seul grand tableau en cascade), il regroupe les produits et charges des classes 6, 7 et 8 pour afficher directement chaque SIG : Marge commerciale, Valeur ajoutée, EBE, Résultat d’exploitation, Résultat financier, RAO, RHAO et Résultat net.'
            ]
          },
          {
            title: '3. Le Tableau des Flux de Trésorerie — TFT (cash réel)',
            paragraphs: [
              'Il répond à une question décisive pour les banques : « D’où est venu le cash et où est-il parti ? » Il classe tous les encaissements et décaissements en 3 flux : Flux des activités opérationnelles (exploitation courante), Flux des activités d’investissement (achats/cessions d’immobilisations) et Flux des activités de financement (apports en capital, emprunts, remboursements, dividendes).',
              'La somme des trois flux explique exactement la variation de trésorerie nette entre le 1er janvier et le 31 décembre.'
            ]
          },
          {
            title: '4. Les Notes annexes (36 notes normalisées)',
            paragraphs: [
              'Les Notes annexes détaillent et commentent les chiffres du Bilan, du Compte de résultat et du TFT : tableaux des immobilisations et amortissements, détail des stocks, état des créances et dettes par échéance, engagements hors bilan (cautions), méthodes comptables retenues.'
            ]
          }
        ]
      },
      {
        heading: 'II. Équilibres financiers du Bilan : FRNG, BFR et Trésorerie nette',
        paragraphs: [
          'Un bilan ne sert pas seulement à vérifier que Actif = Passif. Il permet aussi de diagnostiquer immédiatement si l’entreprise est financièrement solide ou menacée de crise de liquidités.'
        ],
        subsections: [
          {
            title: '1. Fonds de Roulement Net Global (FRNG)',
            paragraphs: [
              'FRNG = Ressources stables (Capitaux propres + Dettes financières) − Actif immobilisé net. Il doit normalement être POSITIF : cela signifie que les investissements durables (machines, locaux) sont financés par des ressources durables, et qu’il reste un matelas de sécurité pour financer le cycle d’exploitation.'
            ]
          },
          {
            title: '2. Besoin en Fonds de Roulement (BFR) et Trésorerie Nette (TN)',
            paragraphs: [
              'BFR = Actif circulant (stocks + clients) − Passif circulant (fournisseurs + dettes fiscales/sociales). Il mesure l’argent immobilisé dans l’exploitation quotidienne (parce qu’on paie souvent les stocks et salaires avant que les clients ne règlent).',
              'Trésorerie Nette (TN) = FRNG − BFR = Trésorerie-Actif − Trésorerie-Passif. Si FRNG > BFR, la trésorerie est positive (sécurité). Si FRNG < BFR, la trésorerie est négative (découvert bancaire).'
            ]
          }
        ]
      },
      {
        heading: 'III. Après la clôture : l’affectation du résultat net',
        paragraphs: [
          'Dans les 6 mois suivant la clôture, l’Assemblée Générale des associés (AGO) décide de l’utilisation du bénéfice net (131) de l’exercice précédent.'
        ],
        subsections: [
          {
            title: '1. Réserve légale, réserves libres, report à nouveau et dividendes',
            paragraphs: [
              'Dans l’espace OHADA (SA et SARL), la loi impose de prélever obligatoirement 10 % du bénéfice net (après apurement d’éventuelles pertes antérieures) pour doter la Réserve légale (compte 111), jusqu’à ce qu’elle atteigne 20 % du capital social.',
              'Le solde (bénéfice distribuable) est réparti entre : Réserves facultatives (118), Dividendes dus aux associés (465 Associés, dividendes à payer) et Report à nouveau créditeur (121).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Système normal',
        meaning: 'Régime comptable complet du SYSCOHADA révisé imposant 4 états financiers annuels : Bilan, Compte de résultat, TFT et 36 Notes annexes.'
      },
      {
        term: 'Système Minimal de Trésorerie (SMT)',
        meaning: 'Régime allégé réservé aux très petites entités (sous les seuils légaux OHADA de chiffre d’affaires), fondé sur les recettes et dépenses effectives.'
      },
      {
        term: 'Tableau des Flux de Trésorerie (TFT)',
        meaning: 'État financier qui retrace la variation annuelle du cash selon 3 activités : opérationnelle, investissement et financement (remplace l’ancien TAFIRE).'
      },
      {
        term: 'FRNG (Fonds de Roulement Net Global)',
        meaning: 'Excédent des ressources durables sur l’actif immobilisé net. Marge de sécurité financière à long terme.'
      },
      {
        term: 'BFR (Besoin en Fonds de Roulement)',
        meaning: 'Décalage de trésorerie généré par l’exploitation quotidienne : Actif circulant − Passif circulant.'
      }
    ],
    formulas: [
      {
        label: 'Fonds de Roulement Net Global',
        expression: 'FRNG = Ressources stables − Actif immobilisé net',
        note: 'Doit être positif pour assurer l’équilibre financier durable.',
        symbols: [
          { symbol: 'Ressources stables', meaning: 'Capitaux propres (10 à 13) + Emprunts et dettes financières (16 à 19)' }
        ]
      },
      {
        label: 'Besoin en Fonds de Roulement',
        expression: 'BFR = Actif circulant − Passif circulant',
        note: 'Un BFR élevé signifie que stocks et créances clients mobilisent beaucoup de cash.',
        symbols: [
          { symbol: 'Actif circulant', meaning: 'Stocks (3) + Créances clients et autres (4D)' },
          { symbol: 'Passif circulant', meaning: 'Dettes fournisseurs, fiscales et sociales (4C)' }
        ]
      },
      {
        label: 'Trésorerie Nette (relation fondamentale)',
        expression: 'TN = FRNG − BFR = Trésorerie-Actif − Trésorerie-Passif',
        note: 'Permet de vérifier la cohérence complète de l’analyse du bilan.',
        symbols: [
          { symbol: 'TN', meaning: 'Liquidités nettes disponibles (> 0) ou découvert (< 0)' }
        ]
      },
      {
        label: 'Dotation obligatoire à la réserve légale OHADA',
        expression: 'Réserve légale (111) = 10 % × Bénéfice net (plafonné à 20 % du capital)',
        note: 'Obligatoire dans les SA et SARL de l’espace OHADA.',
        symbols: [
          { symbol: '111', meaning: 'Compte Réserve légale' }
        ]
      }
    ],
    syscohadaAccounts: [
      '101 Capital social',
      '111 Réserve légale',
      '118 Autres réserves',
      '121 Report à nouveau créditeur',
      '131 Résultat net : Bénéfice',
      '162 Emprunts et dettes auprès des établissements de crédit',
      '441 État, impôt sur les bénéfices',
      '465 Associés, dividendes à payer',
      '521 Banques locales'
    ],
    journalEntries: [
      {
        title: 'Écriture 1 : Affectation d’un bénéfice net de 2 000 000 FCFA (AGO)',
        description: 'Réserve légale 10 % (200 000), dividendes votés (1 200 000), report à nouveau (600 000).',
        rows: [
          { date: '15/05/N+1', account: '131', label: 'Résultat net : Bénéfice (pour solde)', debit: '2 000 000' },
          { date: '15/05/N+1', account: '111', label: 'Réserve légale (10 %)', credit: '200 000' },
          { date: '15/05/N+1', account: '465', label: 'Associés, dividendes à payer', credit: '1 200 000' },
          { date: '15/05/N+1', account: '121', label: 'Report à nouveau créditeur', credit: '600 000' }
        ]
      },
      {
        title: 'Écriture 2 : Paiement effectif des dividendes aux associés par virement',
        description: 'Règlement bancaire du compte 465 après décision de l’AGO.',
        rows: [
          { date: '30/06/N+1', account: '465', label: 'Associés, dividendes à payer', debit: '1 200 000' },
          { date: '30/06/N+1', account: '521', label: 'Banques locales', credit: '1 200 000' }
        ]
      },
      {
        title: 'Écriture 3 : Paiement du solde de l’impôt sur les sociétés dû à la DGID',
        description: 'Règlement du compte 441 constaté lors de la clôture N.',
        rows: [
          { date: '30/04/N+1', account: '441', label: 'État, impôt sur les bénéfices', debit: '600 000' },
          { date: '30/04/N+1', account: '521', label: 'Banques locales', credit: '600 000' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Exemple 1 : Diagnostic financier d’une PME dakaroise (FRNG, BFR, TN)',
        statement:
          'Bilan simplifié au 31/12/N : Actif immobilisé net = 12 000 000 ; Stocks + Clients = 7 000 000 ; Trésorerie-Actif = 2 500 000. Capitaux propres = 10 000 000 ; Emprunts = 6 000 000 ; Fournisseurs + Dettes fiscales = 5 500 000. Calculer FRNG, BFR et TN.',
        steps: [
          'Ressources stables = 10 000 000 + 6 000 000 = 16 000 000 FCFA.',
          'FRNG = 16 000 000 − 12 000 000 = +4 000 000 FCFA (équilibre long terme sain).',
          'BFR = 7 000 000 − 5 500 000 = +1 500 000 FCFA.',
          'Trésorerie Nette = FRNG − BFR = 4 000 000 − 1 500 000 = +2 500 000 FCFA (identique à la Trésorerie-Actif !).'
        ],
        result: 'PME saine : son FRNG (+4M) couvre largement son BFR (+1,5M), laissant +2,5M de cash.'
      },
      {
        title: 'Exemple 2 : Lecture du TFT d’un transporteur',
        statement:
          'Trésorerie au 01/01 = 1 000 000. Flux opérationnel = +4 500 000 ; Flux d’investissement (achat minibus) = −6 000 000 ; Flux de financement (nouvel emprunt) = +3 000 000. Quelle est la trésorerie finale ?',
        steps: [
          'Variation nette de trésorerie = +4 500 000 − 6 000 000 + 3 000 000 = +1 500 000 FCFA.',
          'Trésorerie au 31/12 = 1 000 000 + 1 500 000 = 2 500 000 FCFA.'
        ],
        result: 'La trésorerie a progressé de 1 500 000 FCFA pour atteindre 2 500 000 FCFA.'
      },
      {
        title: 'Exemple 3 : Plafond de la réserve légale OHADA',
        statement:
          'Une SARL au capital de 10 000 000 FCFA possède déjà 1 900 000 FCFA en réserve légale (111). Son bénéfice net N est de 3 000 000 FCFA. Quel montant doit-elle affecter à 111 ?',
        steps: [
          '10 % du bénéfice = 300 000 FCFA.',
          'Plafond légal = 20 % du capital = 2 000 000 FCFA.',
          'Marge restante jusqu’au plafond = 2 000 000 − 1 900 000 = 100 000 FCFA.'
        ],
        result: 'La dotation obligatoire à 111 est limitée à 100 000 FCFA (pour atteindre le plafond de 2 000 000).'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Citer le TAFIRE au lieu du Tableau des Flux de Trésorerie (TFT)',
        why: 'Certains anciens cours d’avant 2018 circulent encore sur Internet.',
        tip: 'Dans le SYSCOHADA révisé, le TAFIRE a été supprimé et remplacé par le TFT.'
      },
      {
        mistake: 'Oublier le plafond de 20 % du capital pour la réserve légale OHADA',
        why: 'On calcule mécaniquement 10 % du bénéfice sans vérifier le solde déjà cumulé en 111.',
        tip: 'Vérifiez toujours : Réserve légale existante + Dotation ≤ 20 % du capital social.'
      },
      {
        mistake: 'Confondre Bénéfice comptable et Cash disponible en banque',
        why: 'On pense qu’une entreprise bénéficiaire a forcément beaucoup de liquidités.',
        tip: 'Une PME peut faire du bénéfice tout en manquant de trésorerie si ses clients paient tard (BFR trop élevé) ou si elle investit massivement (voir le TFT).'
      }
    ],
    tdExercise: {
      title: 'TD 12 : Analyse du bilan et affectation du résultat de « Teranga Distribution SA »',
      scenario:
        'Extrait du bilan simplifié au 31/12/N de « Teranga Distribution SA » (capital 15 000 000 FCFA, réserve légale déjà constituée 1 200 000 FCFA) :',
      data: [
        { label: 'Actif immobilisé net (classe 2 nette)', value: '18 000 000 FCFA' },
        { label: 'Actif circulant (stocks + clients)', value: '10 000 000 FCFA' },
        { label: 'Trésorerie-Actif (banques + caisse)', value: '2 000 000 FCFA' },
        { label: 'Capitaux propres (dont bénéfice net N = 4 000 000)', value: '20 200 000 FCFA' },
        { label: 'Dettes financières (emprunts 162)', value: '3 800 000 FCFA' },
        { label: 'Passif circulant (fournisseurs, État, social)', value: '6 000 000 FCFA' }
      ],
      questions: [
        '1. Vérifier que Total Actif = Total Passif.',
        '2. Calculer le FRNG, le BFR et vérifier que TN = FRNG − BFR.',
        '3. Calculer la dotation obligatoire à la réserve légale (10 %, plafond 20 % du capital) sur le bénéfice de 4 000 000 FCFA.',
        '4. Passer l’écriture d’affectation du résultat si l’AGO décide d’attribuer 2 500 000 FCFA de dividendes et le solde en report à nouveau (121).'
      ],
      correction: [
        '1. Total Actif = 18 000 000 + 10 000 000 + 2 000 000 = 30 000 000 FCFA. Total Passif = 20 200 000 + 3 800 000 + 6 000 000 = 30 000 000 FCFA. Égalité vérifiée !',
        '2. Ressources stables = 20 200 000 + 3 800 000 = 24 000 000. FRNG = 24 000 000 − 18 000 000 = +6 000 000 FCFA. BFR = 10 000 000 − 6 000 000 = +4 000 000 FCFA. TN = 6 000 000 − 4 000 000 = +2 000 000 FCFA = Trésorerie-Actif (2 000 000).',
        '3. Plafond légal = 20 % × 15 000 000 = 3 000 000 FCFA. Déjà constitué = 1 200 000 (marge restante = 1 800 000). Dotation = 10 % × 4 000 000 = 400 000 FCFA (bien sous le plafond).',
        '4. Report à nouveau (121) = 4 000 000 − 400 000 − 2 500 000 = 1 100 000 FCFA. Écriture : D 131 Résultat net 4 000 000 / C 111 Réserve légale 400 000, C 465 Associés, dividendes à payer 2 500 000, C 121 Report à nouveau créditeur 1 100 000.'
      ]
    },
    example: {
      title: 'Liasse fiscale annuelle d’une PME dakaroise',
      context:
        'Bénéfice net de 2 000 000 FCFA affecté par l’AGO : 10 % réserve légale (200 000), dividendes (1 200 000 via 465), report à nouveau (600 000 via 121).',
      conclusion: 'Le SYSCOHADA révisé unit rigueur patrimoniale (Bilan), rentabilité (Compte de résultat), cash réel (TFT) et transparence (36 Notes annexes).'
    },
    takeaways: [
      'Le Système normal du SYSCOHADA révisé impose 4 états financiers : Bilan, Compte de résultat, TFT et 36 Notes annexes.',
      'Le TFT (Tableau des Flux de Trésorerie) remplace l’ancien TAFIRE et décompose le cash en 3 flux : opérationnel, investissement, financement.',
      'Les très petites entités sous les seuils OHADA peuvent tenir le Système Minimal de Trésorerie (SMT).',
      'FRNG = Ressources stables − Actif immobilisé net ; BFR = Actif circulant − Passif circulant.',
      'Trésorerie Nette = FRNG − BFR = Trésorerie-Actif − Trésorerie-Passif.',
      'Dans l’espace OHADA, la réserve légale (111) reçoit 10 % du bénéfice net jusqu’au plafond de 20 % du capital social.'
    ],
    quizQuestions: [
      { id: 'c-cgs12-1', subjectId: 'comptabilite', question: 'Combien d’états financiers annuels sont obligatoires dans le Système normal du SYSCOHADA révisé ?', options: ['2 états', '3 états', '4 états (Bilan, CR, TFT, Notes annexes)', '6 états'], correctIndex: 2, explanation: 'Le Système normal comprend le Bilan, le Compte de résultat, le TFT et les Notes annexes (36 notes).' },
      { id: 'c-cgs12-2', subjectId: 'comptabilite', question: 'Quel état financier remplace l’ancien TAFIRE depuis la réforme SYSCOHADA révisé de 2018 ?', options: ['Le Bilan', 'Le Tableau des Flux de Trésorerie (TFT)', 'La Balance générale', 'Le Livre-journal'], correctIndex: 1, explanation: 'Le TFT analyse la variation réelle de trésorerie selon les standards internationaux.' },
      { id: 'c-cgs12-3', subjectId: 'comptabilite', question: 'Quelles sont les 3 catégories de flux présentées dans le TFT ?', options: ['Actif, Passif, Capital', 'Opérationnelles, Investissement, Financement', 'Achats, Ventes, TVA', 'Caisse, Banque, Wave'], correctIndex: 1, explanation: 'Les 3 flux expliquent l’intégralité de la variation annuelle de trésorerie.' },
      { id: 'c-cgs12-4', subjectId: 'comptabilite', question: 'Quel régime comptable allégé s’applique aux très petites entreprises sous les seuils OHADA ?', options: ['Le Système Minimal de Trésorerie (SMT)', 'Le Système IFRS complet', 'Le plan français', 'Aucun suivi'], correctIndex: 0, explanation: 'Le SMT suit simplement les recettes et dépenses effectives des micro-entreprises.' },
      { id: 'c-cgs12-5', subjectId: 'comptabilite', question: 'Quelle est la formule du Fonds de Roulement Net Global (FRNG) ?', options: ['Actif circulant − Passif circulant', 'Ressources stables − Actif immobilisé net', 'Ventes − Achats', 'FRNG + BFR'], correctIndex: 1, explanation: 'Un FRNG positif montre que les emplois durables sont financés par des ressources durables.' },
      { id: 'c-cgs12-6', subjectId: 'comptabilite', question: 'FRNG = 5 000 000 FCFA et BFR = 6 200 000 FCFA. Que vaut la Trésorerie Nette (TN) ?', options: ['+1 200 000 FCFA', '−1 200 000 FCFA (découvert)', '+11 200 000 FCFA', '0'], correctIndex: 1, explanation: 'TN = FRNG − BFR = 5 000 000 − 6 200 000 = −1 200 000 FCFA.' },
      { id: 'c-cgs12-7', subjectId: 'comptabilite', question: 'Quel taux du bénéfice net doit obligatoirement aller en réserve légale (111) dans l’espace OHADA ?', options: ['5 %', '10 %', '18 %', '30 %'], correctIndex: 1, explanation: '10 % du bénéfice net jusqu’à ce que la réserve légale atteigne 20 % du capital social.' },
      { id: 'c-cgs12-8', subjectId: 'comptabilite', question: 'À quel plafond s’arrête la dotation obligatoire à la réserve légale OHADA ?', options: ['10 % du capital', '20 % du capital social', '50 % du chiffre d’affaires', '100 % du bénéfice'], correctIndex: 1, explanation: 'Une fois que le compte 111 atteint 20 % du capital, le prélèvement cesse d’être obligatoire.' },
      { id: 'c-cgs12-9', subjectId: 'comptabilite', question: 'Quel compte enregistre les dividendes votés par l’AGO mais pas encore payés aux associés ?', options: ['465 Associés, dividendes à payer', '422 Personnel', '111 Réserve légale', '101 Capital'], correctIndex: 0, explanation: '465 traduit la dette de la société envers ses actionnaires/associés avant virement.' },
      { id: 'c-cgs12-10', subjectId: 'comptabilite', question: 'Combien de notes normalisées composent les Notes annexes du Système normal ?', options: ['10 notes', '20 notes', '36 notes', '50 notes'], correctIndex: 2, explanation: 'Le SYSCOHADA révisé normalise 36 Notes annexes détaillant l’ensemble des états financiers.' }
    ]
  }
];
