import { CourseChapter } from '../../types';

export const MACRO_CHAPTERS_B: CourseChapter[] = [
  // =========================================================================
  // MACROÉCONOMIE — CHAPITRE 4
  // =========================================================================
  {
    id: 'macro-ch4',
    subjectId: 'macroeconomie',
    order: 4,
    title: 'Monnaie, système bancaire et financement de l’économie',
    readTimeMinutes: 15,
    introduction:
      'Qu’est-ce qui donne sa valeur à un billet de 10 000 FCFA ou à un solde Wave ? Comment les banques commerciales au Sénégal créent-elles de la monnaie simplement en accordant un crédit à une PME ? Et quel est le rôle exact de la BCEAO dans la zone UEMOA ? Ce chapitre explique les fonctions et formes de la monnaie, le processus de création monétaire, les agrégats (M1, M2) et les deux grands circuits de financement de l’économie.',
    objectives: [
      'Citer les 3 fonctions et les formes actuelles de la monnaie (pièces, billets, monnaie scripturale, mobile money).',
      'Expliquer le rôle de la BCEAO et la politique monétaire dans la zone UEMOA (taux directeur, réserves obligatoires).',
      'Comprendre le mécanisme de création monétaire (« les crédits font les dépôts ») et le multiplicateur de crédit.',
      'Distinguer les agrégats monétaires M1 et M2.',
      'Différencier financement interne (autofinancement), financement indirect (banques) et financement direct (marchés financiers / BRVM).'
    ],
    sections: [
      {
        heading: 'I. Fonctions, formes de la monnaie et agrégats',
        paragraphs: [
          'La monnaie remplit trois fonctions essentielles : (1) intermédiaire des échanges (elle remplace le troc en facilitant chaque transaction) ; (2) unité de compte (elle permet de mesurer et comparer la valeur de tous les biens en FCFA) ; (3) réserve de valeur (elle permet de reporter un pouvoir d’achat dans le futur, sous réserve d’une inflation maîtrisée).',
          'Dans l’UEMOA, la monnaie prend trois formes principales : la monnaie divisionnaire (pièces), la monnaie fiduciaire (billets émis exclusivement par la BCEAO, fondés sur la confiance) et la monnaie scripturale (écritures comptables dans les comptes bancaires et portefeuilles de monnaie électronique : virements, chèques, cartes, Wave, Orange Money). La monnaie scripturale représente aujourd’hui la plus grande part de la masse monétaire.',
          'Les banques centrales classent la monnaie par liquidité décroissante : M1 = circulation fiduciaire (billets et pièces) + dépôts à vue (comptes courants utilisables immédiatement) ; M2 = M1 + quasi-monnaie (dépôts à terme, livrets d’épargne facilement convertibles).'
        ]
      },
      {
        heading: 'II. Création monétaire et rôle de la BCEAO',
        paragraphs: [
          'Une idée reçue très fréquente consiste à croire que les banques prêtent uniquement les billets déposés par leurs épargnants. En réalité, lorsqu’une banque commerciale accorde un crédit de 10 000 000 FCFA à une PME, elle inscrit simplement cette somme au crédit du compte courant de la PME : elle CRÉE de la monnaie scripturale ex nihilo. C’est l’adage « les crédits font les dépôts ». Inversement, quand la PME rembourse le capital du prêt, cette monnaie est détruite.',
          'Cette création n’est toutefois pas illimitée : la banque doit conserver une fraction r des dépôts en réserve obligatoire auprès de la banque centrale (BCEAO) et pouvoir honorer les retraits en billets ou les virements vers d’autres banques. Si le taux de réserves obligatoires est r, le multiplicateur de crédit théorique vaut k = 1 / r.',
          'La BCEAO (Banque Centrale des États de l’Afrique de l’Ouest), institut d’émission commun des 8 pays de l’UEMOA, veille avant tout à la stabilité des prix (inflation maîtrisée) et à la solidité du système bancaire. Elle dispose de trois leviers majeurs : le taux directeur (prix du refinancement des banques), le taux des réserves obligatoires (r) et les opérations d’open market (achats/ventes de titres).'
        ]
      },
      {
        heading: 'III. Les modes de financement de l’économie',
        paragraphs: [
          'Les agents à besoin de financement (entreprises, État) couvrent leurs investissements par trois voies complémentaires :\n• Autofinancement (financement interne) : utiliser ses propres bénéfices non distribués et amortissements.\n• Financement indirect (économie d’endettement / intermédié) : passer par les banques commerciales et institutions de microfinance qui collectent l’épargne et accordent des crédits.\n• Financement direct (économie de marché financier) : lever des fonds directement auprès des épargnants en émettant des actions (titres de propriété) ou des obligations (titres de créance), par exemple sur la BRVM (Bourse Régionale des Valeurs Mobilières à Abidjan) ou sur le marché régional des titres publics UMOA-Titres.'
        ]
      }
    ],
    definitions: [
      { term: 'Monnaie scripturale', meaning: 'Monnaie inscrite en écritures sur les comptes bancaires ou électroniques, circulant par chèque, virement, carte ou mobile money.' },
      { term: 'Agrégat M1 / M2', meaning: 'M1 = billets/pièces + dépôts à vue. M2 = M1 + dépôts d’épargne / à terme.' },
      { term: 'Taux directeur', meaning: 'Taux d’intérêt fixé par la banque centrale (BCEAO) auquel les banques commerciales se refinancent.' },
      { term: 'Multiplicateur de crédit', meaning: 'Rapport k = 1/r (ou ajusté avec les fuites en billets) indiquant combien de monnaie totale un dépôt initial peut générer.' },
      { term: 'Financement direct / indirect', meaning: 'Direct : via les marchés financiers (BRVM, obligations). Indirect : via un intermédiaire bancaire (crédit).' }
    ],
    formulas: [
      { label: 'Agrégats monétaires', expression: 'M1 = Pièces & billets + Dépôts à vue   |   M2 = M1 + Quasi-monnaie (dépôts à terme/épargne)', symbols: [{ symbol: 'M1', meaning: 'Monnaie immédiatement liquide' }, { symbol: 'M2', meaning: 'Masse monétaire au sens large' }] },
      { label: 'Multiplicateur de crédit (sans fuite en billets)', expression: 'k = 1 / r   ⇒   ΔM = k · ΔH', symbols: [{ symbol: 'r', meaning: 'Taux de réserves obligatoires (en décimal, ex. 0,05 pour 5 %)' }, { symbol: 'ΔH', meaning: 'Injection initiale de monnaie centrale' }] },
      { label: 'Équation quantitative de la monnaie (Fisher)', expression: 'M · V = P · Y', symbols: [{ symbol: 'M', meaning: 'Masse monétaire' }, { symbol: 'V', meaning: 'Vitesse de circulation de la monnaie' }, { symbol: 'P', meaning: 'Niveau général des prix' }, { symbol: 'Y', meaning: 'Volume de production réelle' }] }
    ],
    workedExamples: [
      {
        title: 'Multiplicateur de crédit avec réserves obligatoires de 5 %',
        statement:
          'Une banque reçoit un nouveau dépôt de 100 000 000 FCFA. La BCEAO impose un taux de réserves obligatoires r = 5 % (aucune fuite en billets). Quelle création totale de dépôts ce dépôt peut-il générer ?',
        steps: [
          'Multiplicateur simple : k = 1 / r = 1 / 0,05 = 20.',
          'Création totale de monnaie (dépôts cumulés) : 100 000 000 × 20 = 2 000 000 000 FCFA.',
          'Monnaie scripturale nouvellement créée (crédits accordés) = 2 000 000 000 − 100 000 000 = 1 900 000 000 FCFA.'
        ],
        result: '2 milliards FCFA de dépôts totaux (dont 1,9 milliard de crédits créés)'
      },
      {
        title: 'Calcul des agrégats M1 et M2 d’une économie UEMOA',
        statement:
          'En milliards de FCFA : billets et pièces en circulation = 1 400 ; dépôts à vue = 2 900 ; comptes sur livret = 1 100 ; dépôts à terme = 950. Calculez M1 et M2.',
        steps: [
          'M1 = 1 400 + 2 900 = 4 300 Mrd FCFA.',
          'Quasi-monnaie = 1 100 + 950 = 2 050 Mrd FCFA.',
          'M2 = M1 + Quasi-monnaie = 4 300 + 2 050 = 6 350 Mrd FCFA.'
        ],
        result: 'M1 = 4 300 Mrd FCFA ; M2 = 6 350 Mrd FCFA'
      },
      {
        title: 'Équation de Fisher et impact sur l’inflation',
        statement:
          'Selon M·V = P·Y, si la masse monétaire M augmente de 8 %, la vitesse V reste constante et la production réelle Y progresse de 5 %, quelle est l’inflation approximative ?',
        steps: [
          'En variations relatives : ΔM/M + ΔV/V ≈ ΔP/P + ΔY/Y.',
          '8 % + 0 % ≈ π + 5 %.',
          'Donc π ≈ 8 % − 5 % = 3 %.'
        ],
        result: 'Inflation approximative de 3 % par an'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Croire que les billets représentent l’essentiel de la monnaie.',
        why: 'Plus de 65 à 85 % de la masse monétaire moderne circule sous forme scripturale (virements, comptes bancaires, mobile money).',
        tip: 'N’oublie jamais les dépôts à vue dans M1.'
      },
      {
        mistake: 'Oublier qu’un remboursement de crédit détruit de la monnaie.',
        why: 'Tout comme l’octroi d’un prêt crée un dépôt, le remboursement du capital réduit la masse monétaire.',
        tip: 'Octroi = création ; Remboursement du capital = destruction.'
      },
      {
        mistake: 'Confondre financement direct et financement indirect.',
        why: 'Un prêt bancaire passe par un intermédiaire (banque) : il est INDIRECT. Une obligation ou action achetée sur la BRVM est DIRECT.',
        tip: 'Banque entre épargnant et PME = Indirect. Marché financier = Direct.'
      }
    ],
    tdExercise: {
      title: 'Effet d’un relèvement du taux directeur de la BCEAO',
      scenario:
        'Face à une poussée d’inflation à 4,2 % dans l’UEMOA, la banque centrale relève son taux directeur de 0,5 point et porte le taux de réserves obligatoires r de 3 % à 5 %.',
      data: [{ label: 'Inflation initiale', value: '4,2 %' }, { label: 'Réserves obligatoires', value: '3 % → 5 %' }],
      questions: [
        'Calculer l’évolution du multiplicateur de crédit théorique k.',
        'Expliquer comment la hausse du taux directeur freine la demande de crédit et l’investissement.',
        'Quel est l’objectif final recherché sur l’inflation ?',
        'Quelle différence entre cette mesure et le financement d’une entreprise par émission d’actions sur la BRVM ?'
      ],
      correction: [
        '1. Avant : k = 1/0,03 ≈ 33,3. Après : k = 1/0,05 = 20. Le potentiel de création monétaire baisse fortement.',
        '2. Les banques se refinancent plus cher auprès de la BCEAO ; elles augmentent leurs taux d’intérêt clients, ce qui rend les crédits moins attractifs et ralentit les dépenses.',
        '3. Ralentir la demande globale afin de ramener l’inflation sous la cible communautaire de 3 %.',
        '4. Le crédit bancaire est un financement indirect (dette à rembourser). L’émission d’actions sur la BRVM est un financement direct en fonds propres (pas de remboursement de capital, partage du résultat via dividendes).'
      ]
    },
    example: {
      title: 'Synthèse — Multiplicateur de crédit',
      context: 'Dépôt initial de 100 M FCFA avec réserves obligatoires de 5 %.',
      data: [{ label: 'Taux r', value: '5 %' }],
      calculation: ['k = 1 / 0,05 = 20', 'Dépôts totaux = 2 Mrd FCFA'],
      conclusion: 'Le système bancaire multiplie les dépôts grâce à la création monétaire.'
    },
    takeaways: [
      'La monnaie est intermédiaire des échanges, unité de compte et réserve de valeur.',
      'La monnaie scripturale (comptes bancaires, mobile money) domine largement les billets.',
      'M1 = fiduciaire + dépôts à vue ; M2 = M1 + quasi-monnaie.',
      'Les banques commerciales créent de la monnaie par le crédit (« les crédits font les dépôts »).',
      'Le remboursement du capital d’un crédit détruit de la monnaie.',
      'La BCEAO gère la politique monétaire de l’UEMOA (objectif principal : stabilité des prix).',
      'Multiplicateur simple : k = 1 / r.',
      'Financement indirect = banques ; financement direct = marchés financiers (BRVM, UMOA-Titres).'
    ],
    quizQuestions: [
      { id: 'macro4-q1', subjectId: 'macroeconomie', question: 'Laquelle n’est PAS une fonction classique de la monnaie ?', options: ['Intermédiaire des échanges', 'Unité de compte', 'Réserve de valeur', 'Source d’énergie physique'], correctIndex: 3, explanation: 'Les 3 fonctions sont échange, mesure et réserve de valeur.' },
      { id: 'macro4-q2', subjectId: 'macroeconomie', question: 'Quelle institution émet le franc CFA dans la zone UEMOA ?', options: ['La BEAC', 'La BCEAO', 'La BRVM', 'Le Trésor français'], correctIndex: 1, explanation: 'Banque Centrale des États de l’Afrique de l’Ouest.' },
      { id: 'macro4-q3', subjectId: 'macroeconomie', question: 'Si le taux de réserves obligatoires est r = 10 %, le multiplicateur simple vaut :', options: ['1', '5', '10', '100'], correctIndex: 2, explanation: 'k = 1 / 0,10 = 10.' },
      { id: 'macro4-q4', subjectId: 'macroeconomie', question: 'L’agrégat M1 comprend :', options: ['Uniquement les billets', 'Pièces, billets et dépôts à vue', 'Uniquement les actions', 'Les dettes publiques'], correctIndex: 1, explanation: 'Il regroupe la monnaie immédiatement liquide.' },
      { id: 'macro4-q5', subjectId: 'macroeconomie', question: 'Le remboursement du capital d’un prêt bancaire entraîne :', options: ['Une création de monnaie', 'Une destruction de monnaie', 'Une hausse immédiate des salaires', 'Une hausse du PIB'], correctIndex: 1, explanation: 'Inverse symétrique de la création monétaire.' },
      { id: 'macro4-q6', subjectId: 'macroeconomie', question: 'Émettre des obligations sur la BRVM est un financement :', options: ['Interne', 'Direct (de marché)', 'Indirect (bancaire)', 'Non marchand'], correctIndex: 1, explanation: 'Les épargnants financent directement l’émetteur sans crédit bancaire.' },
      { id: 'macro4-q7', subjectId: 'macroeconomie', question: 'L’équation de Fisher s’écrit :', options: ['M·V = P·Y', 'M + Y = P + V', 'M = P / Y', 'k = 1/M'], correctIndex: 0, explanation: 'Relie masse monétaire, vitesse, prix et volume.' },
      { id: 'macro4-q8', subjectId: 'macroeconomie', question: 'Pour freiner une inflation trop forte, la BCEAO peut :', options: ['Baisser son taux directeur', 'Relever son taux directeur', 'Supprimer les réserves obligatoires', 'Doubler la masse monétaire'], correctIndex: 1, explanation: 'Un taux directeur plus élevé renchérit le crédit et ralentit la demande.' },
      { id: 'macro4-q9', subjectId: 'macroeconomie', question: 'Un solde sur un compte Wave ou Orange Money relève de :', options: ['La monnaie divisionnaire', 'La monnaie scripturale / électronique', 'Un bien libre', 'Une obligation'], correctIndex: 1, explanation: 'Ce sont des écritures numériques adossées à de la monnaie.' },
      { id: 'macro4-q10', subjectId: 'macroeconomie', question: 'Utiliser ses propres bénéfices non distribués pour investir s’appelle :', options: ['L’autofinancement', 'Le crédit-bail', 'L’escompte', 'La spéculation'], correctIndex: 0, explanation: 'Financement interne par les ressources propres.' }
    ]
  },

  // =========================================================================
  // MACROÉCONOMIE — CHAPITRE 5
  // =========================================================================
  {
    id: 'macro-ch5',
    subjectId: 'macroeconomie',
    order: 5,
    title: 'Théories et pratiques du commerce international',
    readTimeMinutes: 15,
    introduction:
      'Pourquoi le Sénégal exporte-t-il des produits de la pêche, des arachides, des phosphates et de l’or tout en important du pétrole, du riz et des équipements industriels ? Quels sont les avantages et les risques du libre-échange face au protectionnisme ? Ce chapitre présente les grandes théories du commerce international (avantages absolus, avantages comparatifs, dotations factorielles), la balance des paiements et l’intégration régionale dans l’UEMOA et la CEDEAO.',
    objectives: [
      'Distinguer avantage absolu (Adam Smith) et avantage comparatif (David Ricardo).',
      'Comprendre la spécialisation selon les dotations factorielles (modèle HOS).',
      'Comparer libre-échange et protectionnisme (droits de douane, quotas, subventions).',
      'Calculer le solde commercial et le taux de couverture.',
      'Lire les grandes rubriques de la balance des paiements et le rôle de la ZLECAf/UEMOA.'
    ],
    sections: [
      {
        heading: 'I. Les fondements théoriques de l’échange international',
        paragraphs: [
          'Selon Adam Smith (théorie des avantages absolus, 1776), chaque pays doit se spécialiser dans les biens qu’il produit à un coût inférieur à celui des autres pays, puis échanger le surplus. Mais que se passe-t-il si un pays est moins efficace que son partenaire dans TOUS les domaines ? David Ricardo répond en 1817 par la théorie des avantages comparatifs : même sans avantage absolu, un pays a intérêt à se spécialiser dans le bien où son désavantage relatif est le plus faible (c’est-à-dire où son coût d’opportunité interne est le plus bas). L’échange reste alors gagnant-gagnant !',
          'Le modèle HOS (Heckscher-Ohlin-Samuelson) explique l’origine de cet avantage par la dotation en facteurs : un pays abondant en main-d’œuvre tend à exporter des produits intensifs en travail (agriculture, textile), tandis qu’un pays abondant en capital exporte des biens de haute technologie ou industriels lourds.'
        ]
      },
      {
        heading: 'II. Libre-échange vs Protectionnisme',
        paragraphs: [
          'Le libre-échange supprime les obstacles au commerce (droits de douane, quotas). Ses partisans soulignent la baisse des prix pour les consommateurs, la spécialisation efficace, le transfert de technologie et les économies d’échelle. Ses critiques rappellent le risque de fragiliser les industries locales naissantes (concurrence des importations subventionnées), la dépendance alimentaire ou énergétique et le chômage dans les secteurs exposés.',
          'Le protectionnisme protège la production nationale à l’aide de barrières tarifaires (droits de douane augmentant le prix des produits importés) et non tarifaires (quotas limitant les quantités, normes sanitaires, subventions à l’exportation). La théorie du « protectionnisme éducateur » (Friedrich List) justifie une protection temporaire le temps que les industries locales deviennent compétitives.'
        ]
      },
      {
        heading: 'III. Balance des paiements et intégration régionale',
        paragraphs: [
          'La balance des paiements retrace tous les flux économiques et financiers entre un pays et le reste du monde sur une année. Elle comprend : (1) le compte des transactions courantes (biens/balance commerciale, services, revenus primaires, transferts courants dont les envois de fonds très importants de la diaspora sénégalaise !) ; (2) le compte de capital ; (3) le compte financier (investissements directs étrangers, prêts, variation des réserves de change).',
          'L’UEMOA (union monétaire et douanière à tarif extérieur commun), la CEDEAO et la ZLECAf (Zone de Libre-Échange Continentale Africaine) visent à stimuler le commerce intra-africain en levant les barrières internes.'
        ]
      }
    ],
    definitions: [
      { term: 'Avantage absolu', meaning: 'Capacité d’un pays à produire un bien en utilisant moins de ressources qu’un autre pays (Adam Smith).' },
      { term: 'Avantage comparatif', meaning: 'Capacité à produire un bien à un coût d’opportunité plus faible qu’un autre pays (David Ricardo).' },
      { term: 'Taux de couverture', meaning: 'Rapport (Exportations / Importations) × 100 mesurant la part des importations payées par les exportations.' },
      { term: 'Protectionnisme éducateur', meaning: 'Protection temporaire des industries jeunes afin qu’elles acquièrent une taille critique et deviennent compétitives.' },
      { term: 'Balance commerciale', meaning: 'Différence entre exportations et importations de marchandises (X − M).' }
    ],
    formulas: [
      { label: 'Solde commercial et taux de couverture', expression: 'Solde = X − M   |   Taux de couverture = (X / M) × 100', symbols: [{ symbol: 'X', meaning: 'Exportations (en FCFA)' }, { symbol: 'M', meaning: 'Importations (en FCFA)' }] },
      { label: 'Termes de l’échange', expression: 'TE = (Indice des prix des exportations / Indice des prix des importations) × 100', symbols: [{ symbol: 'TE > 100', meaning: 'Amélioration : une tonne exportée achète plus d’importations' }] },
      { label: 'Degré d’ouverture d’une économie', expression: 'Degré d’ouverture = [((X + M) / 2) / PIB] × 100', symbols: [{ symbol: 'PIB', meaning: 'Produit Intérieur Brut' }] }
    ],
    workedExamples: [
      {
        title: 'Avantage comparatif entre le Sénégal et un partenaire commercial',
        statement:
          'Heures de travail nécessaires pour 1 tonne : au Sénégal (Arachide : 4 h, Machines : 12 h) ; Pays B (Arachide : 2 h, Machines : 3 h). Qui a l’avantage absolu ? Qui a l’avantage comparatif ?',
        steps: [
          'Avantage absolu : le Pays B met moins d’heures partout (2 h < 4 h et 3 h < 12 h). Il possède donc l’avantage absolu dans les DEUX biens.',
          'Coût d’opportunité de 1 t d’arachide : au Sénégal = 4/12 = 0,33 machine ; Pays B = 2/3 = 0,67 machine.',
          'Coût d’opportunité de 1 machine : au Sénégal = 12/4 = 3 t d’arachide ; Pays B = 3/2 = 1,5 t d’arachide.',
          'Comparaison : le Sénégal a un avantage comparatif dans l’arachide (0,33 < 0,67) ; le Pays B dans les machines (1,5 < 3).'
        ],
        result: 'Sénégal → Arachide ; Pays B → Machines (échange mutuellement avantageux)'
      },
      {
        title: 'Solde commercial et taux de couverture (illustratif Sénégal)',
        statement:
          'Sur une année, les exportations valent X = 4 200 Mrd FCFA et les importations M = 6 000 Mrd FCFA. Calculez le solde commercial et le taux de couverture.',
        steps: [
          'Solde commercial = 4 200 − 6 000 = −1 800 Mrd FCFA (déficit).',
          'Taux de couverture = (4 200 / 6 000) × 100 = 70 %.',
          'Interprétation : les exportations couvrent seulement 70 % de la facture d’importations.'
        ],
        result: 'Déficit de 1 800 Mrd FCFA ; taux de couverture = 70 %'
      },
      {
        title: 'Évolution des termes de l’échange',
        statement:
          'L’indice des prix exportés passe de 100 à 110 (hausse des cours de l’or et des arachides) tandis que l’indice des prix importés passe de 100 à 125 (choc pétrolier). Calculez les termes de l’échange.',
        steps: [
          'TE = (110 / 125) × 100 = 88.',
          'Comme 88 < 100, il y a détérioration des termes de l’échange de −12 %.',
          'Conséquence : le pays doit exporter davantage de volume pour acheter la même quantité de pétrole.'
        ],
        result: 'TE = 88 (détérioration de 12 %)'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Confondre avantage absolu et avantage comparatif.',
        why: 'Un pays moins productif partout conserve un avantage comparatif dans le bien où son écart est le plus faible.',
        tip: 'Pour Ricardo, compare toujours les COÛTS D’OPPORTUNITÉ internes, pas les heures brutes.'
      },
      {
        mistake: 'Oublier le rôle des transferts de la diaspora dans la balance courante.',
        why: 'Au Sénégal, les envois de fonds des migrants réduisent fortement le déficit global des transactions courantes.',
        tip: 'Distingue balance commerciale (biens seuls) et balance des transactions courantes (biens + services + revenus + transferts).'
      },
      {
        mistake: 'Inverser X et M dans le taux de couverture.',
        why: 'M/X mesure l’inverse de la couverture.',
        tip: 'Retiens : combien les exportations (X) couvrent-elles les importations (M) ? Donc X / M × 100.'
      }
    ],
    tdExercise: {
      title: 'Ouverture commerciale d’un pays UEMOA',
      scenario:
        'Un pays réalise un PIB de 16 000 Mrd FCFA, exporte pour 3 600 Mrd FCFA de biens et importe pour 4 800 Mrd FCFA de biens. Par ailleurs, les transferts nets de la diaspora atteignent +1 100 Mrd FCFA et le solde services + revenus nets est de −700 Mrd FCFA.',
      data: [{ label: 'PIB', value: '16 000 Mrd' }, { label: 'X / M', value: '3 600 / 4 800 Mrd' }],
      questions: [
        'Calculer le solde commercial et le taux de couverture.',
        'Calculer le degré d’ouverture de l’économie.',
        'Calculer le solde des transactions courantes.',
        'Commenter l’importance macroéconomique des transferts de la diaspora.'
      ],
      correction: [
        '1. Solde commercial = 3 600 − 4 800 = −1 200 Mrd FCFA. Taux de couverture = (3 600 / 4 800) × 100 = 75 %.',
        '2. Degré d’ouverture = [((3 600 + 4 800)/2) / 16 000] × 100 = (4 200 / 16 000) × 100 = 26,25 %.',
        '3. Transactions courantes = −1 200 − 700 + 1 100 = −800 Mrd FCFA.',
        '4. Sans les 1 100 Mrd de la diaspora, le déficit courant atteindrait −1 900 Mrd FCFA. Ils stabilisent donc fortement la balance des paiements et soutiennent la consommation des ménages.'
      ]
    },
    example: {
      title: 'Synthèse — Taux de couverture commercial',
      context: 'Commerce extérieur annuel illustratif.',
      data: [{ label: 'Exportations X', value: '4 200 Mrd' }, { label: 'Importations M', value: '6 000 Mrd' }],
      calculation: ['Solde = −1 800 Mrd', 'TC = 4 200 / 6 000 × 100 = 70 %'],
      conclusion: 'Un taux de couverture inférieur à 100 % révèle un déficit commercial.'
    },
    takeaways: [
      'Avantage absolu (Smith) = produire à coût absolu moindre.',
      'Avantage comparatif (Ricardo) = produire au coût d’opportunité relatif le plus faible.',
      'Modèle HOS : les pays exportent les biens intensifs en facteur abondant chez eux.',
      'Le protectionnisme utilise des barrières tarifaires (douanes) et non tarifaires (quotas, normes).',
      'Taux de couverture = (X / M) × 100 ; équilibre = 100 %.',
      'Termes de l’échange = (Px / Pm) × 100.',
      'La balance des paiements réunit transactions courantes, compte de capital et compte financier.',
      'UEMOA, CEDEAO et ZLECAf favorisent l’intégration commerciale régionale en Afrique.'
    ],
    quizQuestions: [
      { id: 'macro5-q1', subjectId: 'macroeconomie', question: 'Qui est l’auteur de la théorie des avantages comparatifs ?', options: ['Adam Smith', 'David Ricardo', 'John Maynard Keynes', 'Karl Marx'], correctIndex: 1, explanation: 'Ricardo (1817) montre que l’échange profite même sans avantage absolu.' },
      { id: 'macro5-q2', subjectId: 'macroeconomie', question: 'Un droit de douane est une barrière :', options: ['Non tarifaire', 'Tarifaire', 'Monétaire', 'Éducative uniquement'], correctIndex: 1, explanation: 'C’est une taxe sur les importations.' },
      { id: 'macro5-q3', subjectId: 'macroeconomie', question: 'Si X = 3 000 et M = 4 000, le taux de couverture vaut :', options: ['133 %', '75 %', '25 %', '100 %'], correctIndex: 1, explanation: '(3 000 / 4 000) × 100 = 75 %.' },
      { id: 'macro5-q4', subjectId: 'macroeconomie', question: 'Un taux de couverture supérieur à 100 % signifie :', options: ['Un déficit commercial', 'Un excédent commercial', 'Une inflation nulle', 'Une récession'], correctIndex: 1, explanation: 'X > M.' },
      { id: 'macro5-q5', subjectId: 'macroeconomie', question: 'Les envois de fonds de la diaspora figurent dans :', options: ['Le compte financier', 'Les transferts courants (transactions courantes)', 'La balance commerciale des biens', 'Le compte de capital'], correctIndex: 1, explanation: 'Ce sont des transferts sans contrepartie matérielle directe.' },
      { id: 'macro5-q6', subjectId: 'macroeconomie', question: 'Que signifie ZLECAf ?', options: ['Zone Libre d’Échange Commerciale d’Afrique', 'Zone de Libre-Échange Continentale Africaine', 'Zone de Liquidation Économique', 'Zone Locale des Exportations'], correctIndex: 1, explanation: 'Grand marché commun africain.' },
      { id: 'macro5-q7', subjectId: 'macroeconomie', question: 'Si les prix à l’importation augmentent plus vite que les prix à l’exportation :', options: ['Les termes de l’échange s’améliorent', 'Les termes de l’échange se détériorent', 'La balance devient excédentaire', 'Le PIB double'], correctIndex: 1, explanation: 'Le ratio (Px/Pm) × 100 passe sous 100.' },
      { id: 'macro5-q8', subjectId: 'macroeconomie', question: 'Un quota d’importation est une mesure :', options: ['Libre-échangiste', 'Protectionniste non tarifaire', 'Monétaire', 'Fiscale directe'], correctIndex: 1, explanation: 'Il limite quantitativement le volume importé.' },
      { id: 'macro5-q9', subjectId: 'macroeconomie', question: 'Le modèle HOS relie la spécialisation commerciale à :', options: ['La dotation en facteurs (travail, capital)', 'La météo uniquement', 'Le taux de TVA', 'La taille de la banque centrale'], correctIndex: 0, explanation: 'Heckscher-Ohlin-Samuelson.' },
      { id: 'macro5-q10', subjectId: 'macroeconomie', question: 'Le « protectionnisme éducateur » vise à :', options: ['Fermer les frontières pour toujours', 'Protéger temporairement les industries naissantes', 'Supprimer les écoles', 'Augmenter les importations'], correctIndex: 1, explanation: 'Permettre aux nouvelles entreprises de devenir compétitives.' }
    ]
  }
];
