import { CourseChapter } from '../../types';

export const STATISTIQUES_CHAPTERS: CourseChapter[] = [
  // =========================================================================
  // 1. Introduction à la statistique
  // =========================================================================
  {
    id: 'stat-1',
    subjectId: 'statistiques',
    order: 1,
    title: 'Introduction à la statistique',
    readTimeMinutes: 5,
    objectives: [
      'Distinguer population, individu (unité statistique) et échantillon',
      'Classer les variables : qualitative, quantitative discrète ou continue',
      'Identifier le caractère étudié dans une enquête d’entreprise'
    ],
    sections: [
      {
        heading: 'Population, individu et échantillon',
        paragraphs: [
          'En gestion, la statistique permet de collecter, organiser et analyser des données pour prendre des décisions éclairées (ventes, salaires, satisfaction client, qualité). L’ensemble étudié s’appelle la population, et chaque élément observé est un individu (ou unité statistique).',
          'Comme il est souvent trop long ou trop coûteux d’interroger toute la population (recensement), on étudie un sous-groupe représentatif appelé échantillon (sondage).'
        ]
      },
      {
        heading: 'Les différents types de variables (caractères)',
        paragraphs: [
          'Une variable qualitative exprime une qualité ou une catégorie non chiffrable : elle est nominale sans ordre naturel (mode de paiement : espèces, Wave, carte) ou ordinale avec un ordre (niveau de satisfaction : faible, moyen, élevé).',
          'Une variable quantitative prend des valeurs numériques : discrète si elle ne prend que des valeurs isolées (nombre d’enfants, nombre de commandes par jour), ou continue si elle peut prendre toutes les valeurs d’un intervalle (salaire mensuel, chiffre d’affaires, durée d’attente).'
        ]
      }
    ],
    definitions: [
      {
        term: 'Population statistique',
        meaning: 'Ensemble complet des individus ou objets sur lesquels porte l’étude (ex. tous les clients d’une banque à Dakar).'
      },
      {
        term: 'Échantillon',
        meaning: 'Sous-ensemble représentatif extrait de la population pour réaliser une enquête rapide et fiable.'
      },
      {
        term: 'Modalité',
        meaning: 'Valeur ou catégorie possible prise par une variable (ex. « Espèces », « Wave », « Carte » pour le mode de paiement).'
      }
    ],
    workedExamples: [
      {
        title: 'Exemple résolu 1 : Enquête salariale dans une PME',
        statement: 'Le service RH d’une entreprise de 180 salariés étudie les 40 employés tirés au sort pour relever leur département, leur niveau d’études et leur salaire mensuel.',
        steps: [
          'Population : les 180 salariés de la PME.',
          'Échantillon : les 40 employés interrogés ; individu = 1 salarié.',
          '« Département » → variable qualitative nominale.',
          '« Niveau d’études » → variable qualitative ordinale.',
          '« Salaire mensuel » → variable quantitative continue.'
        ],
        result: 'Chaque caractère détermine les tableaux et graphiques adaptés.'
      },
      {
        title: 'Exemple résolu 2 : Analyse des commandes d’une boutique',
        statement: 'Sur un mois (30 jours), une boutique en ligne compte le nombre de retours clients par jour et le délai de livraison en heures.',
        steps: [
          'Nombre de retours par jour (0, 1, 2, 3...) → variable quantitative discrète.',
          'Délai de livraison en heures (18,5 h, 24,2 h...) → variable quantitative continue.',
          'Effectif total N = 30 jours observés.'
        ],
        result: 'Les valeurs discrètes se représentent en bâtons, les continues en histogramme.'
      }
    ],
    example: {
      title: 'Étude clientèle d’une agence bancaire à Dakar Plateau',
      context: 'Sur ses 4 500 clients actifs, une banque interroge un échantillon de 300 clients sur leur satisfaction et leurs produits détenus.',
      data: [
        { label: 'Population', value: '4 500 clients actifs' },
        { label: 'Échantillon', value: '300 clients (taux : 6,67 %)' },
        { label: 'Nombre de cartes bancaires', value: 'Quantitative discrète' },
        { label: 'Revenu mensuel déclaré', value: 'Quantitative continue' }
      ],
      calculation: [
        'Taux de sondage = (300 ÷ 4 500) × 100 = 6,67 %'
      ],
      conclusion: 'Bien identifier le type de chaque variable évite de calculer une moyenne sur une variable qualitative (comme la ville de résidence).'
    },
    takeaways: [
      'Population = ensemble total ; Échantillon = sous-groupe représentatif.',
      'Recensement = étude complète ; Sondage = étude sur échantillon.',
      'Qualitative : nominale (sans ordre) ou ordinale (avec ordre).',
      'Quantitative discrète : valeurs isolées (comptage).',
      'Quantitative continue : valeurs dans un intervalle (mesure, classes).'
    ],
    quizQuestions: [
      {
        id: 'c-stat1-1',
        subjectId: 'statistiques',
        question: 'Le mode de paiement choisi par un client (Wave, Espèces, Virement) est une variable :',
        options: ['Qualitative nominale', 'Qualitative ordinale', 'Quantitative discrète', 'Quantitative continue'],
        correctIndex: 0,
        explanation: 'Ce sont des catégories sans hiérarchie numérique : variable qualitative nominale.'
      },
      {
        id: 'c-stat1-2',
        subjectId: 'statistiques',
        question: 'Le nombre d’ordinateurs vendus chaque jour dans un magasin est une variable :',
        options: ['Quantitative discrète', 'Quantitative continue', 'Qualitative nominale', 'Qualitative ordinale'],
        correctIndex: 0,
        explanation: 'On compte des unités entières isolées (0, 1, 2, 3...) : c’est une variable discrète.'
      },
      {
        id: 'c-stat1-3',
        subjectId: 'statistiques',
        question: 'Une PME interroge 50 clients sur ses 2 000 clients habituels. Que représentent ces 50 clients ?',
        options: ['L’échantillon', 'La population totale', 'La variance', 'Le mode'],
        correctIndex: 0,
        explanation: 'Un sous-ensemble étudié pour représenter l’ensemble de la population s’appelle un échantillon.'
      },
      {
        id: 'c-stat1-4',
        subjectId: 'statistiques',
        question: 'Quel caractère est une variable qualitative ordinale ?',
        options: ['La mention obtenue (Passable, Bien, Très bien)', 'La couleur d’un sac', 'Le chiffre d’affaires en FCFA', 'Le nombre de salariés'],
        correctIndex: 0,
        explanation: 'Les mentions sont des qualités non numériques mais classées selon un ordre logique.'
      },
      {
        id: 'c-stat1-5',
        subjectId: 'statistiques',
        question: 'Le salaire mensuel brut des employés d’une entreprise est généralement traité comme une variable :',
        options: ['Quantitative continue', 'Qualitative nominale', 'Qualitative ordinale', 'Inexistante'],
        correctIndex: 0,
        explanation: 'Les salaires sont souvent regroupés en classes ([150k ; 250k[...) comme une variable continue.'
      }
    ]
  },

  // =========================================================================
  // 2. Statistique descriptive (tableaux et graphiques)
  // =========================================================================
  {
    id: 'stat-2',
    subjectId: 'statistiques',
    order: 2,
    title: 'Statistique descriptive : tableaux et graphiques',
    readTimeMinutes: 5,
    objectives: [
      'Construire un tableau d’effectifs, fréquences et fréquences cumulées',
      'Calculer les centres et amplitudes de classes pour des données groupées',
      'Choisir le graphique adapté selon le type de variable'
    ],
    sections: [
      {
        heading: 'Effectifs, fréquences et cumuls',
        paragraphs: [
          'L’effectif ni indique combien de fois apparaît la modalité xi. L’effectif total est N = Σ ni. La fréquence relative fi = ni / N (ou en %) montre le poids de chaque modalité. La somme de toutes les fréquences vaut toujours 1 (soit 100 %).',
          'Les effectifs cumulés croissants (ECC) et fréquences cumulées croissantes (FCC) permettent de lire rapidement combien d’observations sont inférieures ou égales à une valeur donnée (très utile pour la médiane et les quartiles).'
        ]
      },
      {
        heading: 'Choisir le bon graphique',
        paragraphs: [
          'Pour une variable qualitative : diagramme en barres (tuyaux d’orgue) ou diagramme circulaire (camembert, angle = fi × 360°). Pour une variable quantitative discrète : diagramme en bâtons.',
          'Pour une variable quantitative continue regroupée en classes [a ; b[ : histogramme dont la surface (et la hauteur si amplitudes égales) est proportionnelle à l’effectif. On définit le centre ci = (a + b) / 2 et l’amplitude ai = b − a.'
        ]
      }
    ],
    definitions: [
      {
        term: 'Fréquence relative (fi)',
        meaning: 'Proportion d’une modalité dans l’ensemble : fi = ni ÷ N. Exprimée entre 0 et 1 (ou en %).'
      },
      {
        term: 'Amplitude de classe (ai)',
        meaning: 'Écart entre la borne supérieure et la borne inférieure d’une classe [a ; b[ : ai = b − a.'
      },
      {
        term: 'Centre de classe (ci)',
        meaning: 'Valeur représentative d’une classe : ci = (a + b) ÷ 2, utilisée pour estimer la moyenne.'
      }
    ],
    formulas: [
      { label: 'Fréquence relative', expression: 'fi = ni ÷ N  (Σ fi = 1 ou 100 %)' },
      { label: 'Angle (diagramme circulaire)', expression: 'αi = fi × 360°' },
      { label: 'Centre et amplitude de classe', expression: 'ci = (a + b) ÷ 2  |  ai = b − a' }
    ],
    workedExamples: [
      {
        title: 'Exemple résolu 1 : Tableau des ventes par canal (N = 200)',
        statement: 'Sur 200 commandes : 110 en boutique, 60 par WhatsApp, 30 par site web. Calcule les fréquences et angles du diagramme circulaire.',
        steps: [
          'Boutique : f = 110/200 = 0,55 (55 %) → angle = 0,55 × 360° = 198°.',
          'WhatsApp : f = 60/200 = 0,30 (30 %) → angle = 0,30 × 360° = 108°.',
          'Site web : f = 30/200 = 0,15 (15 %) → angle = 0,15 × 360° = 54°.',
          'Vérification : 55 % + 30 % + 15 % = 100 % et 198° + 108° + 54° = 360°.'
        ],
        result: 'Les parts sont cohérentes et totalisent exactement 360°.'
      },
      {
        title: 'Exemple résolu 2 : Salaires regroupés en classes',
        statement: 'Une classe de salaires est [200 000 ; 300 000[ FCFA avec 18 salariés sur 60. Trouve le centre, l’amplitude et la fréquence.',
        steps: [
          'Amplitude : a = 300 000 − 200 000 = 100 000 FCFA.',
          'Centre de classe : c = (200 000 + 300 000) ÷ 2 = 250 000 FCFA.',
          'Fréquence : f = 18 ÷ 60 = 0,30 = 30 %.'
        ],
        result: 'Centre = 250 000 FCFA, amplitude = 100 000 FCFA, poids = 30 %.'
      }
    ],
    example: {
      title: 'Notes d’examen de Gestion (N = 40 étudiants)',
      context: 'Le département comptabilise les notes obtenues par classe de 4 points.',
      data: [
        { label: '[8 ; 12[', value: '12 étudiants (30 % | ECC : 12)' },
        { label: '[12 ; 16[', value: '20 étudiants (50 % | ECC : 32)' },
        { label: '[16 ; 20]', value: '8 étudiants (20 % | ECC : 40)' }
      ],
      calculation: [
        'FCC de [8 ; 12[ = 30 %',
        'FCC de [12 ; 16[ = 30 % + 50 % = 80 %',
        'FCC de [16 ; 20] = 80 % + 20 % = 100 %'
      ],
      conclusion: '80 % des étudiants ont une note inférieure à 16/20 et 20 % ont entre 16 et 20/20.'
    },
    takeaways: [
      'La somme des effectifs ni égale N ; la somme des fréquences fi égale 100 %.',
      'ECC et FCC s’obtiennent en cumulant ligne après ligne.',
      'Qualitatif → barres ou secteurs (angle = fi × 360°).',
      'Quantitatif discret → diagramme en bâtons.',
      'Quantitatif continu → histogramme (classes avec centre ci et amplitude ai).'
    ],
    quizQuestions: [
      {
        id: 'c-stat2-1',
        subjectId: 'statistiques',
        question: 'Dans une enquête sur 250 clients, 50 paient par carte. Quelle est la fréquence correspondante ?',
        options: ['20 %', '25 %', '50 %', '5 %'],
        correctIndex: 0,
        explanation: 'fi = 50 ÷ 250 = 0,20 = 20 %.'
      },
      {
        id: 'c-stat2-2',
        subjectId: 'statistiques',
        question: 'Quelle est la somme de toutes les fréquences relatives d’un tableau statistique complet ?',
        options: ['1 (ou 100 %)', '10', 'N', '360'],
        correctIndex: 0,
        explanation: 'Toutes les parts réunies forment toujours le total exact de 1 (soit 100 %).'
      },
      {
        id: 'c-stat2-3',
        subjectId: 'statistiques',
        question: 'Pour un diagramme circulaire, quel angle correspond à une modalité représentant 25 % des ventes ?',
        options: ['90°', '25°', '180°', '45°'],
        correctIndex: 0,
        explanation: 'Angle = 0,25 × 360° = 90° (un quart du cercle).'
      },
      {
        id: 'c-stat2-4',
        subjectId: 'statistiques',
        question: 'Quel est le centre de la classe de salaires [150 000 ; 250 000[ FCFA ?',
        options: ['200 000 FCFA', '100 000 FCFA', '400 000 FCFA', '175 000 FCFA'],
        correctIndex: 0,
        explanation: 'Centre = (150 000 + 250 000) ÷ 2 = 200 000 FCFA.'
      },
      {
        id: 'c-stat2-5',
        subjectId: 'statistiques',
        question: 'Quel graphique est spécialement conçu pour une variable quantitative continue en classes ?',
        options: ['L’histogramme', 'Le camembert à 10 parts', 'Le diagramme de Gantt', 'L’organigramme'],
        correctIndex: 0,
        explanation: 'Les classes continues juxtaposées sont représentées par un histogramme.'
      }
    ]
  },

  // =========================================================================
  // 3. Paramètres de position
  // =========================================================================
  {
    id: 'stat-3',
    subjectId: 'statistiques',
    order: 3,
    title: 'Paramètres de position : moyenne, médiane, mode, quartiles',
    readTimeMinutes: 6,
    objectives: [
      'Calculer une moyenne arithmétique simple et pondérée',
      'Déterminer le mode, la médiane et les quartiles (Q1, Q2, Q3)',
      'Choisir l’indicateur de position le plus pertinent face aux valeurs extrêmes'
    ],
    sections: [
      {
        heading: 'Moyenne et mode',
        paragraphs: [
          'La moyenne pondérée x̄ = Σ(ni × xi) / N résume le niveau global de la série (pour des classes, on remplace xi par le centre ci). Elle est simple à manipuler mais très sensible aux valeurs extrêmes (un salaire de PDG tire fortement la moyenne vers le haut).',
          'Le mode (Mo) est la valeur ou la classe ayant le plus grand effectif (ou la plus forte densité si les amplitudes diffèrent). Une série peut avoir deux modes (bimodale).'
        ]
      },
      {
        heading: 'Médiane et quartiles',
        paragraphs: [
          'La médiane (Me = Q2) partage la série triée par ordre croissant en deux moitiés : 50 % des observations sont ≤ Me et 50 % sont ≥ Me. Elle est robuste face aux valeurs aberrantes.',
          'Les quartiles divisent la série triée en quatre parts égales de 25 % : Q1 (25 % des valeurs en dessous), Q2 = Médiane (50 %) et Q3 (75 % des valeurs en dessous). L’intervalle [Q1 ; Q3] regroupe les 50 % centraux de la population.'
        ]
      }
    ],
    definitions: [
      {
        term: 'Médiane (Me)',
        meaning: 'Valeur centrale d’une série ordonnée : moitié des valeurs en dessous, moitié au-dessus.'
      },
      {
        term: 'Quartiles (Q1, Q3)',
        meaning: 'Q1 correspond à 25 % des observations cumulées ; Q3 correspond à 75 %. Ils encadrent les 50 % centraux.'
      },
      {
        term: 'Mode (Mo)',
        meaning: 'Modalité la plus fréquente dans la série statistique (effectif maximal).'
      }
    ],
    formulas: [
      { label: 'Moyenne pondérée', expression: 'x̄ = Σ(ni × xi) ÷ N' },
      { label: 'Rang de la médiane (N impair)', expression: 'Rang = (N + 1) ÷ 2' },
      { label: 'Rangs des quartiles (approche simple)', expression: 'Q1 ≈ N/4  |  Me ≈ N/2  |  Q3 ≈ 3N/4' }
    ],
    workedExamples: [
      {
        title: 'Exemple résolu 1 : Salaires d’une petite agence (N = 7)',
        statement: 'Les 7 salaires mensuels (en milliers FCFA) sont : 180, 220, 200, 950, 210, 190, 220.',
        steps: [
          'Trier : 180, 190, 200, 210, 220, 220, 950.',
          'Moyenne = (180+190+200+210+220+220+950) ÷ 7 = 2 170 ÷ 7 = 310 k FCFA.',
          'Médiane (4e valeur) = 210 k FCFA.',
          'Mode = 220 k FCFA (apparaît 2 fois).'
        ],
        result: 'La médiane (210k) reflète bien mieux le salaire habituel que la moyenne (310k), faussée par 950k.'
      },
      {
        title: 'Exemple résolu 2 : Quartiles sur 8 notes d’examen',
        statement: 'Notes triées sur 20 : 8, 9, 10, 12, 13, 14, 16, 18. Trouve Q1, Me et Q3.',
        steps: [
          'N = 8 (pair). Médiane entre la 4e (12) et la 5e (13) : Me = (12 + 13) ÷ 2 = 12,5.',
          'Q1 (rang 8/4 = 2e valeur) : Q1 = 9 (ou interpolation 9,5 selon convention).',
          'Q3 (rang 3×8/4 = 6e valeur) : Q3 = 14 (ou 15 selon convention).'
        ],
        result: 'La moitié centrale des étudiants obtient entre 9 et 14/20.'
      }
    ],
    example: {
      title: 'Prix moyen des paniers d’une supérette à Mermoz (Dakar)',
      context: 'Sur 100 paniers clients : 50 à 2 000 FCFA, 30 à 5 000 FCFA et 20 à 10 000 FCFA.',
      data: [
        { label: '50 paniers', value: '2 000 FCFA (total : 100 000)' },
        { label: '30 paniers', value: '5 000 FCFA (total : 150 000)' },
        { label: '20 paniers', value: '10 000 FCFA (total : 200 000)' }
      ],
      calculation: [
        'Total CA = 100 000 + 150 000 + 200 000 = 450 000 FCFA',
        'Moyenne pondérée = 450 000 ÷ 100 = 4 500 FCFA',
        'Mode = 2 000 FCFA (50 paniers)'
      ],
      conclusion: 'Le panier moyen vaut 4 500 FCFA, mais le panier le plus fréquent est de 2 000 FCFA.'
    },
    takeaways: [
      'Toujours trier la série avant de chercher Me, Q1 ou Q3.',
      'La moyenne pondérée tient compte des effectifs ni de chaque valeur.',
      'La médiane n’est pas perturbée par une valeur extrême.',
      'Q1 = 25 %, Me = Q2 = 50 %, Q3 = 75 % des observations.',
      'Le mode repère simplement la valeur la plus fréquente.'
    ],
    quizQuestions: [
      {
        id: 'c-stat3-1',
        subjectId: 'statistiques',
        question: 'Quelle est la médiane de la série : 14, 9, 20, 11, 16 ?',
        options: ['14', '11', '16', '20'],
        correctIndex: 0,
        explanation: 'Triée : 9, 11, 14, 16, 20. La valeur du milieu est 14.'
      },
      {
        id: 'c-stat3-2',
        subjectId: 'statistiques',
        question: 'Dans une entreprise, 6 employés gagnent 200 000 FCFA et 2 cadres gagnent 600 000 FCFA. Quel est le salaire moyen ?',
        options: ['300 000 FCFA', '400 000 FCFA', '250 000 FCFA', '350 000 FCFA'],
        correctIndex: 0,
        explanation: '(6 × 200 000 + 2 × 600 000) ÷ 8 = 2 400 000 ÷ 8 = 300 000 FCFA.'
      },
      {
        id: 'c-stat3-3',
        subjectId: 'statistiques',
        question: 'Que signifie le troisième quartile Q3 = 15 sur un lot de notes d’examen ?',
        options: ['75 % des étudiants ont une note ≤ 15', '25 % des étudiants ont une note ≤ 15', 'La moyenne vaut 15', 'Personne n’a eu 15'],
        correctIndex: 0,
        explanation: 'Q3 laisse 75 % des observations en dessous (et 25 % au-dessus).'
      },
      {
        id: 'c-stat3-4',
        subjectId: 'statistiques',
        question: 'Quel indicateur est le MOINS sensible à un salaire exceptionnel de direction ?',
        options: ['La médiane', 'La moyenne arithmétique', 'L’étendue', 'La somme totale'],
        correctIndex: 0,
        explanation: 'La médiane dépend seulement du rang central, pas de la valeur des extrêmes.'
      },
      {
        id: 'c-stat3-5',
        subjectId: 'statistiques',
        question: 'Parmi les ventes journalières 10, 12, 12, 12, 15, 18, que vaut le mode ?',
        options: ['12', '10', '15', '13'],
        correctIndex: 0,
        explanation: 'La valeur 12 est la plus fréquente (3 apparitions).'
      }
    ]
  },

  // =========================================================================
  // 4. Paramètres de dispersion
  // =========================================================================
  {
    id: 'stat-4',
    subjectId: 'statistiques',
    order: 4,
    title: 'Paramètres de dispersion : étendue, variance, écart-type',
    readTimeMinutes: 6,
    objectives: [
      'Calculer l’étendue et l’écart interquartile (Q3 − Q1)',
      'Calculer la variance (V) et l’écart-type (σ) avec la formule de König',
      'Comparer la régularité de deux séries avec le coefficient de variation (CV)'
    ],
    sections: [
      {
        heading: 'Étendue et écart interquartile',
        paragraphs: [
          'L’étendue E = Max − Min est l’indicateur le plus simple mais il dépend uniquement des deux extrêmes. L’écart interquartile EIQ = Q3 − Q1 mesure la dispersion des 50 % centraux de la série : il complète parfaitement la médiane.'
        ]
      },
      {
        heading: 'Variance, écart-type et coefficient de variation',
        paragraphs: [
          'La variance (V) mesure la moyenne des écarts au carré par rapport à la moyenne. Pour retrouver la même unité que les données (FCFA, unités, notes), on prend la racine carrée : c’est l’écart-type (σ = √V).',
          'Pour comparer la dispersion de deux séries dont les moyennes ou les unités sont différentes, on calcule le coefficient de variation CV = (σ / x̄) × 100. Plus CV est petit (souvent < 15 %), plus la série est homogène.'
        ]
      }
    ],
    definitions: [
      {
        term: 'Variance (V)',
        meaning: 'Moyenne des carrés des écarts à la moyenne. Elle est toujours positive ou nulle.'
      },
      {
        term: 'Écart-type (σ)',
        meaning: 'Racine carrée de la variance (σ = √V). Exprimé dans la même unité que la variable étudiée.'
      },
      {
        term: 'Coefficient de variation (CV)',
        meaning: 'Rapport σ / x̄ exprimé en %, permettant de comparer objectivement la régularité de deux séries.'
      }
    ],
    formulas: [
      { label: 'Étendue et EIQ', expression: 'E = Max − Min  |  EIQ = Q3 − Q1' },
      { label: 'Variance (formule développée)', expression: 'V = [Σ(ni × xi²) ÷ N] − x̄²' },
      { label: 'Écart-type et CV', expression: 'σ = √V  |  CV = (σ ÷ x̄) × 100' }
    ],
    workedExamples: [
      {
        title: 'Exemple résolu 1 : Variance et écart-type de ventes (N = 4)',
        statement: 'Les ventes quotidiennes d’une boutique sur 4 jours sont : 8, 10, 10 et 12 cartons. Calcule V et σ.',
        steps: [
          'Moyenne x̄ = (8 + 10 + 10 + 12) ÷ 4 = 40 ÷ 4 = 10 cartons.',
          'Écarts au carré : (8−10)² = 4 ; (10−10)² = 0 ; (10−10)² = 0 ; (12−10)² = 4.',
          'Variance V = (4 + 0 + 0 + 4) ÷ 4 = 8 ÷ 4 = 2.',
          'Écart-type σ = √2 ≈ 1,41 carton.'
        ],
        result: 'Les ventes s’écartent en moyenne d’environ 1,41 carton autour de 10.'
      },
      {
        title: 'Exemple résolu 2 : Comparer deux vendeurs grâce au CV',
        statement: 'Vendeur A : x̄ = 100 000 FCFA, σ = 15 000 FCFA. Vendeur B : x̄ = 250 000 FCFA, σ = 25 000 FCFA. Qui est le plus régulier ?',
        steps: [
          'CV(A) = (15 000 ÷ 100 000) × 100 = 15 %.',
          'CV(B) = (25 000 ÷ 250 000) × 100 = 10 %.'
        ],
        result: 'Malgré un σ plus grand en francs, le vendeur B est plus régulier (CV = 10 % < 15 %).'
      }
    ],
    example: {
      title: 'Régularité des délais de deux livreurs à Dakar',
      context: 'Sur 10 livraisons, deux prestataires affichent une durée moyenne identique de 30 minutes.',
      data: [
        { label: 'Livreur Express (min)', value: '28, 30, 31, 29, 32 → σ ≈ 1,4 min' },
        { label: 'Livreur Rapide (min)', value: '15, 45, 20, 40, 30 → σ ≈ 11,4 min' }
      ],
      calculation: [
        'CV Express = (1,4 ÷ 30) × 100 ≈ 4,7 % (très fiable)',
        'CV Rapide = (11,4 ÷ 30) × 100 ≈ 38 % (très irrégulier)'
      ],
      conclusion: 'Pour garantir la ponctualité aux clients, la PME doit choisir le livreur Express.'
    },
    takeaways: [
      'Deux séries de même moyenne peuvent avoir une dispersion très différente.',
      'La variance est toujours ≥ 0 (si V = 0, toutes les valeurs sont identiques).',
      'L’écart-type σ = √V s’exprime dans la même unité que les données.',
      'L’écart interquartile Q3 − Q1 ignore les valeurs extrêmes.',
      'CV = (σ ÷ x̄) × 100 permet de comparer deux séries de niveaux différents.'
    ],
    quizQuestions: [
      {
        id: 'c-stat4-1',
        subjectId: 'statistiques',
        question: 'Si la variance d’une série de notes vaut 9, quel est son écart-type σ ?',
        options: ['3', '81', '4,5', '9'],
        correctIndex: 0,
        explanation: 'σ = √V = √9 = 3.'
      },
      {
        id: 'c-stat4-2',
        subjectId: 'statistiques',
        question: 'Les prix d’un article sur 5 marchés varient de 400 à 950 FCFA. Quelle est l’étendue ?',
        options: ['550 FCFA', '1 350 FCFA', '675 FCFA', '400 FCFA'],
        correctIndex: 0,
        explanation: 'Étendue = Max − Min = 950 − 400 = 550 FCFA.'
      },
      {
        id: 'c-stat4-3',
        subjectId: 'statistiques',
        question: 'Une série a x̄ = 20 et σ = 4. Quel est son coefficient de variation (CV) ?',
        options: ['20 %', '5 %', '80 %', '4 %'],
        correctIndex: 0,
        explanation: 'CV = (4 ÷ 20) × 100 = 20 %.'
      },
      {
        id: 'c-stat4-4',
        subjectId: 'statistiques',
        question: 'Que peut-on affirmer si la variance d’une série de mesures vaut exactement 0 ?',
        options: ['Toutes les observations ont la même valeur', 'La moyenne est forcément nulle', 'L’échantillon est vide', 'C’est impossible'],
        correctIndex: 0,
        explanation: 'Une variance nulle signifie une absence totale de dispersion : chaque xi est égal à x̄.'
      },
      {
        id: 'c-stat4-5',
        subjectId: 'statistiques',
        question: 'L’écart interquartile d’une série de salaires (Q1 = 180 000, Q3 = 310 000) vaut :',
        options: ['130 000 FCFA', '490 000 FCFA', '245 000 FCFA', '180 000 FCFA'],
        correctIndex: 0,
        explanation: 'EIQ = Q3 − Q1 = 310 000 − 180 000 = 130 000 FCFA.'
      }
    ]
  },

  // =========================================================================
  // 5. Indices et taux de variation
  // =========================================================================
  {
    id: 'stat-5',
    subjectId: 'statistiques',
    order: 5,
    title: 'Indices et taux de variation',
    readTimeMinutes: 5,
    objectives: [
      'Calculer un taux de variation simple et un coefficient multiplicateur',
      'Construire et interpréter un indice élémentaire base 100',
      'Enchaîner plusieurs évolutions successives (indice composé / taux global)'
    ],
    sections: [
      {
        heading: 'Taux de variation et coefficient multiplicateur',
        paragraphs: [
          'Le taux de variation t mesure l’évolution relative entre une valeur initiale V0 et une valeur finale V1 : t = (V1 − V0) / V0. Le coefficient multiplicateur CM = V1 / V0 = 1 + t permet d’enchaîner facilement des hausses et des baisses.',
          'Piège classique : une hausse de +20 % suivie d’une baisse de −20 % ne ramène PAS à la valeur de départ (1,20 × 0,80 = 0,96, soit −4 %).'
        ]
      },
      {
        heading: 'Indices élémentaires base 100',
        paragraphs: [
          'Un indice base 100 ramène la valeur de la période de référence (base) à 100. Il permet de lire instantanément la variation en % : un indice de 118 signifie une hausse de +18 % par rapport à la base ; un indice de 92 signifie une baisse de −8 %.',
          'Très utilisé pour suivre les prix (inflation IPC), le chiffre d’affaires ou le volume des exportations d’un pays.'
        ]
      }
    ],
    definitions: [
      {
        term: 'Indice base 100',
        meaning: 'Rapport (Vt ÷ V0) × 100 comparant une grandeur à sa valeur de référence fixée à 100.'
      },
      {
        term: 'Coefficient multiplicateur (CM)',
        meaning: 'Nombre par lequel on multiplie la valeur initiale pour obtenir la valeur finale : CM = 1 + t.'
      }
    ],
    formulas: [
      { label: 'Taux de variation', expression: 't = [(V1 − V0) ÷ V0] × 100' },
      { label: 'Indice base 100', expression: 'It/0 = (Vt ÷ V0) × 100  ⇔  t = I − 100' },
      { label: 'Enchaînement de taux', expression: 'CM global = (1 + t1) × (1 + t2) × ...' }
    ],
    workedExamples: [
      {
        title: 'Exemple résolu 1 : Évolution du prix d’un sac de riz',
        statement: 'Un sac de riz passe de 16 000 FCFA (année base 2022) à 18 400 FCFA en 2025. Calcule l’indice 2025 base 100 en 2022.',
        steps: [
          'I2025/2022 = (18 400 ÷ 16 000) × 100.',
          'I2025/2022 = 1,15 × 100 = 115.',
          'Taux de variation = 115 − 100 = +15 %.'
        ],
        result: 'Indice = 115, soit une hausse cumulée de +15 %.'
      },
      {
        title: 'Exemple résolu 2 : Deux variations successives du CA',
        statement: 'Une boutique augmente son CA de +25 % en 2024 puis subit une baisse de −20 % en 2025. Quel est l’indice final et le taux global ?',
        steps: [
          'CM1 = 1 + 0,25 = 1,25 ; CM2 = 1 − 0,20 = 0,80.',
          'CM global = 1,25 × 0,80 = 1,00.',
          'Taux global = (1,00 − 1) × 100 = 0 %.'
        ],
        result: 'Indice final = 100 : le CA revient exactement à son niveau de départ.'
      }
    ],
    example: {
      title: 'Indice du chiffre d’affaires d’une PME (base 100 en 2022)',
      context: 'Suivi triennal d’un distributeur agroalimentaire à Thiès.',
      data: [
        { label: '2022 (année de base)', value: '40 M FCFA → Indice 100' },
        { label: '2023', value: '46 M FCFA → Indice 115 (+15 %)' },
        { label: '2024', value: '50 M FCFA → Indice 125 (+25 %)' }
      ],
      calculation: [
        'Hausse 2023→2024 = (50 − 46) ÷ 46 × 100 ≈ +8,7 % (attention : pas 125 − 115 = 10 % !)'
      ],
      conclusion: 'Pour comparer deux années hors base, on recalcule toujours le taux à partir de l’indice de départ.'
    },
    takeaways: [
      'Indice = (Vt ÷ V0) × 100 ; variation vs base = Indice − 100.',
      'Pour enchaîner des % successifs, multiplier les coefficients (1 + t).',
      'Deux variations opposées (+t % puis −t %) ne s’annulent jamais.',
      'Un indice de 85 correspond à une baisse de −15 %.',
      'Entre deux années hors base, diviser les indices : (I2 ÷ I1) − 1.'
    ],
    quizQuestions: [
      {
        id: 'c-stat5-1',
        subjectId: 'statistiques',
        question: 'Le prix d’un billet passe de 50 000 FCFA (base 100) à 60 000 FCFA. Quel est son indice ?',
        options: ['120', '110', '160', '83'],
        correctIndex: 0,
        explanation: 'I = (60 000 ÷ 50 000) × 100 = 120 (+20 %).'
      },
      {
        id: 'c-stat5-2',
        subjectId: 'statistiques',
        question: 'Un indice de volume des ventes passe de 100 à 88. Que signifie cette évolution ?',
        options: ['Une baisse de 12 %', 'Une baisse de 88 %', 'Une hausse de 12 %', 'Une stabilité'],
        correctIndex: 0,
        explanation: '88 − 100 = −12 %.'
      },
      {
        id: 'c-stat5-3',
        subjectId: 'statistiques',
        question: 'Un article subit une hausse de +10 % puis une hausse de +10 %. Quelle est la hausse globale ?',
        options: ['+21 %', '+20 %', '+11 %', '+19 %'],
        correctIndex: 0,
        explanation: '1,10 × 1,10 = 1,21, soit +21 %.'
      },
      {
        id: 'c-stat5-4',
        subjectId: 'statistiques',
        question: 'Quel coefficient multiplicateur correspond à une baisse de 30 % ?',
        options: ['0,70', '1,30', '0,30', '−0,30'],
        correctIndex: 0,
        explanation: 'CM = 1 − 0,30 = 0,70.'
      },
      {
        id: 'c-stat5-5',
        subjectId: 'statistiques',
        question: 'L’indice du CA est 100 en 2022, 120 en 2023 et 150 en 2024. Quelle est la hausse entre 2023 et 2024 ?',
        options: ['+25 %', '+30 %', '+50 %', '+20 %'],
        correctIndex: 0,
        explanation: '(150 − 120) ÷ 120 = 30 ÷ 120 = 0,25 = +25 %.'
      }
    ]
  },

  // =========================================================================
  // 6. Probabilités de base
  // =========================================================================
  {
    id: 'stat-6',
    subjectId: 'statistiques',
    order: 6,
    title: 'Probabilités de base',
    readTimeMinutes: 6,
    objectives: [
      'Calculer une probabilité simple, contraire, d’union ou d’intersection',
      'Exploiter un tableau à double entrée pour calculer une probabilité conditionnelle',
      'Vérifier si deux événements sont indépendants ou incompatibles'
    ],
    sections: [
      {
        heading: 'Règles fondamentales des probabilités',
        paragraphs: [
          'La probabilité P(A) d’un événement est toujours comprise entre 0 (impossible) et 1 (certain). En situation d’équiprobabilité : P(A) = nombre de cas favorables ÷ nombre de cas possibles.',
          'Événement contraire : P(Ā) = 1 − P(A). Réunion (A ou B) : P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Si A et B sont incompatibles (ne peuvent arriver ensemble), P(A ∩ B) = 0.'
        ]
      },
      {
        heading: 'Probabilité conditionnelle et indépendance',
        paragraphs: [
          'La probabilité conditionnelle P(B | A) = P(A ∩ B) ÷ P(A) se lit « probabilité de B sachant que A est réalisé ». Très utile en analyse de risque bancaire ou marketing (ex. probabilité qu’un client achète sachant qu’il a ouvert le SMS promotionnel).',
          'Deux événements A et B sont indépendants si la réalisation de l’un n’affecte pas l’autre : P(A ∩ B) = P(A) × P(B).'
        ]
      }
    ],
    definitions: [
      {
        term: 'Intersection (A ∩ B)',
        meaning: 'Événement correspondant à la réalisation simultanée de A ET de B.'
      },
      {
        term: 'Réunion (A ∪ B)',
        meaning: 'Événement correspondant à la réalisation de A, de B, ou des deux à la fois.'
      },
      {
        term: 'Probabilité conditionnelle P(B|A)',
        meaning: 'Probabilité que B se réalise sachant que la condition A est déjà vérifiée.'
      }
    ],
    formulas: [
      { label: 'Équiprobabilité et contraire', expression: 'P(A) = Favorables ÷ Possibles  |  P(Ā) = 1 − P(A)' },
      { label: 'Formule de l’union', expression: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)' },
      { label: 'Conditionnelle & Indépendance', expression: 'P(B|A) = P(A ∩ B) ÷ P(A)  |  Indép. ⇔ P(A∩B) = P(A)·P(B)' }
    ],
    workedExamples: [
      {
        title: 'Exemple résolu 1 : Tableau de clients d’une boutique',
        statement: 'Sur 100 clients : 60 paient par mobile money (M), 30 demandent la livraison (L), et 18 font les deux. Calcule P(M ∪ L) et P(L | M).',
        steps: [
          'P(M) = 0,60 ; P(L) = 0,30 ; P(M ∩ L) = 0,18.',
          'P(M ∪ L) = 0,60 + 0,30 − 0,18 = 0,72 (72 %).',
          'P(L | M) = P(M ∩ L) ÷ P(M) = 0,18 ÷ 0,60 = 0,30 (30 %).',
          'Comme P(M) × P(L) = 0,60 × 0,30 = 0,18 = P(M ∩ L), M et L sont indépendants !'
        ],
        result: 'P(M ∪ L) = 0,72 et P(L | M) = 0,30.'
      },
      {
        title: 'Exemple résolu 2 : Contrôle qualité d’un lot',
        statement: 'Un carton contient 5 % de pièces défectueuses. On tire 2 pièces indépendamment. Quelle est la probabilité qu’au moins une soit défectueuse ?',
        steps: [
          'Probabilité qu’une pièce soit conforme = 1 − 0,05 = 0,95.',
          'Probabilité que les 2 soient conformes = 0,95 × 0,95 = 0,9025.',
          'Événement contraire (« au moins une défectueuse ») = 1 − 0,9025 = 0,0975.'
        ],
        result: 'Environ 9,75 % de chance d’avoir au moins une pièce défectueuse.'
      }
    ],
    example: {
      title: 'Score de risque crédit d’une institution financière',
      context: 'Sur 500 dossiers PME financés, 100 ont souscrit une assurance-crédit. Parmi ceux sans assurance (400), 20 ont connu un impayé.',
      data: [
        { label: 'Total dossiers', value: '500' },
        { label: 'Dossiers non assurés', value: '400 (80 %)' },
        { label: 'Impayé parmi non assurés', value: '20 sur 400' }
      ],
      calculation: [
        'P(Impayé | Non assuré) = 20 ÷ 400 = 0,05 (5 %)'
      ],
      conclusion: 'Le taux de défaut conditionnel oriente la tarification du risque par le comité de crédit.'
    },
    takeaways: [
      '0 ≤ P(A) ≤ 1 toujours.',
      'P(Ā) = 1 − P(A) est très utile pour les questions « au moins un ».',
      'P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
      'Conditionnelle : diviser par la probabilité de l’événement connu.',
      'Ne pas confondre incompatible (P(A∩B)=0) et indépendant (P(A∩B)=P(A)·P(B)).'
    ],
    quizQuestions: [
      {
        id: 'c-stat6-1',
        subjectId: 'statistiques',
        question: 'La probabilité qu’une livraison soit en retard est de 0,14. Quelle est la probabilité qu’elle soit à l’heure ?',
        options: ['0,86', '0,14', '1,14', '0,50'],
        correctIndex: 0,
        explanation: 'Événement contraire : 1 − 0,14 = 0,86.'
      },
      {
        id: 'c-stat6-2',
        subjectId: 'statistiques',
        question: 'On sait que P(A) = 0,5, P(B) = 0,4 et P(A ∩ B) = 0,2. Que vaut P(A ∪ B) ?',
        options: ['0,7', '0,9', '0,3', '1,1'],
        correctIndex: 0,
        explanation: 'P(A ∪ B) = 0,5 + 0,4 − 0,2 = 0,7.'
      },
      {
        id: 'c-stat6-3',
        subjectId: 'statistiques',
        question: 'Si P(A) = 0,4 et P(A ∩ B) = 0,12, combien vaut la probabilité conditionnelle P(B | A) ?',
        options: ['0,30', '0,28', '0,48', '0,52'],
        correctIndex: 0,
        explanation: 'P(B | A) = 0,12 ÷ 0,40 = 0,30.'
      },
      {
        id: 'c-stat6-4',
        subjectId: 'statistiques',
        question: 'Quelle égalité prouve que deux événements A et B sont indépendants ?',
        options: ['P(A ∩ B) = P(A) × P(B)', 'P(A ∩ B) = 0', 'P(A) + P(B) = 1', 'P(A) = P(B)'],
        correctIndex: 0,
        explanation: 'Par définition, l’indépendance se vérifie par P(A ∩ B) = P(A) × P(B).'
      },
      {
        id: 'c-stat6-5',
        subjectId: 'statistiques',
        question: 'Deux événements qui ne peuvent pas se réaliser en même temps sont dits :',
        options: ['Incompatibles (disjoints)', 'Indépendants', 'Équiprobables', 'Complémentaires obligatoirement'],
        correctIndex: 0,
        explanation: 'Si A et B ne peuvent coexister, P(A ∩ B) = 0 : ils sont incompatibles.'
      }
    ]
  }
];
