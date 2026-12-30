import { CourseChapter } from '../../types';

export const MACRO_CHAPTERS_A: CourseChapter[] = [
  // =========================================================================
  // MACROÉCONOMIE — CHAPITRE 1
  // =========================================================================
  {
    id: 'macro-ch1',
    subjectId: 'macroeconomie',
    order: 1,
    title: 'Le circuit économique et la comptabilité nationale',
    readTimeMinutes: 15,
    introduction:
      'Quand une famille achète du poisson au marché, quand une PME paie ses salariés, quand l’État construit une autoroute ou quand le Sénégal exporte du phosphate et importe du pétrole, des milliards de francs CFA circulent sans cesse d’un acteur à l’autre. Comment mesurer cette immense toile d’échanges sans compter deux fois la même richesse ? Ce chapitre présente le circuit économique global et la comptabilité nationale : flux réels et monétaires, égalité Emplois–Ressources et valeur ajoutée.',
    objectives: [
      'Distinguer flux réels (physiques) et flux monétaires (financiers) dans le circuit économique.',
      'Identifier le rôle des cinq grands pôles économiques (ménages, entreprises, banques, État, reste du monde).',
      'Expliquer et vérifier l’égalité fondamentale Emplois = Ressources au niveau national.',
      'Calculer la valeur ajoutée (VA) et comprendre pourquoi le PIB additionne les VA et non les chiffres d’affaires.',
      'Comprendre le mécanisme des fuites et des injections dans le circuit.'
    ],
    sections: [
      {
        heading: 'I. Le circuit économique simplifié et enrichi',
        paragraphs: [
          'Le circuit économique est une représentation schématique des relations d’échange entre les différents groupes d’agents d’un pays au cours d’une année. Chaque échange génère en principe deux flux de sens opposé : un flux réel (échange physique d’un bien, d’un service ou de travail) et un flux monétaire (paiement en FCFA en contrepartie).',
          'Dans une économie simplifiée à deux agents (ménages et entreprises), les ménages fournissent du travail aux entreprises et reçoivent des salaires (revenus). Ils utilisent ensuite ces revenus pour acheter les biens et services produits par les entreprises (consommation C). Le circuit est dit « fermé » si tout le revenu est dépensé : Revenu Y = Production P = Consommation C.'
        ],
        subsections: [
          {
            title: 'A. L’introduction des banques, de l’État et du reste du monde',
            paragraphs: [
              'Dans la réalité d’un pays comme le Sénégal, trois autres pôles entrent en jeu. Les ménages ne dépensent pas tout leur revenu : une partie est mise en épargne (S) auprès des banques et institutions financières, qui prêtent ensuite ces fonds aux entreprises pour financer l’investissement (I). L’État prélève des impôts et cotisations (T) et réinjecte des dépenses publiques (G : écoles, routes, hôpitaux, salaires des fonctionnaires). Enfin, le reste du monde intervient par les importations (M : pétrole, riz, machines) et les exportations (X : or, poisson, arachide, phosphate, tourisme).'
            ]
          },
          {
            title: 'B. Fuites et injections : condition d’équilibre global',
            paragraphs: [
              'L’épargne (S), les impôts (T) et les importations (M) constituent des fuites hors du circuit intérieur : ce sont des sommes qui ne reviennent pas immédiatement acheter des biens produits localement. À l’inverse, l’investissement (I), les dépenses publiques (G) et les exportations (X) sont des injections qui relancent la demande. Le circuit est en équilibre lorsque la somme des fuites égale exactement la somme des injections : S + T + M = I + G + X.'
            ]
          }
        ]
      },
      {
        heading: 'II. La comptabilité nationale et la notion de valeur ajoutée',
        paragraphs: [
          'La comptabilité nationale est le système statistique officiel (tenu au Sénégal par l’ANSD — Agence Nationale de la Statistique et de la Démographie — selon le SCN 2008) qui mesure la richesse créée sur le territoire en une année. Son principe absolu est d’éviter le double comptage.',
          'Imaginez une filière blé → farine → pain au Sénégal. Si un agriculteur vend du blé pour 100 000 FCFA, un meunier le transforme en farine vendue 160 000 FCFA et un boulanger vend le pain 250 000 FCFA, additionner les trois chiffres d’affaires donnerait 510 000 FCFA : c’est faux, car le prix du blé est déjà inclus dans celui de la farine, et celui de la farine dans le pain ! La vraie richesse créée est la somme des valeurs ajoutées : 100 000 + (160 000 − 100 000) + (250 000 − 160 000) = 250 000 FCFA, soit exactement la valeur du bien final.'
        ]
      },
      {
        heading: 'III. L’équilibre Emplois–Ressources et les trois optiques du PIB',
        paragraphs: [
          'À l’échelle d’une nation, toute ressource disponible (ce que le pays produit Y plus ce qu’il importe M) doit trouver un emploi (consommation des ménages C, dépenses publiques G, investissement I appelé Formation Brute de Capital Fixe + variation de stocks, et exportations X). On écrit : Y + M = C + I + G + X, ce qui donne la célèbre identité macroéconomique : Y = C + I + G + (X − M).',
          'Il existe trois optiques rigoureusement équivalentes pour calculer le PIB :\n1. Optique production : Somme des valeurs ajoutées + impôts sur les produits − subventions sur les produits.\n2. Optique dépense (demande) : C + I + G + (X − M).\n3. Optique revenu : Rémunération des salariés + Excédent Brut d’Exploitation (EBE) et revenu mixte + impôts liés à la production − subventions.'
        ]
      }
    ],
    definitions: [
      { term: 'Circuit économique', meaning: 'Représentation simplifiée de la circulation des flux réels (biens, travail) et monétaires (FCFA) entre les grands agents économiques.' },
      { term: 'Flux réel / flux monétaire', meaning: 'Le flux réel concerne le mouvement physique des biens, services ou travail ; le flux monétaire est sa contrepartie financière.' },
      { term: 'Valeur ajoutée (VA)', meaning: 'Richesse réellement créée par un agent productif : Production totale − Consommations intermédiaires.' },
      { term: 'Consommations intermédiaires (CI)', meaning: 'Biens et services détruits ou incorporés dans le cycle de production (farine, électricité, emballages).' },
      { term: 'Équilibre Emplois–Ressources', meaning: 'Identité comptable nationale : Ressources (PIB + Importations) = Emplois (Consommation + Investissement + Dépenses publiques + Exportations).' }
    ],
    formulas: [
      {
        label: 'Valeur ajoutée brute',
        expression: 'VA = Production (CA) − Consommations intermédiaires (CI)',
        symbols: [{ symbol: 'VA', meaning: 'Richesse nouvelle créée' }, { symbol: 'CI', meaning: 'Achats transformés ou détruits (farine, énergie, carburant)' }]
      },
      {
        label: 'Équilibre Emplois–Ressources (économie ouverte)',
        expression: 'PIB + M = C + I + G + X   ⇔   PIB = C + I + G + (X − M)',
        symbols: [
          { symbol: 'C', meaning: 'Consommation finale des ménages' },
          { symbol: 'I', meaning: 'Investissement (FBCF + variation de stocks)' },
          { symbol: 'G', meaning: 'Dépenses publiques de l’État' },
          { symbol: 'X, M', meaning: 'Exportations et importations de biens et services' }
        ]
      },
      {
        label: 'Équilibre fuites = injections',
        expression: 'S + T + M = I + G + X',
        symbols: [{ symbol: 'S', meaning: 'Épargne' }, { symbol: 'T', meaning: 'Impôts nets' }, { symbol: 'M', meaning: 'Importations' }]
      }
    ],
    workedExamples: [
      {
        title: 'Calcul du PIB sans double comptage : filière arachide au Sénégal',
        statement:
          'Une filière locale comprend : un cultivateur d’arachide (vente 400 M FCFA, engrais/semences achetés 80 M), une huilerie (vente d’huile raffinée 750 M FCFA, achats d’arachide 400 M + énergie 50 M) et un distributeur (vente finale 950 M FCFA, achats d’huile 750 M + transport 40 M). Calculez la contribution exacte de cette filière au PIB.',
        steps: [
          'VA cultivateur = 400 − 80 = 320 M FCFA.',
          'VA huilerie = 750 − (400 + 50) = 300 M FCFA.',
          'VA distributeur = 950 − (750 + 40) = 160 M FCFA.',
          'Somme des VA = 320 + 300 + 160 = 780 M FCFA (et non la somme des CA qui vaudrait 2 100 M FCFA !).'
        ],
        result: 'Contribution au PIB = 780 millions FCFA'
      },
      {
        title: 'Calcul du PIB par l’optique dépense (données illustratives Sénégal en milliards FCFA)',
        statement:
          'Pour une année donnée, on observe (en milliards de FCFA) : C = 12 400 ; I = 4 800 ; G = 3 200 ; X = 4 500 ; M = 6 400. Calculez le PIB et commentez le solde extérieur.',
        steps: [
          'Solde commercial extérieur : X − M = 4 500 − 6 400 = −1 900 milliards FCFA (déficit commercial).',
          'PIB = C + I + G + (X − M) = 12 400 + 4 800 + 3 200 − 1 900 = 18 500 milliards FCFA.',
          'Vérification Emplois = Ressources : Ressources = 18 500 + 6 400 = 24 900 ; Emplois = 12 400 + 4 800 + 3 200 + 4 500 = 24 900.'
        ],
        result: 'PIB = 18 500 milliards FCFA ; déficit commercial de 1 900 milliards FCFA'
      },
      {
        title: 'Vérification de l’équilibre fuites / injections',
        statement:
          'Dans une économie simplifiée en milliards de FCFA : I = 3 100 ; G = 2 400 ; X = 2 900 ; T = 2 100 ; M = 3 800. Quelle doit être l’épargne S à l’équilibre ?',
        steps: [
          'Injections totales = I + G + X = 3 100 + 2 400 + 2 900 = 8 400 milliards.',
          'Fuites déjà connues = T + M = 2 100 + 3 800 = 5 900 milliards.',
          'Condition S + T + M = I + G + X ⇒ S = 8 400 − 5 900 = 2 500 milliards FCFA.'
        ],
        result: 'S = 2 500 milliards FCFA'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Additionner les chiffres d’affaires des entreprises pour obtenir le PIB.',
        why: 'On compte plusieurs fois les mêmes matières premières et produits intermédiaires.',
        tip: 'Calcule toujours VA = Production − CI pour chaque maillon avant de sommer.'
      },
      {
        mistake: 'Soustraire les exportations au lieu des importations dans la formule du PIB.',
        why: 'Les importations sont produites à l’étranger ; les exportations sont produites sur le territoire national.',
        tip: 'Retiens : PIB = C + I + G + X − M (plus X, moins M).'
      },
      {
        mistake: 'Classer les impôts comme des injections.',
        why: 'Un impôt retire du revenu disponible aux ménages : c’est une fuite (la dépense publique G est l’injection).',
        tip: 'Fuites = S, T, M (Sorties). Injections = I, G, X (Entrées).'
      }
    ],
    tdExercise: {
      title: 'Équilibre macroéconomique d’un pays de la zone UEMOA',
      scenario:
        'Un pays membre de l’UEMOA présente les comptes annuels suivants (en milliards de FCFA) : consommation ménages 9 500 ; investissement privé 2 800 ; dépenses publiques 2 100 ; exportations 3 200 ; importations 4 100 ; impôts nets 1 900.',
      data: [
        { label: 'Consommation C', value: '9 500 Mrd' },
        { label: 'Investissement I', value: '2 800 Mrd' },
        { label: 'Dépenses publiques G', value: '2 100 Mrd' },
        { label: 'X / M', value: '3 200 / 4 100 Mrd' }
      ],
      questions: [
        'Calculer le PIB par l’optique dépense et vérifier l’égalité Ressources = Emplois.',
        'Calculer la part en % de chaque composante dans le PIB (arrondir à 0,1 %).',
        'Déterminer le niveau du solde budgétaire (T − G) et du solde commercial (X − M).',
        'En déduire le montant de l’épargne privée S.'
      ],
      correction: [
        '1. PIB = 9 500 + 2 800 + 2 100 + (3 200 − 4 100) = 13 500 Mrd FCFA. Ressources = 13 500 + 4 100 = 17 600 = Emplois.',
        '2. C : 9 500/13 500 = 70,4 % ; I : 20,7 % ; G : 15,6 % ; X−M : −6,7 %. Total = 100,0 %.',
        '3. Solde budgétaire = T − G = 1 900 − 2 100 = −200 Mrd (déficit). Solde commercial = 3 200 − 4 100 = −900 Mrd (déficit).',
        '4. S = I + (G − T) + (X − M) = 2 800 + 200 − 900 = 2 100 Mrd FCFA.'
      ]
    },
    example: {
      title: 'Synthèse — Équilibre Emplois–Ressources',
      context: 'Données nationales illustratives du Sénégal (en milliards FCFA).',
      data: [{ label: 'C + I + G', value: '20 400 Mrd' }, { label: 'X − M', value: '−1 900 Mrd' }],
      calculation: ['PIB = 20 400 − 1 900 = 18 500 Mrd FCFA'],
      conclusion: 'Le déficit commercial réduit le PIB par rapport à la demande intérieure totale.'
    },
    takeaways: [
      'Tout échange économique comporte un flux réel et un flux monétaire opposé.',
      'Le circuit complet réunit ménages, entreprises, banques, État et reste du monde.',
      'Fuites (S, T, M) = Injections (I, G, X) à l’équilibre global.',
      'La valeur ajoutée (VA = Production − CI) évite tout double comptage.',
      'PIB = C + I + G + (X − M) (optique dépense).',
      'Le PIB peut se mesurer par la production, la dépense ou les revenus : les 3 optiques coïncident.',
      'Un déficit commercial signifie M > X (importations supérieures aux exportations).',
      'Au Sénégal, les comptes nationaux sont produits par l’ANSD.'
    ],
    quizQuestions: [
      { id: 'macro1-q1', subjectId: 'macroeconomie', question: 'La contrepartie financière d’un achat de bien est :', options: ['Un flux réel', 'Un flux monétaire', 'Une consommation intermédiaire', 'Une fuite fiscale'], correctIndex: 1, explanation: 'Le paiement en FCFA est le flux monétaire.' },
      { id: 'macro1-q2', subjectId: 'macroeconomie', question: 'La valeur ajoutée est égale à :', options: ['CA + CI', 'CA − CI', 'Salaires + TVA', 'Importations − Exportations'], correctIndex: 1, explanation: 'On retire les consommations intermédiaires pour éviter le double comptage.' },
      { id: 'macro1-q3', subjectId: 'macroeconomie', question: 'Quelle identité exprime le PIB par la demande ?', options: ['C + I + G + M − X', 'C + I + G + X − M', 'S + T + M', 'Y − C − G'], correctIndex: 1, explanation: 'Les importations sont soustraites car produites hors du pays.' },
      { id: 'macro1-q4', subjectId: 'macroeconomie', question: 'Parmi ces éléments, lequel est une injection dans le circuit ?', options: ['L’épargne', 'Les impôts', 'Les exportations', 'Les importations'], correctIndex: 2, explanation: 'Les exportations apportent une demande extérieure.' },
      { id: 'macro1-q5', subjectId: 'macroeconomie', question: 'Une boulangerie vend 500 000 FCFA de pain avec 300 000 FCFA de farine/énergie. Sa VA vaut :', options: ['800 000 FCFA', '500 000 FCFA', '200 000 FCFA', '300 000 FCFA'], correctIndex: 2, explanation: '500 000 − 300 000 = 200 000 FCFA.' },
      { id: 'macro1-q6', subjectId: 'macroeconomie', question: 'Quel organisme publie les comptes nationaux officiels au Sénégal ?', options: ['La BCEAO seule', 'L’ANSD', 'La Chambre de commerce', 'Le tribunal de commerce'], correctIndex: 1, explanation: 'L’Agence Nationale de la Statistique et de la Démographie.' },
      { id: 'macro1-q7', subjectId: 'macroeconomie', question: 'L’équilibre global du circuit exige :', options: ['S + T + M = I + G + X', 'C = M', 'X = 0', 'G = 0'], correctIndex: 0, explanation: 'Somme des fuites = somme des injections.' },
      { id: 'macro1-q8', subjectId: 'macroeconomie', question: 'Si M > X, la balance commerciale est :', options: ['Excédentaire', 'Déficitaire', 'Équilibrée', 'Nulle'], correctIndex: 1, explanation: 'Le pays importe plus de biens qu’il n’en exporte.' },
      { id: 'macro1-q9', subjectId: 'macroeconomie', question: 'Dans le circuit économique, les ménages fournissent aux entreprises :', options: ['Des subventions', 'Du travail et de l’épargne (via les banques)', 'Des importations', 'Des billets de banque'], correctIndex: 1, explanation: 'Leur fonction principale est la consommation et l’offre de facteurs.' },
      { id: 'macro1-q10', subjectId: 'macroeconomie', question: 'Les trois optiques de calcul du PIB (production, dépense, revenu) donnent :', options: ['Trois résultats opposés', 'Le même résultat', 'Un écart de 50 %', 'Le double l’une de l’autre'], correctIndex: 1, explanation: 'Elles mesurent la même richesse sous trois angles.' }
    ]
  },

  // =========================================================================
  // MACROÉCONOMIE — CHAPITRE 2
  // =========================================================================
  {
    id: 'macro-ch2',
    subjectId: 'macroeconomie',
    order: 2,
    title: 'Les comptes intégrés des secteurs institutionnels',
    readTimeMinutes: 14,
    introduction:
      'Pour savoir si les entreprises sénégalaises investissent assez, si l’État s’endette excessivement ou si les ménages épargnent suffisamment, le PIB global ne suffit pas : il faut ouvrir la boîte noire de l’économie nationale. La comptabilité nationale regroupe alors tous les acteurs en 5 secteurs institutionnels résidents (plus le reste du monde) et dresse pour chacun une séquence de comptes reliés les uns aux autres, appelée Tableau des Comptes Économiques Intégrés (TCEI).',
    objectives: [
      'Identifier les 5 secteurs institutionnels résidents et le reste du monde (codes S11 à S2).',
      'Enchaîner correctement la séquence des comptes : production, exploitation, revenu, utilisation du revenu, capital.',
      'Calculer les soldes clés : VA, EBE, RDB, Épargne brute et Capacité/Besoin de financement.',
      'Interpréter un besoin de financement (État, SNF) versus une capacité de financement (ménages, extérieur).',
      'Lire l’équilibre financier du TCEI dans une économie de la zone UEMOA.'
    ],
    sections: [
      {
        heading: 'I. Les secteurs institutionnels résidents',
        paragraphs: [
          'Un secteur institutionnel rassemble des unités résidentes (présentes durablement sur le territoire économique, plus d’un an) qui ont le même comportement économique principal et les mêmes ressources dominantes. La comptabilité nationale distingue cinq secteurs résidents et un compte extérieur :',
          '• S11 — Sociétés Non Financières (SNF) : produisent des biens et services marchands non financiers (ex. Sonatel, Sococim, PME industrielles, grandes surfaces). Ressources : ventes.\n• S12 — Sociétés Financières (SF) : banques commerciales, compagnies d’assurance, institutions de microfinance et BCEAO. Fonction : intermédiation financière et gestion du risque.\n• S13 — Administrations Publiques (APU) : État central, collectivités locales (mairies), caisses publiques (CSS/IPRES). Produisent des services non marchands et redistribuent les revenus grâce aux impôts et cotisations.\n• S14 — Ménages (y compris entrepreneurs individuels non constitués en société) : consomment et offrent le facteur travail.\n• S15 — Institutions Sans But Lucratif au Service des Ménages (ISBLSM) : ONG locales, associations culturelles, syndicats.\n• S2 — Reste du Monde (RDM) : unités non résidentes qui commercent ou investissent avec le pays.'
        ]
      },
      {
        heading: 'II. La séquence des comptes non financiers (du production au capital)',
        paragraphs: [
          'Pour chaque secteur, la comptabilité nationale enchaîne cinq comptes successifs. Le solde obtenu à la fin d’un compte est reporté automatiquement en ressource du compte suivant :',
          '1. Compte de production : Production − Consommations intermédiaires = VALEUR AJOUTÉE (VA).\n2. Compte d’exploitation : VA − Rémunération des salariés − Impôts sur la production (+ subventions) = EXCÉDENT BRUT D’EXPLOITATION (EBE) (ou revenu mixte pour les entrepreneurs individuels).\n3. Compte d’affectation et de distribution secondaire du revenu : EBE + revenus reçus (salaires, dividendes, intérêts, prestations sociales) − impôts courants, cotisations et intérêts versés = REVENU DISPONIBLE BRUT (RDB).\n4. Compte d’utilisation du revenu : RDB − Consommation finale = ÉPARGNE BRUTE (EB).\n5. Compte de capital : EB + transferts en capital nets − Investissement (FBCF + variation de stocks) = CAPACITÉ (+) ou BESOIN (−) DE FINANCEMENT.'
        ]
      },
      {
        heading: 'III. Capacité/Besoin de financement et lecture du TCEI',
        paragraphs: [
          'Le compte de capital révèle quels secteurs disposent d’un excédent d’épargne (capacité de financement : généralement les ménages et parfois le reste du monde lorsqu’il finance un déficit extérieur) et quels secteurs doivent emprunter (besoin de financement : souvent les SNF qui investissent lourdement dans des machines et l’État qui finance les routes, écoles et hôpitaux).',
          'Dans une économie ouverte, la somme des capacités et besoins de financement de tous les secteurs résidents égale exactement l’opposé du solde du reste du monde : si le Sénégal affiche un besoin net de financement national, cela signifie que le reste du monde apporte une capacité de financement équivalente (investissements directs étrangers, prêts, transferts).'
        ]
      }
    ],
    definitions: [
      { term: 'Secteur institutionnel', meaning: 'Regroupement d’agents résidents exerçant une fonction économique principale identique (S11 à S15).' },
      { term: 'Excédent Brut d’Exploitation (EBE)', meaning: 'Solde du compte d’exploitation mesurant ce qui reste de la VA après paiement des salaires et impôts liés à la production.' },
      { term: 'Revenu Disponible Brut (RDB)', meaning: 'Revenu effectivement disponible pour consommer ou épargner après impôts directs et transferts sociaux.' },
      { term: 'Épargne brute (EB)', meaning: 'Part du revenu disponible brut qui n’est pas consommée immédiatement (EB = RDB − C).' },
      { term: 'Capacité / Besoin de financement', meaning: 'Solde du compte de capital : positif = excédent prêté aux autres ; négatif = besoin d’emprunter.' }
    ],
    formulas: [
      { label: 'Excédent Brut d’Exploitation (EBE)', expression: 'EBE = VA − Rémunérations salariés − Impôts sur production + Subventions', symbols: [{ symbol: 'VA', meaning: 'Valeur ajoutée brute' }, { symbol: 'EBE', meaning: 'Revenu brut revenant aux apporteurs de capitaux' }] },
      { label: 'Épargne brute et taux d’épargne', expression: 'EB = RDB − C   |   Taux d’épargne = (EB / RDB) × 100', symbols: [{ symbol: 'RDB', meaning: 'Revenu disponible brut' }, { symbol: 'C', meaning: 'Consommation finale' }] },
      { label: 'Solde du compte de capital', expression: 'CBF / BBF = EB + Transferts nets en capital − FBCF − ΔStocks', symbols: [{ symbol: 'FBCF', meaning: 'Formation brute de capital fixe (investissements durables)' }, { symbol: 'ΔStocks', meaning: 'Variation des stocks' }] }
    ],
    workedExamples: [
      {
        title: 'Séquence des comptes des SNF sénégalaises (illustratif, en Mrd FCFA)',
        statement:
          'Pour le secteur S11 (SNF) : Production = 15 000 ; CI = 7 000 ; Salaires = 2 600 ; Impôts prod. nets = 400 ; Intérêts/impôts courants nets versés = 1 100 ; FBCF = 2 500 ; ΔStocks = 150. Calculez VA, EBE, EB et CBF/BBF (les SNF n’ont pas de consommation finale).',
        steps: [
          'Compte de production : VA = 15 000 − 7 000 = 8 000 Mrd FCFA.',
          'Compte d’exploitation : EBE = 8 000 − 2 600 − 400 = 5 000 Mrd FCFA.',
          'Revenu disponible / Épargne brute : EB = RDB = 5 000 − 1 100 = 3 900 Mrd FCFA.',
          'Compte de capital : 3 900 − (2 500 + 150) = +1 250 Mrd FCFA (capacité de financement dans cet exemple).'
        ],
        result: 'VA = 8 000 ; EBE = 5 000 ; EB = 3 900 ; Capacité de financement = +1 250 Mrd FCFA'
      },
      {
        title: 'Budget et financement des ménages (S14)',
        statement:
          'Les ménages d’une région perçoivent 1 800 Mrd de salaires et 400 Mrd de prestations sociales, paient 250 Mrd d’impôts directs et cotisations, consomment 1 600 Mrd et investissent 220 Mrd en logements. Calculez RDB, épargne brute, taux d’épargne et CBF/BBF.',
        steps: [
          'RDB = 1 800 + 400 − 250 = 1 950 Mrd FCFA.',
          'Épargne brute : EB = 1 950 − 1 600 = 350 Mrd FCFA.',
          'Taux d’épargne = (350 / 1 950) × 100 ≈ 17,9 %.',
          'Compte de capital : 350 − 220 = +130 Mrd FCFA (capacité de financement).'
        ],
        result: 'RDB = 1 950 ; EB = 350 (17,9 %) ; Capacité de financement = +130 Mrd FCFA'
      },
      {
        title: 'Lecture du besoin de financement global dans le TCEI',
        statement:
          'On connaît les soldes finaux (en Mrd FCFA) : Ménages (S14) = +900 ; SNF (S11) = −1 400 ; SF (S12) = +200 ; APU (S13) = −800 ; ISBLSM (S15) = 0. Déduisez le solde du Reste du Monde (S2).',
        steps: [
          'Somme des secteurs résidents = 900 − 1 400 + 200 − 800 + 0 = −1 100 Mrd FCFA (besoin net de la nation).',
          'Par équilibre comptable du TCEI, la somme de tous les secteurs (y compris S2) est nulle.',
          'Donc Solde (RDM S2) = +1 100 Mrd FCFA.'
        ],
        result: 'Le reste du monde finance la nation à hauteur de 1 100 Mrd FCFA'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Attribuer une consommation finale aux entreprises (SNF).',
        why: 'En comptabilité nationale, les achats des entreprises sont des consommations intermédiaires ou des investissements (FBCF), jamais de la consommation finale.',
        tip: 'Seuls les ménages, les APU et les ISBLSM ont une consommation finale.'
      },
      {
        mistake: 'Confondre EBE et bénéfice net comptable.',
        why: 'L’EBE se calcule avant intérêts financiers, impôt sur les bénéfices et amortissements.',
        tip: 'Garde la hiérarchie : VA → EBE → RDB → Épargne brute → CBF/BBF.'
      },
      {
        mistake: 'Oublier la variation des stocks dans le compte de capital.',
        why: 'Un stock qui augmente mobilise de la trésorerie au même titre qu’un investissement.',
        tip: 'Dans le compte de capital, retire toujours (FBCF + ΔStocks).'
      }
    ],
    tdExercise: {
      title: 'Taux de marge et compte des APU (S13)',
      scenario:
        'Pour l’État (APU) d’un pays de l’UEMOA (en Mrd FCFA) : impôts et cotisations reçus = 3 400 ; prestations sociales et intérêts versés = 1 200 ; consommation finale publique (écoles, santé, administration) = 1 900 ; investissements publics (FBCF : routes, hôpitaux) = 1 150.',
      data: [{ label: 'Recettes courantes nettes', value: '3 400 Mrd' }, { label: 'Dépenses publiques FBCF', value: '1 150 Mrd' }],
      questions: [
        'Calculer le Revenu Disponible Brut (RDB) de l’État.',
        'Calculer l’épargne brute de l’État.',
        'Calculer la capacité ou le besoin de financement des APU.',
        'Comment l’État peut-il financer ce solde dans la zone UEMOA ?'
      ],
      correction: [
        '1. RDB = 3 400 − 1 200 = 2 200 Mrd FCFA.',
        '2. Épargne brute = 2 200 − 1 900 = 300 Mrd FCFA.',
        '3. Solde compte de capital = 300 − 1 150 = −850 Mrd FCFA (besoin de financement).',
        '4. Il peut émettre des bons et obligations du Trésor sur le marché régional UMOA-Titres, solliciter des emprunts bancaires ou des financements extérieurs.'
      ]
    },
    example: {
      title: 'Synthèse — Séquence des soldes d’une SNF',
      context: 'Passage de la VA à la capacité de financement.',
      data: [{ label: 'VA', value: '8 000 Mrd' }, { label: 'FBCF + ΔS', value: '2 650 Mrd' }],
      calculation: ['EBE = 8 000 − 3 000 = 5 000', 'EB = 3 900 → CBF = +1 250'],
      conclusion: 'Chaque solde devient la ressource du compte suivant.'
    },
    takeaways: [
      'La comptabilité nationale regroupe les agents résidents en 5 secteurs (S11 à S15) plus S2 (Reste du monde).',
      'Une unité est résidente si elle exerce une activité durable sur le territoire (> 1 an).',
      'L’enchaînement des comptes est : Production → Exploitation → Revenu → Utilisation du revenu → Capital.',
      'Solde du compte de production = Valeur ajoutée (VA).',
      'Solde du compte d’exploitation = Excédent Brut d’Exploitation (EBE).',
      'Épargne brute (EB) = RDB − Consommation finale.',
      'Capacité/Besoin de financement = EB + Transferts nets − FBCF − ΔStocks.',
      'Dans le TCEI, la somme des soldes de tous les secteurs (S11 à S15 + S2) vaut toujours 0.'
    ],
    quizQuestions: [
      { id: 'macro2-q1', subjectId: 'macroeconomie', question: 'Quel secteur institutionnel regroupe les banques et la BCEAO ?', options: ['S11 (SNF)', 'S12 (Sociétés financières)', 'S13 (APU)', 'S14 (Ménages)'], correctIndex: 1, explanation: 'Les banques, assurances et microfinances appartiennent à S12.' },
      { id: 'macro2-q2', subjectId: 'macroeconomie', question: 'Le solde du compte de production est :', options: ['L’EBE', 'La valeur ajoutée (VA)', 'Le RDB', 'L’épargne brute'], correctIndex: 1, explanation: 'Production − Consommations intermédiaires = VA.' },
      { id: 'macro2-q3', subjectId: 'macroeconomie', question: 'Le solde du compte d’exploitation est :', options: ['Le PIB', 'L’EBE', 'La FBCF', 'Le solde commercial'], correctIndex: 1, explanation: 'VA − salaires − impôts sur production + subventions.' },
      { id: 'macro2-q4', subjectId: 'macroeconomie', question: 'Que signifie FBCF ?', options: ['Fonds Bancaire de Crédit Foncier', 'Formation Brute de Capital Fixe', 'Financement Budgétaire de Court Terme', 'Flux Brut de Consommation Finale'], correctIndex: 1, explanation: 'La FBCF mesure les investissements durables (machines, routes, logements).' },
      { id: 'macro2-q5', subjectId: 'macroeconomie', question: 'L’épargne brute des ménages vaut :', options: ['RDB + C', 'RDB − C', 'C − FBCF', 'VA − Salaires'], correctIndex: 1, explanation: 'C’est la part du revenu disponible non consommée.' },
      { id: 'macro2-q6', subjectId: 'macroeconomie', question: 'Si l’État dépense plus en FBCF que son épargne brute, il affiche :', options: ['Une capacité de financement', 'Un besoin de financement', 'Un taux de marge nul', 'Une inflation négative'], correctIndex: 1, explanation: 'Le solde du compte de capital est négatif.' },
      { id: 'macro2-q7', subjectId: 'macroeconomie', question: 'Une ONG locale appartient au secteur :', options: ['S11', 'S12', 'S13', 'S15 (ISBLSM)'], correctIndex: 3, explanation: 'Institutions Sans But Lucratif au Service des Ménages.' },
      { id: 'macro2-q8', subjectId: 'macroeconomie', question: 'Dans le TCEI, la somme des CBF/BBF de S11 à S15 + S2 est toujours égale à :', options: ['Au PIB', 'À 0', 'Aux exportations', 'Aux impôts'], correctIndex: 1, explanation: 'Tout besoin de financement d’un secteur est financé par la capacité d’un autre.' },
      { id: 'macro2-q9', subjectId: 'macroeconomie', question: 'Quel ratio mesure le taux d’épargne des ménages ?', options: ['EB / RDB × 100', 'FBCF / VA × 100', 'EBE / CA × 100', 'X / M × 100'], correctIndex: 0, explanation: 'Part du revenu disponible brut qui est épargnée.' },
      { id: 'macro2-q10', subjectId: 'macroeconomie', question: 'Les entreprises (SNF) sont classées sous le code :', options: ['S11', 'S12', 'S13', 'S14'], correctIndex: 0, explanation: 'S11 = Sociétés Non Financières.' }
    ]
  },

  // =========================================================================
  // MACROÉCONOMIE — CHAPITRE 3
  // =========================================================================
  {
    id: 'macro-ch3',
    subjectId: 'macroeconomie',
    order: 3,
    title: 'Les indicateurs économiques',
    readTimeMinutes: 15,
    introduction:
      'Dans les journaux sénégalais et les rapports de la BCEAO ou du FMI, on entend sans cesse parler de « croissance de 5 % », d’« inflation à 2,8 % », de « PIB par habitant » ou d’« IDH ». Que signifient exactement ces chiffres ? Et comment ne pas confondre une hausse de prix avec une vraie hausse de production ? Ce chapitre explique les grands indicateurs macroéconomiques avec des calculs concrets appliqués au Sénégal et à la zone UEMOA.',
    objectives: [
      'Distinguer PIB et PNB (Revenu National Brut) grâce au solde des revenus primaires extérieurs.',
      'Calculer et différencier PIB nominal (en valeur) et PIB réel (en volume) à l’aide du déflateur.',
      'Calculer le taux de croissance économique et le PIB par habitant.',
      'Calculer le taux d’inflation à partir de l’Indice Harmonisé des Prix à la Consommation (IHPC de l’UEMOA).',
      'Expliquer les limites du PIB et présenter des indicateurs complémentaires comme l’IDH.'
    ],
    sections: [
      {
        heading: 'I. PIB, PNB (RNB) et richesse par habitant',
        paragraphs: [
          'Le Produit Intérieur Brut (PIB) mesure la richesse créée À L’INTÉRIEUR des frontières d’un pays (critère territorial), quelle que soit la nationalité des producteurs. Ainsi, une usine étrangère installée à Diamniadio contribue au PIB du Sénégal.',
          'Le Produit National Brut (PNB), aujourd’hui appelé Revenu National Brut (RNB), mesure la richesse revenant aux RÉSIDENTS/NATIONAUX (critère de nationalité), qu’ils produisent au Sénégal ou à l’étranger : RNB = PIB + Revenus reçus du reste du monde − Revenus versés au reste du monde. Enfin, le PIB par habitant (PIB / Population totale) donne une première mesure du niveau de vie moyen.'
        ]
      },
      {
        heading: 'II. Croissance économique : PIB nominal vs PIB réel',
        paragraphs: [
          'Supposons que le PIB en FCFA courants (PIB nominal) augmente de 8 % entre 2024 et 2025, mais que les prix ont augmenté de 5 % sur la même période. Le pays n’a pas produit 8 % de riz, de ciment et de services en plus : une grande partie de la hausse vient simplement des prix !',
          'Pour mesurer la VRAIE croissance (en volume), on calcule le PIB réel à prix constants (d’une année de base) en divisant le PIB nominal par l’indice des prix (déflateur). Le taux de croissance économique est le taux de variation du PIB réel. Pour la zone UEMOA, la convergence économique encourage une croissance forte et soutenue permettant de créer des emplois.'
        ]
      },
      {
        heading: 'III. Inflation, chômage et limites du PIB',
        paragraphs: [
          'L’inflation est la hausse générale, durable et auto-entretenue du niveau des prix. Elle réduit le pouvoir d’achat de la monnaie : avec un billet de 10 000 FCFA, on achète moins de marchandises qu’il y a quelques années. Dans la zone UEMOA, la BCEAO suit l’Indice Harmonisé des Prix à la Consommation (IHPC) avec un critère de convergence maximal de 3 % par an.',
          'Le chômage mesure la part des actifs inoccupés recherchant activement un emploi dans la population active. Enfin, même si le PIB est indispensable, il a de vraies limites : il ne mesure pas directement le secteur informel non déclaré, le travail domestique gratuit, la qualité de l’éducation/santé, les inégalités de revenus ni la dégradation de l’environnement. C’est pourquoi on utilise aussi l’IDH (Indice de Développement Humain), qui combine espérance de vie, niveau d’éducation et revenu par habitant.'
        ]
      }
    ],
    definitions: [
      { term: 'PIB', meaning: 'Somme des valeurs ajoutées brutes créées sur le territoire économique national en une année (critère territorial).' },
      { term: 'RNB (ex-PNB)', meaning: 'Revenu National Brut : PIB + solde des revenus primaires avec l’extérieur (critère de nationalité/résidence).' },
      { term: 'PIB nominal / PIB réel', meaning: 'Nominal : évalué aux prix courants (inclut l’inflation). Réel : évalué aux prix constants d’une année de base (volume pur).' },
      { term: 'Inflation (IHPC)', meaning: 'Hausse générale et durable des prix, mesurée dans l’UEMOA par l’Indice Harmonisé des Prix à la Consommation (cible ≤ 3 %).' },
      { term: 'IDH', meaning: 'Indice de Développement Humain (entre 0 et 1) synthétisant santé (espérance de vie), éducation et niveau de vie.' }
    ],
    formulas: [
      { label: 'Passage du PIB au RNB (PNB)', expression: 'RNB = PIB + Revenus reçus du RDM − Revenus versés au RDM', symbols: [{ symbol: 'RDM', meaning: 'Reste du monde (dividendes, salaires, intérêts transfrontaliers)' }] },
      { label: 'PIB réel et déflateur du PIB', expression: 'PIB réel = (PIB nominal / Déflateur) × 100   ;   g = [(PIB_réel,t − PIB_réel,t−1) / PIB_réel,t−1] × 100', symbols: [{ symbol: 'g', meaning: 'Taux de croissance économique réel (%)' }, { symbol: 'Déflateur', meaning: 'Indice général des prix (base 100)' }] },
      { label: 'Taux d’inflation (IHPC)', expression: 'π_t = [(IHPC_t − IHPC_{t−1}) / IHPC_{t−1}] × 100', symbols: [{ symbol: 'π_t', meaning: 'Taux d’inflation en % sur la période t' }] },
      { label: 'Taux de chômage', expression: 'u = (Nombre de chômeurs / Population active) × 100', symbols: [{ symbol: 'Population active', meaning: 'Personnes occupées + chômeurs en recherche active' }] }
    ],
    workedExamples: [
      {
        title: 'Croissance réelle du Sénégal (données illustratives)',
        statement:
          'Entre 2024 et 2025, le PIB nominal du Sénégal passe de 19 000 Mrd FCFA (déflateur 100) à 20 800 Mrd FCFA (déflateur 104). Calculez le PIB réel 2025, la croissance nominale et la croissance réelle.',
        steps: [
          'Croissance nominale = [(20 800 − 19 000) / 19 000] × 100 ≈ +9,5 %.',
          'PIB réel 2025 = (20 800 / 104) × 100 = 20 000 Mrd FCFA (aux prix de 2024).',
          'Croissance réelle = [(20 000 − 19 000) / 19 000] × 100 ≈ +5,3 %.',
          'Vérification approximative : 9,5 % − 4 % d’inflation ≈ 5,5 %.'
        ],
        result: 'Croissance nominale +9,5 %, mais croissance réelle = +5,3 %'
      },
      {
        title: 'Calcul du taux d’inflation IHPC et comparaison à la norme UEMOA',
        statement:
          'Dans la zone UEMOA, l’IHPC passe d’une moyenne annuelle de 120,0 en 2024 à 124,2 en 2025. Calculez le taux d’inflation et vérifiez si la norme de convergence UEMOA (≤ 3 %) est respectée.',
        steps: [
          'Inflation = [(124,2 − 120,0) / 120,0] × 100 = (4,2 / 120,0) × 100 = 3,5 %.',
          'Comparaison à la cible UEMOA (3,0 %) : 3,5 % > 3,0 %.',
          'Conclusion : l’inflation dépasse de 0,5 point le critère de convergence.'
        ],
        result: 'Inflation = 3,5 % (légèrement au-dessus de la norme UEMOA de 3 %)'
      },
      {
        title: 'Passage du PIB au RNB et calcul du PIB par habitant',
        statement:
          'Un pays affiche un PIB de 18 500 Mrd FCFA pour 18,5 millions d’habitants. Les résidents reçoivent 450 Mrd de revenus de l’étranger et les entreprises étrangères rapatrient 1 050 Mrd. Calculez le RNB et le PIB par habitant.',
        steps: [
          'RNB = 18 500 + 450 − 1 050 = 17 900 Mrd FCFA (RNB < PIB car les sorties nettes de revenus sont négatives).',
          'PIB par habitant = 18 500 000 000 000 / 18 500 000 = 1 000 000 FCFA par habitant et par an.'
        ],
        result: 'RNB = 17 900 Mrd FCFA ; PIB/habitant = 1 000 000 FCFA/an'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Calculer la croissance économique à partir du PIB nominal.',
        why: 'Une forte inflation ferait croire à un enrichissement alors que la production réelle stagne.',
        tip: 'Déflate toujours le PIB avant de calculer un taux de croissance.'
      },
      {
        mistake: 'Diviser les chômeurs par la population totale pour trouver le taux de chômage.',
        why: 'Les enfants, étudiants inactifs et retraités ne font pas partie de la population active.',
        tip: 'Dénominateur = Population ACTIVE (actifs occupés + chômeurs).'
      },
      {
        mistake: 'Croire que PIB élevé signifie automatiquement absence de pauvreté.',
        why: 'Le PIB est une moyenne qui ignore la répartition des revenus et le bien-être social.',
        tip: 'Complète toujours l’analyse avec l’IDH et le taux de pauvreté.'
      }
    ],
    tdExercise: {
      title: 'Diagnostic macroéconomique d’un pays de l’UEMOA (2023–2025)',
      scenario:
        'Soit les données (illustratives) suivantes en milliards FCFA : 2023 (PIB nominal 15 000, déflateur 100, population 17 M) ; 2024 (PIB nominal 16 128, déflateur 102, population 17,5 M) ; 2025 (PIB nominal 17 325, déflateur 105, population 18 M).',
      data: [{ label: 'Critère UEMOA inflation', value: '≤ 3 % / an' }],
      questions: [
        'Calculer le PIB réel en 2023, 2024 et 2025 (base 2023 = 100).',
        'Calculer le taux de croissance réel en 2024 puis en 2025.',
        'Calculer le taux d’inflation annuel en 2024 et 2025. La norme UEMOA est-elle respectée ?',
        'Calculer le PIB réel par habitant en 2023 et en 2025 et commenter son évolution.'
      ],
      correction: [
        '1. PIB réel : 2023 = 15 000 Mrd ; 2024 = (16 128/102)×100 ≈ 15 811,8 Mrd ; 2025 = (17 325/105)×100 = 16 500 Mrd.',
        '2. Croissance réelle : 2024 = (15 811,8 − 15 000)/15 000 ≈ +5,4 % ; 2025 = (16 500 − 15 811,8)/15 811,8 ≈ +4,4 %.',
        '3. Inflation : 2024 = (102 − 100)/100 = +2,0 % (respectée ≤ 3 %) ; 2025 = (105 − 102)/102 ≈ +2,9 % (respectée ≤ 3 %).',
        '4. PIB réel/hab : 2023 = 15 000 / 17 ≈ 882 353 FCFA ; 2025 = 16 500 / 18 ≈ 916 667 FCFA (+3,9 %). La richesse réelle par habitant progresse malgré la croissance démographique.'
      ]
    },
    example: {
      title: 'Synthèse — Croissance réelle vs nominale',
      context: 'Passage d’un PIB nominal de 19 000 à 20 800 Mrd avec 4 % de hausse des prix.',
      data: [{ label: 'Déflateur 2025', value: '104' }],
      calculation: ['PIB réel 2025 = 20 800 / 1,04 = 20 000 Mrd', 'g réel = +5,3 %'],
      conclusion: 'L’inflation gonfle artificiellement le PIB nominal.'
    },
    takeaways: [
      'Le PIB repose sur le critère territorial ; le RNB (ex-PNB) repose sur la résidence/nationalité.',
      'PIB réel = (PIB nominal / Déflateur) × 100 : il élimine l’effet des prix.',
      'La croissance économique mesure la hausse en % du PIB réel.',
      'L’inflation se mesure dans l’UEMOA par l’IHPC (critère de convergence ≤ 3 %).',
      'Une inflation positive réduit le pouvoir d’achat de la monnaie.',
      'Taux de chômage = (Chômeurs / Population active) × 100.',
      'Le PIB ignore le travail domestique, l’environnement, les inégalités et le secteur informel non capté.',
      'L’IDH complète le PIB en intégrant santé, éducation et niveau de vie.'
    ],
    quizQuestions: [
      { id: 'macro3-q1', subjectId: 'macroeconomie', question: 'La différence entre PIB et RNB (ex-PNB) est :', options: ['La TVA', 'Le solde des revenus primaires avec le reste du monde', 'Les stocks', 'L’inflation'], correctIndex: 1, explanation: 'RNB = PIB + revenus reçus − revenus versés à l’étranger.' },
      { id: 'macro3-q2', subjectId: 'macroeconomie', question: 'Pour calculer la vraie croissance économique, on utilise :', options: ['Le PIB nominal', 'Le PIB réel (à prix constants)', 'L’IHPC', 'Le salaire brut'], correctIndex: 1, explanation: 'Le PIB réel neutralise la hausse des prix.' },
      { id: 'macro3-q3', subjectId: 'macroeconomie', question: 'Quel indice mesure officiellement l’inflation dans la zone UEMOA ?', options: ['Le CAC 40', 'L’IHPC', 'Le SMIG', 'Le TMST'], correctIndex: 1, explanation: 'Indice Harmonisé des Prix à la Consommation.' },
      { id: 'macro3-q4', subjectId: 'macroeconomie', question: 'Quel est le seuil maximal de convergence pour l’inflation dans l’UEMOA ?', options: ['1 %', '3 %', '10 %', '15 %'], correctIndex: 1, explanation: 'Critère communautaire ≤ 3 % par an.' },
      { id: 'macro3-q5', subjectId: 'macroeconomie', question: 'Si l’IHPC passe de 100 à 104, le taux d’inflation est :', options: ['0,4 %', '4 %', '104 %', '−4 %'], correctIndex: 1, explanation: '(104 − 100) / 100 = 4 %.' },
      { id: 'macro3-q6', subjectId: 'macroeconomie', question: 'Le dénominateur du taux de chômage est :', options: ['La population totale', 'La population active', 'Les retraités', 'Les étudiants'], correctIndex: 1, explanation: 'Actifs occupés + chômeurs.' },
      { id: 'macro3-q7', subjectId: 'macroeconomie', question: 'Quel indicateur complète le PIB en intégrant santé et éducation ?', options: ['L’EBE', 'L’IDH', 'La TVA', 'Le RDM'], correctIndex: 1, explanation: 'Indice de Développement Humain.' },
      { id: 'macro3-q8', subjectId: 'macroeconomie', question: 'Si PIB nominal = 10 500 et déflateur = 105, le PIB réel vaut :', options: ['10 000', '11 025', '10 395', '100'], correctIndex: 0, explanation: '(10 500 / 105) × 100 = 10 000.' },
      { id: 'macro3-q9', subjectId: 'macroeconomie', question: 'Une hausse générale et durable des prix s’appelle :', options: ['La déflation', 'L’inflation', 'La croissance réelle', 'La récession'], correctIndex: 1, explanation: 'Elle diminue le pouvoir d’achat.' },
      { id: 'macro3-q10', subjectId: 'macroeconomie', question: 'Laquelle est une limite majeure du PIB ?', options: ['Il est trop difficile à calculer en FCFA', 'Il ne mesure pas directement les inégalités ni l’impact écologique', 'Il exclut l’industrie', 'Il exclut l’agriculture'], correctIndex: 1, explanation: 'Un PIB élevé peut cacher de fortes inégalités et de la pollution.' }
    ]
  }
];
