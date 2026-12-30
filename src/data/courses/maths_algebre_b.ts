import { CourseChapter } from '../../types';

export const MATHS_ALGEBRE_B: CourseChapter[] = [
  // =========================================================================
  // MATHS ALGÈBRE — CHAPITRE 3
  // =========================================================================
  {
    id: 'alg-ch3',
    subjectId: 'maths-algebre',
    order: 3,
    title: 'Calcul matriciel',
    readTimeMinutes: 16,
    introduction:
      'Un tableau Excel de ventes par agence et par mois, les stocks d’une chaîne de boutiques à Dakar et Thiès, ou la matrice des prix de revient : dès que les données forment un tableau rectangulaire, on parle de MATRICE ! Ce chapitre couvre tout le calcul matriciel indispensable en DUT1 : addition, multiplication par un scalaire, produit matriciel, transposée, déterminant (2×2 et 3×3) et inverse d’une matrice.',
    objectives: [
      'Définir la taille (format n×p) d’une matrice et les matrices particulières (carrée, diagonale, identité, nulle).',
      'Effectuer additions, produits par un scalaire, transposées et produits matriciels (avec vérification des formats).',
      'Calculer le déterminant d’une matrice 2×2 et d’une matrice 3×3 (Sarrus / cofacteurs).',
      'Calculer l’inverse A⁻¹ d’une matrice carrée 2×2 inversible et vérifier A·A⁻¹ = I.'
    ],
    sections: [
      {
        heading: 'I. Formats et opérations de base',
        paragraphs: [
          'Une matrice A de format n×p est un tableau de n lignes et p colonnes. L’élément a_ij se trouve à la ligne i et à la colonne j. Si n = p, la matrice est carrée. La matrice identité Iₙ est carrée avec des 1 sur la diagonale principale et des 0 partout ailleurs (elle joue le rôle du nombre 1).',
          'Addition et soustraction ne sont possibles que si les deux matrices ont exactement le MÊME format (on opère terme à terme). La transposée Aᵀ échange les lignes et les colonnes de A.'
        ],
        matrixBlock: {
          label: 'Exemple de matrice 2×3 (2 boutiques × 3 produits)',
          rows: [
            ['120', '85', '40'],
            ['95', '110', '65']
          ]
        }
      },
      {
        heading: 'II. Le produit matriciel A × B',
        paragraphs: [
          'Pour multiplier A (n×p) par B (p×q), le nombre de COLONNES de A doit être égal au nombre de LIGNE de B ! Le résultat C = A·B a alors pour format n×q. Le coefficient c_ij s’obtient en multipliant terme à terme la ligne i de A par la colonne j de B puis en additionnant.',
          'Attention majeure : le produit matriciel n’est PAS commutatif en général (A·B ≠ B·A) !'
        ]
      },
      {
        heading: 'III. Déterminant et inverse d’une matrice carrée',
        paragraphs: [
          'Pour une matrice 2×2, le déterminant vaut det(A) = a·d − b·c. Une matrice carrée est INVERSIBLE si et seulement si det(A) ≠ 0 ! Pour inverser une 2×2 : on échange a et d, on change le signe de b et c, puis on divise tout par det(A).',
          'Pour une 3×3, on utilise la règle de Sarrus ou le développement par rapport à une ligne/colonne contenant beaucoup de zéros.'
        ]
      }
    ],
    definitions: [
      { term: 'Format (n×p)', meaning: 'Dimensions d’une matrice : n lignes et p colonnes.' },
      { term: 'Matrice identité (Iₙ)', meaning: 'Matrice carrée diagonale composée de 1 sur la diagonale et de 0 ailleurs : A·I = I·A = A.' },
      { term: 'Transposée (Aᵀ)', meaning: 'Matrice obtenue en transformant les lignes de A en colonnes.' },
      { term: 'Matrice inversible', meaning: 'Matrice carrée telle qu’il existe A⁻¹ vérifiant A·A⁻¹ = I. Condition : det(A) ≠ 0.' }
    ],
    formulas: [
      { label: 'Condition et format du produit matriciel', expression: 'A_(n×p) × B_(p×q) = C_(n×q)', symbols: [{ symbol: 'p', meaning: 'Colonnes de A = Lignes de B (condition indispensable)' }] },
      { label: 'Déterminant et inverse d’une matrice 2×2', expression: 'det([[a,b],[c,d]]) = ad − bc   |   A⁻¹ = [1 / (ad − bc)] · [[d, −b], [−c, a]]', symbols: [{ symbol: 'ad − bc ≠ 0', meaning: 'Condition d’inversibilité' }] }
    ],
    workedExamples: [
      {
        title: 'Calcul du chiffre d’affaires de 2 boutiques par produit matriciel',
        statement:
          'Quantités vendues Q (2 boutiques × 3 produits : riz, huile, sucre) = [[10, 5, 20], [8, 12, 15]] et prix unitaires P (3×1) = [[20 000], [15 000], [1 000]]. Calculez le CA de chaque boutique via Q × P.',
        steps: [
          'Formats : Q est (2×3) et P est (3×1) → produit possible, résultat (2×1).',
          'Boutique 1 : 10(20 000) + 5(15 000) + 20(1 000) = 200 000 + 75 000 + 20 000 = 295 000 FCFA.',
          'Boutique 2 : 8(20 000) + 12(15 000) + 15(1 000) = 160 000 + 180 000 + 15 000 = 355 000 FCFA.'
        ],
        result: 'CA = [[295 000], [355 000]] FCFA'
      },
      {
        title: 'Inversion d’une matrice 2×2 et vérification',
        statement: 'Soit A = [[3, 2], [1, 4]]. Calculez det(A), A⁻¹ et vérifiez que A·A⁻¹ = I₂.',
        steps: [
          'det(A) = 3×4 − 2×1 = 12 − 2 = 10 ≠ 0 (inversible).',
          'A⁻¹ = (1/10) · [[4, −2], [−1, 3]] = [[0,4, −0,2], [−0,1, 0,3]].',
          'Vérification ligne 1 : (3)(0,4)+(2)(−0,1) = 1,2−0,2 = 1 ; (3)(−0,2)+(2)(0,3) = 0.',
          'Vérification ligne 2 : (1)(0,4)+(4)(−0,1) = 0 ; (1)(−0,2)+(4)(0,3) = 1.'
        ],
        result: 'det(A) = 10 et A⁻¹ = [[0,4, −0,2], [−0,1, 0,3]]'
      },
      {
        title: 'Calcul d’un déterminant 3×3',
        statement: 'Calculez det(M) pour M = [[2, 1, 0], [3, 4, 1], [1, 0, 2]].',
        steps: [
          'Développement suivant la ligne 1 (car elle contient un 0) :',
          'det(M) = 2·det([[4,1],[0,2]]) − 1·det([[3,1],[1,2]]) + 0.',
          'det(M) = 2(8 − 0) − 1(6 − 1) = 16 − 5 = 11.'
        ],
        result: 'det(M) = 11 (donc M est inversible)'
      }
    ],
    commonMistakes: [
      { mistake: 'Multiplier deux matrices terme à terme comme une addition.', why: 'Le produit suit obligatoirement la règle « ligne × colonne ».', tip: 'Utilise le geste : doigt gauche avance sur la ligne, doigt droit descend sur la colonne.' },
      { mistake: 'Croire que A·B = B·A.', why: 'Souvent l’un des deux produits n’existe même pas ou donne un résultat différent.', tip: 'Respecte strictement l’ordre écrit.' },
      { mistake: 'Oublier d’inverser le signe de b et c lors de l’inversion d’une 2×2.', why: 'Inverser seulement a et d ne donne pas l’identité.', tip: 'Vérifie toujours la 1re ligne de A·A⁻¹ = (1, 0).' }
    ],
    tdExercise: {
      title: 'Coûts et bénéfices de 2 ateliers via calcul matriciel',
      scenario:
        'Soit A = [[2, 1], [1, 3]] et B = [[4, −1], [2, 5]].',
      data: [{ label: 'Matrice A', value: '[[2, 1], [1, 3]]' }, { label: 'Matrice B', value: '[[4, −1], [2, 5]]' }],
      questions: [
        'Calculer A + B et 2A − B.',
        'Calculer A·B puis B·A et vérifier la non-commutativité.',
        'Calculer det(A) et A⁻¹.',
        'Déterminer (A·B)ᵀ.'
      ],
      correction: [
        '1. A+B = [[6, 0], [3, 8]]. 2A−B = [[4−4, 2−(−1)], [2−2, 6−5]] = [[0, 3], [0, 1]].',
        '2. A·B = [[2·4+1·2, 2·(−1)+1·5], [1·4+3·2, 1·(−1)+3·5]] = [[10, 3], [10, 14]]. B·A = [[7, 1], [9, 17]]. On voit bien A·B ≠ B·A.',
        '3. det(A) = 6 − 1 = 5. A⁻¹ = (1/5)·[[3, −1], [−1, 2]] = [[0,6, −0,2], [−0,2, 0,4]].',
        '4. (A·B)ᵀ = [[10, 10], [3, 14]].'
      ]
    },
    example: {
      title: 'Synthèse — Produit Quantités × Prix',
      context: 'Calcul rapide du CA multi-boutiques.',
      data: [{ label: 'Formats', value: 'Q(2×3) × P(3×1)' }],
      calculation: ['CA1 = 295 000 FCFA', 'CA2 = 355 000 FCFA'],
      conclusion: 'Le calcul matriciel automatise les tableaux de gestion.'
    },
    takeaways: [
      'A_(n×p) possède n lignes et p colonnes.',
      'Addition possible uniquement si les matrices ont le même format.',
      'Produit A·B possible ssi nb colonnes de A = nb lignes de B.',
      'En général, A·B ≠ B·A (non-commutativité).',
      '(A·B)ᵀ = Bᵀ·Aᵀ (attention à l’inversion d’ordre !).',
      'Une matrice carrée est inversible ssi det(A) ≠ 0.',
      'det([[a,b],[c,d]]) = ad − bc.',
      'A⁻¹ (2×2) = [1/(ad−bc)] · [[d, −b], [−c, a]].'
    ],
    quizQuestions: [
      { id: 'alg3-q1', subjectId: 'maths-algebre', question: 'Si A est (2×3) et B est (3×4), le format de A·B est :', options: ['(3×3)', '(2×4)', '(4×2)', 'Impossible'], correctIndex: 1, explanation: 'On garde lignes de A (2) et colonnes de B (4).' },
      { id: 'alg3-q2', subjectId: 'maths-algebre', question: 'Le déterminant de [[5, 2], [3, 4]] est :', options: ['26', '14', '2', '−14'], correctIndex: 1, explanation: '5×4 − 2×3 = 20 − 6 = 14.' },
      { id: 'alg3-q3', subjectId: 'maths-algebre', question: 'Une matrice carrée est inversible ssi :', options: ['det(A) = 0', 'det(A) ≠ 0', 'det(A) = 1 uniquement', 'A est nulle'], correctIndex: 1, explanation: 'Un déterminant nul rend la division par det impossible.' },
      { id: 'alg3-q4', subjectId: 'maths-algebre', question: 'Que vaut A·I (où I est la matrice identité) ?', options: ['0', 'I', 'A', 'A²'], correctIndex: 2, explanation: 'I est l’élément neutre du produit matriciel.' },
      { id: 'alg3-q5', subjectId: 'maths-algebre', question: 'Si A = [[1, 2], [3, 4]], sa transposée Aᵀ est :', options: ['[[4, 3], [2, 1]]', '[[1, 3], [2, 4]]', '[[−1, −2], [−3, −4]]', '[[1, 2], [3, 4]]'], correctIndex: 1, explanation: 'Les lignes deviennent colonnes.' },
      { id: 'alg3-q6', subjectId: 'maths-algebre', question: 'En général, pour deux matrices carrées A et B :', options: ['A·B = B·A toujours', 'A·B ≠ B·A en général', 'A + B ≠ B + A', 'det(A+B) = det(A)+det(B)'], correctIndex: 1, explanation: 'Le produit matriciel n’est pas commutatif.' },
      { id: 'alg3-q7', subjectId: 'maths-algebre', question: 'Laquelle n’est PAS inversible ?', options: ['[[1,0],[0,1]]', '[[2,4],[1,2]]', '[[3,1],[0,2]]', '[[1,2],[3,4]]'], correctIndex: 1, explanation: 'det = 2×2 − 4×1 = 0.' },
      { id: 'alg3-q8', subjectId: 'maths-algebre', question: 'Peut-on multiplier une matrice (2×3) par une matrice (2×3) ?', options: ['Oui', 'Non (3 ≠ 2)', 'Seulement si positives', 'Toujours'], correctIndex: 1, explanation: 'Le nombre de colonnes (3) ne vaut pas le nombre de lignes (2).' },
      { id: 'alg3-q9', subjectId: 'maths-algebre', question: 'Que vaut (A·B)ᵀ ?', options: ['Aᵀ·Bᵀ', 'Bᵀ·Aᵀ', 'A·B', 'A⁻¹·B⁻¹'], correctIndex: 1, explanation: 'La transposée inverse l’ordre du produit.' },
      { id: 'alg3-q10', subjectId: 'maths-algebre', question: 'Que vaut det(I₃) ?', options: ['0', '1', '3', '9'], correctIndex: 1, explanation: 'Produit des éléments diagonaux : 1×1×1 = 1.' }
    ]
  },

  // =========================================================================
  // MATHS ALGÈBRE — CHAPITRE 4
  // =========================================================================
  {
    id: 'alg-ch4',
    subjectId: 'maths-algebre',
    order: 4,
    title: 'Résolution matricielle d’un système linéaire',
    readTimeMinutes: 16,
    introduction:
      'Quand une entreprise vend 3 produits avec 3 contraintes (heures machine, budget matières, main-d’œuvre), ou quand on équilibre un marché à 3 biens interdépendants, les substitutions manuelles deviennent longues et sources d’erreurs. La forme matricielle A·X = B permet de résoudre proprement n’importe quel système linéaire par trois méthodes complémentaires : l’inverse A⁻¹, la méthode de Cramer et le pivot de Gauss.',
    objectives: [
      'Écrire tout système linéaire sous la forme matricielle A·X = B.',
      'Résoudre un système de Cramer par inversion matricielle : X = A⁻¹·B.',
      'Appliquer les formules de Cramer à l’aide des déterminants.',
      'Utiliser l’algorithme du pivot de Gauss pour résoudre un système 3×3.'
    ],
    sections: [
      {
        heading: 'I. Écriture matricielle A·X = B et systèmes de Cramer',
        paragraphs: [
          'Tout système linéaire de n équations à n inconnues s’écrit A·X = B, où A est la matrice des coefficients (n×n), X est le vecteur colonne des inconnues et B le vecteur colonne des seconds membres. Le système est dit de Cramer si det(A) ≠ 0 : il admet alors une SOLUTION UNIQUE !'
        ],
        matrixBlock: {
          label: 'Écriture matricielle d’un système linéaire 2×2',
          rows: [
            ['a₁₁', 'a₁₂'],
            ['a₂₁', 'a₂₂']
          ],
          rhs: ['b₁', 'b₂']
        }
      },
      {
        heading: 'II. Méthodes de résolution : inverse, Cramer et pivot de Gauss',
        paragraphs: [
          '1. Par inversion matricielle : si det(A) ≠ 0, on multiplie à gauche par A⁻¹ → X = A⁻¹·B. Très utile quand B change souvent (on ne calcule A⁻¹ qu’une seule fois !).\n2. Par les formules de Cramer : chaque inconnue x_i vaut det(A_i) / det(A), où A_i est obtenue en remplaçant la colonne i de A par le vecteur B.\n3. Par le pivot de Gauss : on écrit la matrice augmentée [A | B] et on effectue des opérations sur les lignes (échange, multiplication non nulle, ajout d’un multiple d’une ligne à une autre) pour faire apparaître des zéros sous la diagonale (forme triangulaire), puis on remonte les calculs.'
        ]
      },
      {
        heading: 'III. Cas des systèmes sans solution ou à infinité de solutions',
        paragraphs: [
          'Lorsque det(A) = 0, le système n’est pas de Cramer. L’application du pivot de Gauss révèle alors soit une impossibilité (ligne du type 0 = 5 → aucune solution, système incompatible), soit une équation redondante (ligne 0 = 0 → infinité de solutions dépendant d’un paramètre).'
        ]
      }
    ],
    definitions: [
      { term: 'Système de Cramer', meaning: 'Système carré (n équations, n inconnues) dont le déterminant det(A) ≠ 0 : il admet une unique solution.' },
      { term: 'Matrice augmentée [A | B]', meaning: 'Tableau regroupant la matrice des coefficients A et le second membre B pour appliquer le pivot de Gauss.' },
      { term: 'Pivot de Gauss', meaning: 'Méthode d’élimination successive transformant A en matrice triangulaire supérieure.' }
    ],
    formulas: [
      { label: 'Solution par matrice inverse (det(A) ≠ 0)', expression: 'A·X = B   ⇒   X = A⁻¹ · B', symbols: [{ symbol: 'A⁻¹', meaning: 'Inverse de la matrice A' }, { symbol: 'B', meaning: 'Vecteur colonne des seconds membres' }] },
      { label: 'Formules de Cramer', expression: 'x_i = det(A_i) / det(A)', symbols: [{ symbol: 'A_i', meaning: 'Matrice A dont la iᵉ colonne est remplacée par B' }] }
    ],
    workedExamples: [
      {
        title: 'Plan de production d’une menuiserie (inversion matricielle)',
        statement:
          'Tables (x) : 2 h découpe, 1 h vernis. Chaises (y) : 1 h découpe, 2 h vernis. Disponibilités hebdomadaires : 80 h découpe et 70 h vernis. Résolvez A·X = B par A⁻¹.',
        steps: [
          'Système : 2x + y = 80 ; x + 2y = 70. Soit A = [[2,1],[1,2]], B = [[80],[70]].',
          'det(A) = 4 − 1 = 3 ≠ 0. Donc A⁻¹ = (1/3)·[[2, −1], [−1, 2]].',
          'X = A⁻¹·B = (1/3)·[[2(80)−70], [−80+2(70)]] = (1/3)·[[90], [60]] = [[30], [20]].'
        ],
        result: 'x = 30 tables et y = 20 chaises'
      },
      {
        title: 'Résolution du même problème par les formules de Cramer',
        statement: 'Retrouvez (x, y) pour 2x + y = 80 et x + 2y = 70 à l’aide de Cramer.',
        steps: [
          'det(A) = 2×2 − 1×1 = 3.',
          'x = det([[80,1],[70,2]]) / 3 = (160 − 70) / 3 = 90 / 3 = 30.',
          'y = det([[2,80],[1,70]]) / 3 = (140 − 80) / 3 = 60 / 3 = 20.'
        ],
        result: 'x = 30 tables et y = 20 chaises'
      },
      {
        title: 'Système 3×3 résolu par le pivot de Gauss',
        statement: 'Résolvez : x + y + z = 6 ; 2x + y − z = 1 ; x − y + 2z = 5.',
        steps: [
          'Élimination de x : L2 ← L2 − 2L1 ⇒ −y − 3z = −11 ; L3 ← L3 − L1 ⇒ −2y + z = −1.',
          'Élimination de y : L3 ← L3 − 2L2 ⇒ 7z = 21 ⇒ z = 3.',
          'Remontée dans L2 : −y − 9 = −11 ⇒ y = 2.',
          'Remontée dans L1 : x + 2 + 3 = 6 ⇒ x = 1.'
        ],
        result: 'Solution unique : (x, y, z) = (1, 2, 3)'
      }
    ],
    commonMistakes: [
      { mistake: 'Multiplier B·A⁻¹ au lieu de A⁻¹·B.', why: 'Le produit matriciel n’est pas commutatif et B·A⁻¹ n’est même pas défini.', tip: 'A est à gauche de X, donc A⁻¹ va toujours à GAUCHE de B.' },
      { mistake: 'Remplacer la mauvaise colonne dans Cramer.', why: 'Remplacer la colonne 1 par B donne x₁ (et jamais x₂).', tip: 'Colonne i remplacée = inconnue i.' },
      { mistake: 'Oublier de vérifier la solution trouvée dans toutes les équations.', why: 'Une erreur de signe dans Gauss se propage dans la remontée.', tip: 'Remplace (x, y, z) dans L1, L2 et L3 à la fin.' }
    ],
    tdExercise: {
      title: 'Équilibre multi-produits d’une PME de cosmétiques à Dakar',
      scenario:
        'Un laboratoire fabrique 3 produits (savon x, huile y, crème z) respectant les ressources : x + y + z = 100 ; 2x + y + 3z = 210 ; x + 2y + z = 130.',
      data: [{ label: 'Équation 1', value: 'x + y + z = 100' }, { label: 'Équation 2', value: '2x + y + 3z = 210' }, { label: 'Équation 3', value: 'x + 2y + z = 130' }],
      questions: [
        'Écrire le système sous la forme matricielle A·X = B.',
        'Résoudre le système par le pivot de Gauss.',
        'Vérifier la solution dans les 3 équations initiales.'
      ],
      correction: [
        '1. A = [[1,1,1],[2,1,3],[1,2,1]], X = [[x],[y],[z]], B = [[100],[210],[130]].',
        '2. L2 ← L2 − 2L1 : −y + z = 10. L3 ← L3 − L1 : y = 30 ! Remontée dans L2 : −30 + z = 10 ⇒ z = 40. Dans L1 : x + 30 + 40 = 100 ⇒ x = 30.',
        '3. Vérification : 30+30+40=100 ; 60+30+120=210 ; 30+60+40=130. Parfait !'
      ]
    },
    example: {
      title: 'Synthèse — Système de production par Cramer',
      context: '2x + y = 80 et x + 2y = 70.',
      data: [{ label: 'det(A)', value: '3' }],
      calculation: ['x = 90/3 = 30', 'y = 60/3 = 20'],
      conclusion: 'Solution unique en deux déterminants.'
    },
    takeaways: [
      'Tout système linéaire s’écrit A·X = B.',
      'Le système est de Cramer ssi det(A) ≠ 0 (solution unique).',
      'Par inverse : X = A⁻¹·B (toujours A⁻¹ à gauche !).',
      'Par Cramer : x_i = det(A_i) / det(A).',
      'Le pivot de Gauss triangule la matrice augmentée [A | B] puis remonte les inconnues.',
      'Si det(A) = 0 : soit 0 solution (ligne 0 = c ≠ 0), soit une infinité (ligne 0 = 0).',
      'Toujours vérifier la solution finale dans toutes les équations.',
      'En gestion, A⁻¹ est précieuse quand les stocks B varient d’une semaine à l’autre.'
    ],
    quizQuestions: [
      { id: 'alg4-q1', subjectId: 'maths-algebre', question: 'La solution de A·X = B lorsque det(A) ≠ 0 est :', options: ['X = B·A⁻¹', 'X = A⁻¹·B', 'X = A·B', 'X = B/A'], correctIndex: 1, explanation: 'On multiplie à gauche par A⁻¹.' },
      { id: 'alg4-q2', subjectId: 'maths-algebre', question: 'Un système carré est de Cramer ssi :', options: ['det(A) = 0', 'det(A) ≠ 0', 'B = 0', 'A est identité'], correctIndex: 1, explanation: 'Garantit l’existence et l’unicité de la solution.' },
      { id: 'alg4-q3', subjectId: 'maths-algebre', question: 'Dans les formules de Cramer, x₂ vaut :', options: ['det(A) / det(A₂)', 'det(A₂) / det(A)', 'det(A₁) / det(A)', 'det(B) / det(A)'], correctIndex: 1, explanation: 'On remplace la 2ᵉ colonne de A par B.' },
      { id: 'alg4-q4', subjectId: 'maths-algebre', question: 'Si Gauss aboutit à une ligne [0  0  0 | 7], le système a :', options: ['Une solution unique', 'Aucune solution', 'Une infinité de solutions', 'Deux solutions'], correctIndex: 1, explanation: '0 = 7 est impossible.' },
      { id: 'alg4-q5', subjectId: 'maths-algebre', question: 'Si Gauss aboutit à une ligne [0  0  0 | 0] (avec 3 inconnues et 2 équations restantes), il y a :', options: ['Aucune solution', 'Une infinité de solutions', 'Une solution unique', 'Erreur de calcul'], correctIndex: 1, explanation: 'Équation redondante : une variable devient paramètre libre.' },
      { id: 'alg4-q6', subjectId: 'maths-algebre', question: 'Quel avantage offre la méthode A⁻¹·B quand le second membre B change chaque semaine ?', options: ['Aucune', 'On ne calcule A⁻¹ qu’une seule fois', 'det(A) devient 0', 'On supprime les variables'], correctIndex: 1, explanation: 'Idéal pour la planification de production.' },
      { id: 'alg4-q7', subjectId: 'maths-algebre', question: 'Dans x + 2y = 5 et 3x + y = 5, que vaut det(A) ?', options: ['−5', '5', '7', '1'], correctIndex: 0, explanation: '1×1 − 2×3 = −5.' },
      { id: 'alg4-q8', subjectId: 'maths-algebre', question: 'Quelle opération est interdite dans le pivot de Gauss ?', options: ['Échanger deux lignes', 'Multiplier une ligne par 0', 'Ajouter 2×L1 à L2', 'Diviser une ligne par 3'], correctIndex: 1, explanation: 'Multiplier par 0 détruit l’information de l’équation.' },
      { id: 'alg4-q9', subjectId: 'maths-algebre', question: 'Résoudre A·X = B avec A = I₃ et B = [[4],[2],[7]] :', options: ['[[0],[0],[0]]', '[[4],[2],[7]]', '[[1],[1],[1]]', 'Impossible'], correctIndex: 1, explanation: 'I₃·X = X donc X = B.' },
      { id: 'alg4-q10', subjectId: 'maths-algebre', question: 'Pour un système homogène A·X = 0 avec det(A) ≠ 0, l’unique solution est :', options: ['X = 1', 'X = 0 (solution triviale)', 'Infinité', 'Aucune'], correctIndex: 1, explanation: 'X = A⁻¹·0 = 0.' }
    ]
  }
];
