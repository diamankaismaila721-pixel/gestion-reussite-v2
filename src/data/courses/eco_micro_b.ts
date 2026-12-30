import { CourseChapter } from '../../types';

export const MICRO_CHAPTERS_B: CourseChapter[] = [
  // =========================================================================
  // MICROÉCONOMIE — CHAPITRE 3
  // =========================================================================
  {
    id: 'micro-ch3',
    subjectId: 'microeconomie',
    order: 3,
    title: 'Rappels mathématiques',
    readTimeMinutes: 15,
    introduction:
      'Pour ne jamais être bloqué dans les exercices de microéconomie (utilité marginale, élasticité, productivité marginale, maximisation du profit), un étudiant en DUT1 Gestion doit maîtriser une boîte à outils mathématique simple et concrète. Ce chapitre reprend uniquement les outils qui servent réellement en économie : fonctions, pentes, dérivées simples et partielles, élasticités et optimisation d’une fonction à une variable. Chaque règle est traduite en intuition économique immédiate.',
    objectives: [
      'Lire et interpréter une fonction économique, son domaine et sa pente.',
      'Calculer rapidement les dérivées usuelles et les dérivées partielles de fonctions simples.',
      'Interpréter une dérivée comme une grandeur marginale (recette, coût, utilité).',
      'Appliquer la condition du premier et du second ordre pour trouver un maximum ou un minimum.',
      'Calculer une élasticité ponctuelle et en donner la signification économique.'
    ],
    sections: [
      {
        heading: 'I. Fonctions, courbes et taux de variation',
        paragraphs: [
          'En microéconomie, une fonction exprime la dépendance entre une variable expliquée (par exemple le coût total CT, la demande Qd ou l’utilité U) et une ou plusieurs variables explicatives (la quantité Q, le prix P, le revenu R). On écrit par exemple CT(Q) = 50 000 + 800Q : cela signifie que le coût total dépend de la quantité produite Q.',
          'Dans une fonction linéaire y = a·x + b, le nombre b est l’ordonnée à l’origine (valeur quand x = 0, comme un coût fixe) et le nombre a est la pente (ou coefficient directeur). Une pente positive indique que les deux variables évoluent dans le même sens (offre croissante avec le prix) ; une pente négative indique qu’elles évoluent en sens inverse (demande décroissante avec le prix).'
        ],
        subsections: [
          {
            title: 'A. Taux de variation moyen et pente',
            paragraphs: [
              'Lorsque la variable x passe de x1 à x2, le taux de variation moyen mesure de combien change y par unité supplémentaire de x : Δy / Δx = (y2 − y1) / (x2 − x1). Pour une droite, ce rapport est toujours constant. Pour une courbe (comme un coût total non linéaire ou une fonction d’utilité), la pente change à chaque point : il faut alors mesurer la pente instantanée grâce à la dérivée.'
            ]
          },
          {
            title: 'B. Les fonctions non linéaires fréquentes en microéconomie',
            paragraphs: [
              'Trois familles reviennent sans cesse en DUT1 : les fonctions puissances (f(x) = a·xⁿ, utilisées pour les fonctions de production Cobb-Douglas et d’utilité), les fonctions logarithmiques (ln(x), très pratiques pour modéliser une utilité qui croît de moins en moins vite) et les fonctions quadratiques (ax² + bx + c, utilisées pour le profit ou le coût total). Savoir les manipuler évite 80 % des erreurs de calcul en TD.'
            ]
          }
        ]
      },
      {
        heading: 'II. Dérivées simples, dérivées partielles et notions marginales',
        paragraphs: [
          'En économie, « marginal » signifie presque toujours « dérivée ». La dérivée f’(x) mesure approximativement la variation de f(x) lorsque x augmente d’une toute petite unité (souvent interprétée comme 1 unité supplémentaire). Ainsi, le coût marginal Cm(Q) est la dérivée du coût total CT’(Q) ; la recette marginale Rm(Q) est la dérivée de la recette totale RT’(Q) ; l’utilité marginale Um(x) est la dérivée de l’utilité totale U’(x).'
        ],
        subsections: [
          {
            title: 'A. Les règles de dérivation indispensables',
            paragraphs: [
              '• Constante : (k)’ = 0 (un coût fixe ne varie pas quand on produit 1 unité de plus).\n• Puissance : (xⁿ)’ = n·xⁿ⁻¹ (ex. : (x³)’ = 3x² ; (x^0,5)’ = 0,5·x^(−0,5)).\n• Somme : (u + v)’ = u’ + v’.\n• Multiplication par une constante : (k·u)’ = k·u’.\n• Produit : (u·v)’ = u’v + uv’.\n• Quotient : (u/v)’ = (u’v − uv’) / v².\n• Logarithme : (ln x)’ = 1/x (pour x > 0).'
            ]
          },
          {
            title: 'B. Les dérivées partielles (fonctions à deux variables)',
            paragraphs: [
              'Un consommateur achète deux biens (x et y) et son utilité s’écrit U(x, y). Une entreprise utilise du travail (L) et du capital (K) et sa production s’écrit Q(K, L). Pour calculer l’effet d’une hausse de x seulement (ceteris paribus), on calcule la dérivée partielle ∂U/∂x : on dérive par rapport à x en traitant y comme une simple constante !',
              'Exemple immédiat : si U(x, y) = 5x²y³, alors quand on dérive par rapport à x, le terme 5y³ est traité comme un nombre fixe : ∂U/∂x = 5·(2x)·y³ = 10xy³. De même, ∂U/∂y = 5x²·(3y²) = 15x²y².'
            ]
          }
        ]
      },
      {
        heading: 'III. Optimisation et élasticité',
        paragraphs: [
          'La microéconomie repose sur la recherche d’un optimum : maximiser le profit d’une PME, maximiser l’utilité d’un ménage ou minimiser le coût d’une livraison. Le calcul différentiel fournit deux conditions précises.'
        ],
        subsections: [
          {
            title: 'A. Conditions du premier et du second ordre (1 variable)',
            paragraphs: [
              'Condition du premier ordre (CPO) : au sommet d’une courbe (maximum) ou au creux (minimum), la tangente est horizontale, donc la dérivée s’annule : f’(x*) = 0. Cela donne les points candidats x*.',
              'Condition du second ordre (CSO) : pour distinguer un maximum d’un minimum, on regarde le signe de la dérivée seconde f’’(x*). Si f’’(x*) < 0, la courbe est concave : c’est un MAXIMUM (ex. maximum du profit). Si f’’(x*) > 0, la courbe est convexe : c’est un MINIMUM (ex. minimum du coût moyen).'
            ]
          },
          {
            title: 'B. L’élasticité : raisonner en pourcentages',
            paragraphs: [
              'Les pentes dépendent des unités (francs CFA, kilos, sacs), ce qui rend les comparaisons difficiles. L’élasticité résout ce problème en mesurant le pourcentage de variation de y lorsque x augmente de 1 %. Elle n’a donc pas d’unité ! Si l’élasticité-prix de la demande vaut −2, une hausse de 1 % du prix entraîne une baisse de 2 % des quantités achetées.'
            ]
          }
        ]
      }
    ],
    definitions: [
      { term: 'Dérivée f’(x)', meaning: 'Pente instantanée de la courbe en un point x. En économie, elle mesure la valeur marginale (coût, recette, utilité d’une unité supplémentaire).' },
      { term: 'Dérivée partielle ∂f/∂x', meaning: 'Dérivée d’une fonction de plusieurs variables par rapport à x, toutes les autres variables étant maintenues constantes.' },
      { term: 'Condition du 1er ordre (CPO)', meaning: 'Équation f’(x*) = 0 permettant de trouver les points critiques susceptibles d’être un maximum ou un minimum.' },
      { term: 'Condition du 2nd ordre (CSO)', meaning: 'Test du signe de f’’(x*) : négatif pour un maximum (fonction concave), positif pour un minimum (fonction convexe).' },
      { term: 'Élasticité ponctuelle', meaning: 'Rapport sans unité mesurant la variation relative (en %) d’une variable y suite à une variation de 1 % d’une variable x.' }
    ],
    formulas: [
      {
        label: 'Dérivée d’une fonction puissance et logarithme',
        expression: '(a·xⁿ)’ = a·n·xⁿ⁻¹   |   (ln x)’ = 1/x',
        symbols: [
          { symbol: 'a', meaning: 'Coefficient multiplicatif constant' },
          { symbol: 'n', meaning: 'Exposant réel' },
          { symbol: 'x', meaning: 'Variable (x > 0 pour ln x)' }
        ]
      },
      {
        label: 'Maximisation du profit (1 variable)',
        expression: 'π(Q) = RT(Q) − CT(Q)   ⇒   CPO : π’(Q*) = 0 ⇔ Rm(Q*) = Cm(Q*)   ;   CSO : π’’(Q*) < 0',
        symbols: [
          { symbol: 'π(Q)', meaning: 'Profit total pour une quantité Q' },
          { symbol: 'Rm = RT’', meaning: 'Recette marginale' },
          { symbol: 'Cm = CT’', meaning: 'Coût marginal' }
        ]
      },
      {
        label: 'Élasticité ponctuelle de y par rapport à x',
        expression: 'e_{y/x} = (dy/dx) · (x/y) = f’(x) · (x / f(x))',
        symbols: [
          { symbol: 'dy/dx', meaning: 'Dérivée de y par rapport à x' },
          { symbol: 'x, y', meaning: 'Valeurs au point étudié' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Maximiser le profit d’une petite fabrique de jus de bissap à Dakar',
        statement:
          'Une PME vend ses bouteilles de bissap à 500 FCFA pièce. Son coût total (en FCFA) pour Q bouteilles est CT(Q) = 20 000 + 100Q + 0,5Q². Trouvez la quantité Q* qui maximise son profit et le profit maximal.',
        steps: [
          'Recette totale : RT(Q) = 500Q. Donc Profit π(Q) = 500Q − (20 000 + 100Q + 0,5Q²) = −0,5Q² + 400Q − 20 000.',
          'Condition du premier ordre : π’(Q) = −Q + 400 = 0 ⇒ Q* = 400 bouteilles.',
          'Condition du second ordre : π’’(Q) = −1 < 0, il s’agit bien d’un MAXIMUM.',
          'Vérification par Rm = Cm : Rm = 500 ; Cm(Q) = 100 + Q. À Q* = 400 : Cm = 100 + 400 = 500 = Rm.',
          'Profit maximal : π(400) = −0,5(160 000) + 400(400) − 20 000 = −80 000 + 160 000 − 20 000 = 60 000 FCFA.'
        ],
        result: 'Q* = 400 bouteilles pour un profit maximal de 60 000 FCFA'
      },
      {
        title: 'Dérivées partielles d’une fonction d’utilité Cobb-Douglas',
        statement:
          'L’utilité d’un étudiant consommant x repas et y tickets de bus s’écrit U(x, y) = 4·x^0,5·y^0,5. Calculez les deux utilités marginales au point (x = 16 ; y = 9).',
        steps: [
          'Utilité marginale de x : ∂U/∂x = 4 × 0,5 × x^(−0,5) × y^0,5 = 2·(y/x)^0,5.',
          'Au point (16 ; 9) : ∂U/∂x = 2 × √(9/16) = 2 × (3/4) = 1,5.',
          'Utilité marginale de y : ∂U/∂y = 4 × 0,5 × x^0,5 × y^(−0,5) = 2·(x/y)^0,5.',
          'Au point (16 ; 9) : ∂U/∂y = 2 × √(16/9) = 2 × (4/3) ≈ 2,67.'
        ],
        result: 'Um(x) = 1,5 et Um(y) ≈ 2,67 au panier (16 ; 9)'
      },
      {
        title: 'Calcul de l’élasticité-prix d’une demande de farine',
        statement:
          'La demande de sacs de farine d’un grossiste est Q(P) = 1 000 − 0,04P (P en FCFA). Calculez l’élasticité-prix au prix P = 15 000 FCFA.',
        steps: [
          'Quantité demandée à P = 15 000 : Q = 1 000 − 0,04(15 000) = 1 000 − 600 = 400 sacs.',
          'Dérivée de la demande : dQ/dP = −0,04.',
          'Élasticité ponctuelle : e = (−0,04) × (15 000 / 400) = −0,04 × 37,5 = −1,5.',
          'Interprétation : si le prix du sac augmente de 1 %, la quantité demandée baisse de 1,5 % (demande élastique).'
        ],
        result: 'e = −1,5 (demande élastique au prix de 15 000 FCFA)'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Dériver la constante y comme si c’était zéro dans un produit x²y.',
        why: 'Quand y est multiplié par x, c’est un coefficient constant : (3x²)’ = 6x, donc (y·x²)’ = 2xy.',
        tip: 'Seule une constante additionnée (+ y) a une dérivée nulle ; une constante multipliée reste devant !'
      },
      {
        mistake: 'Oublier la condition du second ordre (CSO).',
        why: 'f’(x) = 0 peut donner un minimum au lieu d’un maximum (ou un point d’inflexion).',
        tip: 'Vérifie toujours le signe de f’’(x*) : < 0 = Max, > 0 = Min.'
      },
      {
        mistake: 'Inverser la fraction dans l’élasticité (écrire y/x au lieu de x/y).',
        why: 'Cela détruit la formule et donne des pourcentages totalement faux.',
        tip: 'Pense : « variation relative de y divisée par variation relative de x » → (dy/y) / (dx/x) = (dy/dx)·(x/y).'
      }
    ],
    tdExercise: {
      title: 'Coût moyen minimal et élasticité d’un transporteur routier',
      scenario:
        'Une société de transport Dakar–Mbour supporte un coût total (en milliers de FCFA) CT(Q) = 400 + 20Q + Q² où Q est le nombre de voyages par semaine.',
      data: [
        { label: 'Coût total', value: 'CT(Q) = 400 + 20Q + Q²' },
        { label: 'Unité monétaire', value: 'milliers de FCFA' }
      ],
      questions: [
        'Déterminer l’expression du coût marginal Cm(Q) et du coût moyen CM(Q) = CT(Q)/Q.',
        'Trouver le nombre de voyages Q* qui minimise le coût moyen CM(Q) et vérifier la CSO.',
        'Vérifier qu’en ce point Q*, le coût marginal est exactement égal au coût moyen.',
        'Calculer le coût moyen minimal en FCFA réels par voyage.'
      ],
      correction: [
        '1. Cm(Q) = CT’(Q) = 20 + 2Q. CM(Q) = CT(Q)/Q = 400/Q + 20 + Q.',
        '2. CPO : CM’(Q) = −400/Q² + 1 = 0 ⇒ Q² = 400 ⇒ Q* = 20 voyages (on garde Q > 0). CSO : CM’’(Q) = 800/Q³ > 0, donc c’est bien un MINIMUM.',
        '3. À Q* = 20 : Cm(20) = 20 + 2(20) = 60. CM(20) = 400/20 + 20 + 20 = 60. On vérifie bien Cm(Q*) = CM(Q*).',
        '4. Comme l’unité est le millier de FCFA, le coût moyen minimal est 60 × 1 000 = 60 000 FCFA par voyage.'
      ]
    },
    example: {
      title: 'Synthèse — Dérivée et optimum de profit',
      context: 'Maximisation du profit d’une boutique de jus locaux.',
      data: [
        { label: 'Profit', value: 'π(Q) = −0,5Q² + 400Q − 20 000' }
      ],
      calculation: ['π’(Q) = −Q + 400 = 0 ⇒ Q* = 400', 'π’’(Q) = −1 < 0 (Maximum)'],
      conclusion: 'Le profit est maximal pour 400 bouteilles.'
    },
    takeaways: [
      'En économie, la dérivée première traduit presque toujours une grandeur marginale (Cm, Rm, Um).',
      'Dans une dérivée partielle ∂f/∂x, toutes les autres variables sont traitées comme des constantes.',
      'Une constante additionnée a une dérivée nulle ; une constante multipliée reste facteur.',
      'Condition du 1er ordre (CPO) : f’(x*) = 0 pour localiser un extremum.',
      'Condition du 2nd ordre (CSO) : f’’(x*) < 0 pour un maximum, f’’(x*) > 0 pour un minimum.',
      'Le profit est maximal lorsque la recette marginale égale le coût marginal (Rm = Cm).',
      'Le coût moyen est minimal lorsqu’il est égal au coût marginal (CM = Cm).',
      'L’élasticité n’a pas d’unité et mesure une variation en pourcentage.'
    ],
    quizQuestions: [
      { id: 'micro3-q1', subjectId: 'microeconomie', question: 'La dérivée de CT(Q) = 50 000 + 800Q + 2Q² est :', options: ['50 000 + 800 + 4Q', '800 + 4Q', '800Q + 2Q', '4Q'], correctIndex: 1, explanation: 'La dérivée d’une constante (50 000) est 0 ; celle de 800Q est 800 ; celle de 2Q² est 4Q.' },
      { id: 'micro3-q2', subjectId: 'microeconomie', question: 'En économie, la dérivée du coût total par rapport à Q s’appelle :', options: ['Le coût fixe', 'Le coût moyen', 'Le coût marginal', 'Le chiffre d’affaires'], correctIndex: 2, explanation: 'Cm(Q) = CT’(Q).' },
      { id: 'micro3-q3', subjectId: 'microeconomie', question: 'Pour U(x, y) = 3x²y, quelle est la dérivée partielle ∂U/∂x ?', options: ['3x²', '6xy', '6x', '3y'], correctIndex: 1, explanation: 'On dérive x² en 2x et on garde la constante 3y : 3y × 2x = 6xy.' },
      { id: 'micro3-q4', subjectId: 'microeconomie', question: 'Un point x* vérifiant f’(x*) = 0 et f’’(x*) < 0 est :', options: ['Un minimum local', 'Un maximum local', 'Un coût fixe', 'Impossible à déterminer'], correctIndex: 1, explanation: 'Une dérivée seconde négative indique une fonction concave donc un maximum.' },
      { id: 'micro3-q5', subjectId: 'microeconomie', question: 'Quelle est la dérivée de f(x) = ln(x) pour x > 0 ?', options: ['x', '1/x', 'e^x', '0'], correctIndex: 1, explanation: 'La dérivée usuelle de ln(x) est 1/x.' },
      { id: 'micro3-q6', subjectId: 'microeconomie', question: 'L’élasticité d’une fonction mesure :', options: ['Une variation en FCFA', 'Une variation en pourcentage sans unité', 'Le bénéfice net', 'Le coût fixe moyen'], correctIndex: 1, explanation: 'Elle exprime le % de variation de y pour 1 % de variation de x.' },
      { id: 'micro3-q7', subjectId: 'microeconomie', question: 'Si Q(P) = 100 − 2P, quelle est la pente de la demande ?', options: ['100', '2', '−2', '−50'], correctIndex: 2, explanation: 'Le coefficient devant P est −2.' },
      { id: 'micro3-q8', subjectId: 'microeconomie', question: 'Si la recette marginale est supérieure au coût marginal (Rm > Cm), l’entreprise a intérêt à :', options: ['Fermer immédiatement', 'Réduire sa production', 'Augmenter sa production', 'Ne rien changer'], correctIndex: 2, explanation: 'Chaque unité supplémentaire rapporte plus qu’elle ne coûte.' },
      { id: 'micro3-q9', subjectId: 'microeconomie', question: 'Quelle est la dérivée de f(x) = 6·x^0,5 ?', options: ['3·x^(−0,5)', '6·x^(−0,5)', '3·x^0,5', '12·x'], correctIndex: 0, explanation: '6 × 0,5 × x^(0,5−1) = 3·x^(−0,5).' },
      { id: 'micro3-q10', subjectId: 'microeconomie', question: 'Le coût moyen CM(Q) s’obtient par :', options: ['CT’(Q)', 'CT(Q) / Q', 'RT(Q) − CT(Q)', 'CF × Q'], correctIndex: 1, explanation: 'C’est le coût total divisé par le nombre d’unités produites.' }
    ]
  },

  // =========================================================================
  // MICROÉCONOMIE — CHAPITRE 4
  // =========================================================================
  {
    id: 'micro-ch4',
    subjectId: 'microeconomie',
    order: 4,
    title: 'Les fondements de la théorie du consommateur',
    readTimeMinutes: 14,
    introduction:
      'Chaque début de mois, un ménage sénégalais dispose d’un revenu limité — salaire, bourse ou recettes commerciales — et doit répartir cette somme entre alimentation, transport, loyer, éducation et communication. Comment expliquer scientifiquement ces choix ? La théorie du consommateur part d’un constat simple : le consommateur choisit le meilleur panier parmi tous ceux qu’il peut se payer. Ce chapitre étudie les deux piliers de ce choix : ce que le consommateur VEUT (ses préférences) et ce qu’il PEUT acheter (sa contrainte budgétaire).',
    objectives: [
      'Définir un panier de biens et l’ensemble de consommation.',
      'Connaître et expliquer les axiomes des préférences rationnelles (complétude, réflexivité, transitivité, non-saturation, convexité).',
      'Écrire, tracer et interpréter la droite de budget et sa pente (prix relatif).',
      'Analyser l’effet d’une variation du revenu ou des prix sur la droite de budget.',
      'Distinguer l’approche cardinale et l’approche ordinale des préférences.'
    ],
    sections: [
      {
        heading: 'I. L’ensemble de consommation et les préférences',
        paragraphs: [
          'Pour simplifier l’analyse, on suppose souvent que le consommateur choisit entre deux biens (X et Y), par exemple des repas au restaurant (X) et des recharges internet/téléphone (Y). Un panier de biens est simplement un couple de quantités positives ou nulles (x, y). L’ensemble de tous les paniers physiquement envisageables forme l’ensemble de consommation (ℝ₊²).',
          'Face à deux paniers A et B, le consommateur est capable de les comparer grâce à sa relation de préférence : il préfère strictement A à B (A ≻ B), il est indifférent entre A et B (A ~ B), ou il préfère faiblement A à B (A ≽ B, « au moins aussi bon »).'
        ],
        subsections: [
          {
            title: 'A. Les axiomes de rationalité du consommateur',
            paragraphs: [
              '1. Complétude : face à n’importe quels paniers A et B, le consommateur sait toujours se prononcer (soit A ≽ B, soit B ≽ A, soit les deux = indifférence). Il n’est jamais indécis.\n2. Réflexivité : tout panier est au moins aussi bon que lui-même (A ≽ A).\n3. Transitivité : c’est le cœur de la cohérence logique. Si A ≽ B et B ≽ C, alors obligatoirement A ≽ C. Sans transitivité, un consommateur tournerait en rond sans pouvoir choisir.\n4. Non-saturation (monotonie) : pour les biens désirables, « plus est toujours préféré à moins ». Un panier contenant plus de X et au moins autant de Y est strictement préféré.\n5. Convexité : les consommateurs préfèrent généralement la diversité aux extrêmes. Une moyenne pondérée entre deux paniers jugés équivalents est au moins aussi appréciée que les paniers extrêmes.'
            ]
          },
          {
            title: 'B. Utilité cardinale vs Utilité ordinale',
            paragraphs: [
              'Au XIXᵉ siècle, les premiers économistes (approche cardinale) imaginaient qu’on pouvait mesurer le plaisir en « utils » chiffrés, comme on mesure un poids en kilos : dire qu’un plat de thiéboudienne procure exactement « 20 utils » et deux fois plus qu’un sandwich (« 10 utils »). Aujourd’hui, la microéconomie moderne adopte l’approche ordinale : on ne mesure pas l’intensité exacte du bonheur, on se contente de CLASSER les paniers par ordre de préférence (1ᵉʳ, 2ᵉ, 3ᵉ...). Une fonction d’utilité U(x, y) est donc simplement un outil numérique qui attribue un nombre plus élevé aux paniers préférés.'
            ]
          }
        ]
      },
      {
        heading: 'II. La contrainte budgétaire : ce que le consommateur peut acheter',
        paragraphs: [
          'Les désirs sont illimités, mais le portefeuille impose une limite stricte appelée contrainte budgétaire. Si le consommateur dispose d’un revenu R et fait face aux prix unitaires Px et Py, sa dépense totale ne peut pas dépasser R : Px·x + Py·y ≤ R. Grâce à l’hypothèse de non-saturation, un consommateur rationnel dépense intégralement son budget (dans un modèle statique sans épargne), ce qui donne l’équation de la droite de budget : Px·x + Py·y = R.'
        ],
        subsections: [
          {
            title: 'A. Interprétation géométrique de la droite de budget',
            paragraphs: [
              'En isolant y, la droite de budget s’écrit : y = (R/Py) − (Px/Py)·x. Son ordonnée à l’origine (R/Py) représente le nombre maximal d’unités de Y que le consommateur peut acheter s’il dépense tout son revenu en Y. Son abscisse à l’origine (R/Px) représente le maximum de X.',
              'Sa pente est −(Px/Py). Le rapport Px/Py s’appelle le prix relatif du bien X en unités de Y : il indique combien d’unités de Y le marché oblige à sacrifier pour acheter une unité supplémentaire de X. C’est donc le coût d’opportunité objectif imposé par les prix.'
            ]
          }
        ]
      },
      {
        heading: 'III. Déplacements de la droite de budget',
        paragraphs: [
          'Lorsque l’environnement économique change, l’ensemble budgétaire se transforme de trois manières typiques que vous devez savoir dessiner et expliquer sans hésitation :'
        ],
        subsections: [
          {
            title: 'A. Variation du revenu (prix constants)',
            paragraphs: [
              'Si le revenu R augmente (bourse revalorisée, prime salariale) sans que les prix bougent, la droite de budget se déplace parallèlement vers le haut (et vers la droite). La pente −Px/Py ne change pas car les prix relatifs sont inchangés. Si le revenu baisse, la droite se déplace parallèlement vers l’origine.'
            ]
          },
          {
            title: 'B. Variation d’un seul prix (pivotement)',
            paragraphs: [
              'Si le prix Px baisse tandis que R et Py restent constants, l’abscisse maximale R/Px augmente, mais l’ordonnée maximale R/Py ne bouge pas. La droite pivote donc vers l’extérieur autour de son point fixe vertical (0 ; R/Py) : la pente devient moins raide. À l’inverse, une hausse de Px fait pivoter la droite vers l’intérieur.'
            ]
          },
          {
            title: 'C. Variation proportionnelle de tous les prix et du revenu',
            paragraphs: [
              'Si tous les prix (Px et Py) ET le revenu R doublent simultanément (inflation parfaitement compensée par les salaires), alors (2R)/(2Px) = R/Px et (2Px)/(2Py) = Px/Py : la droite de budget ne bouge absolument pas ! Le pouvoir d’achat réel est identique. Ne pas croire qu’un doublement nominal des salaires enrichit quand les prix doublent aussi s’appelle l’absence d’illusion monétaire.'
            ]
          }
        ]
      }
    ],
    definitions: [
      { term: 'Panier de biens', meaning: 'Combinaison précise de quantités de biens (x, y) consommées par un individu sur une période donnée.' },
      { term: 'Transitivité', meaning: 'Axiome de cohérence : si le consommateur préfère A à B et B à C, il doit préférer A à C.' },
      { term: 'Non-saturation', meaning: 'Hypothèse selon laquelle le consommateur préfère toujours disposer d’une plus grande quantité d’un bien désirable.' },
      { term: 'Utilité ordinale', meaning: 'Approche moderne où l’utilité sert uniquement à classer les paniers (1er, 2e, etc.), sans mesurer l’intensité absolue du plaisir.' },
      { term: 'Droite de budget', meaning: 'Ensemble des paniers (x, y) qui épuisent exactement le revenu disponible R : Px·x + Py·y = R.' },
      { term: 'Prix relatif (Px/Py)', meaning: 'Taux d’échange imposé par le marché : nombre d’unités de Y à sacrifier pour acheter 1 unité supplémentaire de X.' }
    ],
    formulas: [
      {
        label: 'Droite de budget (forme implicite et explicite)',
        expression: 'Px·x + Py·y = R   ⇔   y = (R / Py) − (Px / Py)·x',
        symbols: [
          { symbol: 'R', meaning: 'Revenu ou budget total disponible (en FCFA)' },
          { symbol: 'Px, Py', meaning: 'Prix unitaires respectifs des biens X et Y' },
          { symbol: 'x, y', meaning: 'Quantités achetées des biens X et Y' },
          { symbol: 'Px / Py', meaning: 'Prix relatif de X en unités de Y (coût d’opportunité)' }
        ]
      },
      {
        label: 'Paniers extrêmes (intersections avec les axes)',
        expression: 'x_max = R / Px   ;   y_max = R / Py',
        symbols: [
          { symbol: 'x_max', meaning: 'Quantité maximale de X si y = 0' },
          { symbol: 'y_max', meaning: 'Quantité maximale de Y si x = 0' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Budget mensuel d’un étudiant entre repas et transport à Dakar',
        statement:
          'Awa dispose de 30 000 FCFA par mois pour ses repas (prix Px = 1 000 FCFA) et ses trajets de transport (prix Py = 500 FCFA). Écrivez sa droite de budget, déterminez les paniers extrêmes et vérifiez si le panier (20 ; 25) est accessible.',
        steps: [
          'Équation de la droite : 1 000x + 500y = 30 000.',
          'Forme explicite : y = (30 000 / 500) − (1 000 / 500)x = 60 − 2x.',
          'Paniers extrêmes : si tout va en repas → x_max = 30 repas ; si tout va en transport → y_max = 60 trajets.',
          'Prix relatif : Px/Py = 1 000/500 = 2. Chaque repas supplémentaire coûte 2 trajets.',
          'Test du panier (20 ; 25) : dépense = 1 000(20) + 500(25) = 20 000 + 12 500 = 32 500 FCFA > 30 000 FCFA → inaccessible.'
        ],
        result: 'y = 60 − 2x ; max 30 repas ou 60 trajets ; le panier (20 ; 25) est inaccessible'
      },
      {
        title: 'Effet d’une hausse du prix du carburant sur le budget transport',
        statement:
          'Le mois suivant, le prix du trajet de Awa passe à Py2 = 600 FCFA (R = 30 000 et Px = 1 000 inchangés). Comment la droite de budget se modifie-t-elle ?',
        steps: [
          'Nouvelle équation : 1 000x + 600y = 30 000 ⇒ y = 50 − (1 000/600)x = 50 − 1,67x.',
          'Nouvelle ordonnée à l’origine : y_max = 30 000 / 600 = 50 trajets (au lieu de 60).',
          'L’abscisse à l’origine ne change pas : x_max = 30 repas.',
          'Conclusion géométrique : la droite pivote vers l’intérieur autour du point (30 ; 0).'
        ],
        result: 'Pivotement vers l’intérieur : y_max tombe de 60 à 50 trajets'
      },
      {
        title: 'Vérification de la transitivité des préférences',
        statement:
          'Un consommateur déclare préférer le panier A au panier B, préférer B au panier C, mais aussi préférer C au panier A. Ses préférences respectent-elles les axiomes de rationalité ?',
        steps: [
          'Par hypothèse : A ≻ B et B ≻ C.',
          'D’après l’axiome de transitivité, cela impose obligatoirement A ≻ C.',
          'Or il affirme C ≻ A, ce qui contredit directement la transitivité.',
          'Conséquence pratique : un tel consommateur est incohérent et ne peut pas maximiser son utilité.'
        ],
        result: 'Non : violation de l’axiome de transitivité (préférences irrationnelles)'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Déplacer la droite parallèlement lorsque seul un prix change.',
        why: 'Si un seul prix change, le pouvoir d’achat maximal sur l’autre bien reste inchangé.',
        tip: 'Seul un changement du revenu (ou de tous les prix dans la même proportion) provoque un déplacement parallèle.'
      },
      {
        mistake: 'Penser qu’un doublement du revenu ET des prix augmente le bien-être.',
        why: 'C’est l’illusion monétaire : le panier maximal possible reste exactement le même.',
        tip: 'Teste toujours les rapports R/Px et R/Py pour savoir si le pouvoir d’achat réel change.'
      },
      {
        mistake: 'Inverser la pente de la droite de budget en écrivant Py/Px.',
        why: 'Puisqu’on exprime y en fonction de x, le coefficient devant x est toujours −Px/Py.',
        tip: 'Divise toute l’équation Px·x + Py·y = R par Py pour retrouver la pente sans jamais te tromper.'
      }
    ],
    tdExercise: {
      title: 'Contrainte budgétaire d’un ménage à Saint-Louis',
      scenario:
        'Un ménage consacre 120 000 FCFA par mois à deux biens : le riz (sac de 25 kg à Px = 10 000 FCFA) et le poisson/viande (lot à Py = 5 000 FCFA).',
      data: [
        { label: 'Budget mensuel R', value: '120 000 FCFA' },
        { label: 'Prix du riz Px', value: '10 000 FCFA' },
        { label: 'Prix du poisson Py', value: '5 000 FCFA' }
      ],
      questions: [
        'Écrire l’équation de la droite de budget et représenter les deux intersections avec les axes.',
        'Quelle est la signification économique exacte de la pente de cette droite ?',
        'Le ménage peut-il acheter le panier (8 sacs ; 10 lots) ? Restera-t-il de l’argent ?',
        'L’État subventionne le riz : son prix baisse à 8 000 FCFA. Déterminer la nouvelle équation et l’évolution de l’ensemble budgétaire.',
        'Si le budget passe ensuite à 144 000 FCFA avec Px = 8 000 et Py = 5 000, comparer les nouvelles intersections.'
      ],
      correction: [
        '1. 10 000x + 5 000y = 120 000 ⇒ y = 24 − 2x. Intersections : x_max = 12 sacs ; y_max = 24 lots.',
        '2. Pente = −Px/Py = −2. Pour acheter 1 sac de riz supplémentaire, le ménage doit renoncer à 2 lots de poisson.',
        '3. Dépense pour (8 ; 10) : 10 000(8) + 5 000(10) = 80 000 + 50 000 = 130 000 FCFA > 120 000 FCFA. Non, il manque 10 000 FCFA.',
        '4. Nouvelle équation : 8 000x + 5 000y = 120 000 ⇒ y = 24 − 1,6x. x_max passe à 15 sacs tandis que y_max reste à 24 lots : pivotement vers l’extérieur.',
        '5. Avec R = 144 000 : x_max = 144 000 / 8 000 = 18 sacs ; y_max = 144 000 / 5 000 = 28,8 lots. La droite se déplace parallèlement vers l’extérieur (pente inchangée à −1,6).'
      ]
    },
    example: {
      title: 'Synthèse — Droite de budget étudiante',
      context: 'Budget mensuel repas / transport à Dakar.',
      data: [{ label: 'Budget R', value: '30 000 FCFA' }, { label: 'Px / Py', value: '1 000 / 500 = 2' }],
      calculation: ['y = 60 − 2x', 'x_max = 30 ; y_max = 60'],
      conclusion: 'Chaque repas coûte l’équivalent de 2 trajets de transport.'
    },
    takeaways: [
      'Un consommateur rationnel compare tous les paniers (complétude) sans se contredire (transitivité).',
      'L’axiome de non-saturation signifie qu’à qualité égale, plus est préféré à moins.',
      'La microéconomie moderne retient une approche ordinale : on classe les paniers sans mesurer un « bonheur absolu ».',
      'La droite de budget Px·x + Py·y = R sépare les paniers accessibles des paniers inaccessibles.',
      'La pente −Px/Py représente le prix relatif et mesure le coût d’opportunité objectif.',
      'Une hausse du revenu déplace la droite parallèlement vers l’extérieur.',
      'Une variation d’un seul prix fait pivoter la droite autour de l’intersection du bien dont le prix n’a pas bougé.',
      'Si R, Px et Py varient dans la même proportion, le pouvoir d’achat et la droite ne changent pas.'
    ],
    quizQuestions: [
      { id: 'micro4-q1', subjectId: 'microeconomie', question: 'Quel axiome interdit de préférer A à B, B à C et C à A ?', options: ['La non-saturation', 'La transitivité', 'La complétude', 'La réflexivité'], correctIndex: 1, explanation: 'La transitivité impose que A ≻ B et B ≻ C entraînent A ≻ C.' },
      { id: 'micro4-q2', subjectId: 'microeconomie', question: 'Dans l’approche ordinale, la fonction d’utilité sert à :', options: ['Mesurer exactement la joie en FCFA', 'Classer les paniers par ordre de préférence', 'Calculer la TVA', 'Déterminer le PIB'], correctIndex: 1, explanation: 'Seul l’ordre (plus grand / plus petit) compte.' },
      { id: 'micro4-q3', subjectId: 'microeconomie', question: 'Si R = 40 000, Px = 2 000 et Py = 1 000, quelle est la quantité maximale de X ?', options: ['10', '20', '40', '60'], correctIndex: 1, explanation: 'x_max = R / Px = 40 000 / 2 000 = 20.' },
      { id: 'micro4-q4', subjectId: 'microeconomie', question: 'Quelle est la pente de la droite de budget y = (R/Py) − (Px/Py)x ?', options: ['−Py/Px', '−Px/Py', 'R/Py', 'Px·Py'], correctIndex: 1, explanation: 'La pente vaut moins le prix relatif Px/Py.' },
      { id: 'micro4-q5', subjectId: 'microeconomie', question: 'Une hausse du revenu à prix constants entraîne :', options: ['Un pivotement autour de l’axe X', 'Un déplacement parallèle vers le haut', 'Une baisse de la pente', 'Aucun changement'], correctIndex: 1, explanation: 'La pente −Px/Py reste identique mais les deux quantités maximales augmentent.' },
      { id: 'micro4-q6', subjectId: 'microeconomie', question: 'Si Px baisse seul, la droite de budget :', options: ['Se déplace parallèlement', 'Pivote vers l’extérieur autour de (0 ; R/Py)', 'Pivote vers l’intérieur', 'Devient horizontale'], correctIndex: 1, explanation: 'On peut acheter plus de X sans changer le maximum de Y.' },
      { id: 'micro4-q7', subjectId: 'microeconomie', question: 'Si le revenu et tous les prix doublent simultanément :', options: ['Le consommateur est deux fois plus riche', 'Le consommateur est deux fois plus pauvre', 'La droite de budget ne bouge pas', 'La pente double'], correctIndex: 2, explanation: 'Les rapports R/Px, R/Py et Px/Py restent strictement identiques.' },
      { id: 'micro4-q8', subjectId: 'microeconomie', question: 'Croire qu’on s’enrichit quand salaire et prix doublent tous deux s’appelle :', options: ['L’efficacité parétienne', 'L’illusion monétaire', 'La non-saturation', 'La convexité'], correctIndex: 1, explanation: 'On confond valeur nominale (en FCFA) et pouvoir d’achat réel.' },
      { id: 'micro4-q9', subjectId: 'microeconomie', question: 'Un panier situé strictement sous la droite de budget :', options: ['Est inaccessible', 'Ne consomme pas tout le revenu', 'Est toujours préféré à tout panier sur la droite', 'Est impossible à définir'], correctIndex: 1, explanation: 'Px·x + Py·y < R : il reste du budget non dépensé.' },
      { id: 'micro4-q10', subjectId: 'microeconomie', question: 'La préférence pour la diversité plutôt que les paniers extrêmes correspond à l’axiome de :', options: ['Convexité', 'Transitivité', 'Réflexivité', 'Monotonie'], correctIndex: 0, explanation: 'La convexité traduit le goût pour les paniers mélangés.' }
    ]
  }
];
