import { CourseChapter } from '../../types';

export const STATISTIQUES_CHAPTERS_A: CourseChapter[] = [
  // =========================================================================
  // 1. Introduction & Chapitre I : Concepts préliminaires (Pages 2–15)
  // =========================================================================
  {
    id: 'stat-1',
    subjectId: 'statistiques',
    order: 1,
    title: 'Introduction & Chapitre I : Concepts préliminaires à la statistique descriptive',
    readTimeMinutes: 18,
    introduction:
      'La statistique est la branche des mathématiques qui traite de l’étude des données issues d’expérimentations ou d’observations de phénomènes aléatoires ou prévisibles. Plus qu’une simple étude de données, c’est une méthode de raisonnement permettant d’interpréter des phénomènes fondés sur la variabilité. Elle se divise en trois grandes parties : la statistique descriptive (recueillir, décrire, présenter et résumer les données), l’estimation des paramètres (informations sur le modèle probabiliste : loi de Bernoulli, loi binomiale, loi normale…) et les tests d’hypothèses (contrôle et validation du modèle). Ces deux dernières parties forment la statistique inférentielle.',
    objectives: [
      'Distinguer les trois branches de la statistique ainsi que les notions de population, individu (unité statistique), caractère et modalité',
      'Classifier correctement un caractère (qualitatif nominal/ordinal, quantitatif discret/continu) et construire les tableaux d’effectifs, fréquences et cumuls',
      'Choisir et lire la représentation graphique adaptée : secteurs/barres, diagramme en bâtons, escalier, histogramme, polygone des fréquences et courbes cumulées'
    ],
    sections: [
      {
        heading: 'I. Introduction, population, individu et caractère',
        paragraphs: [
          'La statistique descriptive permet de rendre l’exploitation des données commode et efficace grâce aux tableaux et aux graphiques. La statistique inférentielle regroupe ensuite l’estimation des paramètres et les tests d’hypothèses.'
        ],
        subsections: [
          {
            title: 'A. Population et individu',
            paragraphs: [
              'Par population, on entend l’ensemble complet sur lequel porte l’étude statistique. L’unité statistique (ou individu) est un élément de cet ensemble.'
            ]
          },
          {
            title: 'B. Caractère ou variable',
            paragraphs: [
              'Le caractère est l’aspect particulier étudié sur la population. Exemple : si l’on veut étudier la durée de vie des voitures en circulation à Dakar, la population est l’ensemble des voitures en circulation à Dakar, l’individu est une voiture et le caractère est la durée de vie des voitures.',
              '• Caractère quantitatif : les valeurs de la variable sont mesurables. Il est continu si, entre deux valeurs entières, il peut prendre une infinité de valeurs (ex. taille, salaire, durée de vie). Il est discret s’il ne peut prendre que des valeurs entières isolées (ex. nombre d’étudiants dans les universités du Sénégal).',
              '• Caractère qualitatif : les valeurs (appelées modalités) ne sont pas mesurables (ex. situation matrimoniale des enseignants des universités de Dakar).'
            ]
          }
        ]
      },
      {
        heading: 'II. Tableaux statistiques et graphiques d’un caractère qualitatif',
        paragraphs: [
          'On distingue les variables qualitatives nominales (valeurs distinctes non ordonnables) et les variables qualitatives ordinales (modalités pouvant être ordonnées : x₁ < x₂ < … < xⱼ).'
        ],
        subsections: [
          {
            title: 'A. Variable qualitative nominale',
            paragraphs: [
              'Par définition, l’effectif nᵢ est le nombre de fois qu’une modalité est observée. La fréquence relative est fᵢ = nᵢ / N (avec N = Σ nᵢ). La somme des fréquences est toujours égale à 1 : Σ fᵢ = Σ (nᵢ / N) = (1 / N) · Σ nᵢ = N / N = 1 (soit 100 %).',
              'Exemple (nationalité de 20 individus dans une entreprise établie au Sénégal) : le caractère nationalité prend 2 modalités : Sénégalais (S : 14 individus) et Non Sénégalais (NS : 6 individus).',
              'Exemple (situation matrimoniale des 20 employés) :\n• Célibataire : nᵢ = 9 | fᵢ = 0,45 (45 %) | Angle αᵢ = 162° | Angle cumulé Aᵢ = 162°\n• Marié : nᵢ = 7 | fᵢ = 0,35 (35 %) | Angle αᵢ = 126° | Angle cumulé Aᵢ = 288°\n• Veuve : nᵢ = 2 | fᵢ = 0,10 (10 %) | Angle αᵢ = 36° | Angle cumulé Aᵢ = 324°\n• Divorcé : nᵢ = 2 | fᵢ = 0,10 (10 %) | Angle αᵢ = 36° | Angle cumulé Aᵢ = 360°\n• TOTAL : N = 20 | Σ fᵢ = 1 (100 %) | Σ αᵢ = 360°.',
              'Représentation graphique : une variable qualitative nominale se représente soit par un diagramme en secteurs (secteur circulaire, avec angle αᵢ = fᵢ × 360°), soit par un diagramme en barres (tuyaux d’orgues). La distribution associe à chaque modalité xᵢ son effectif nᵢ.'
            ]
          },
          {
            title: 'B. Variable qualitative ordinale et effectifs cumulés',
            paragraphs: [
              'Lorsque les modalités sont ordonnées (X₁ ≺ X₂ ≺ … ≺ Xⱼ, lu « X₁ précède X₂ »), on peut calculer les effectifs cumulés croissants (Nⱼ) et les fréquences cumulées croissantes (Fⱼ et Fⱼ%).',
              'Application (50 personnes interrogées sur le dernier diplôme obtenu) :\n• Sd (Sans diplôme) : nⱼ = 4 | Nⱼ = 4 | fⱼ = 0,08 (8 %) | Fⱼ = 0,08 (8 %)\n• Pr (Primaire) : nⱼ = 11 | Nⱼ = 15 | fⱼ = 0,22 (22 %) | Fⱼ = 0,30 (30 %)\n• Se (Secondaire) : nⱼ = 14 | Nⱼ = 29 | fⱼ = 0,28 (28 %) | Fⱼ = 0,58 (58 %)\n• Su (Supérieur non universitaire) : nⱼ = 9 | Nⱼ = 38 | fⱼ = 0,18 (18 %) | Fⱼ = 0,76 (76 %)\n• U (Universitaire) : nⱼ = 12 | Nⱼ = 50 | fⱼ = 0,24 (24 %) | Fⱼ = 1,00 (100 %)\n• TOTAL : N = 50 | Σ fⱼ = 1 (100 %).'
            ]
          }
        ]
      },
      {
        heading: 'III. Caractère quantitatif discret : tableau et représentations',
        paragraphs: [
          'Un caractère quantitatif discret ne prend que des valeurs entières. La représentation des effectifs se fait par un diagramme en bâtons, et celle des fréquences cumulées croissantes (FCC / Fᵢ%) ou décroissantes (FCD) par un diagramme en escalier.'
        ],
        subsections: [
          {
            title: 'A. Application : nombre d’années écoulées entre mariage et naissance (N = 500 enfants)',
            paragraphs: [
              '• 1 an : n = 91 (18 %) | Fi% cr. = 18 | Fi% déc. = 100\n• 2 ans : n = 72 (14 %) | Fi% cr. = 32 | Fi% déc. = 82\n• 3 ans : n = 60 (12 %) | Fi% cr. = 44 | Fi% déc. = 68\n• 4 ans : n = 52 (10 %) | Fi% cr. = 54 | Fi% déc. = 56\n• 5 ans : n = 45 (9 %) | Fi% cr. = 63 | Fi% déc. = 46\n• 6 ans : n = 40 (8 %) | Fi% cr. = 71 | Fi% déc. = 37\n• 7 ans : n = 37 (7 %) | Fi% cr. = 78 | Fi% déc. = 29\n• 8 ans : n = 32 (6 %) | Fi% cr. = 84 | Fi% déc. = 22\n• 9 ans : n = 26 (5 %) | Fi% cr. = 89 | Fi% déc. = 16\n• 10 ans : n = 25 (5 %) | Fi% cr. = 94 | Fi% déc. = 11\n• 11 ans : n = 20 (4 %) | Fi% cr. = 100 | Fi% déc. = 6\nTOTAL : 500 enfants (100 %). Note : la colonne Fi% décroissante se lit « au moins » (ex. 82 % ont au moins 2 ans).'
            ]
          },
          {
            title: 'B. Application : taille de 50 ménages à Médina',
            paragraphs: [
              '• xᵢ = 1 : n = 5 | N = 5 | f = 0,10 (10 %) | Fi% cr. = 10 | Fi% déc. = 100\n• xᵢ = 2 : n = 9 | N = 14 | f = 0,18 (18 %) | Fi% cr. = 28 | Fi% déc. = 90\n• xᵢ = 3 : n = 15 | N = 29 | f = 0,30 (30 %) | Fi% cr. = 58 | Fi% déc. = 72\n• xᵢ = 4 : n = 10 | N = 39 | f = 0,20 (20 %) | Fi% cr. = 78 | Fi% déc. = 42\n• xᵢ = 5 : n = 6 | N = 45 | f = 0,12 (12 %) | Fi% cr. = 90 | Fi% déc. = 22\n• xᵢ = 6 : n = 3 | N = 48 | f = 0,06 (6 %) | Fi% cr. = 96 | Fi% déc. = 10\n• xᵢ = 8 : n = 2 | N = 50 | f = 0,04 (4 %) | Fi% cr. = 100 | Fi% déc. = 4.'
            ]
          }
        ]
      },
      {
        heading: 'IV. Variable quantitative continue : regroupement en classes et histogramme',
        paragraphs: [
          'Pour une variable continue, on regroupe les observations en classes [Xᵢ₋₁ ; Xᵢ[ (distribution groupée). On choisit en règle générale au moins 5 classes, et deux formules permettent de fixer le nombre de classes n à partir de l’effectif total N : la règle de Sturge et la règle de Yule.',
          'Avant de tracer l’histogramme, il faut impérativement vérifier si les amplitudes aᵢ sont identiques. Si les amplitudes sont inégales, on ne porte pas les effectifs/fréquences en ordonnée mais les densités dᵢ = fᵢ / aᵢ (les densités servent uniquement au tracé de l’histogramme).',
          'Le polygone des fréquences relie les sommets des rectangles (centres de classes). Les courbes cumulées croissantes (Fcc) et décroissantes (Fcd) se croisent au point d’ordonnée 50 % dont l’abscisse est la médiane (valeur telle que 50 % des observations lui sont inférieures).'
        ],
        subsections: [
          {
            title: 'A. Amplitudes égales : taille de 50 étudiants (aᵢ = 4 cm)',
            paragraphs: [
              '• [151,5 ; 155,5[ : n = 10 | a = 4 | N = 10 | f% = 20 | Fic = 20 | Fid = 100\n• [155,5 ; 159,5[ : n = 12 | a = 4 | N = 22 | f% = 24 | Fic = 44 | Fid = 80\n• [159,5 ; 163,5[ : n = 11 | a = 4 | N = 33 | f% = 22 | Fic = 66 | Fid = 56\n• [163,5 ; 167,5[ : n = 7 | a = 4 | N = 40 | f% = 14 | Fic = 80 | Fid = 34\n• [167,5 ; 171,5[ : n = 10 | a = 4 | N = 50 | f% = 20 | Fic = 100 | Fid = 20\nLecture type : 12 étudiants ont une taille au moins égale à 155,5 cm et strictement inférieure à 159,5 cm.'
            ]
          },
          {
            title: 'B. Amplitudes inégales : salaires de 100 employés d’une grande entreprise dakaroise (en milliers de FCFA)',
            paragraphs: [
              '• [0 ; 200[ : n = 20 | a = 200 | f = 0,20 (20 %) | dᵢ = 0,001 (dᵢ% = 0,10) | Fcc = 20 | Fcd = 100\n• [200 ; 300[ : n = 20 | a = 100 | f = 0,20 (20 %) | dᵢ = 0,002 (dᵢ% = 0,20) | Fcc = 40 | Fcd = 80\n• [300 ; 400[ : n = 15 | a = 100 | f = 0,15 (15 %) | dᵢ = 0,0015 (dᵢ% = 0,15) | Fcc = 55 | Fcd = 60\n• [400 ; 600[ : n = 30 | a = 200 | f = 0,30 (30 %) | dᵢ = 0,0015 (dᵢ% = 0,15) | Fcc = 85 | Fcd = 45\n• [600 ; 700[ : n = 15 | a = 100 | f = 0,15 (15 %) | dᵢ = 0,0015 (dᵢ% = 0,15) | Fcc = 100 | Fcd = 15\nAttention : bien que [400 ; 600[ ait le plus grand effectif brut (30), la classe ayant la plus forte densité (hauteur d’histogramme) est [200 ; 300[ (dᵢ% = 0,20 par millier de FCFA, soit 20 % par tranche de 100k).'
            ]
          }
        ]
      }
    ],
    definitions: [
      { term: 'Statistique descriptive', meaning: 'Branche qui recueille, décrit, présente et résume les données sous forme commode (tableaux, graphiques, indicateurs).' },
      { term: 'Statistique inférentielle', meaning: 'Ensemble formé par l’estimation des paramètres d’un modèle probabiliste et les tests d’hypothèses.' },
      { term: 'Population / Individu', meaning: 'Population = ensemble complet étudié ; individu (unité statistique) = chaque élément de cet ensemble.' },
      { term: 'Effectif (nᵢ) et Fréquence (fᵢ)', meaning: 'Effectif = nombre d’observations d’une modalité ; fréquence fᵢ = nᵢ / N (toujours Σ fᵢ = 1).' },
      { term: 'Densité (dᵢ)', meaning: 'Rapport dᵢ = fᵢ / aᵢ utilisé en ordonnée d’un histogramme lorsque les classes ont des amplitudes inégales.' }
    ],
    formulas: [
      { label: 'Fréquence relative', expression: 'fᵢ = nᵢ / N   (Σ fᵢ = 1)', symbols: [{ symbol: 'nᵢ', meaning: 'effectif de la modalité i' }, { symbol: 'N', meaning: 'effectif total' }] },
      { label: 'Angle du diagramme en secteurs', expression: 'αᵢ = fᵢ × 360°' },
      { label: 'Centre et amplitude de classe [Xᵢ₋₁ ; Xᵢ[', expression: 'cᵢ = (Xᵢ₋₁ + Xᵢ) / 2   |   aᵢ = Xᵢ − Xᵢ₋₁' },
      { label: 'Règle de Sturge (nombre de classes)', expression: 'n = 1 + log₁₀(N)' },
      { label: 'Règle de Yule (nombre de classes)', expression: 'n = 2,5 × N^(1/4)' },
      { label: 'Densité des fréquences', expression: 'dᵢ = fᵢ / (Xᵢ − Xᵢ₋₁) = fᵢ / aᵢ' }
    ],
    workedExamples: [
      {
        title: 'Démonstration : la somme des fréquences vaut toujours 1',
        statement: 'Prouver que pour toute distribution statistique, Σ fᵢ = 1.',
        steps: [
          'On sait que l’effectif total est N = Σ nᵢ et que fᵢ = nᵢ / N.',
          'Donc Σ fᵢ = Σ (nᵢ / N) = (1 / N) · Σ nᵢ.',
          'Or Σ nᵢ = N, d’où Σ fᵢ = (1 / N) × N = 1 (soit 100 %).'
        ],
        result: 'Σ fᵢ = 1 (vérification systématique dans tout tableau).'
      },
      {
        title: 'Nombre de classes pour N = 100 observations',
        statement: 'Estimer le nombre de classes conseillé selon Sturge et selon Yule.',
        steps: [
          'Règle de Sturge : n = 1 + log₁₀(100) = 1 + 2 = 3 classes (on retient souvent au moins 5 classes en pratique).',
          'Règle de Yule : n = 2,5 × 100^(1/4) = 2,5 × 3,162 ≈ 7,9 → environ 8 classes.'
        ],
        result: 'Sturge : 3 (min. pratique 5) | Yule : ≈ 8 classes.'
      }
    ],
    example: {
      title: 'Situation matrimoniale de 20 employés à Dakar',
      context: 'Calcul complet des fréquences et angles pour un diagramme circulaire.',
      data: [
        { label: 'Célibataire (n = 9)', value: '45 % | α = 162° | Aᵢ = 162°' },
        { label: 'Marié (n = 7)', value: '35 % | α = 126° | Aᵢ = 288°' },
        { label: 'Veuve (n = 2)', value: '10 % | α = 36° | Aᵢ = 324°' },
        { label: 'Divorcé (n = 2)', value: '10 % | α = 36° | Aᵢ = 360°' }
      ],
      conclusion: 'Le total des fréquences fait 100 % et le total des angles cumulés atteint exactement 360°.'
    },
    takeaways: [
      'Trois parties de la statistique : descriptive, estimation des paramètres et tests d’hypothèses (les 2 dernières = inférentielles).',
      'Caractères : qualitatif (nominal ou ordinal) et quantitatif (discret ou continu).',
      'Somme des fréquences Σ fᵢ = 1 (100 %) ; angle secteur = fᵢ × 360°.',
      'Graphiques : secteurs/barres (qualitatif), bâtons/escalier (discret), histogramme/polygone/courbes cumulées (continu).',
      'Classes [Xᵢ₋₁ ; Xᵢ[ : centre cᵢ = (Xᵢ₋₁ + Xᵢ)/2, amplitude aᵢ = Xᵢ − Xᵢ₋₁, densité dᵢ = fᵢ / aᵢ.',
      'Nombre de classes : Sturge (1 + log₁₀ N) ou Yule (2,5·N^(1/4)).',
      'Si amplitudes inégales, toujours tracer l’histogramme avec la densité dᵢ (jamais les effectifs bruts).'
    ],
    quizQuestions: [
      { id: 'c-stat1-1', subjectId: 'statistiques', question: 'Quelles deux branches forment la statistique inférentielle ?', options: ['Estimation des paramètres et tests d’hypothèses', 'Histogramme et diagramme en bâtons', 'Effectifs et fréquences', 'Médiane et mode'], correctIndex: 0, explanation: 'La statistique inférentielle regroupe l’estimation des paramètres et les tests d’hypothèses.' },
      { id: 'c-stat1-2', subjectId: 'statistiques', question: 'La durée de vie des voitures en circulation à Dakar est un caractère :', options: ['Qualitatif nominal', 'Qualitatif ordinal', 'Quantitatif discret', 'Quantitatif continu'], correctIndex: 3, explanation: 'La durée peut prendre une infinité de valeurs dans un intervalle : c’est une variable quantitative continue.' },
      { id: 'c-stat1-3', subjectId: 'statistiques', question: 'Le nombre d’étudiants dans les universités du Sénégal est un caractère :', options: ['Quantitatif discret', 'Quantitatif continu', 'Qualitatif nominal', 'Qualitatif ordinal'], correctIndex: 0, explanation: 'Il ne peut prendre que des valeurs entières isolées : variable quantitative discrète.' },
      { id: 'c-stat1-4', subjectId: 'statistiques', question: 'Pour une variable qualitative nominale représentant 35 % des individus, quel est son angle en diagramme circulaire ?', options: ['35°', '126°', '162°', '70°'], correctIndex: 1, explanation: 'α = 0,35 × 360° = 126°.' },
      { id: 'c-stat1-5', subjectId: 'statistiques', question: 'Quel graphique utilise-t-on pour représenter les fréquences cumulées d’une variable discrète ?', options: ['Un diagramme en escalier', 'Un histogramme à densités', 'Un diagramme circulaire', 'Un nuage de points'], correctIndex: 0, explanation: 'Les fréquences cumulées d’une variable discrète forment un diagramme en escalier.' },
      { id: 'c-stat1-6', subjectId: 'statistiques', question: 'Que calcule-t-on obligatoirement pour tracer l’histogramme de classes d’amplitudes inégales ?', options: ['La densité dᵢ = fᵢ / aᵢ', 'L’angle αᵢ', 'La médiale', 'L’écart interquartile'], correctIndex: 0, explanation: 'Les hauteurs d’histogramme doivent être proportionnelles à la densité dᵢ = fᵢ / aᵢ lorsque les amplitudes diffèrent.' },
      { id: 'c-stat1-7', subjectId: 'statistiques', question: 'Quelle est la formule de la règle de Sturge pour déterminer le nombre de classes n ?', options: ['n = 1 + log₁₀(N)', 'n = 2,5 × N^(1/4)', 'n = N / 2', 'n = √N'], correctIndex: 0, explanation: 'Sturge : n = 1 + log₁₀(N) ; Yule : n = 2,5 × N^(1/4).' },
      { id: 'c-stat1-8', subjectId: 'statistiques', question: 'Quelle est la valeur de la somme de toutes les fréquences relatives Σ fᵢ ?', options: ['0', '1 (soit 100 %)', 'N', '360'], correctIndex: 1, explanation: 'Σ fᵢ = (1/N)·Σ nᵢ = N/N = 1.' },
      { id: 'c-stat1-9', subjectId: 'statistiques', question: 'Dans le tableau des salaires dakarois [0;200[ (n=20) et [200;300[ (n=20), quelle classe a la plus forte densité ?', options: ['[0 ; 200[', '[200 ; 300[', 'Elles ont la même densité', 'Impossible à savoir'], correctIndex: 1, explanation: '[200;300[ a une amplitude de 100 contre 200 pour [0;200[, donc une densité double (0,20 % vs 0,10 %).' },
      { id: 'c-stat1-10', subjectId: 'statistiques', question: 'À quoi correspond l’abscisse du point d’intersection des courbes Fcc et Fcd (à 50 %) ?', options: ['La moyenne', 'Le mode', 'La médiane', 'L’étendue'], correctIndex: 2, explanation: 'La médiane partage la série en deux moitiés égales (50 % en dessous, 50 % au-dessus).' }
    ]
  },

  // =========================================================================
  // 2. Chapitre II : Tendance centrale, quartiles, déciles, centiles (Pages 16–31)
  // =========================================================================
  {
    id: 'stat-2',
    subjectId: 'statistiques',
    order: 2,
    title: 'Chapitre II : Statistique univariée — Tendance centrale, quartiles, déciles et centiles',
    readTimeMinutes: 22,
    introduction:
      'Les caractéristiques de tendance centrale (paramètres de position) résument une série statistique brute en une valeur représentative : mode, moyennes (arithmétique, géométrique, harmonique, quadratique) et médiane. Les quartiles, déciles et centiles découpent ensuite la série ordonnée pour analyser la répartition autour du centre, aussi bien pour des séries brutes que pour des distributions discrètes ou continues.',
    objectives: [
      'Calculer et comparer le mode ainsi que les 4 types de moyennes (arithmétique, géométrique, harmonique, quadratique) simples et pondérées',
      'Vérifier et appliquer l’inégalité fondamentale H ≤ G ≤ X̄ ≤ Q',
      'Déterminer les quartiles (Q1, Q2, Q3), déciles et centiles par rang direct ou interpolation linéaire (FCC et FCD)'
    ],
    sections: [
      {
        heading: 'I. Caractéristiques de tendance centrale (paramètres de position)',
        paragraphs: [
          'Ces paramètres résument des informations statistiques brutes.'
        ],
        subsections: [
          {
            title: 'A. Le mode',
            paragraphs: [
              'C’est la valeur de la variable ayant le plus grand effectif ou la plus grande fréquence (la valeur qui revient le plus souvent). Le mode n’est pas nécessairement unique et se calcule pour tous types de variables (quantitatives et qualitatives). Pour une série groupée en classes, on donne la classe modale (classe de densité maximale si les amplitudes sont inégales).'
            ]
          },
          {
            title: 'B. La moyenne arithmétique (simple et pondérée)',
            paragraphs: [
              'Simple : x̄ = (1/n) · Σ xᵢ. Exemple (notes 2 ; 17 ; 10 ; 15 ; 7) : x̄ = 51 / 5 = 10,2.',
              'Pondérée (valeurs observées plusieurs fois) : x̄ = Σ(nᵢxᵢ) / Σnᵢ = (1/N)·Σ(nᵢxᵢ) = Σ(fᵢxᵢ). Exemple (notes : 0×2, 4×1, 6×3, 7×4, 10×10, 12×8, 14×5, 18×3, 20×2) : Σ nᵢxᵢ = 410, N = 38 → x̄ = 410 / 38 ≈ 10,79.'
            ]
          },
          {
            title: 'C. La moyenne géométrique (simple et pondérée)',
            paragraphs: [
              'Pour des valeurs strictement positives (xᵢ > 0) : simple G = (x₁·x₂·…·xₙ)^(1/n) = (Π xᵢ)^(1/n) ; pondérée G = (Π xᵢ^nᵢ)^(1/n) = Π xᵢ^fᵢ. En logarithme : ln G = Σ fᵢ ln(xᵢ), donc G = exp(Σ fᵢ ln xᵢ). Elle est utilisée notamment pour calculer un taux d’intérêt annuel moyen.',
              'Application (investisseur plaçant 10 M FCFA : 6 % pendant 3 ans, 8 % pendant 2 ans, 5 % pendant 4 ans, 3 % pendant 6 ans, total = 15 ans) : (1 + t)¹⁵ = (1,06)³(1,08)²(1,05)⁴(1,03)⁶ → 1 + t = [(1,06)³(1,08)²(1,05)⁴(1,03)⁶]^(1/15) ≈ 1,04786 → t ≈ 4,79 % (≈ 5 %).'
            ]
          },
          {
            title: 'D. La moyenne harmonique (simple et pondérée)',
            paragraphs: [
              'L’inverse de la moyenne harmonique est la moyenne arithmétique des inverses : simple H = n / Σ(1/xᵢ) ; pondérée H = N / Σ(nᵢ/xᵢ).',
              'Application (cycliste sur 50 km : 10 km à 40 km/h, 25 km à 25 km/h, 15 km à 20 km/h) : temps T₁ = 10/40 = 0,25 h ; T₂ = 25/25 = 1 h ; T₃ = 15/20 = 0,75 h → T = 2 h → vitesse moyenne Vₘ = D / T = 50 / 2 = 25 km/h (moyenne harmonique pondérée par les distances).'
            ]
          },
          {
            title: 'E. La moyenne quadratique et hiérarchie des moyennes',
            paragraphs: [
              'Simple : Q = [(1/n) · Σ xᵢ²]^(1/2). Pondérée : Q = [(1/N) · Σ nᵢxᵢ²]^(1/2) = [Σ fᵢxᵢ²]^(1/2).',
              'Relation fondamentale : lorsque toutes les moyennes existent (xᵢ > 0), on observe toujours : H ≤ G ≤ X̄ ≤ Q.',
              'Vérification sur la série 1 ; 2 ; 5 ; 2 ; 10 ; 13 (n = 6) :\n• H = 6 / (1 + 0,5 + 0,2 + 0,5 + 0,1 + 0,07692) = 6 / 2,37692 ≈ 2,524\n• G = (1×2×5×2×10×13)^(1/6) = 2 600^(1/6) ≈ 3,44\n• X̄ = (1+2+5+2+10+13) / 6 = 33 / 6 = 5,50\n• Q = [(1²+2²+5²+2²+10²+13²) / 6]^(1/2) = (303 / 6)^(1/2) = √50,5 ≈ 7,11\nOn vérifie bien : 2,524 ≤ 3,44 ≤ 5,50 ≤ 7,11.'
            ]
          }
        ]
      },
      {
        heading: 'II. Quartiles, déciles et centiles (séries brutes)',
        paragraphs: [
          'Les paramètres de position d’ordre examinent comment la série ordonnée se répartit autour de la tendance centrale.'
        ],
        subsections: [
          {
            title: 'A. Les quartiles (Q1, Q2, Q3) et l’intervalle interquartile',
            paragraphs: [
              'Les quartiles partagent une série triée en 4 parts égales : Q1 (25 % des observations ≤ Q1), Q2 = Médiane (50 %) et Q3 (75 %). L’intervalle [Q1 ; Q3] est l’intervalle interquartile.',
              '• Série impaire n = 2p + 1 : Q2 est au rang p + 1. Ex. notes triées 2 ; 5 ; 14 ; 16 ; 18 ; 19 ; 20 (n = 7) → Q1 = 5 (25 %), Q2 = 16 (50 %), Q3 = 19 (75 %).',
              '• Série paire (n = 8 notes triées : 2 ; 4 ; 5 ; 6 ; 8 ; 17 ; 18 ; 20) : selon la convention de rang du cours, Q1 = 5, Q2 = 8 (5e valeur, ou moyenne 7 selon convention centrale), Q3 = 18.',
              '• Application (poids de 13 étudiants triés : 25 ; 37 ; 45 ; 50 ; 54 ; 64 ; 70 ; 72 ; 78 ; 85 ; 90 ; 90 ; 92) : Q1 = 50 kg, Q2 = 70 kg, Q3 = 90 kg.'
            ]
          },
          {
            title: 'B. Les déciles et les centiles',
            paragraphs: [
              '• Déciles (D₁ à D₉) : partagent la série statistique ordonnée en 10 sous-séries de même taille. D₁ = décile d’ordre 10 % (10 % des observations lui sont inférieures).',
              '• Centiles (C₁ à C₉₉) : partagent la série en 100 sous-séries de même taille (C₁ = 1 %, C₉₉ = 99 %).'
            ]
          }
        ]
      },
      {
        heading: 'III. Quartiles par interpolation : caractère discret et caractère continu',
        paragraphs: [
          'Lorsque les fréquences cumulées (FCC ou FCD) ne tombent pas exactement sur 25 %, 50 % ou 75 %, on détermine les quartiles par interpolation linéaire.'
        ],
        subsections: [
          {
            title: 'A. Distribution discrète (enquête à Rebeuss)',
            paragraphs: [
              'Sur le tableau de fréquences cumulées du cours (FCC : 24 % → 3 ; 40 % → 4 ; 51 % → 5 ; 63,5 % → 6 ; 77,5 % → 7) :\n• Q1 (25 %) : (Q1 − 3) / (4 − 3) = (25 − 24) / (40 − 24) → Q1 = 3 + 1/16 = 3,0625.\n• Q2 (50 %) : (Q2 − 4) / (5 − 4) = (50 − 40) / (51 − 40) → Q2 = 4 + 10/11 ≈ 4,91.\n• Q3 (75 %) : (Q3 − 6) / (7 − 6) = (75 − 63,5) / (77,5 − 63,5) → Q3 = 6 + 11,5/14 ≈ 6,82 (6,85 indiqué dans le polycopié avec dénominateur arrondi).'
            ]
          },
          {
            title: 'B. Distribution continue (poids de 500 employés)',
            paragraphs: [
              'Classes de poids (kg) : [45;50[ (25), [50;55[ (35), [55;60[ (75), [60;65[ (120), [65;70[ (135), [70;75[ (95), [75;80[ (10), [80;90[ (5). Total N = 500, Σ nᵢcᵢ = 32 037,5.',
              '• Population : les 500 employés ; individu : 1 employé ; caractère : poids (quantitatif continu).\n• Classe modale : [65 ; 70[ (densité maximale dᵢ% = 5,4).\n• Moyenne : x̄ = 32 037,5 / 500 = 64,075 kg.\n• Lectures : 75 employés pèsent dans [55 ; 60[ ; 27 % pèsent dans [65 ; 70[ ; 99 % pèsent < 80 kg (FCC) ; 49 % pèsent ≥ 65 kg (FCD).\n• Quartiles par FCC (identiques par FCD) :\n  – Q1 (25 %) dans [55 ; 60[ : Q1 = 55 + 5 × (25 − 12) / (27 − 12) = 59,33 kg.\n  – Q2 (50 %) dans [60 ; 65[ : Q2 = 60 + 5 × (50 − 27) / (51 − 27) = 64,79 kg.\n  – Q3 (75 %) dans [65 ; 70[ : Q3 = 65 + 5 × (75 − 51) / (78 − 51) = 69,44 kg.'
            ]
          }
        ]
      }
    ],
    definitions: [
      { term: 'Mode', meaning: 'Modalité ou classe (de densité max si amplitudes inégales) présentant le plus grand effectif.' },
      { term: 'Moyenne géométrique (G)', meaning: 'Racine n-ième du produit des valeurs positives ; idéale pour les taux de croissance ou d’intérêt successifs.' },
      { term: 'Moyenne harmonique (H)', meaning: 'Inverse de la moyenne arithmétique des inverses ; idéale pour les vitesses moyennes sur distances fixes.' },
      { term: 'Intervalle interquartile', meaning: 'Intervalle [Q1 ; Q3] regroupant les 50 % centraux des observations ordonnées.' },
      { term: 'Déciles / Centiles', meaning: 'Valeurs partageant la série ordonnée en 10 parts égales (D1..D9) ou en 100 parts égales (C1..C99).' }
    ],
    formulas: [
      { label: 'Moyenne arithmétique pondérée', expression: 'x̄ = (1/N) · Σ(nᵢxᵢ) = Σ(fᵢxᵢ)' },
      { label: 'Moyenne géométrique pondérée', expression: 'G = (Π xᵢ^nᵢ)^(1/N) = exp(Σ fᵢ ln xᵢ)' },
      { label: 'Moyenne harmonique pondérée', expression: 'H = N / Σ(nᵢ / xᵢ)' },
      { label: 'Moyenne quadratique pondérée', expression: 'Q = √[(1/N) · Σ(nᵢxᵢ²)]' },
      { label: 'Hiérarchie des moyennes', expression: 'H ≤ G ≤ X̄ ≤ Q' },
      { label: 'Interpolation d’un quartile (classe [a ; b[)', expression: 'Qₖ = a + (b − a) × (p − FCCₐ) / (FCC_b − FCCₐ)' }
    ],
    example: {
      title: 'Taux d’intérêt annuel moyen sur 15 ans',
      context: 'Un investisseur place 10 M FCFA à 6 % (3 ans), 8 % (2 ans), 5 % (4 ans) et 3 % (6 ans).',
      data: [
        { label: 'Coefficient cumulé', value: '(1,06)³ × (1,08)² × (1,05)⁴ × (1,03)⁶' },
        { label: 'Racine 15e', value: '1 + t ≈ 1,04786' },
        { label: 'Taux annuel moyen', value: 't ≈ 4,79 % (≈ 5 %)' }
      ],
      conclusion: 'On utilise toujours la moyenne géométrique (et jamais la moyenne arithmétique) pour moyenner des taux multiplicatifs.'
    },
    takeaways: [
      'Mode = valeur la plus fréquente (classe modale par densité maximale si amplitudes inégales).',
      'Quatre moyennes : arithmétique (sommes), géométrique (taux), harmonique (vitesses/ratios), quadratique (écarts/puissances).',
      'Relation universelle pour xᵢ > 0 : H ≤ G ≤ X̄ ≤ Q.',
      'Q1 = 25 %, Q2 = Médiane = 50 %, Q3 = 75 % ; intervalle interquartile = [Q1 ; Q3].',
      'Déciles (10 parts) et centiles (100 parts) suivent le même principe que les quartiles.',
      'Interpolation linéaire : utilisable aussi bien à partir des FCC croissantes que des FCD décroissantes (mêmes résultats).'
    ],
    quizQuestions: [
      { id: 'c-stat2-1', subjectId: 'statistiques', question: 'Quel ordre relie toujours les quatre moyennes d’une série positive ?', options: ['Q ≤ X̄ ≤ G ≤ H', 'H ≤ G ≤ X̄ ≤ Q', 'G ≤ H ≤ X̄ ≤ Q', 'X̄ ≤ H ≤ G ≤ Q'], correctIndex: 1, explanation: 'La hiérarchie classique est H ≤ G ≤ X̄ ≤ Q.' },
      { id: 'c-stat2-2', subjectId: 'statistiques', question: 'Quelle moyenne doit-on utiliser pour calculer un taux d’intérêt annuel moyen sur plusieurs périodes ?', options: ['Arithmétique', 'Géométrique', 'Harmonique', 'Quadratique'], correctIndex: 1, explanation: 'Les taux s’enchaînent par multiplication : la moyenne géométrique est adaptée.' },
      { id: 'c-stat2-3', subjectId: 'statistiques', question: 'Quelle moyenne permet de calculer une vitesse moyenne sur des tronçons de distances données ?', options: ['Géométrique', 'Harmonique pondérée', 'Quadratique', 'Mode'], correctIndex: 1, explanation: 'Vₘ = D / Σ(dᵢ/vᵢ) est la moyenne harmonique pondérée par les distances.' },
      { id: 'c-stat2-4', subjectId: 'statistiques', question: 'Quelle est la moyenne arithmétique de la série 1 ; 2 ; 5 ; 2 ; 10 ; 13 ?', options: ['3,44', '5,50', '7,11', '2,52'], correctIndex: 1, explanation: 'X̄ = 33 / 6 = 5,50.' },
      { id: 'c-stat2-5', subjectId: 'statistiques', question: 'En combien de sous-séries égales les déciles D₁ à D₉ partagent-ils une série ordonnée ?', options: ['4', '10', '25', '100'], correctIndex: 1, explanation: 'Les 9 déciles coupent la série en 10 parts égales de 10 %.' },
      { id: 'c-stat2-6', subjectId: 'statistiques', question: 'À quel quartile correspond toujours la médiane ?', options: ['Q1', 'Q2', 'Q3', 'D1'], correctIndex: 1, explanation: 'La médiane est le quartile d’ordre 50 %, soit Q2.' },
      { id: 'c-stat2-7', subjectId: 'statistiques', question: 'Sur les notes triées 2 ; 5 ; 14 ; 16 ; 18 ; 19 ; 20, que vaut l’intervalle interquartile [Q1 ; Q3] ?', options: ['[2 ; 20]', '[5 ; 19]', '[14 ; 18]', '[5 ; 16]'], correctIndex: 1, explanation: 'Q1 = 5 (rang 2) et Q3 = 19 (rang 6), donc [5 ; 19].' },
      { id: 'c-stat2-8', subjectId: 'statistiques', question: 'Pour le tableau de poids (500 employés), quelle classe est modale ?', options: ['[60 ; 65[', '[65 ; 70[', '[80 ; 90[', '[45 ; 50['], correctIndex: 1, explanation: '[65 ; 70[ présente le plus grand effectif (135) et la plus forte densité (5,4 %).' },
      { id: 'c-stat2-9', subjectId: 'statistiques', question: 'Un placement rapporte 6 % (3 ans), 8 % (2 ans), 5 % (4 ans) et 3 % (6 ans). Quel est environ son taux annuel moyen ?', options: ['3,0 %', '4,8 %', '6,2 %', '8,0 %'], correctIndex: 1, explanation: '[(1,06)³(1,08)²(1,05)⁴(1,03)⁶]^(1/15) − 1 ≈ 4,79 %.' },
      { id: 'c-stat2-10', subjectId: 'statistiques', question: 'Quel pourcentage des observations se situe à l’intérieur de [Q1 ; Q3] ?', options: ['25 %', '50 %', '75 %', '100 %'], correctIndex: 1, explanation: 'Entre 25 % et 75 %, on trouve 50 % des observations centrales.' }
    ]
  },

  // =========================================================================
  // 3. Chapitre III (Partie 1) : Moments d’ordre r (Pages 32–38)
  // =========================================================================
  {
    id: 'stat-3',
    subjectId: 'statistiques',
    order: 3,
    title: 'Chapitre III (Partie 1) : Moments d’ordre r',
    readTimeMinutes: 14,
    introduction:
      'Les moments d’ordre r constituent l’outil algébrique fondamental pour unifier la moyenne, la variance, la dissymétrie et l’aplatissement d’une distribution. On distingue les moments non centrés mᵣ(x) et les moments centrés μᵣ(x), reliés entre eux grâce au développement du binôme (Triangle de Pascal).',
    objectives: [
      'Définir et calculer les moments non centrés m₀, m₁, m₂ et centrés μ₀, μ₁, μ₂ d’une série statistique',
      'Démontrer que μ₁ = 0 et que μ₂ = V(X) = m₂ − m₁² (formule développée de König)',
      'Exprimer μ₂, μ₃ et μ₄ en fonction des moments non centrés à l’aide du Triangle de Pascal'
    ],
    sections: [
      {
        heading: 'I. Les moments non centrés d’ordre r',
        paragraphs: [
          'Par définition, le moment non centré d’ordre r s’écrit mᵣ(x) = (1/N) Σ nᵢ xᵢʳ = Σ fᵢ xᵢʳ.',
          '• Pour r = 0 : m₀(x) = (1/N) Σ nᵢ xᵢ⁰ = (1/N) Σ nᵢ = N / N = 1.\n• Pour r = 1 : m₁(x) = (1/N) Σ nᵢ xᵢ = x̄ (la moyenne arithmétique).\n• Pour r = 2 : m₂(x) = (1/N) Σ nᵢ xᵢ² (moyenne des carrés).'
        ]
      },
      {
        heading: 'II. Les moments centrés d’ordre r',
        paragraphs: [
          'Par définition, le moment centré d’ordre r s’écrit μᵣ(x) = (1/N) Σ nᵢ (xᵢ − x̄)ʳ = Σ fᵢ (xᵢ − x̄)ʳ.',
          '• Pour r = 0 : μ₀(x) = (1/N) Σ nᵢ (xᵢ − x̄)⁰ = N / N = 1.\n• Pour r = 1 : μ₁(x) = (1/N) Σ nᵢ (xᵢ − x̄) = (1/N)(Σ nᵢxᵢ − x̄ Σ nᵢ) = (1/N)(Nx̄ − Nx̄) = 0.\n• Pour r = 2 : μ₂(x) = (1/N) Σ nᵢ (xᵢ − x̄)², ce qui correspond exactement à la définition de la variance V(X).',
          'Simplification (formule développée de la variance) : V(X) = (1/N) Σ nᵢ (xᵢ² − 2xᵢx̄ + x̄²) = (1/N) Σ nᵢxᵢ² − 2x̄(Σnᵢxᵢ / N) + x̄²(N/N) = (1/N) Σ nᵢxᵢ² − x̄² = m₂(x) − m₁²(x).'
        ]
      },
      {
        heading: 'III. Expression des moments centrés en fonction des moments non centrés',
        paragraphs: [
          'On utilise les coefficients du Triangle de Pascal (ligne 2 : 1, 2, 1 ; ligne 3 : 1, 3, 3, 1 ; ligne 4 : 1, 4, 6, 4, 1) pour développer (xᵢ − x̄)ʳ et remplacer (1/N) Σ nᵢ xᵢᵏ par mₖ(x) et x̄ par m₁(x).',
          '• Ordre 2 : μ₂(x) = m₂(x) − 2m₁²(x) + m₁²(x) = m₂(x) − m₁²(x).',
          '• Ordre 3 : μ₃(x) = m₃(x) − 3m₂(x)m₁(x) + 3m₁²(x)m₁(x) − m₁³(x) = m₃(x) − 3m₂(x)m₁(x) + 2m₁³(x).',
          '• Ordre 4 : μ₄(x) = m₄(x) − 4m₃(x)m₁(x) + 6m₂(x)m₁²(x) − 4m₁³(x)m₁(x) + m₁⁴(x) = m₄(x) − 4m₃(x)m₁(x) + 6m₂(x)m₁²(x) − 3m₁⁴(x).',
          'Conclusion : ce chapitre débouche directement sur le calcul de l’écart-type (racine carrée de la variance √μ₂), du coefficient de variation, de l’asymétrie (via μ₃) et de l’aplatissement (via μ₄).'
        ]
      }
    ],
    definitions: [
      { term: 'Moment non centré mᵣ(x)', meaning: 'Moyenne des puissances r-ièmes des valeurs : mᵣ(x) = (1/N) Σ nᵢ xᵢʳ.' },
      { term: 'Moment centré μᵣ(x)', meaning: 'Moyenne des puissances r-ièmes des écarts à la moyenne : μᵣ(x) = (1/N) Σ nᵢ (xᵢ − x̄)ʳ.' },
      { term: 'Triangle de Pascal', meaning: 'Tableau triangulaire fournissant les coefficients binomiaux pour développer (xᵢ − x̄)ʳ.' }
    ],
    formulas: [
      { label: 'Moments non centrés', expression: 'm₀ = 1  |  m₁ = x̄  |  mᵣ = (1/N) Σ nᵢ xᵢʳ' },
      { label: 'Moments centrés', expression: 'μ₀ = 1  |  μ₁ = 0  |  μ₂ = V(X)' },
      { label: 'Variance (μ₂)', expression: 'μ₂(x) = m₂(x) − m₁²(x)' },
      { label: 'Moment centré d’ordre 3', expression: 'μ₃(x) = m₃(x) − 3m₂(x)m₁(x) + 2m₁³(x)' },
      { label: 'Moment centré d’ordre 4', expression: 'μ₄(x) = m₄(x) − 4m₃(x)m₁(x) + 6m₂(x)m₁²(x) − 3m₁⁴(x)' }
    ],
    example: {
      title: 'Calcul rapide de la variance par les moments',
      context: 'Exercice du cours : si Σ nᵢ (xᵢ − x̄)² = 2 863 pour un effectif total N = 17.',
      data: [
        { label: 'Somme des carrés centrés', value: '2 863' },
        { label: 'Effectif total N', value: '17' },
        { label: 'Variance V(X) = μ₂', value: '2 863 / 17 ≈ 168,41' }
      ],
      conclusion: 'L’écart-type vaut alors σ = √168,41 ≈ 12,98.'
    },
    takeaways: [
      'Pour tout x : m₀ = 1 et μ₀ = 1.',
      'm₁(x) = x̄ (moyenne) ; μ₁(x) = 0 toujours.',
      'μ₂(x) = V(X) = m₂(x) − m₁²(x) (formule développée beaucoup plus rapide).',
      'μ₃(x) = m₃ − 3m₂m₁ + 2m₁³ (sert à mesurer la dissymétrie de Fisher).',
      'μ₄(x) = m₄ − 4m₃m₁ + 6m₂m₁² − 3m₁⁴ (sert à mesurer l’aplatissement de Pearson).'
    ],
    quizQuestions: [
      { id: 'c-stat3-1', subjectId: 'statistiques', question: 'À quoi est toujours égal le moment non centré d’ordre 1, m₁(x) ?', options: ['0', '1', 'La moyenne x̄', 'La variance V(X)'], correctIndex: 2, explanation: 'm₁(x) = (1/N) Σ nᵢxᵢ = x̄.' },
      { id: 'c-stat3-2', subjectId: 'statistiques', question: 'À quoi est toujours égal le moment centré d’ordre 1, μ₁(x) ?', options: ['0', '1', 'x̄', 'σ'], correctIndex: 0, explanation: 'La somme des écarts à la moyenne est toujours nulle, donc μ₁ = 0.' },
      { id: 'c-stat3-3', subjectId: 'statistiques', question: 'Quel moment centré correspond exactement à la variance V(X) ?', options: ['μ₀', 'μ₁', 'μ₂', 'μ₃'], correctIndex: 2, explanation: 'μ₂(x) = (1/N) Σ nᵢ(xᵢ − x̄)² = V(X).' },
      { id: 'c-stat3-4', subjectId: 'statistiques', question: 'Quelle formule relie μ₂ aux moments non centrés ?', options: ['m₂ + m₁²', 'm₂ − m₁²', 'm₂ − 2m₁', 'm₂ / m₁'], correctIndex: 1, explanation: 'C’est la formule de König : μ₂ = m₂ − m₁².' },
      { id: 'c-stat3-5', subjectId: 'statistiques', question: 'Quelle est l’expression exacte de μ₃(x) en fonction de m₁, m₂, m₃ ?', options: ['m₃ − 3m₂m₁ + 2m₁³', 'm₃ − m₁³', 'm₃ + 3m₂m₁ − 2m₁³', 'm₃ − 2m₂m₁ + m₁²'], correctIndex: 0, explanation: 'Développement via la ligne (1, 3, 3, 1) du Triangle de Pascal : m₃ − 3m₂m₁ + 2m₁³.' },
      { id: 'c-stat3-6', subjectId: 'statistiques', question: 'Quelle est la valeur de m₀(x) et μ₀(x) ?', options: ['0', '1', 'N', 'x̄'], correctIndex: 1, explanation: 'Tout nombre non nul à la puissance 0 vaut 1 : (1/N) Σ nᵢ = 1.' },
      { id: 'c-stat3-7', subjectId: 'statistiques', question: 'Quel outil mathématique donne les coefficients du développement de (xᵢ − x̄)⁴ ?', options: ['Le théorème de Thalès', 'Le Triangle de Pascal (1, 4, 6, 4, 1)', 'La règle de Sturge', 'La règle de Yule'], correctIndex: 1, explanation: 'La 4e ligne du Triangle de Pascal est 1, 4, 6, 4, 1.' },
      { id: 'c-stat3-8', subjectId: 'statistiques', question: 'Dans μ₄(x) = m₄ − 4m₃m₁ + 6m₂m₁² + k·m₁⁴, que vaut k ?', options: ['−1', '−3', '+1', '−4'], correctIndex: 1, explanation: '−4m₁⁴ + 1m₁⁴ = −3m₁⁴, donc k = −3.' },
      { id: 'c-stat3-9', subjectId: 'statistiques', question: 'Si m₁ = 10 et m₂ = 125, que vaut la variance V(X) ?', options: ['25', '115', '225', '5'], correctIndex: 0, explanation: 'V(X) = m₂ − m₁² = 125 − 100 = 25.' },
      { id: 'c-stat3-10', subjectId: 'statistiques', question: 'Si la variance V(X) = 25, combien vaut l’écart-type ?', options: ['5', '625', '12,5', '25'], correctIndex: 0, explanation: 'L’écart-type est la racine carrée de la variance : √25 = 5.' }
    ]
  },

  // =========================================================================
  // 4. Rappels : Dispersion, forme et propriétés affines (Pages 39–51)
  // =========================================================================
  {
    id: 'stat-4',
    subjectId: 'statistiques',
    order: 4,
    title: 'Rappels : Dispersion, forme et propriétés de la moyenne, variance et covariance',
    readTimeMinutes: 20,
    introduction:
      'Pour caractériser complètement une distribution statistique, la tendance centrale ne suffit pas : il faut mesurer sa dispersion (variance, écart-type, coefficient de variation, écarts absolus moyens), sa forme (dissymétrie de Fisher et Yule, aplatissement de Pearson) et maîtriser l’effet des transformations affines y = ax + b sur la moyenne, la variance et la covariance.',
    objectives: [
      'Calculer variance, écart-type, coefficient de variation (CV) et écarts absolus moyens (par rapport à x̄ et Me)',
      'Interpréter les coefficients de forme : asymétrie de Fisher (γ₁), asymétrie de Yule (C_D) et aplatissement de Pearson (γ₂)',
      'Appliquer les propriétés linéaires/affines de la moyenne, de la variance et de la covariance'
    ],
    sections: [
      {
        heading: 'I. Dispersion : variance, écart-type, CV et écarts absolus moyens',
        paragraphs: [
          'La variance V(X) = (1/N) Σ nᵢ(xᵢ − x̄)² = Σ fᵢ(xᵢ − x̄)² = (1/N) Σ nᵢxᵢ² − x̄² mesure la dispersion quadratique. L’écart-type σ(X) = √V(X) ramène cette mesure dans l’unité des données.'
        ],
        subsections: [
          {
            title: 'A. Le coefficient de variation (CV)',
            paragraphs: [
              'CV = σ / X̄ est sans dimension et indépendant des unités choisies : il permet de comparer la dispersion de deux séries distinctes.',
              'Règle d’interprétation (seuil 0,30) : si CV < 0,30 la distribution est homogène ; si CV > 0,30 la distribution est hétérogène (si CV = 0,30, valeur frontière).',
              'Application (salaires des PATS UCAD vs UAM) :\n• UCAD (N = 161, Σ nᵢcᵢ = 77 100, Σ nᵢcᵢ² = 51 650 000) : x̄ = 478,88 | V = 91 481,4 | σ = 302,46 | CV = 0,63 (> 0,30 → hétérogène).\n• UAM (N = 94, Σ nᵢcᵢ = 38 900, Σ nᵢcᵢ² = 21 405 000) : x̄ = 413,83 | V = 56 457,97 | σ = 237,60 | CV = 0,57 (> 0,30 → hétérogène).\nConclusion : les deux distributions sont hétérogènes, mais celle de l’UAM est plus homogène car 0,57 < 0,63.'
            ]
          },
          {
            title: 'B. Écart absolu moyen par rapport à x̄ et par rapport à Me',
            paragraphs: [
              '• Écart absolu moyen à la moyenne : e_x̄ = (1/N) Σ nᵢ |cᵢ − x̄|. Sur les données UCAD : Σ nᵢ|cᵢ − x̄| = 41 590,08 → e_x̄ = 41 590,08 / 161 = 258,32.',
              '• Écart absolu moyen à la médiane : e_me = (1/n) Σ nᵢ |cᵢ − me|. Sur UCAD, médiane interpolée (47 % → 400 ; 66 % → 600) : Q2 = 400 + 200 × (3/19) ≈ 431,58 → e_me = 42 015,78 / 161 ≈ 260,97.'
            ]
          }
        ]
      },
      {
        heading: 'II. Caractéristiques de forme : dissymétrie et aplatissement',
        paragraphs: [
          'La forme du polygone des fréquences est caractérisée par deux dimensions : la dissymétrie (asymétrie) et l’aplatissement (kurtosis).'
        ],
        subsections: [
          {
            title: 'A. La dissymétrie (Fisher et Yule)',
            paragraphs: [
              '• Coefficient d’asymétrie de Fisher : γ₁ = μ₃ / σ³ = μ₃ / μ₂^(3/2).\n  – γ₁ < 0 : distribution étalée (dissymétrique) vers la gauche.\n  – γ₁ > 0 : distribution étalée vers la droite.\n  – γ₁ = 0 : distribution symétrique.',
              '• Coefficient de Yule : C_D = [(Q3 − Q2) − (Q2 − Q1)] / (Q3 − Q1) = (Q1 + Q3 − 2Me) / (Q3 − Q1).\n  – C_D < 0 : dissymétrique vers la gauche | C_D > 0 : vers la droite | C_D = 0 : symétrique.'
            ]
          },
          {
            title: 'B. L’aplatissement (coefficient de Pearson)',
            paragraphs: [
              'Mesuré par référence à la loi normale (dont le rapport μ₄ / σ⁴ vaut 3) : γ₂ = (μ₄ / σ⁴) − 3 = (μ₄ / μ₂²) − 3.\n• γ₂ > 0 : distribution moins aplatie (hypernormale / leptokurtique).\n• γ₂ < 0 : distribution plus aplatie (hyponormale / platykurtique).\n• γ₂ = 0 : même aplatissement que la loi normale (mésokurtique).'
            ]
          }
        ]
      },
      {
        heading: 'III. Propriétés affines : moyenne, variance et covariance',
        paragraphs: [
          'Pour un changement de variable affine yᵢ = a·xᵢ + b (utile pour simplifier les calculs sur de grands nombres) :'
        ],
        subsections: [
          {
            title: 'A. Moyenne et variance',
            paragraphs: [
              '• Moyenne : ȳ = a·x̄ + b.\n• Variance : V(Y) = a²·V(X) (la constante additive b disparaît car elle ne change pas la dispersion).',
              'Application (épargne des millionnaires de Dakar, N = 4 425, changement a = 1 / 10 000 000, b = 0) : classes yᵢ = [1;5[ (2 100), [5;10[ (1 900), [10;100[ (400), [100;200[ (25) → Σ nᵢcᵢ = 46 300, Σ nᵢcᵢ² = 1 898 275.\n• ȳ = 46 300 / 4 425 = 10,46 → x̄ = 10 000 000 × 10,46 = 104 600 000 FCFA.\n• V(Y) = (1 898 275 / 4 425) − (10,46)² ≈ 319,58 → V(X) = V(Y) / a² = (10 000 000)² × 319,58 ≈ 3,1958 × 10¹⁶.'
            ]
          },
          {
            title: 'B. La covariance (en l’absence d’effectifs)',
            paragraphs: [
              'La covariance mesure la variation conjointe de deux variables X et Y : cov(X,Y) = (1/n) Σ (xᵢ − x̄)(yᵢ − ȳ) = (1/n) Σ xᵢyᵢ − x̄ȳ (« moyenne des produits moins produit des moyennes »).',
              'Transformation affine : si Z = aY + b et F = dX + c, alors zᵢ − z̄ = a(yᵢ − ȳ) et fᵢ − f̄ = d(xᵢ − x̄), donc Cov(Z, F) = a·d · Cov(Y, X).',
              'Remarque rigoureuse : si X et Y sont indépendantes alors Cov(X,Y) = 0 ; une covariance nulle indique une absence de liaison linéaire.'
            ]
          }
        ]
      }
    ],
    definitions: [
      { term: 'Coefficient de variation (CV)', meaning: 'Indicateur relatif sans unité CV = σ / X̄ permettant de comparer l’homogénéité de deux séries (seuil 0,30).' },
      { term: 'Dissymétrie (Fisher / Yule)', meaning: 'Mesure l’étalement à gauche (< 0), à droite (> 0) ou la symétrie (= 0) de la courbe des fréquences.' },
      { term: 'Aplatissement (Pearson γ₂)', meaning: 'Compare l’aplatissement à la loi normale : leptokurtique (> 0), platykurtique (< 0), mésokurtique (= 0).' },
      { term: 'Covariance Cov(X, Y)', meaning: 'Moyenne des produits des écarts : (1/n) Σ xᵢyᵢ − x̄ȳ. Indique le sens de variation conjointe de X et Y.' }
    ],
    formulas: [
      { label: 'Coefficient de variation', expression: 'CV = σ / X̄   (sans dimension)' },
      { label: 'Écarts absolus moyens', expression: 'e_x̄ = (1/N) Σ nᵢ|xᵢ − x̄|   |   e_me = (1/n) Σ nᵢ|xᵢ − me|' },
      { label: 'Asymétrie de Fisher & Yule', expression: 'γ₁ = μ₃ / σ³   |   C_D = (Q₁ + Q₃ − 2Me) / (Q₃ − Q₁)' },
      { label: 'Aplatissement de Pearson', expression: 'γ₂ = (μ₄ / σ⁴) − 3 = (μ₄ / μ₂²) − 3' },
      { label: 'Changement affine (Y = aX + b)', expression: 'ȳ = a·x̄ + b   |   V(Y) = a²·V(X)' },
      { label: 'Covariance & propriété affine', expression: 'Cov(X,Y) = (1/n)Σxᵢyᵢ − x̄ȳ   |   Cov(aY+b, dX+c) = ad·Cov(Y,X)' }
    ],
    example: {
      title: 'Comparaison salariale UCAD vs UAM',
      context: 'Quel établissement affiche la distribution de salaires la plus homogène ?',
      data: [
        { label: 'UCAD (N = 161)', value: 'x̄ = 478,88 | σ = 302,46 → CV = 0,63' },
        { label: 'UAM (N = 94)', value: 'x̄ = 413,83 | σ = 237,60 → CV = 0,57' }
      ],
      conclusion: 'Les deux distributions sont hétérogènes (CV > 0,30), mais l’UAM est plus homogène (0,57 < 0,63).'
    },
    takeaways: [
      'CV = σ / X̄ est sans dimension : < 0,30 homogène, > 0,30 hétérogène.',
      'e_x̄ = (1/N) Σ nᵢ|cᵢ − x̄| et e_me = (1/n) Σ nᵢ|cᵢ − me|.',
      'Fisher γ₁ = μ₃/σ³ et Yule C_D : < 0 gauche, = 0 symétrique, > 0 droite.',
      'Pearson γ₂ = (μ₄/σ⁴) − 3 : > 0 moins aplatie (leptokurtique), < 0 plus aplatie (platykurtique).',
      'Transformation affine y = ax + b : ȳ = ax̄ + b et V(Y) = a²V(X).',
      'Covariance : moyenne des produits moins produit des moyennes ; Cov(aY+b, dX+c) = ad·Cov(Y,X).'
    ],
    quizQuestions: [
      { id: 'c-stat4-1', subjectId: 'statistiques', question: 'Une distribution a CV = 0,63. Comment la qualifie-t-on selon le cours ?', options: ['Homogène', 'Hétérogène', 'Parfaitement symétrique', 'Nulle'], correctIndex: 1, explanation: '0,63 > 0,30 : la distribution est hétérogène.' },
      { id: 'c-stat4-2', subjectId: 'statistiques', question: 'Quelle propriété majeure possède le coefficient de variation CV ?', options: ['Il s’exprime en FCFA', 'Il est sans dimension et indépendant des unités', 'Il est toujours égal à 1', 'Il dépend de b'], correctIndex: 1, explanation: 'CV = σ / X̄ permet de comparer des séries d’unités ou d’échelles différentes.' },
      { id: 'c-stat4-3', subjectId: 'statistiques', question: 'Que signifie un coefficient de Fisher γ₁ > 0 ?', options: ['Distribution symétrique', 'Distribution étalée vers la droite', 'Distribution étalée vers la gauche', 'Variance nulle'], correctIndex: 1, explanation: 'γ₁ > 0 traduit une dissymétrie (étalement) vers la droite.' },
      { id: 'c-stat4-4', subjectId: 'statistiques', question: 'Que signifie un coefficient d’aplatissement de Pearson γ₂ < 0 ?', options: ['Distribution plus aplatie (platykurtique)', 'Distribution moins aplatie (leptokurtique)', 'Distribution symétrique', 'CV = 0'], correctIndex: 0, explanation: 'γ₂ < 0 indique une distribution plus aplatie que la loi normale.' },
      { id: 'c-stat4-5', subjectId: 'statistiques', question: 'Si Y = 3X + 10 et V(X) = 5, que vaut V(Y) ?', options: ['15', '25', '45', '55'], correctIndex: 2, explanation: 'V(aX + b) = a²V(X) = 3² × 5 = 9 × 5 = 45.' },
      { id: 'c-stat4-6', subjectId: 'statistiques', question: 'Si Y = 3X + 10 et x̄ = 4, que vaut ȳ ?', options: ['12', '22', '14', '36'], correctIndex: 1, explanation: 'ȳ = 3(4) + 10 = 22.' },
      { id: 'c-stat4-7', subjectId: 'statistiques', question: 'Que vaut Cov(2Y + 5, 4X − 1) ?', options: ['8·Cov(Y,X)', '6·Cov(Y,X)', 'Cov(Y,X) + 4', '16·Cov(Y,X)'], correctIndex: 0, explanation: 'Cov(aY+b, dX+c) = ad·Cov(Y,X) = 2×4·Cov(Y,X) = 8·Cov(Y,X).' },
      { id: 'c-stat4-8', subjectId: 'statistiques', question: 'Quelle est la formule simplifiée de la covariance sans effectifs ?', options: ['(1/n)Σxᵢyᵢ − x̄ȳ', '(1/n)Σxᵢyᵢ + x̄ȳ', 'x̄ − ȳ', 'V(X)/V(Y)'], correctIndex: 0, explanation: '« Moyenne des produits moins produit des moyennes. »' },
      { id: 'c-stat4-9', subjectId: 'statistiques', question: 'Entre UCAD (CV = 0,63) et UAM (CV = 0,57), laquelle a une distribution plus homogène ?', options: ['UCAD', 'UAM', 'Égalité parfaite', 'Impossible à comparer'], correctIndex: 1, explanation: 'Plus CV est faible, plus la distribution est homogène : 0,57 < 0,63.' },
      { id: 'c-stat4-10', subjectId: 'statistiques', question: 'Que signifie C_D = 0 pour le coefficient de Yule ?', options: ['Dissymétrie à gauche', 'Dissymétrie à droite', 'Distribution symétrique', 'Aplatissement nul'], correctIndex: 2, explanation: 'Si C_D = 0, alors Q3 − Q2 = Q2 − Q1 : la distribution est symétrique.' }
    ]
  }
];
