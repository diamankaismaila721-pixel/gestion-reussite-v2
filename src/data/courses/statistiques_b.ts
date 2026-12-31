import { CourseChapter } from '../../types';

export const STATISTIQUES_CHAPTERS_B: CourseChapter[] = [
  // =========================================================================
  // 5. Chapitre III (Partie 2) : La concentration (Pages 52–64)
  // =========================================================================
  {
    id: 'stat-5',
    subjectId: 'statistiques',
    order: 5,
    title: 'Chapitre III (Partie 2) : La concentration (Médiale, Courbe de Lorenz, Indice de Gini)',
    readTimeMinutes: 22,
    introduction:
      'Introduite par le statisticien Corrado Gini, l’étude de la concentration mesure l’inégalité de répartition d’une variable quantitative positive additive (salaires, chiffre d’affaires, production…). Elle répond à une question simple : une faible proportion d’individus détient-elle une forte proportion de la masse globale ?',
    objectives: [
      'Calculer les masses globales nᵢxᵢ, les fréquences relatives qᵢ et cumulées Qᵢ, puis déterminer la médiale (Mle)',
      'Calculer et interpréter l’étendue W, l’écart de concentration E = (Mle − Me) / W et l’indice de Gini',
      'Comprendre la courbe de concentration (Lorenz) et l’effet d’une hausse uniforme ou ciblée sur l’indice de Gini'
    ],
    sections: [
      {
        heading: 'I. Masses globales, médiane, médiale et écart de concentration',
        paragraphs: [
          'L’approche repose sur deux notions : la masse de valeur globale nᵢxᵢ et la valeur globale relative qᵢ = nᵢxᵢ / Σ(nᵢxᵢ). Le cumul des qᵢ donne les masses globales cumulées Qᵢ (avec 0 ≤ Qᵢ ≤ 1).',
          'Définition de la médiale (Mle) : valeur de la variable telle que 50 % de la masse globale (ex. masse salariale) lui soit inférieure. Propriété fondamentale : la médiale est toujours supérieure ou égale à la médiane (Mle ≥ Me).'
        ],
        subsections: [
          {
            title: 'A. Application : salaires de 50 employés à Dakar (masse = 21 175 000 FCFA)',
            paragraphs: [
              '• 125 000 : n = 13 | FCC = 26 % | nᵢxᵢ = 1 625 000 | qᵢ = 0,0767 | Qᵢ = 7,67 %\n• 250 000 : n = 11 | FCC = 48 % | nᵢxᵢ = 2 750 000 | qᵢ = 0,1299 | Qᵢ = 20,66 %\n• 400 000 : n = 15 | FCC = 78 % | nᵢxᵢ = 6 000 000 | qᵢ = 0,2834 | Qᵢ = 49,00 %\n• 800 000 : n = 6 | FCC = 90 % | nᵢxᵢ = 4 800 000 | qᵢ = 0,2267 | Qᵢ = 71,66 %\n• 1 200 000 : n = 5 | FCC = 100 % | nᵢxᵢ = 6 000 000 | qᵢ = 0,2834 | Qᵢ = 100,00 %.',
              '• Médiane (Me à 50 % des effectifs) : (50 − 48)/(78 − 48) = (Me − 400 000)/400 000 → Me ≈ 426 666,67 FCFA.\n• Médiale (Mle à 50 % de la masse) : interpolation entre 49 % (800 000) et 71,66 % (1 200 000) → Mle ≈ 817 391 FCFA (dans le polycopié).'
            ]
          },
          {
            title: 'B. Étendue et écart de concentration (E)',
            paragraphs: [
              'Étendue : W = X_max − X_min = 1 200 000 − 125 000 = 1 075 000 FCFA.',
              'Écart de concentration : E = (Mle − Me) / W = (817 391 − 426 666) / 1 075 000 ≈ 0,36. On compare E à 0,30 : plus E est proche de 1, plus la concentration est forte et la distribution inégalitaire.'
            ]
          }
        ]
      },
      {
        heading: 'II. Courbe de concentration (Lorenz) et indice de Gini',
        paragraphs: [
          'La courbe de concentration place les fréquences cumulées Fᵢc en abscisse et les masses globales cumulées Qᵢ en ordonnée. Plus la courbe s’écarte de la première bissectrice (droite d’égalité), plus l’aire de concentration S est grande.',
          'Géométriquement, l’indice de Gini G est le rapport de l’aire de concentration S à l’aire du triangle OAB (où aire du triangle = Base × Hauteur / 2).',
          'Formule de calcul directe : G = Σⱼ₌₁ⁿ⁻¹ (FⱼQⱼ₊₁ − Fⱼ₊₁Qⱼ) = Σ FⱼQⱼ₊₁ − Σ Fⱼ₊₁Qⱼ. Si F et Q sont en pourcentages : G = (Σ Fⱼ%·Qⱼ₊₁% − Σ Fⱼ₊₁%·Qⱼ%) / 10 000.',
          'Application Dakar : avec les valeurs du tableau du cours (Σ FⱼQⱼ₊₁ = 1,7514 ; Σ Fⱼ₊₁Qⱼ = 1,3632) → G = 0,3882 (soit 0,392 en calcul non arrondi), traduisant une concentration modérée/faible des salaires.'
        ]
      },
      {
        heading: 'III. Exercice complet de synthèse : salaires horaires (N = 125 employés)',
        paragraphs: [
          'Distribution des salaires horaires (en $) : [5;10[ (20), [10;15[ (40), [15;20[ (16), [20;25[ (14), [25;30[ (9), [30;35[ (11), [35;40[ (6), [40;45[ (4), [45;50[ (5). Total N = 125, Σ nᵢxᵢ = 2 482,5 ; Σ nᵢxᵢ² = 64 731,25 ; Σ nᵢxᵢ³ = 2 055 890,625 ; Σ nᵢxᵢ⁴ = 73 916 757,8125.',
          '• 1–2) Population : 125 employés ; caractère : salaire horaire (quantitatif continu) ; histogramme + polygone.\n• 3) Classe modale : [10;15[. Médiane : Me = 15 + 5 × (2/12,8) = 15,78 $. Quartiles : Q1 = 10 + 5 × (9/32) = 11,41 $ ; Q3 = 25 + 5 × (3/7,2) = 27,08 $.\n• 4) Intervalle interquartile : [11,41 ; 27,08]. Moyenne x̄ = 2 482,5 / 125 = 19,86 $ ; V(X) = 123,43 ; σ = 11,11 $ ; CV = 11,11 / 19,86 = 0,56.\n• 5) Moments centrés : μ₂ = 123,43 ; μ₃ = 1 259,97 ; μ₄ = 43 575,53.\n• 6–7) Yule : C_D = (11,41 + 27,08 − 2×15,78) / (27,08 − 11,41) = 0,44 (dissymétrique à droite ; C_D = 0 signifie symétrique). Fisher : γ₁ = 1 259,97 / (11,11)³ = 0,92 (étalée à droite).\n• 8) Aplatissement de Pearson : γ₂ = (43 575,53 / 123,43²) − 3 = −0,14 (plus aplatie que la normale).\n• 9–10) Médiale : Qᵢ = 50 % à la borne 25 $ → Mle = 25 $. Étendue W = 50 − 5 = 45. Écart de concentration E = (25 − 15,78) / 45 = 0,24 (en pratique 0,205).\n• 12) Indice de Gini : (40 844,79 − 37 824,93) / 10 000 ≈ 0,30.\n• 13) Effet d’une hausse uniforme de +30 % sur tous les salaires : x′ᵢ = 1,3·xᵢ. Les fréquences Fᵢ ne changent pas et q′ᵢ = (1,3·nᵢxᵢ) / (1,3·Σnᵢxᵢ) = qᵢ → Q′ᵢ = Qᵢ. L’indice de Gini reste INCHANGÉ.\n• 14) Effet d’une hausse de +10 % des salaires < 20 $ uniquement : cela augmente la part relative Qᵢ des bas salaires, rapproche la courbe de Lorenz de la bissectrice et FAIT BAISSER l’indice de Gini (réduction des inégalités).'
        ]
      }
    ],
    definitions: [
      { term: 'Masse globale relative (qᵢ)', meaning: 'Part de la masse totale détenue par la classe i : qᵢ = nᵢxᵢ / Σ(nᵢxᵢ). Son cumul est noté Qᵢ.' },
      { term: 'Médiale (Mle)', meaning: 'Valeur de la variable telle que 50 % de la masse globale soit en dessous. Toujours Mle ≥ Me.' },
      { term: 'Écart de concentration (E)', meaning: 'Rapport E = (Mle − Me) / (X_max − X_min). Comparé à 0,30 ; plus il approche 1, plus l’inégalité est forte.' },
      { term: 'Indice de Gini (G)', meaning: 'Mesure comprise entre 0 (égalité parfaite) et 1 (concentration totale) : rapport de l’aire de concentration S au triangle OAB.' }
    ],
    formulas: [
      { label: 'Masse globale relative', expression: 'qᵢ = nᵢxᵢ / Σ(nᵢxᵢ)' },
      { label: 'Étendue et écart de concentration', expression: 'W = X_max − X_min   |   E = (Mle − Me) / W' },
      { label: 'Indice de Gini (valeurs décimales)', expression: 'G = Σⱼ₌₁ⁿ⁻¹ (FⱼQⱼ₊₁ − Fⱼ₊₁Qⱼ)' },
      { label: 'Indice de Gini (en pourcentages)', expression: 'G = [Σ Fⱼ%·Qⱼ₊₁% − Σ Fⱼ₊₁%·Qⱼ%] / 10 000' }
    ],
    example: {
      title: 'Invariance de Gini face à une hausse proportionnelle',
      context: 'Tous les salaires d’une entreprise augmentent de +30 % (question 13 de l’exercice).',
      data: [
        { label: 'Nouveau salaire', value: 'x′ᵢ = 1,30 × xᵢ' },
        { label: 'Part relative q′ᵢ', value: '1,30·nᵢxᵢ / (1,30·Σnᵢxᵢ) = qᵢ' },
        { label: 'Indice de Gini', value: 'Strictement inchangé' }
      ],
      conclusion: 'Seule une hausse différenciée (ex. +10 % sur les bas salaires < 20 $) modifie la courbe de Lorenz et réduit l’indice de Gini.'
    },
    takeaways: [
      'La concentration ne s’applique qu’aux variables quantitatives positives et additives (salaires, CA, production).',
      'Toujours vérifier que la médiale est supérieure ou égale à la médiane (Mle ≥ Me).',
      'Écart de concentration E = (Mle − Me) / W, comparé à 0,30.',
      'Courbe de concentration (Lorenz) : Fᵢc en abscisse, Qᵢ en ordonnée.',
      'Indice de Gini : G = Σ(FⱼQⱼ₊₁ − Fⱼ₊₁Qⱼ) (diviser par 10 000 si en %).',
      'Une augmentation uniforme en % de toutes les valeurs laisse l’indice de Gini rigoureusement inchangé.'
    ],
    quizQuestions: [
      { id: 'c-stat5-1', subjectId: 'statistiques', question: 'Sur quel type de variable peut-on calculer la concentration ?', options: ['Quantitative positive et additive (salaires, CA)', 'Qualitative nominale', 'Qualitative ordinale', 'Variable négative quelconque'], correctIndex: 0, explanation: 'La concentration suppose des valeurs positives que l’on peut additionner (masse globale).' },
      { id: 'c-stat5-2', subjectId: 'statistiques', question: 'Comment se compare toujours la médiale (Mle) à la médiane (Me) ?', options: ['Mle < Me', 'Mle ≥ Me', 'Mle = 0', 'Aucune relation'], correctIndex: 1, explanation: 'Comme les hautes valeurs pèsent davantage dans la masse, Mle est toujours ≥ Me.' },
      { id: 'c-stat5-3', subjectId: 'statistiques', question: 'Que porte-t-on en abscisse et en ordonnée de la courbe de concentration (Lorenz) ?', options: ['Fᵢc en abscisse et Qᵢ en ordonnée', 'Qᵢ en abscisse et Fᵢc en ordonnée', 'xᵢ et nᵢ', 'cᵢ et dᵢ'], correctIndex: 0, explanation: 'Fréquences cumulées d’effectifs Fᵢc en abscisse, fréquences cumulées des masses Qᵢ en ordonnée.' },
      { id: 'c-stat5-4', subjectId: 'statistiques', question: 'Que devient l’indice de Gini si tous les salaires augmentent uniformément de +30 % ?', options: ['Il augmente de 30 %', 'Il baisse de 30 %', 'Il reste inchangé', 'Il devient égal à 1'], correctIndex: 2, explanation: 'Le facteur 1,3 se simplifie dans qᵢ : les parts relatives et l’indice de Gini ne changent pas.' },
      { id: 'c-stat5-5', subjectId: 'statistiques', question: 'Si seuls les salaires inférieurs à 20 $ augmentent de +10 %, comment évolue l’indice de Gini ?', options: ['Il augmente', 'Il diminue (inégalités réduites)', 'Il double', 'Il devient négatif'], correctIndex: 1, explanation: 'Revaloriser les bas salaires augmente leur part Qᵢ dans la masse et réduit les inégalités.' },
      { id: 'c-stat5-6', subjectId: 'statistiques', question: 'Quelle est la formule de l’écart de concentration E ?', options: ['(Mle − Me) / W', '(Q3 − Q1) / Me', 'σ / X̄', 'W / (Mle + Me)'], correctIndex: 0, explanation: 'E = (Mle − Me) / (X_max − X_min), comparé à 0,30.' },
      { id: 'c-stat5-7', subjectId: 'statistiques', question: 'Si Σ Fⱼ%·Qⱼ₊₁% = 17 514 et Σ Fⱼ₊₁%·Qⱼ% = 13 632, que vaut l’indice de Gini ?', options: ['0,3882', '3,882', '0,175', '0,136'], correctIndex: 0, explanation: 'G = (17 514 − 13 632) / 10 000 = 0,3882.' },
      { id: 'c-stat5-8', subjectId: 'statistiques', question: 'Qui a introduit le concept et l’indice de concentration ?', options: ['Corrado Gini', 'Karl Pearson', 'Ronald Fisher', 'Thomas Bayes'], correctIndex: 0, explanation: 'Le statisticien Corrado Gini (noté « GIHI » par coquille dans le PDF) a formalisé cet indice.' },
      { id: 'c-stat5-9', subjectId: 'statistiques', question: 'Si une distribution était parfaitement égalitaire, que vaudrait l’indice de Gini ?', options: ['0', '0,5', '1', '100'], correctIndex: 0, explanation: 'La courbe coïncide alors avec la bissectrice : aire S = 0 donc G = 0.' },
      { id: 'c-stat5-10', subjectId: 'statistiques', question: 'Que signifie Qᵢ = 50 % pour une valeur Mle = 25 $ ?', options: ['50 % des employés gagnent moins de 25 $', '50 % de la masse salariale revient aux salaires inférieurs à 25 $', 'La moyenne vaut 25 $', 'L’étendue vaut 25 $'], correctIndex: 1, explanation: 'Qᵢ mesure le cumul des masses globales (salaires cumulés), contrairement à Fᵢ qui cumule les effectifs.' }
    ]
  },

  // =========================================================================
  // 6. Chapitre IV : Analyse statistique bivariée (Pages 65–76)
  // =========================================================================
  {
    id: 'stat-6',
    subjectId: 'statistiques',
    order: 6,
    title: 'Chapitre IV : L’analyse statistique bivariée',
    readTimeMinutes: 20,
    introduction:
      'L’analyse bivariée étudie conjointement deux caractères X et Y observés sur la même population Ω (ex. brossage et caries, riz consommé et insuline, âge et poids, durée des études et revenus). Elle s’appuie sur le tableau de contingence, les distributions marginales et conditionnelles, puis les indicateurs d’indépendance (χ², φ² de Cramer et T de Tschuprow).',
    objectives: [
      'Construire un tableau de contingence, lire les effectifs/fréquences marginaux et vérifier Σ nᵢ. = Σ n.ⱼ = n',
      'Calculer moyennes marginales, variances marginales, covariance et distributions conditionnelles',
      'Tester l’indépendance statistique et calculer χ², φ² de Cramer et le T de Tschuprow'
    ],
    sections: [
      {
        heading: 'I. Tableau de contingence, nuage de points et distributions marginales',
        paragraphs: [
          'Une série statistique double associe à chaque élément de Ω un couple (xᵢ ; yᵢ). Exemple (6 employés : poids X = 55, 60, 70, 72, 74, 40 et âge Y = 20, 25, 18, 25, 30, 35) : on représente le nuage de points avec X en abscisse et Y en ordonnée.',
          'Dans un tableau de contingence (p lignes x₁…xₚ, q colonnes y₁…y_q), nᵢⱼ est l’effectif conjoint, nᵢ. = Σⱼ nᵢⱼ l’effectif marginal ligne (de X) et n.ⱼ = Σᵢ nᵢⱼ l’effectif marginal colonne (de Y). On démontre : Σᵢ nᵢ. = Σᵢ Σⱼ nᵢⱼ = Σⱼ n.ⱼ = n.',
          'Fréquences conjointes : fᵢⱼ = nᵢⱼ / n (avec Σᵢ Σⱼ fᵢⱼ = 1). La connaissance des seules distributions marginales ne suffit pas à reconstituer la distribution conjointe (sauf si X et Y sont indépendants).'
        ],
        subsections: [
          {
            title: 'Application complète : âge (X) et temps de sommeil (Y) — n = 246',
            paragraphs: [
              'Tableau des effectifs marginaux :\n• X (âge, centres cᵢₓ = 3 ; 7,5 ; 15 ; 25 ; 40) : nᵢ. = 38, 41, 61, 58, 48 → Total 246 | Σ nᵢcᵢ = 4 706,50 | Σ nᵢcᵢ² = 129 423,25.\n• Y (sommeil, centres cⱼ_y = 6 ; 8 ; 10 ; 13) : n.ⱼ = 28, 48, 77, 93 → Total 246 | Σ nⱼcⱼ = 2 531,00 | Σ nⱼcⱼ² = 27 497,00.\n(Remarque : l’énoncé indique 250 personnes, mais la somme effective du tableau vaut 246.)',
              '• Moyennes marginales : x̄ = 4 706,5 / 246 ≈ 19,13 ans | ȳ = 2 531 / 246 ≈ 10,29 heures.\n• Variances et écarts-types marginaux : V(X) = 129 423,25/246 − (19,13)² ≈ 160,15 (σₓ ≈ 12,65) | V(Y) = 27 497/246 − (10,29)² ≈ 5,89 (σ_y ≈ 2,43).\n• Covariance : Cov(X,Y) = (1/n) Σᵢ Σⱼ nᵢⱼ cᵢₓ cⱼ_y − x̄ȳ = (43 299 / 246) − (19,132 × 10,289) ≈ −20,83 (liaison négative : le temps de sommeil diminue avec l’âge).'
            ]
          }
        ]
      },
      {
        heading: 'II. Distributions conditionnelles et relation fondamentale',
        paragraphs: [
          '• Distribution conditionnelle de Y liée par (X = xᵢ) : fréquences f(yⱼ | xᵢ) = nᵢⱼ / nᵢ. (avec Σⱼ f(yⱼ | xᵢ) = 1).\n• Distribution conditionnelle de X liée par (Y = yⱼ) : fréquences f(xᵢ | yⱼ) = nᵢⱼ / n.ⱼ (avec Σᵢ f(xᵢ | yⱼ) = 1).',
          'Relation fondamentale : fᵢⱼ = fᵢ. × f(yⱼ | xᵢ) = f.ⱼ × f(xᵢ | yⱼ). Ainsi, la connaissance d’une distribution marginale et des distributions conditionnelles associées suffit à reconstituer entièrement le couple (X, Y).'
        ]
      },
      {
        heading: 'III. Indépendance statistique et indicateurs (χ², φ², T de Tschuprow)',
        paragraphs: [
          'Deux variables X et Y sont statistiquement indépendantes si et seulement si, pour tout (i, j) : fᵢⱼ = fᵢ. × f.ⱼ ⇔ nᵢⱼ = (nᵢ. × n.ⱼ) / n (effectif théorique d’indépendance).'
        ],
        subsections: [
          {
            title: '1. Le chi-deux (χ²) de contingence',
            paragraphs: [
              'Formule de définition : χ² = Σᵢ Σⱼ [ (nᵢⱼ − nᵢ.n.ⱼ/n)² / (nᵢ.n.ⱼ/n) ].\nFormule développée (plus rapide) : χ² = n × [ Σᵢ Σⱼ (nᵢⱼ² / (nᵢ.·n.ⱼ)) − 1 ].',
              'Application (tableau 4×5, n = 138 : lignes nᵢ. = 41, 33, 33, 31 ; colonnes n.ⱼ = 24, 36, 33, 33, 12) : ΣΣ nᵢⱼ²/(nᵢ.·n.ⱼ) ≈ 1,8057 → χ² = 138 × (1,8057 − 1) ≈ 111,19.'
            ]
          },
          {
            title: '2. Le φ² de Cramer et le T de Tschuprow',
            paragraphs: [
              '• φ² de Cramer : φ² = χ² / n (toujours 0 ≤ φ² ≤ min(p−1, q−1)). Sur l’application : φ² = 111,19 / 138 ≈ 0,8057.\n• T de Tschuprow : T = √[ φ² / √((p−1)(q−1)) ], compris entre 0 (indépendance) et 1 (liaison fonctionnelle si p = q). Sur l’application (p = 4, q = 5) : √(3×4) = √12 ≈ 3,464 → T = √(0,8057 / 3,464) ≈ 0,482.'
            ]
          }
        ]
      }
    ],
    definitions: [
      { term: 'Tableau de contingence', meaning: 'Tableau à double entrée croisant les modalités de X (p lignes) et de Y (q colonnes) avec les effectifs conjoints nᵢⱼ.' },
      { term: 'Fréquence conditionnelle f(yⱼ | xᵢ)', meaning: 'Proportion d’individus ayant Y = yⱼ parmi ceux vérifiant X = xᵢ : nᵢⱼ / nᵢ.' },
      { term: 'Indépendance statistique', meaning: 'Absence de lien entre X et Y : nᵢⱼ = (nᵢ. × n.ⱼ) / n pour chaque case du tableau.' },
      { term: 'Chi-deux (χ²) de contingence', meaning: 'Somme des écarts quadratiques relatifs entre effectifs observés nᵢⱼ et effectifs théoriques d’indépendance.' }
    ],
    formulas: [
      { label: 'Fréquence conjointe', expression: 'fᵢⱼ = nᵢⱼ / n   |   fᵢⱼ = fᵢ. × f(yⱼ | xᵢ)' },
      { label: 'Covariance (tableau groupé)', expression: 'Cov(X,Y) = (1/n) Σᵢ Σⱼ nᵢⱼ xᵢ yⱼ − x̄ȳ' },
      { label: 'Condition d’indépendance', expression: 'nᵢⱼ = (nᵢ. × n.ⱼ) / n   (⇔ fᵢⱼ = fᵢ. × f.ⱼ)' },
      { label: 'Chi-deux de contingence (développé)', expression: 'χ² = n × [ Σᵢ Σⱼ nᵢⱼ² / (nᵢ.·n.ⱼ) − 1 ]' },
      { label: 'φ² de Cramer & T de Tschuprow', expression: 'φ² = χ² / n   |   T = √[ φ² / √((p−1)(q−1)) ]' }
    ],
    example: {
      title: 'Indicateurs d’indépendance (tableau 4×5, n = 138)',
      context: 'Mesure de l’intensité du lien entre X (4 modalités) et Y (5 modalités).',
      data: [
        { label: 'χ² de contingence', value: '138 × (1,8057 − 1) ≈ 111,19' },
        { label: 'φ² de Cramer', value: '111,19 / 138 ≈ 0,8057' },
        { label: 'T de Tschuprow', value: '√[0,8057 / √(3×4)] ≈ 0,482' }
      ],
      conclusion: 'X et Y ne sont pas indépendants : T ≈ 0,48 indique une dépendance modérée à notable.'
    },
    takeaways: [
      'Toujours vérifier : Σ nᵢ. = Σ n.ⱼ = n et ΣΣ fᵢⱼ = 1.',
      'Fréquences conditionnelles : en ligne f(yⱼ|xᵢ) = nᵢⱼ / nᵢ. ; en colonne f(xᵢ|yⱼ) = nᵢⱼ / n.ⱼ.',
      'fᵢⱼ = fᵢ. × f(yⱼ|xᵢ) = f.ⱼ × f(xᵢ|yⱼ).',
      'Indépendance ⇔ fᵢⱼ = fᵢ. × f.ⱼ ⇔ effectif théorique = (nᵢ. × n.ⱼ) / n.',
      'χ² = 0 en cas d’indépendance parfaite ; plus χ² est grand, plus la dépendance est forte.',
      'φ² = χ² / n et T = √[φ² / √((p−1)(q−1))] normalisent la force de liaison.'
    ],
    quizQuestions: [
      { id: 'c-stat6-1', subjectId: 'statistiques', question: 'Que vaut toujours la somme des effectifs marginaux de X par rapport à ceux de Y ?', options: ['Elle est supérieure', 'Elle est inférieure', 'Elle lui est exactement égale (= n)', 'Elle vaut 1'], correctIndex: 2, explanation: 'Σ nᵢ. = Σ n.ⱼ = n (effectif total).' },
      { id: 'c-stat6-2', subjectId: 'statistiques', question: 'Comment calcule-t-on la fréquence conditionnelle f(yⱼ | xᵢ) ?', options: ['nᵢⱼ / nᵢ.', 'nᵢⱼ / n.ⱼ', 'nᵢⱼ / n', 'nᵢ. / n'], correctIndex: 0, explanation: 'On divise l’effectif conjoint nᵢⱼ par l’effectif marginal de la condition xᵢ (nᵢ.).' },
      { id: 'c-stat6-3', subjectId: 'statistiques', question: 'Quelle condition définit l’indépendance statistique entre X et Y ?', options: ['nᵢⱼ = nᵢ. + n.ⱼ', 'nᵢⱼ = (nᵢ. × n.ⱼ) / n', 'χ² = 100', 'fᵢⱼ = 0'], correctIndex: 1, explanation: 'fᵢⱼ = fᵢ. × f.ⱼ équivaut à nᵢⱼ = (nᵢ. × n.ⱼ) / n.' },
      { id: 'c-stat6-4', subjectId: 'statistiques', question: 'Que vaut le χ² lorsque X et Y sont parfaitement indépendantes ?', options: ['0', '1', 'n', '100'], correctIndex: 0, explanation: 'Si chaque effectif observé égale son effectif théorique, tous les termes sont nuls : χ² = 0.' },
      { id: 'c-stat6-5', subjectId: 'statistiques', question: 'Quelle est la formule du φ² de Cramer ?', options: ['φ² = χ² × n', 'φ² = χ² / n', 'φ² = √(χ²)', 'φ² = (p−1)(q−1)'], correctIndex: 1, explanation: 'φ² = χ² / n.' },
      { id: 'c-stat6-6', subjectId: 'statistiques', question: 'Sur l’application âge × temps de sommeil (n = 246), que traduit Cov(X,Y) ≈ −20,83 ?', options: ['Une liaison linéaire positive', 'Une liaison négative (plus on est âgé, moins on dort en moyenne)', 'Une indépendance absolue', 'Une erreur impossible'], correctIndex: 1, explanation: 'Une covariance négative indique que les deux variables évoluent en sens inverse.' },
      { id: 'c-stat6-7', subjectId: 'statistiques', question: 'Quel produit redonne la fréquence conjointe fᵢⱼ ?', options: ['fᵢ. × f(yⱼ | xᵢ)', 'fᵢ. + f.ⱼ', 'nᵢ. × n.ⱼ', 'f(yⱼ|xᵢ) / fᵢ.'], correctIndex: 0, explanation: 'fᵢⱼ = fᵢ. × f(yⱼ|xᵢ) = f.ⱼ × f(xᵢ|yⱼ).' },
      { id: 'c-stat6-8', subjectId: 'statistiques', question: 'La connaissance des seules distributions marginales suffit-elle à retrouver tout le tableau conjoint ?', options: ['Oui, toujours', 'Non, sauf si X et Y sont indépendantes', 'Oui, si n > 100', 'Non, même en cas d’indépendance'], correctIndex: 1, explanation: 'En général il faut aussi les distributions conditionnelles, sauf en cas d’indépendance.' },
      { id: 'c-stat6-9', subjectId: 'statistiques', question: 'Dans un tableau 4 × 5 (p = 4, q = 5), combien vaut (p − 1)(q − 1) ?', options: ['20', '12', '9', '15'], correctIndex: 1, explanation: '(4 − 1)(5 − 1) = 3 × 4 = 12.' },
      { id: 'c-stat6-10', subjectId: 'statistiques', question: 'Quelle valeur obtient-on pour le T de Tschuprow si χ² = 111,19, n = 138, p = 4, q = 5 ?', options: ['0,05', '0,48', '0,99', '1,80'], correctIndex: 1, explanation: 'φ² = 0,8057 ; T = √(0,8057 / √12) ≈ 0,482.' }
    ]
  },

  // =========================================================================
  // 7. Chapitre V : L’ajustement linéaire (Pages 77–80)
  // =========================================================================
  {
    id: 'stat-7',
    subjectId: 'statistiques',
    order: 7,
    title: 'Chapitre V : L’ajustement linéaire (méthode des moindres carrés)',
    readTimeMinutes: 16,
    introduction:
      'Lorsque l’on cherche une relation fonctionnelle entre deux variables X et Y, on commence par tracer le nuage de points. Si la forme est linéaire (croissante ou décroissante, comme les figures F4 et F5 du cours — et non courbée comme F1, F2, F3), on ajuste la meilleure droite y = ax + b en minimisant la somme des carrés des résidus (méthode des moindres carrés ordinaires — MCO).',
    objectives: [
      'Identifier graphiquement sur un nuage de points si un ajustement linéaire est pertinent',
      'Établir les équations normales et démontrer les formules de la pente â et de l’ordonnée à l’origine b̂ par minimisation de la SCR',
      'Calculer et interpréter la droite d’ajustement y = âx + b̂ sur un jeu de données réel (Dakar)'
    ],
    sections: [
      {
        heading: 'I. Nuage de points et somme des carrés des résidus (SCR)',
        paragraphs: [
          'Sur les 5 nuages de points présentés dans le cours, seules les figures F₄ (nuage linéaire croissant) et F₅ (nuage linéaire décroissant) se prêtent à un ajustement linéaire. Les nuages en cloche (F₁), en U (F₂) ou ondulants (F₃) sont non linéaires.',
          'Modèle linéaire : yᵢ = a·xᵢ + b + εᵢ (1), où a et b sont les paramètres à estimer et εᵢ = yᵢ − a·xᵢ − b (2) représente le résidu (erreur verticale entre le point observé et la droite).',
          'On cherche à minimiser la Somme des Carrés des Résidus (SCR) : φ(a, b) = Σᵢ₌₁ⁿ εᵢ² = Σᵢ₌₁ⁿ (yᵢ − a·xᵢ − b)² (3).'
        ]
      },
      {
        heading: 'II. Démonstration des estimateurs MCO (â et b̂)',
        paragraphs: [
          'On annule les deux dérivées partielles de φ(a, b) par rapport à a et à b (conditions nécessaires de minimisation) :',
          '• ∂φ/∂a = −2 Σ xᵢ(yᵢ − âxᵢ − b̂) = 0  ⇒  Σ xᵢyᵢ − â Σ xᵢ² − b̂ Σ xᵢ = 0   (équation 6).\n• ∂φ/∂b = −2 Σ (yᵢ − âxᵢ − b̂) = 0  ⇒  Σ yᵢ − â Σ xᵢ − n·b̂ = 0   (équation 7).',
          'En divisant (7) par n, on obtient immédiatement le point moyen (x̄ ; ȳ) sur la droite : ȳ = âx̄ + b̂  ⇔  b̂ = ȳ − âx̄   (équation 8).',
          'En injectant (8) dans (6) : Σ xᵢyᵢ − â Σ xᵢ² − (ȳ − âx̄) Σ xᵢ = 0  ⇒  Σ xᵢyᵢ − n·x̄ȳ = â (Σ xᵢ² − n·x̄²).',
          'Formules finales exactes :\n• â = Cov(X, Y) / V(X) = [Σ xᵢyᵢ − n·x̄ȳ] / [Σ xᵢ² − n·x̄²] = [Σ (xᵢ − x̄)(yᵢ − ȳ)] / [Σ (xᵢ − x̄)²].\n• b̂ = ȳ − âx̄.\n(Remarque : à l’équation (12) du polycopié, le carré sur x̄ au dénominateur a été omis par coquille typographique ; la formule exacte comporte bien n·x̄².)'
        ]
      },
      {
        heading: 'III. Application résolue : salaire et années d’études à Dakar',
        paragraphs: [
          'Le tableau des pages 79–80 recense les 14 couples (xᵢ = années d’études ; yᵢ = salaire en FCFA) — le texte mentionne 15 individus mais le tableau comporte 14 lignes (xᵢ de 0 à 13) :',
          'x : 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13.\ny : 24 000 ; 29 000 ; 31 000 ; 30 000 ; 32 000 ; 35 000 ; 38 000 ; 42 000 ; 42 000 ; 43 000 ; 46 000 ; 47 000 ; 50 000 ; 49 000.',
          'Calculs intermédiaires (n = 14) :\n• Σ xᵢ = 91  ⇒  x̄ = 91 / 14 = 6,5 ans.\n• Σ yᵢ = 538 000  ⇒  ȳ = 538 000 / 14 ≈ 38 428,57 FCFA.\n• Σ xᵢ² = 819  ⇒  V(X) = (819 / 14) − 6,5² = 58,5 − 42,25 = 16,25.\n• Σ xᵢyᵢ = 3 943 000  ⇒  Cov(X, Y) = (3 943 000 / 14) − (6,5 × 38 428,571) ≈ 281 642,86 − 249 785,71 = 31 857,14.',
          'Paramètres de la droite d’ajustement :\n• â = 31 857,14 / 16,25 ≈ 1 960,44 FCFA par année d’études.\n• b̂ = 38 428,57 − (1 960,44 × 6,5) ≈ 25 685,71 FCFA.\nDroite estimée : ŷ = 1 960,44·x + 25 685,71 (très forte liaison linéaire positive : r ≈ 0,986, R² ≈ 0,972).'
        ]
      }
    ],
    definitions: [
      { term: 'Résidu (εᵢ)', meaning: 'Écart vertical entre la valeur observée yᵢ et la valeur ajustée par la droite : εᵢ = yᵢ − (axᵢ + b).' },
      { term: 'SCR (Somme des Carrés des Résidus)', meaning: 'Critère φ(a, b) = Σ (yᵢ − axᵢ − b)² que la méthode des moindres carrés cherche à minimiser.' },
      { term: 'Point moyen (x̄ ; ȳ)', meaning: 'Point de coordonnées égales aux moyennes de X et Y ; la droite MCO passe toujours par ce point.' },
      { term: 'Pente (â)', meaning: 'Coefficient directeur mesurant la variation moyenne de Y lorsque X augmente d’une unité : â = Cov(X,Y) / V(X).' }
    ],
    formulas: [
      { label: 'Somme des carrés des résidus', expression: 'SCR = φ(a, b) = Σᵢ₌₁ⁿ (yᵢ − axᵢ − b)²' },
      { label: 'Pente â (moindres carrés)', expression: 'â = Cov(X, Y) / V(X) = [Σxᵢyᵢ − n·x̄ȳ] / [Σxᵢ² − n·x̄²]' },
      { label: 'Ordonnée à l’origine b̂', expression: 'b̂ = ȳ − âx̄' },
      { label: 'Équation de la droite ajustée', expression: 'ŷ = â·x + b̂' }
    ],
    example: {
      title: 'Prévision de salaire à partir de la droite estimée',
      context: 'En utilisant ŷ = 1 960,44·x + 25 685,71 estimée sur les données de Dakar.',
      data: [
        { label: 'Interprétation de â', value: '+1 960 FCFA en moyenne par année d’études supplémentaire' },
        { label: 'Interprétation de b̂', value: '≈ 25 686 FCFA pour x = 0 année d’études' },
        { label: 'Prévision pour x = 15 ans', value: 'ŷ = 1 960,44×15 + 25 685,71 ≈ 55 092 FCFA' }
      ],
      conclusion: 'Le modèle explique environ 97 % de la variance des salaires (R² ≈ 0,972).'
    },
    takeaways: [
      'Toujours tracer le nuage de points avant de faire un ajustement linéaire (exclure les formes courbées).',
      'La méthode des moindres carrés minimise la SCR = Σ(yᵢ − axᵢ − b)².',
      'La droite des moindres carrés passe obligatoirement par le point moyen (x̄ ; ȳ).',
      'Pente : â = Cov(X, Y) / V(X) (attention au carré sur x̄ dans Σxᵢ² − n·x̄²).',
      'Ordonnée à l’origine : b̂ = ȳ − âx̄.',
      'Si Cov(X,Y) > 0 alors â > 0 (droite croissante) ; si Cov(X,Y) < 0 alors â < 0 (droite décroissante).'
    ],
    quizQuestions: [
      { id: 'c-stat7-1', subjectId: 'statistiques', question: 'Que cherche à minimiser la méthode des moindres carrés ordinaires ?', options: ['La somme des carrés des résidus SCR', 'La moyenne ȳ', 'La covariance', 'La variance V(X)'], correctIndex: 0, explanation: 'On minimise φ(a,b) = Σ (yᵢ − axᵢ − b)².' },
      { id: 'c-stat7-2', subjectId: 'statistiques', question: 'Par quel point particulier passe obligatoirement la droite y = âx + b̂ ?', options: ['(0 ; 0)', '(x̄ ; ȳ)', '(1 ; 1)', '(σₓ ; σ_y)'], correctIndex: 1, explanation: 'Puisque b̂ = ȳ − âx̄, on a toujours ȳ = âx̄ + b̂.' },
      { id: 'c-stat7-3', subjectId: 'statistiques', question: 'Quelle est la formule exacte de la pente â ?', options: ['Cov(X,Y) / V(X)', 'Cov(X,Y) / V(Y)', 'V(X) / Cov(X,Y)', 'x̄ / ȳ'], correctIndex: 0, explanation: 'â = Cov(X,Y) / V(X).' },
      { id: 'c-stat7-4', subjectId: 'statistiques', question: 'Quelle est la formule exacte de l’ordonnée à l’origine b̂ ?', options: ['ȳ + âx̄', 'ȳ − âx̄', 'x̄ − âȳ', 'â × x̄'], correctIndex: 1, explanation: 'b̂ = ȳ − âx̄.' },
      { id: 'c-stat7-5', subjectId: 'statistiques', question: 'Si Cov(X,Y) = 18 et V(X) = 6, que vaut la pente â ?', options: ['3', '1/3', '12', '24'], correctIndex: 0, explanation: 'â = 18 / 6 = 3.' },
      { id: 'c-stat7-6', subjectId: 'statistiques', question: 'Si â = 3, x̄ = 4 et ȳ = 20, que vaut b̂ ?', options: ['8', '32', '12', '17'], correctIndex: 0, explanation: 'b̂ = 20 − 3×4 = 8.' },
      { id: 'c-stat7-7', subjectId: 'statistiques', question: 'Un nuage de points en forme de parabole (U inversé) se prête-t-il à un ajustement linéaire ?', options: ['Oui, parfaitement', 'Non, la liaison est non linéaire', 'Oui, si b = 0', 'Seulement si n > 100'], correctIndex: 1, explanation: 'Seuls les nuages de forme linéaire croissante ou décroissante justifient un ajustement affine.' },
      { id: 'c-stat7-8', subjectId: 'statistiques', question: 'Quel terme représente le résidu εᵢ d’une observation ?', options: ['yᵢ − (axᵢ + b)', 'xᵢ + yᵢ', 'axᵢ × b', 'yᵢ / xᵢ'], correctIndex: 0, explanation: 'Le résidu est l’écart vertical entre la valeur observée yᵢ et la valeur prédite ŷᵢ.' },
      { id: 'c-stat7-9', subjectId: 'statistiques', question: 'Dans l’application de Dakar (ŷ ≈ 1 960,44·x + 25 685,71), que signifie le coefficient 1 960,44 ?', options: ['Le salaire moyen total', 'La hausse moyenne de salaire associée à +1 année d’études', 'Le nombre d’étudiants', 'La variance du salaire'], correctIndex: 1, explanation: 'La pente â mesure la variation moyenne de Y pour une augmentation unitaire de X.' },
      { id: 'c-stat7-10', subjectId: 'statistiques', question: 'Quel signe a la pente â lorsque Cov(X,Y) < 0 ?', options: ['Positif', 'Négatif (droite décroissante)', 'Toujours nul', 'Impossible à déterminer'], correctIndex: 1, explanation: 'Comme V(X) > 0, le signe de â = Cov(X,Y)/V(X) est identique à celui de Cov(X,Y).' }
    ]
  }
];
