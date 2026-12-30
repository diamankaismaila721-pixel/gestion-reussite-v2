import { CourseChapter } from '../../types';

export const MATHS_ANALYSE_CHAPTERS: CourseChapter[] = [
  // =========================================================================
  // MATHS ANALYSE — CHAPITRE 1
  // =========================================================================
  {
    id: 'ana-ch1',
    subjectId: 'maths-analyse',
    order: 1,
    title: 'Fonctions réelles d’une variable réelle : continuité et dérivabilité, optimisation, convexité et concavité, développement limité',
    readTimeMinutes: 17,
    introduction:
      'En gestion, presque toutes les grandeurs s’expriment par des fonctions : le coût total dépend de la quantité produite, la recette dépend du prix, le bénéfice dépend des ventes. Ce chapitre donne toutes les méthodes d’analyse à une variable pour étudier une fonction de bout en bout : vérifier sa continuité, calculer sa dérivée, déterminer un optimum (profit maximal ou coût minimal), analyser sa convexité/concavité et approcher une fonction compliquée par un polynôme simple grâce au développement limité (DL).',
    objectives: [
      'Définir et vérifier la continuité et la dérivabilité d’une fonction en un point.',
      'Appliquer les règles de dérivation et déterminer les extrema locaux et globaux (CPO et CSO).',
      'Étudier la convexité, la concavité et les points d’inflexion via le signe de f’’(x).',
      'Calculer un développement limité d’ordre 1 ou 2 (Taylor-Young) au voisinage de 0 et l’utiliser pour approximer un calcul économique.',
      'Traduire chaque résultat mathématique en recommandation de gestion concrète.'
    ],
    sections: [
      {
        heading: 'I. Continuité et dérivabilité',
        paragraphs: [
          'Une fonction f est continue en un point a si elle ne présente aucun « saut » ni « trou » en ce point : lim(x→a) f(x) = f(a). Concrètement, on peut tracer sa courbe sans lever le crayon. Toutes les fonctions polynômes, exponentielles, puissances (sur leur domaine) et logarithmes (sur ]0 ; +∞[) sont continues. En revanche, un tarif par paliers (ex. frais de livraison Wave ou transport selon tranches de poids) peut être discontinu.',
          'Une fonction f est dérivable en a si le taux de variation [f(a+h) − f(a)] / h admet une limite finie lorsque h tend vers 0. Cette limite est le nombre dérivé f’(a), égal à la pente de la tangente à la courbe au point (a, f(a)). Toute fonction dérivable en a est nécessairement continue en a, mais la réciproque est fausse (ex. la fonction valeur absolue |x| est continue en 0 mais non dérivable en 0 car elle présente un angle).'
        ]
      },
      {
        heading: 'II. Optimisation, convexité et concavité',
        paragraphs: [
          'Pour optimiser une fonction f(x) deux fois dérivable : (1) on résout l’équation f’(x) = 0 (Condition du Premier Ordre, CPO) pour trouver les points critiques ; (2) on examine le signe de f’’(x) (Condition du Second Ordre, CSO).',
          'Une fonction est CONVEXE sur un intervalle si sa dérivée seconde est positive (f’’(x) ≥ 0) : sa courbe est « tournée vers le haut » (en forme de bol ou U) et se situe toujours au-dessus de ses tangentes. Tout point critique d’une fonction convexe est un MINIMUM global. Une fonction est CONCAVE si f’’(x) ≤ 0 : sa courbe est « tournée vers le bas » (en forme de dôme ∩) et tout point critique est un MAXIMUM global. Un point où f’’ s’annule en changeant de signe est un point d’inflexion (ex. passage des rendements croissants aux rendements décroissants).'
        ]
      },
      {
        heading: 'III. Développements limités (Taylor-Young)',
        paragraphs: [
          'Un développement limité (DL) d’ordre n au voisinage de 0 consiste à remplacer une fonction complexe (exponentielle, racine, logarithme) par un polynôme de degré n beaucoup plus simple à manipuler, plus un terme d’erreur négligeable o(xⁿ) lorsque x est proche de 0.',
          'Formule de Taylor-Young en 0 : f(x) = f(0) + f’(0)·x + [f’’(0)/2!]·x² + ... + [f⁽ⁿ⁾(0)/n!]·xⁿ + o(xⁿ). En gestion, le DL d’ordre 1 correspond à l’approximation linéaire par la tangente (très utile pour calculer l’effet approximatif d’une faible hausse de prix ou de taux d’intérêt). Le DL d’ordre 2 intègre la courbure (convexité/concavité).'
        ]
      }
    ],
    definitions: [
      { term: 'Continuité en a', meaning: 'lim(x→a) f(x) = f(a) : la courbe ne présente aucune rupture en x = a.' },
      { term: 'Nombre dérivé f’(a)', meaning: 'Limite finie de [f(a+h) − f(a)]/h quand h→0 ; pente de la tangente en a.' },
      { term: 'Convexité / Concavité', meaning: 'Convexe si f’’(x) ≥ 0 (courbe en U, minimum). Concave si f’’(x) ≤ 0 (courbe en ∩, maximum).' },
      { term: 'Point d’inflexion', meaning: 'Point où la courbe traverse sa tangente et change de convexité (f’’ s’annule et change de signe).' },
      { term: 'Développement limité (DL)', meaning: 'Approximation polynomiale locale d’une fonction au voisinage d’un point, accompagnée d’un reste négligeable o(xⁿ).' }
    ],
    formulas: [
      { label: 'Formule de Taylor-Young (ordre 2 en a = 0)', expression: 'f(x) = f(0) + f’(0)·x + (f’’(0) / 2)·x² + o(x²)', symbols: [{ symbol: 'o(x²)', meaning: 'Reste négligeable devant x² quand x → 0' }, { symbol: '2!', meaning: 'Factorielle 2 = 2' }] },
      { label: 'DL usuels indispensables au voisinage de 0', expression: 'e^x = 1 + x + x²/2 + o(x²)   |   ln(1+x) = x − x²/2 + o(x²)   |   (1+x)^α = 1 + αx + [α(α−1)/2]x² + o(x²)', symbols: [{ symbol: 'x', meaning: 'Variable proche de 0 (ex. taux r = 0,04)' }] },
      { label: 'Équation de la tangente en a', expression: 'y = f(a) + f’(a)·(x − a)', symbols: [{ symbol: 'a', meaning: 'Point de contact étudié' }] }
    ],
    workedExamples: [
      {
        title: 'Étude complète d’un profit : extremum et concavité',
        statement:
          'Une PME de transformation de mangues à Ziguinchor a pour profit mensuel (en milliers FCFA) : π(x) = −2x³ + 30x² + 144x − 500 pour x ≥ 0. Déterminez le point d’inflexion, la zone de concavité et le niveau x* maximisant le profit.',
        steps: [
          'Dérivée première : π’(x) = −6x² + 60x + 144 = −6(x² − 10x − 24).',
          'Résolution de π’(x) = 0 : Δ = 100 + 96 = 196 = 14². Racines : x1 = (10 − 14)/2 = −2 (rejetée car x ≥ 0) ; x2 = (10 + 14)/2 = 12.',
          'Dérivée seconde : π’’(x) = −12x + 60. Elle s’annule en x = 5 : point d’inflexion (convexe sur [0 ; 5], concave sur [5 ; +∞[).',
          'Vérification en x* = 12 : π’’(12) = −12(12) + 60 = −84 < 0 → MAXIMUM.',
          'Profit maximal : π(12) = −2(1 728) + 30(144) + 144(12) − 500 = −3 456 + 4 320 + 1 728 − 500 = 2 092 (soit 2 092 000 FCFA).'
        ],
        result: 'Inflexion en x = 5 ; maximum en x* = 12 (profit = 2 092 000 FCFA)'
      },
      {
        title: 'DL d’ordre 2 appliqué aux intérêts composés',
        statement:
          'Un placement bancaire au taux annuel r = 0,04 (4 %) multiplie un capital par (1 + r)⁵ sur 5 ans. Utilisez le DL d’ordre 2 de (1 + x)^α en 0 pour estimer (1,04)⁵ puis comparez à la valeur exacte.',
        steps: [
          'On pose α = 5 et x = 0,04 : (1 + x)⁵ ≈ 1 + 5x + [5×4 / 2]x² = 1 + 5x + 10x².',
          'Remplacement de x = 0,04 : 1 + 5(0,04) + 10(0,0016) = 1 + 0,20 + 0,016 = 1,216.',
          'Valeur exacte à la calculatrice : (1,04)⁵ ≈ 1,21665.',
          'Erreur d’approximation : seulement 0,00065 (moins de 0,06 % d’écart !).'
        ],
        result: 'Estimation DL₂ : 1,216 (très proche de la valeur exacte 1,21665)'
      },
      {
        title: 'Approximation par tangente d’un coût de production',
        statement:
          'Un atelier supporte CT(x) = 100·√(x + 16) (en milliers FCFA). Calculez CT(0), la tangente en x = 0, et estimez CT(1) sans calculatrice.',
        steps: [
          'CT(0) = 100 × √16 = 400 (milliers FCFA).',
          'Dérivée : CT’(x) = 100 × 1 / [2√(x + 16)] = 50 / √(x + 16).',
          'En x = 0 : CT’(0) = 50 / 4 = 12,5.',
          'Équation de la tangente : y = 400 + 12,5·x. Pour x = 1 : CT(1) ≈ 400 + 12,5 = 412,5 (valeur exacte : 412,31).'
        ],
        result: 'CT(1) ≈ 412 500 FCFA (très proche de 412 311 FCFA)'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Oublier le facteur 1/2! dans le terme de degré 2 du développement limité.',
        why: 'Écrire f’’(0)·x² au lieu de (f’’(0)/2)·x² double l’erreur de courbure.',
        tip: 'Rappelle-toi les factorielles : 0!=1, 1!=1, 2!=2, 3!=6.'
      },
      {
        mistake: 'Déclarer qu’un point est un point d’inflexion juste parce que f’’(x) = 0.',
        why: 'Il faut que f’’(x) CHANGE de signe autour de ce point (ex. x⁴ a f’’(0)=0 mais reste convexe partout).',
        tip: 'Fais toujours un petit tableau de signes de f’’.'
      },
      {
        mistake: 'Croire qu’une fonction continue est forcément dérivable.',
        why: 'Contre-exemple classique : f(x) = |x| est continue en 0 mais n’y est pas dérivable (point anguleux).',
        tip: 'Retiens le sens unique : Dérivable ⇒ Continue.'
      }
    ],
    tdExercise: {
      title: 'DL d’ordre 2 et optimisation d’un coût logistique',
      scenario:
        'Une société de transport à Dakar modélise la fonction f(x) = e^(2x) − 2x et le coût C(q) = q³ − 12q² + 48q + 100 (en milliers FCFA, q ≥ 0).',
      data: [{ label: 'Fonction 1', value: 'f(x) = e^(2x) − 2x' }, { label: 'Coût', value: 'C(q) = q³ − 12q² + 48q + 100' }],
      questions: [
        'Déterminer le DL d’ordre 2 de f(x) au voisinage de 0.',
        'Calculer C’(q) et C’’(q). Étudier la convexité/concavité de C sur [0 ; +∞[.',
        'Déterminer le point d’inflexion de C(q) et interpréter économiquement ce point (coût marginal).'
      ],
      correction: [
        '1. e^(2x) = 1 + 2x + (2x)²/2 + o(x²) = 1 + 2x + 2x² + o(x²). Donc f(x) = (1 + 2x + 2x²) − 2x + o(x²) = 1 + 2x² + o(x²).',
        '2. C’(q) = 3q² − 24q + 48 = 3(q − 4)². C’’(q) = 6q − 24. Sur [0 ; 4], C’’ ≤ 0 (concave) ; sur [4 ; +∞[, C’’ ≥ 0 (convexe).',
        '3. C’’(q) = 0 en q = 4 avec changement de signe : point d’inflexion en (4 ; 164). Économiquement, le coût marginal Cm(q) = C’(q) atteint son minimum (0) en q = 4 : avant q = 4 les rendements sont croissants, après q = 4 ils deviennent décroissants.'
      ]
    },
    example: {
      title: 'Synthèse — DL₂ d’un coefficient multiplicateur',
      context: 'Approximation rapide de (1,04)⁵.',
      data: [{ label: 'Formule', value: '1 + 5x + 10x²' }],
      calculation: ['x = 0,04 ⇒ 1 + 0,20 + 0,016 = 1,216'],
      conclusion: 'Le DL permet des estimations financières immédiates.'
    },
    takeaways: [
      'Dérivable en a ⇒ Continue en a (la réciproque est fausse).',
      'Convexe ⇔ f’’(x) ≥ 0 (courbe en U, minimum). Concave ⇔ f’’(x) ≤ 0 (courbe en ∩, maximum).',
      'Un point d’inflexion exige que f’’ s’annule ET change de signe.',
      'Pour trouver un extremum : résoudre f’(x)=0 (CPO) puis vérifier le signe de f’’(x) (CSO).',
      'Taylor-Young ordre 2 en 0 : f(x) = f(0) + f’(0)x + [f’’(0)/2]x² + o(x²).',
      'DL₂ de e^x = 1 + x + x²/2 + o(x²) ; ln(1+x) = x − x²/2 + o(x²).',
      'DL₂ de (1+x)^α = 1 + αx + [α(α−1)/2]x² + o(x²).',
      'En économie, l’inflexion du coût total correspond à un extremum du coût marginal.'
    ],
    quizQuestions: [
      { id: 'ana1-q1', subjectId: 'maths-analyse', question: 'Si f est dérivable en a, alors f est forcément :', options: ['Convexe en a', 'Continue en a', 'Nulle en a', 'Maximale en a'], correctIndex: 1, explanation: 'Toute fonction dérivable est continue.' },
      { id: 'ana1-q2', subjectId: 'maths-analyse', question: 'Une fonction dont la dérivée seconde est strictement positive partout est :', options: ['Concave', 'Convexe', 'Décroissante', 'Constante'], correctIndex: 1, explanation: 'f’’(x) > 0 correspond à une courbe convexe (en U).' },
      { id: 'ana1-q3', subjectId: 'maths-analyse', question: 'Le DL d’ordre 2 de e^x au voisinage de 0 est :', options: ['1 + x + x²', '1 + x + x²/2 + o(x²)', '1 − x + x²/2 + o(x²)', 'x + x²/2 + o(x²)'], correctIndex: 1, explanation: 'f(0)=1, f’(0)=1, f’’(0)/2 = 1/2.' },
      { id: 'ana1-q4', subjectId: 'maths-analyse', question: 'Le DL d’ordre 2 de ln(1+x) au voisinage de 0 est :', options: ['x + x²/2 + o(x²)', 'x − x²/2 + o(x²)', '1 + x + o(x)', 'x − x² + o(x²)'], correctIndex: 1, explanation: 'f(0)=0, f’(0)=1, f’’(0)=−1 ⇒ −x²/2.' },
      { id: 'ana1-q5', subjectId: 'maths-analyse', question: 'Un point d’inflexion se produit quand :', options: ['f(x) = 0', 'f’(x) = 0 uniquement', 'f’’(x) s’annule en changeant de signe', 'x = 0'], correctIndex: 2, explanation: 'La fonction change de convexité.' },
      { id: 'ana1-q6', subjectId: 'maths-analyse', question: 'Quelle fonction est continue en 0 mais NON dérivable en 0 ?', options: ['x²', 'e^x', '|x| (valeur absolue)', '3x + 1'], correctIndex: 2, explanation: 'Les dérivées à gauche (−1) et à droite (+1) sont différentes.' },
      { id: 'ana1-q7', subjectId: 'maths-analyse', question: 'L’approximation linéaire de f(x) près de 0 (DL₁) est :', options: ['f(0) + f’(0)·x', 'f’(0) + f(0)·x', 'f’’(0)·x²', 'f(0)/x'], correctIndex: 0, explanation: 'C’est l’équation de la tangente en 0.' },
      { id: 'ana1-q8', subjectId: 'maths-analyse', question: 'Pour f(x) = −x² + 8x − 5, le maximum est atteint en :', options: ['x = 2', 'x = 4', 'x = 8', 'x = −4'], correctIndex: 1, explanation: 'f’(x) = −2x + 8 = 0 ⇒ x = 4 (et f’’ = −2 < 0).' },
      { id: 'ana1-q9', subjectId: 'maths-analyse', question: 'À l’ordre 1, (1 + 0,03)⁴ vaut approximativement :', options: ['1,03', '1,12', '1,24', '1,40'], correctIndex: 1, explanation: '1 + αx = 1 + 4(0,03) = 1,12.' },
      { id: 'ana1-q10', subjectId: 'maths-analyse', question: 'Un point critique d’une fonction concave sur ℝ est :', options: ['Un minimum global', 'Un maximum global', 'Un point d’inflexion', 'Toujours nul'], correctIndex: 1, explanation: 'f’’ ≤ 0 assure un maximum.' }
    ]
  },

  // =========================================================================
  // MATHS ANALYSE — CHAPITRE 2
  // =========================================================================
  {
    id: 'ana-ch2',
    subjectId: 'maths-analyse',
    order: 2,
    title: 'Fonction réelle de deux variables réelles : définition et représentation graphique, dérivabilité, convexité, développement limité, optimisation sans contrainte et avec contrainte, méthode du Lagrangien avec exemple d’économie',
    readTimeMinutes: 18,
    introduction:
      'En économie et en gestion réelles, un résultat dépend presque toujours de plusieurs facteurs à la fois : le profit d’une PME dépend de deux produits (x et y), l’utilité dépend de deux biens consommés, la production dépend du capital (K) et du travail (L). Ce chapitre est fondamental pour toute votre licence : dérivées partielles, matrice Hessienne (convexité et extrema sans contrainte), développement limité à deux variables et surtout méthode du Lagrangien pour l’optimisation sous contrainte.',
    objectives: [
      'Définir une fonction f(x, y), son domaine et interpréter ses courbes de niveau (isoquantes, courbes d’indifférence).',
      'Calculer les dérivées partielles d’ordre 1 (gradient) et d’ordre 2 (matrice Hessienne).',
      'Appliquer le test du déterminant Hessien (rt − s²) pour classer un point critique sans contrainte.',
      'Écrire le DL d’ordre 1 et d’ordre 2 d’une fonction de deux variables.',
      'Résoudre un problème d’optimisation sous contrainte d’égalité avec la méthode du Lagrangien.'
    ],
    sections: [
      {
        heading: 'I. Définition, courbes de niveau et dérivées partielles',
        paragraphs: [
          'Une fonction réelle de deux variables associe à chaque couple (x, y) d’un domaine D ⊂ ℝ² un unique nombre réel z = f(x, y). On la représente dans l’espace en 3D comme une surface (montagne, cuvette, selle). Comme il est difficile de dessiner en 3D sur une feuille d’examen, on utilise les courbes de niveau : l’ensemble des points (x, y) tels que f(x, y) = k (constante). En économie, les courbes de niveau d’une fonction d’utilité sont les courbes d’indifférence, et celles d’une fonction de production sont les isoquantes !',
          'Les dérivées partielles d’ordre 1 mesurent l’effet d’une variation d’une seule variable : ∂f/∂x (notée f’x ou p) et ∂f/∂y (notée f’y ou q). Le vecteur (f’x, f’y) s’appelle le gradient. Les dérivées secondes sont au nombre de quatre : r = ∂²f/∂x², t = ∂²f/∂y² et les dérivées croisées s = ∂²f/∂x∂y = ∂²f/∂y∂x (théorème de Schwarz pour les fonctions C²). Elles forment la matrice Hessienne H.'
        ],
        matrixBlock: {
          label: 'Matrice Hessienne H(x, y) (notations de Monge : r, s, t)',
          rows: [
            ['r = ∂²f/∂x²', 's = ∂²f/∂x∂y'],
            ['s = ∂²f/∂y∂x', 't = ∂²f/∂y²']
          ]
        }
      },
      {
        heading: 'II. DL₂, convexité et optimisation sans contrainte',
        paragraphs: [
          'Le développement limité d’ordre 1 en (a, b) est le plan tangent : f(a+h, b+k) ≈ f(a,b) + f’x(a,b)h + f’y(a,b)k. À l’ordre 2, on ajoute les termes quadratiques : (1/2)[r·h² + 2s·h·k + t·k²].',
          'Pour optimiser sans contrainte :\n1. On résout le système de la CPO : f’x = 0 et f’y = 0 (points stationnaires).\n2. On calcule le déterminant de la Hessienne (ou critère de Monge) : Δ = r·t − s² (noté parfois AC − B²).\n• Si r·t − s² > 0 et r < 0 : MAXIMUM local (fonction localement concave).\n• Si r·t − s² > 0 et r > 0 : MINIMUM local (fonction localement convexe).\n• Si r·t − s² < 0 : POINT-SELLE (ni maximum ni minimum : ressemble à une selle de cheval).\n• Si r·t − s² = 0 : on ne peut pas conclure immédiatement.'
        ]
      },
      {
        heading: 'III. Optimisation sous contrainte : la méthode du Lagrangien',
        paragraphs: [
          'En gestion, les ressources sont rares : on maximise l’utilité U(x, y) sous la contrainte budgétaire Px·x + Py·y = R, ou on minimise le coût w·L + r·K sous contrainte de produire Q₀. On construit alors une nouvelle fonction appelée Lagrangien : ℒ(x, y, λ) = f(x, y) + λ·[c − g(x, y)], où g(x, y) = c est la contrainte et λ est le multiplicateur de Lagrange.',
          'Méthode en 4 étapes : (1) Écrire ℒ(x, y, λ) ; (2) Annuler les 3 dérivées partielles : ∂ℒ/∂x = 0, ∂ℒ/∂y = 0, ∂ℒ/∂λ = 0 (qui redonne simplement la contrainte) ; (3) Éliminer λ en divisant les deux premières équations pour trouver la relation entre x et y ; (4) Remplacer dans la contrainte pour trouver x*, y* puis λ*.',
          'Signification économique géniale de λ* : le multiplicateur de Lagrange mesure l’utilité marginale du revenu (combien d’utilité supplémentaire on gagne si le budget R augmente de 1 FCFA !).'
        ]
      }
    ],
    definitions: [
      { term: 'Courbe de niveau', meaning: 'Ensemble des points (x, y) tels que f(x, y) = k (constante) : ex. isoquante ou courbe d’indifférence.' },
      { term: 'Matrice Hessienne', meaning: 'Matrice carrée 2×2 regroupant les dérivées partielles secondes (r, s, s, t).' },
      { term: 'Point-selle', meaning: 'Point stationnaire (f’x = f’y = 0) qui est un maximum dans une direction et un minimum dans une autre (rt − s² < 0).' },
      { term: 'Multiplicateur de Lagrange (λ)', meaning: 'Variable auxiliaire mesurant le gain marginal de l’objectif si la contrainte est relâchée d’une unité (prix fictif ou utilité marginale du revenu).' }
    ],
    formulas: [
      { label: 'Critère de Monge (déterminant Hessien)', expression: 'Δ = r·t − s² = f’’_{xx}·f’’_{yy} − (f’’_{xy})²', symbols: [{ symbol: 'Δ > 0, r < 0', meaning: 'Maximum local' }, { symbol: 'Δ > 0, r > 0', meaning: 'Minimum local' }, { symbol: 'Δ < 0', meaning: 'Point-selle' }] },
      { label: 'Fonction de Lagrange', expression: 'ℒ(x, y, λ) = f(x, y) + λ·(c − g(x, y))', symbols: [{ symbol: 'f(x, y)', meaning: 'Fonction objectif à maximiser ou minimiser' }, { symbol: 'g(x, y) = c', meaning: 'Contrainte d’égalité' }, { symbol: 'λ', meaning: 'Multiplicateur de Lagrange' }] },
      { label: 'DL d’ordre 2 en (a, b)', expression: 'f(a+h, b+k) = f(a,b) + f’x·h + f’y·k + ½(r·h² + 2s·hk + t·k²) + o(h²+k²)', symbols: [{ symbol: 'h, k', meaning: 'Petits accroissements autour de a et b' }] }
    ],
    workedExamples: [
      {
        title: 'Optimisation sans contrainte : profit de deux gammes de produits',
        statement:
          'Une PME dakaroise vend x unités du produit A et y unités du produit B. Son profit (en milliers FCFA) est π(x, y) = −x² − y² + 12x + 16y − xy − 20. Trouvez la production optimale et vérifiez sa nature.',
        steps: [
          'CPO : π’x = −2x + 12 − y = 0 et π’y = −2y + 16 − x = 0.',
          'Système : 2x + y = 12 et x + 2y = 16. On multiplie la 1re par 2 : 4x + 2y = 24. On soustrait la 2e : 3x = 8 ⇒ x* = 8/3 ≈ 2,67.',
          'On remplace : y* = 12 − 2(8/3) = 20/3 ≈ 6,67.',
          'Hessienne : r = −2, t = −2, s = −1. Donc Δ = (−2)(−2) − (−1)² = 4 − 1 = 3 > 0.',
          'Comme Δ > 0 et r = −2 < 0, il s’agit bien d’un MAXIMUM global !'
        ],
        result: 'Maximum en x* = 8/3 ≈ 2,67 et y* = 20/3 ≈ 6,67'
      },
      {
        title: 'Méthode du Lagrangien : maximisation de l’utilité d’un consommateur sénégalais',
        statement:
          'Un étudiant maximise U(x, y) = x·y sous son budget 2 000x + 1 000y = 20 000 (en FCFA). Résolvez par le Lagrangien et interprétez λ*.',
        steps: [
          'Lagrangien : ℒ(x, y, λ) = x·y + λ(20 000 − 2 000x − 1 000y).',
          'CPO : (1) ∂ℒ/∂x = y − 2 000λ = 0 ; (2) ∂ℒ/∂y = x − 1 000λ = 0 ; (3) 2 000x + 1 000y = 20 000.',
          'De (1) et (2) : λ = y/2 000 = x/1 000 ⇒ y = 2x.',
          'Dans (3) : 2 000x + 1 000(2x) = 20 000 ⇒ 4 000x = 20 000 ⇒ x* = 5 et y* = 10.',
          'Valeur de λ* : λ* = 10 / 2 000 = 0,005. Si le budget augmente de 1 000 FCFA, l’utilité maximale augmente d’environ 5 unités (de 50 à ≈ 55).'
        ],
        result: 'x* = 5, y* = 10, U* = 50, λ* = 0,005'
      },
      {
        title: 'Détermination d’un point-selle',
        statement:
          'Étudiez le point critique de f(x, y) = x² − y² + 4x − 2y.',
        steps: [
          'CPO : f’x = 2x + 4 = 0 ⇒ x = −2 ; f’y = −2y − 2 = 0 ⇒ y = −1.',
          'Hessienne : r = 2, t = −2, s = 0.',
          'Δ = r·t − s² = (2)(−2) − 0 = −4 < 0.',
          'Conclusion : (−2 ; −1) est un point-selle (ni maximum ni minimum).'
        ],
        result: 'Point-selle en (−2 ; −1)'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Oublier le carré sur s dans r·t − s².',
        why: 'Le déterminant d’une matrice 2×2 est ad − bc = r·t − s·s = r·t − s².',
        tip: 'Vérifie toujours les trois lettres : r·t − s² (et non r·t − s).'
      },
      {
        mistake: 'Dériver le Lagrangien seulement par rapport à x et y en oubliant λ.',
        why: 'La condition ∂ℒ/∂λ = 0 rappelle la contrainte, indispensable pour trouver les valeurs numériques.',
        tip: 'Toujours écrire les 3 équations du Lagrangien : x, y et λ.'
      },
      {
        mistake: 'Confondre point-selle et minimum lorsque r > 0 mais Δ < 0.',
        why: 'Si Δ < 0, le signe de r ne sert à rien : c’est automatiquement un point-selle.',
        tip: 'Teste toujours Δ en premier !'
      }
    ],
    tdExercise: {
      title: 'Minimisation des coûts sous contrainte de production (Lagrangien)',
      scenario:
        'Une entreprise agroalimentaire produit selon Q(K, L) = K·L. Le salaire est w = 100 et le coût d’usage du capital r = 400. Elle doit produire exactement Q₀ = 100 unités au moindre coût.',
      data: [{ label: 'Production imposée', value: 'K·L = 100' }, { label: 'Coûts factoriels', value: 'w = 100 ; r = 400' }],
      questions: [
        'Écrire la fonction objectif et le Lagrangien associé.',
        'Poser les 3 conditions du premier ordre.',
        'Déterminer les quantités optimales K* et L* et le coût minimal C*.',
        'Calculer λ* et donner sa signification concrète pour le directeur de production.'
      ],
      correction: [
        '1. Minimiser C(K, L) = 400K + 100L sous K·L = 100. ℒ(K, L, λ) = 400K + 100L + λ(100 − K·L).',
        '2. ∂ℒ/∂K = 400 − λL = 0 ; ∂ℒ/∂L = 100 − λK = 0 ; ∂ℒ/∂λ = 100 − KL = 0.',
        '3. Rapport : 400/100 = L/K ⇒ L = 4K. Dans la contrainte : K(4K) = 100 ⇒ K² = 25 ⇒ K* = 5 et L* = 20. Coût minimal : C* = 400(5) + 100(20) = 4 000.',
        '4. λ* = 400 / 20 = 20. Produire 1 unité supplémentaire (passer de 100 à 101) coûterait environ 20 de coût marginal supplémentaire.'
      ]
    },
    example: {
      title: 'Synthèse — Lagrangien du consommateur',
      context: 'Maximisation de U = x·y sous 2 000x + 1 000y = 20 000.',
      data: [{ label: 'Lagrangien', value: 'xy + λ(20 000 − 2 000x − 1 000y)' }],
      calculation: ['y = 2x ⇒ x* = 5, y* = 10', 'λ* = 0,005'],
      conclusion: 'Le Lagrangien résout proprement tout optimum sous contrainte.'
    },
    takeaways: [
      'Les courbes de niveau de f(x, y) correspondent aux isoquantes et courbes d’indifférence en économie.',
      'La matrice Hessienne regroupe r = f’’xx, s = f’’xy et t = f’’yy (théorème de Schwarz).',
      'Sans contrainte : CPO donne f’x = 0 et f’y = 0.',
      'Critère de Monge : Δ = rt − s². Si Δ > 0 et r < 0 → max ; si Δ > 0 et r > 0 → min.',
      'Si Δ = rt − s² < 0 → point-selle (ni maximum ni minimum).',
      'Avec contrainte g(x, y) = c : ℒ(x, y, λ) = f(x, y) + λ(c − g(x, y)).',
      'Éliminer λ entre ∂ℒ/∂x = 0 et ∂ℒ/∂y = 0, puis remplacer dans la contrainte.',
      'λ* mesure l’effet marginal d’une augmentation d’une unité de la contrainte sur l’optimum.'
    ],
    quizQuestions: [
      { id: 'ana2-q1', subjectId: 'maths-analyse', question: 'Une courbe de niveau d’une fonction de production Q(K, L) s’appelle :', options: ['Une droite de budget', 'Une isoquante', 'Un point-selle', 'Un gradient'], correctIndex: 1, explanation: 'Toutes les combinaisons (K, L) donnant la même production.' },
      { id: 'ana2-q2', subjectId: 'maths-analyse', question: 'Quelle est la dérivée croisée ∂²f/∂x∂y de f(x, y) = 4x²y³ ?', options: ['8xy³', '12x²y²', '24xy²', '4x²y³'], correctIndex: 2, explanation: 'f’x = 8xy³, puis dérivée par rapport à y : 8x·3y² = 24xy².' },
      { id: 'ana2-q3', subjectId: 'maths-analyse', question: 'Si r = −4, t = −2 et s = 1, la nature du point critique est :', options: ['Minimum local', 'Maximum local', 'Point-selle', 'Indéterminée'], correctIndex: 1, explanation: 'Δ = (−4)(−2) − 1² = 7 > 0 et r = −4 < 0 ⇒ maximum.' },
      { id: 'ana2-q4', subjectId: 'maths-analyse', question: 'Si r·t − s² < 0, le point critique est :', options: ['Un maximum global', 'Un minimum local', 'Un point-selle', 'Impossible'], correctIndex: 2, explanation: 'La surface monte dans une direction et descend dans l’autre.' },
      { id: 'ana2-q5', subjectId: 'maths-analyse', question: 'Dans le Lagrangien ℒ = f + λ(c − g), la condition ∂ℒ/∂λ = 0 redonne :', options: ['La dérivée seconde', 'La contrainte g(x, y) = c', 'Le point-selle', 'Le profit nul'], correctIndex: 1, explanation: 'c − g(x, y) = 0 ⇔ g(x, y) = c.' },
      { id: 'ana2-q6', subjectId: 'maths-analyse', question: 'Que représente économiquement λ* dans la maximisation d’utilité sous budget R ?', options: ['Le prix de X', 'L’utilité marginale du revenu', 'Le coût fixe', 'Le taux d’inflation'], correctIndex: 1, explanation: '∂U*/∂R = λ*.' },
      { id: 'ana2-q7', subjectId: 'maths-analyse', question: 'Le théorème de Schwarz garantit que (si f est C²) :', options: ['r = t', 'f’’xy = f’’yx', 'λ = 0', 'Δ > 0'], correctIndex: 1, explanation: 'L’ordre de dérivation croisée n’importe pas.' },
      { id: 'ana2-q8', subjectId: 'maths-analyse', question: 'Le plan tangent à f(x, y) en (a, b) correspond à :', options: ['La matrice Hessienne', 'Le DL d’ordre 1', 'Le déterminant', 'Une courbe de niveau'], correctIndex: 1, explanation: 'f(a,b) + f’x(a,b)h + f’y(a,b)k.' },
      { id: 'ana2-q9', subjectId: 'maths-analyse', question: 'Pour f(x, y) = x² + y², le point (0, 0) est :', options: ['Un maximum', 'Un minimum', 'Un point-selle', 'Non critique'], correctIndex: 1, explanation: 'r = 2 > 0, t = 2, s = 0 ⇒ Δ = 4 > 0 ⇒ minimum.' },
      { id: 'ana2-q10', subjectId: 'maths-analyse', question: 'Si r = 3, t = 1 et s = 2, que vaut Δ = rt − s² ?', options: ['1', '−1', '5', '7'], correctIndex: 1, explanation: '3×1 − 2² = 3 − 4 = −1 < 0 (point-selle).' }
    ]
  },

  // =========================================================================
  // MATHS ANALYSE — CHAPITRE 3
  // =========================================================================
  {
    id: 'ana-ch3',
    subjectId: 'maths-analyse',
    order: 3,
    title: 'Suites numériques',
    readTimeMinutes: 15,
    introduction:
      'Un loyer qui augmente de 25 000 FCFA chaque année, un capital placé à 6 % par an en intérêts composés, des mensualités de crédit bancaire ou des stocks réapprovisionnés périodiquement : toutes ces situations de gestion suivent des suites numériques ! Ce chapitre maîtrise les suites arithmétiques, géométriques, leurs sommes, leur sens de variation et la convergence.',
    objectives: [
      'Distinguer une suite définie de manière explicite et une suite définie par récurrence.',
      'Reconnaître et manipuler les suites arithmétiques (terme général et somme).',
      'Reconnaître et manipuler les suites géométriques (terme général, somme et convergence).',
      'Appliquer les suites aux calculs financiers (intérêts composés, valeur future, croissance de chiffre d’affaires).'
    ],
    sections: [
      {
        heading: 'I. Généralités, monotonie et convergence',
        paragraphs: [
          'Une suite numérique (uₙ) est une liste ordonnée de nombres indexés par les entiers naturels (n = 0, 1, 2, ...). Elle peut être définie explicitement (uₙ = 2n + 5) ou par récurrence (u₀ donné et uₙ₊₁ = f(uₙ)).',
          'Pour étudier le sens de variation (monotonie), on étudie le signe de uₙ₊₁ − uₙ (ou le rapport uₙ₊₁/uₙ si tous les termes sont strictement positifs). Une suite est croissante si uₙ₊₁ ≥ uₙ, décroissante si uₙ₊₁ ≤ uₙ. Elle est convergente si uₙ se rapproche d’une limite finie L lorsque n → +∞ ; sinon elle est divergente.'
        ]
      },
      {
        heading: 'II. Suites arithmétiques (croissance linéaire)',
        paragraphs: [
          'Une suite est arithmétique de raison r si l’on ajoute toujours le même nombre r pour passer d’un terme au suivant : uₙ₊₁ = uₙ + r. Exemple en gestion : un épargnant qui ajoute 20 000 FCFA chaque mois dans une tontine sans intérêt.',
          'Terme général : uₙ = u₀ + n·r (ou uₙ = u₁ + (n−1)·r). Somme des termes consécutifs : nombre de termes × (premier terme + dernier terme) / 2.'
        ]
      },
      {
        heading: 'III. Suites géométriques (croissance exponentielle / finance)',
        paragraphs: [
          'Une suite est géométrique de raison q si l’on multiplie toujours par le même nombre q : uₙ₊₁ = q·uₙ. C’est la base de toute la finance : un capital C₀ placé à un taux d’intérêt composé i suit uₙ = C₀·(1 + i)ⁿ (raison q = 1 + i) ! Un amortissement dégressif ou une croissance annuelle de 8 % du chiffre d’affaires suit également une suite géométrique.',
          'Convergence d’une suite géométrique qⁿ : si −1 < q < 1, alors qⁿ → 0 (convergence vers 0) ; si q = 1, elle converge vers 1 ; si q > 1, elle diverge vers +∞ ; si q ≤ −1, elle n’a pas de limite.'
        ]
      }
    ],
    definitions: [
      { term: 'Suite arithmétique', meaning: 'Suite où chaque terme s’obtient en ajoutant une constante r (raison) au terme précédent.' },
      { term: 'Suite géométrique', meaning: 'Suite où chaque terme s’obtient en multipliant le terme précédent par une constante q (raison).' },
      { term: 'Convergence', meaning: 'Propriété d’une suite dont les termes se rapprochent d’un nombre réel fini L lorsque n tend vers +∞.' }
    ],
    formulas: [
      { label: 'Suite arithmétique : terme général et somme', expression: 'u_n = u_0 + n·r   |   S = (Nombre de termes) × (u_premier + u_dernier) / 2', symbols: [{ symbol: 'r', meaning: 'Raison arithmétique' }, { symbol: 'n + 1', meaning: 'Nombre de termes de u₀ à uₙ' }] },
      { label: 'Suite géométrique : terme général et somme (q ≠ 1)', expression: 'u_n = u_0 · q^n   |   S = u_0 · (1 − q^(n+1)) / (1 − q)', symbols: [{ symbol: 'q', meaning: 'Raison géométrique (ex. 1 + i en finance)' }] },
      { label: 'Somme géométrique infinie (si |q| < 1)', expression: 'Σ_{n=0}^{∞} u_0 · q^n = u_0 / (1 − q)', symbols: [{ symbol: '|q| < 1', meaning: 'Condition indispensable de convergence' }] }
    ],
    workedExamples: [
      {
        title: 'Épargne progressive dans une tontine (suite arithmétique)',
        statement:
          'Aminata dépose 30 000 FCFA le 1er mois puis augmente son versement de 5 000 FCFA chaque mois pendant 12 mois. Quel est son 12ᵉ versement et combien aura-t-elle épargné au total ?',
        steps: [
          'Suite arithmétique : u₁ = 30 000, raison r = 5 000.',
          '12ᵉ versement : u₁₂ = 30 000 + (12 − 1) × 5 000 = 30 000 + 55 000 = 85 000 FCFA.',
          'Total épargné : S = 12 × (30 000 + 85 000) / 2 = 6 × 115 000 = 690 000 FCFA.'
        ],
        result: '12ᵉ versement = 85 000 FCFA ; Total épargné = 690 000 FCFA'
      },
      {
        title: 'Capitalisation des versements annuels (suite géométrique)',
        statement:
          'Une PME place 1 000 000 FCFA à la fin de chaque année pendant 4 ans à un taux composé de 5 % par an. Quelle somme totale dispose-t-elle juste après le 4ᵉ versement ?',
        steps: [
          'Les 4 versements rapportent respectivement 3, 2, 1 et 0 année d’intérêts.',
          'Total = 1 000 000 × (1 + 1,05 + 1,05² + 1,05³).',
          'Somme géométrique (q = 1,05, 4 termes) : (1,05⁴ − 1) / (1,05 − 1) = (1,215506 − 1) / 0,05 = 4,310125.',
          'Montant final : 1 000 000 × 4,310125 = 4 310 125 FCFA.'
        ],
        result: '4 310 125 FCFA'
      },
      {
        title: 'Effet multiplicateur keynésien (somme infinie)',
        statement:
          'Si l’État injecte 10 milliards FCFA et que les ménages consomment 80 % de chaque franc reçu (q = 0,8), quelle hausse totale du revenu national cela crée-t-il à long terme ?',
        steps: [
          'Comme |0,8| < 1, la série converge.',
          'S = u₀ / (1 − q) = 10 / (1 − 0,8) = 10 / 0,2 = 50 milliards FCFA.'
        ],
        result: '50 milliards FCFA (multiplicateur = 5)'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Compter n termes au lieu de n + 1 termes entre u₀ et uₙ.',
        why: 'De 0 à 5 inclus, il y a 6 termes (0, 1, 2, 3, 4, 5).',
        tip: 'Nombre de termes = indice final − indice initial + 1.'
      },
      {
        mistake: 'Appliquer la formule de somme géométrique infinie quand |q| ≥ 1.',
        why: 'Si q ≥ 1, la somme tend vers +∞ : la formule u₀/(1−q) donne un chiffre absurde (négatif !).',
        tip: 'Vérifie toujours |q| < 1 avant d’utiliser u₀/(1−q).'
      },
      {
        mistake: 'Confondre uₙ = u₀ + n·r et uₙ = u₁ + (n−1)·r.',
        why: 'Décaler d’un rang fausse tous les résultats de gestion.',
        tip: 'Formule universelle sans erreur : uₙ = u_p + (n − p)·r.'
      }
    ],
    tdExercise: {
      title: 'Évolution du chiffre d’affaires d’une startup sénégalaise',
      scenario:
        'Une startup de livraison à Dakar réalise 12 000 000 FCFA de CA la 1re année (u₁). Selon le scénario A, son CA augmente de 4 000 000 FCFA par an. Selon le scénario B, il augmente de 25 % par an.',
      data: [{ label: 'Année 1 (u₁)', value: '12 000 000 FCFA' }, { label: 'Scénarios', value: 'A (+4 M/an) vs B (+25 %/an)' }],
      questions: [
        'Donner le terme général de chaque scénario (uₙ et vₙ).',
        'Calculer le CA prévu à l’année 5 dans les deux scénarios.',
        'Calculer le CA cumulé sur les 5 premières années dans chaque scénario.'
      ],
      correction: [
        '1. Scénario A (arithmétique, r = 4 M) : uₙ = 12 + 4(n − 1) (en M FCFA). Scénario B (géométrique, q = 1,25) : vₙ = 12 × 1,25^(n−1).',
        '2. Année 5 : u₅ = 12 + 4(4) = 28 M FCFA. v₅ = 12 × 1,25⁴ = 12 × 2,4414 ≈ 29,30 M FCFA.',
        '3. Cumul 5 ans : SA = 5 × (12 + 28)/2 = 100 M FCFA. SB = 12 × (1,25⁵ − 1)/0,25 = 12 × (3,05176 − 1)/0,25 ≈ 98,48 M FCFA. À partir de la 5e année, la croissance géométrique rattrape puis dépasse fortement la croissance linéaire.'
      ]
    },
    example: {
      title: 'Synthèse — Tontine mensuelle',
      context: 'Versements croissants de 5 000 FCFA/mois.',
      data: [{ label: 'u₁ / r', value: '30 000 / 5 000 FCFA' }],
      calculation: ['u₁₂ = 85 000 FCFA', 'S = 690 000 FCFA'],
      conclusion: 'Les suites simplifient tout calcul cumulé.'
    },
    takeaways: [
      'Suite arithmétique : on ajoute r ; terme général uₙ = u₀ + n·r.',
      'Suite géométrique : on multiplie par q ; terme général uₙ = u₀·qⁿ.',
      'Nombre de termes de u_p à uₙ = n − p + 1.',
      'Somme arithmétique = (Nb termes) × (Premier + Dernier) / 2.',
      'Somme géométrique = Premier × (1 − q^(Nb termes)) / (1 − q).',
      'Une suite géométrique qⁿ converge vers 0 ssi −1 < q < 1.',
      'Les intérêts composés suivent une suite géométrique de raison q = 1 + i.',
      'La somme infinie u₀/(1−q) exige impérativement |q| < 1.'
    ],
    quizQuestions: [
      { id: 'ana3-q1', subjectId: 'maths-analyse', question: 'La suite uₙ = 5 + 3n est :', options: ['Géométrique de raison 3', 'Arithmétique de raison 3', 'Arithmétique de raison 5', 'Constante'], correctIndex: 1, explanation: 'uₙ₊₁ − uₙ = 3.' },
      { id: 'ana3-q2', subjectId: 'maths-analyse', question: 'La suite uₙ = 100 × (1,05)ⁿ est :', options: ['Arithmétique', 'Géométrique de raison 1,05', 'Décroissante', 'Convergente vers 0'], correctIndex: 1, explanation: 'Intérêts composés à 5 %.' },
      { id: 'ana3-q3', subjectId: 'maths-analyse', question: 'Pour quelle valeur de q la suite qⁿ converge-t-elle vers 0 ?', options: ['q = 1,2', 'q = 0,8', 'q = −1,5', 'q = 1'], correctIndex: 1, explanation: '−1 < 0,8 < 1.' },
      { id: 'ana3-q4', subjectId: 'maths-analyse', question: 'Combien y a-t-il de termes de u₀ à u₁₀ inclus ?', options: ['9', '10', '11', '12'], correctIndex: 2, explanation: '10 − 0 + 1 = 11 termes.' },
      { id: 'ana3-q5', subjectId: 'maths-analyse', question: 'La somme 1 + 2 + 3 + ... + 20 vaut :', options: ['190', '200', '210', '400'], correctIndex: 2, explanation: '20 × (1 + 20) / 2 = 210.' },
      { id: 'ana3-q6', subjectId: 'maths-analyse', question: 'Si u₀ = 10 et q = 0,5, la somme infinie Σ u₀·qⁿ vaut :', options: ['15', '20', '5', '100'], correctIndex: 1, explanation: '10 / (1 − 0,5) = 20.' },
      { id: 'ana3-q7', subjectId: 'maths-analyse', question: 'Un capital de 200 000 FCFA placé à 10 % composés pendant 2 ans devient :', options: ['220 000 FCFA', '240 000 FCFA', '242 000 FCFA', '260 000 FCFA'], correctIndex: 2, explanation: '200 000 × 1,1² = 242 000.' },
      { id: 'ana3-q8', subjectId: 'maths-analyse', question: 'Si u₁ = 10 et r = 4, que vaut u₅ ?', options: ['22', '26', '30', '34'], correctIndex: 1, explanation: '10 + (5−1)×4 = 26.' },
      { id: 'ana3-q9', subjectId: 'maths-analyse', question: 'Une suite qui n’a pas de limite finie est dite :', options: ['Arithmétique', 'Divergente', 'Monotone', 'Constante'], correctIndex: 1, explanation: 'Par opposition à convergente.' },
      { id: 'ana3-q10', subjectId: 'maths-analyse', question: 'Quelle condition permet de calculer Σ u₀·qⁿ jusqu’à l’infini ?', options: ['q > 1', '|q| < 1', 'u₀ = 0', 'q = 1'], correctIndex: 1, explanation: 'Sans |q| < 1, la série diverge.' }
    ]
  }
];
