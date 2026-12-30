import { CourseChapter } from '../../types';

export const MICRO_CHAPTERS_C: CourseChapter[] = [
  // =========================================================================
  // MICROÉCONOMIE — CHAPITRE 5
  // =========================================================================
  {
    id: 'micro-ch5',
    subjectId: 'microeconomie',
    order: 5,
    title: 'Les concepts clés du comportement du consommateur : utilité totale, utilité marginale, taux marginal de substitution et courbes d’indifférence',
    readTimeMinutes: 16,
    introduction:
      'Pourquoi le premier verre d’eau glacée après une longue marche au soleil de Dakar procure-t-il une satisfaction immense alors que le cinquième verre ne fait presque plus plaisir ? Et comment un étudiant décide-t-il exactement combien de repas et de recharges téléphoniques acheter pour atteindre son bien-être maximal ? Ce chapitre réunit la pièce maîtresse de la microéconomie du consommateur : utilité totale, utilité marginale décroissante, courbes d’indifférence, taux marginal de substitution (TMS) et condition d’équilibre optimal.',
    objectives: [
      'Distinguer utilité totale (UT) et utilité marginale (Um) et expliquer la loi de l’utilité marginale décroissante.',
      'Tracer et interpréter une carte de courbes d’indifférence (propriétés géométriques).',
      'Calculer le Taux Marginal de Substitution (TMS) par les dérivées partielles.',
      'Déterminer le panier optimal du consommateur par la tangence (TMS = Px/Py) et la contrainte budgétaire.',
      'Reconnaître les cas particuliers : substituts parfaits et compléments parfaits.'
    ],
    sections: [
      {
        heading: 'I. Utilité totale et utilité marginale décroissante',
        paragraphs: [
          'L’utilité totale U(x) mesure la satisfaction globale procurée par la consommation de x unités d’un bien. L’utilité marginale Um(x) mesure le supplément de satisfaction apporté par la consommation d’une unité supplémentaire. En discret, Um(x) = U(x) − U(x−1) ; en continu, Um(x) = dU/dx (ou dérivée partielle ∂U/∂x pour deux biens).',
          'La loi de Gossen (loi de l’utilité marginale décroissante) énonce un fait universel : au fur et à mesure qu’on consomme des unités supplémentaires d’un même bien sur une courte période, la satisfaction apportée par chaque nouvelle unité diminue. Tant que Um > 0, l’utilité totale continue d’augmenter (mais de moins en moins vite). Quand Um = 0, on atteint le point de satiété (U est maximale). Si l’on consomme encore au-delà, Um devient négative et l’utilité totale baisse (écœurement, gaspillage).'
        ]
      },
      {
        heading: 'II. Courbes d’indifférence et Taux Marginal de Substitution',
        paragraphs: [
          'Une courbe d’indifférence rassemble tous les paniers de biens (x, y) qui procurent exactement le même niveau d’utilité U₀. Le consommateur est donc indifférent entre se trouver sur un point ou un autre de cette même courbe. L’ensemble de ces courbes forme une carte d’indifférence.'
        ],
        subsections: [
          {
            title: 'A. Les quatre propriétés des courbes d’indifférence classiques',
            paragraphs: [
              '1. Elles sont décroissantes : pour compenser la perte d’une unité de Y et garder la même satisfaction, il faut recevoir plus de X.\n2. Plus une courbe est éloignée de l’origine, plus le niveau d’utilité qu’elle représente est élevé (conséquence de la non-saturation).\n3. Deux courbes d’indifférence ne se croisent jamais (conséquence de la transitivité : un même panier ne peut pas appartenir à deux niveaux de bonheur différents).\n4. Elles sont convexes vers l’origine (tournées vers le bas), ce qui reflète la préférence pour les paniers diversifiés et la décroissance du TMS.'
            ]
          },
          {
            title: 'B. Le Taux Marginal de Substitution (TMS)',
            paragraphs: [
              'Le TMS de X en Y (noté TMSx,y) mesure la quantité maximale du bien Y que le consommateur est prêt à sacrifier pour obtenir une unité supplémentaire du bien X tout en conservant exactement le même niveau d’utilité. Géométriquement, c’est la valeur absolue de la pente de la courbe d’indifférence. Mathématiquement, il vaut le rapport des utilités marginales : TMS = Umx / Umy.',
              'Pourquoi le TMS est-il décroissant quand on se déplace vers la droite le long d’une courbe d’indifférence ? Parce que lorsqu’on possède déjà beaucoup de X et très peu de Y, le bien Y devient rare et précieux (Umy élevée) tandis que X est abondant (Umx faible) : on est prêt à sacrifier de moins en moins de Y pour un X supplémentaire.'
            ]
          }
        ]
      },
      {
        heading: 'III. L’équilibre du consommateur et les cas particuliers',
        paragraphs: [
          'L’objectif du consommateur est d’atteindre la courbe d’indifférence la plus haute possible tout en restant sur sa droite de budget. Graphiquement, ce panier optimal E* correspond au point de tangence entre la droite de budget et la courbe d’indifférence la plus éloignée de l’origine.'
        ],
        subsections: [
          {
            title: 'A. La règle d’or de l’optimum (solution intérieure)',
            paragraphs: [
              'Au point de tangence, la pente de la courbe d’indifférence égale la pente de la droite de budget : TMS = Px / Py, ce qui équivaut à la loi d’égalisation des utilités marginales pondérées par les prix : Umx / Px = Umy / Py. L’intuition économique est limpide : le dernier franc CFA dépensé dans le bien X doit rapporter exactement autant de satisfaction que le dernier franc CFA dépensé dans le bien Y. Sinon, il suffirait de transférer un peu d’argent vers le bien le plus « rentable » en plaisir !'
            ]
          },
          {
            title: 'B. Substituts parfaits et compléments parfaits',
            paragraphs: [
              '• Substituts parfaits : deux biens interchangeables à taux constant (ex. deux marques identiques de bouteilles d’eau minérale). Les courbes d’indifférence sont des droites parallèles et le TMS est constant. La solution est souvent en « coin » : on achète uniquement le bien qui donne le meilleur rapport utilité/prix.\n• Compléments parfaits : deux biens consommés obligatoirement dans une proportion fixe (ex. chaussure gauche et droite, ou un sachet de thé et deux sucres). Les courbes d’indifférence sont en forme de L (angle droit) et l’optimum se trouve exactement au sommet de l’angle droit, où la proportion fixe rencontre la droite de budget.'
            ]
          }
        ]
      }
    ],
    definitions: [
      { term: 'Utilité totale (UT)', meaning: 'Satisfaction globale procurée par la consommation d’une quantité donnée de biens.' },
      { term: 'Utilité marginale (Um)', meaning: 'Supplément d’utilité apporté par la consommation d’une unité supplémentaire (dU/dx ou ∂U/∂x).' },
      { term: 'Courbe d’indifférence', meaning: 'Ensemble des paniers (x, y) offrant exactement le même niveau de satisfaction.' },
      { term: 'Taux Marginal de Substitution (TMS)', meaning: 'Quantité de bien Y que le consommateur accepte de céder pour obtenir 1 unité de X supplémentaire à utilité constante (TMS = Umx / Umy).' },
      { term: 'Équilibre du consommateur', meaning: 'Panier optimal maximisant l’utilité sous contrainte budgétaire : TMS = Px / Py et Px·x + Py·y = R.' }
    ],
    formulas: [
      {
        label: 'Taux Marginal de Substitution (TMS)',
        expression: 'TMS_{x,y} = −(dy/dx)_{U=cst} = Um_x / Um_y = (∂U/∂x) / (∂U/∂y)',
        symbols: [
          { symbol: 'Um_x, Um_y', meaning: 'Utilités marginales des biens X et Y' },
          { symbol: 'U = cst', meaning: 'Déplacement le long d’une même courbe d’indifférence' }
        ]
      },
      {
        label: 'Conditions d’équilibre optimal (solution intérieure)',
        expression: 'TMS_{x,y} = Px / Py   ⇔   Um_x / Px = Um_y / Py   ET   Px·x + Py·y = R',
        symbols: [
          { symbol: 'Px, Py', meaning: 'Prix unitaires des biens X et Y' },
          { symbol: 'R', meaning: 'Budget total disponible' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Optimisation d’un budget étudiant (fonction Cobb-Douglas)',
        statement:
          'Un étudiant possède une fonction d’utilité U(x, y) = x·y (où x = repas, y = forfaits data). Son budget est R = 24 000 FCFA, avec Px = 1 000 FCFA et Py = 2 000 FCFA. Déterminez son panier optimal.',
        steps: [
          'Calcul des utilités marginales : Umx = ∂U/∂x = y ; Umy = ∂U/∂y = x.',
          'Calcul du TMS : TMS = Umx / Umy = y / x.',
          'Condition d’équilibre : y / x = Px / Py = 1 000 / 2 000 = 0,5 ⇒ y = 0,5x (ou x = 2y).',
          'Remplacement dans la droite de budget : 1 000x + 2 000(0,5x) = 24 000 ⇒ 2 000x = 24 000 ⇒ x* = 12 repas.',
          'Déduction de y* : y* = 0,5 × 12 = 6 forfaits. Utilité maximale : U* = 12 × 6 = 72.'
        ],
        result: 'Panier optimal : x* = 12 repas et y* = 6 forfaits (U* = 72)'
      },
      {
        title: 'Utilité marginale décroissante avec des sachets d’eau fraîche',
        statement:
          'Un voyageur assoiffé à la gare routière de Colobane évalue son utilité totale selon le nombre de verres d’eau consommés : 0→0 ; 1→12 ; 2→21 ; 3→27 ; 4→30 ; 5→30 ; 6→28. Calculez Um et identifiez le point de satiété.',
        steps: [
          'Um(1) = 12 − 0 = 12 ; Um(2) = 21 − 12 = 9 ; Um(3) = 27 − 21 = 6.',
          'Um(4) = 30 − 27 = 3 ; Um(5) = 30 − 30 = 0 ; Um(6) = 28 − 30 = −2.',
          'Observation : Um décroît continuellement (loi de Gossen).',
          'Au 5ᵉ verre, Um = 0 et U atteint son maximum (30) : c’est le point de satiété.'
        ],
        result: 'Satiété au 5ᵉ verre (U max = 30, Um = 0) ; au 6ᵉ verre Um devient négative (−2)'
      },
      {
        title: 'Choix optimal pour des compléments parfaits',
        statement:
          'Un commerçant consomme systématiquement 1 tasse de café (x, 200 FCFA) avec 2 morceaux de sucre (y, 50 FCFA). Sa fonction est U(x, y) = min(2x, y). Son budget hebdomadaire café-sucre est de 3 000 FCFA. Trouvez son panier optimal.',
        steps: [
          'À l’optimum des compléments parfaits, on ne gaspille aucun ingrédient : 2x = y.',
          'Contrainte budgétaire : 200x + 50y = 3 000.',
          'On substitue y = 2x : 200x + 50(2x) = 3 000 ⇒ 300x = 3 000 ⇒ x* = 10 tasses de café.',
          'On en déduit y* = 2(10) = 20 morceaux de sucre. Vérification : 200(10) + 50(20) = 3 000 FCFA.'
        ],
        result: 'x* = 10 tasses et y* = 20 morceaux de sucre'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Croire que deux courbes d’indifférence peuvent se croiser.',
        why: 'Un point d’intersection violerait la transitivité et la non-saturation.',
        tip: 'Retiens que les courbes d’indifférence d’un même individu ne se touchent jamais.'
      },
      {
        mistake: 'Oublier la contrainte budgétaire après avoir trouvé y = k·x.',
        why: 'La tangence TMS = Px/Py donne seulement la proportion optimale, pas les quantités finales.',
        tip: 'Réinjecte toujours la relation entre x et y dans Px·x + Py·y = R.'
      },
      {
        mistake: 'Appliquer la dérivée (TMS) aux compléments parfaits min(ax, by).',
        why: 'La courbe en L possède un angle droit où la dérivée n’existe pas.',
        tip: 'Pour min(ax, by), écris directement ax = by puis résous avec la droite de budget.'
      }
    ],
    tdExercise: {
      title: 'Équilibre d’un consommateur avec fonction U(x, y) = x^0,4 · y^0,6',
      scenario:
        'Un ménage de Kaolack consacre R = 50 000 FCFA par mois aux biens X (Px = 1 000 FCFA) et Y (Py = 1 500 FCFA). Ses préférences sont décrites par U(x, y) = x^0,4 · y^0,6.',
      data: [
        { label: 'Fonction d’utilité', value: 'U(x, y) = x^0,4 · y^0,6' },
        { label: 'Budget R', value: '50 000 FCFA' },
        { label: 'Prix', value: 'Px = 1 000 ; Py = 1 500 FCFA' }
      ],
      questions: [
        'Calculer Umx, Umy et l’expression simplifiée du TMS.',
        'Écrire la condition d’équilibre optimal et exprimer y en fonction de x.',
        'Calculer les quantités optimales x* et y*.',
        'Vérifier la part du budget consacrée à chacun des deux biens.'
      ],
      correction: [
        '1. Umx = 0,4·x^(−0,6)·y^0,6 ; Umy = 0,6·x^0,4·y^(−0,4). TMS = Umx/Umy = (0,4/0,6)·(y/x) = (2/3)·(y/x).',
        '2. Condition d’équilibre : (2/3)·(y/x) = 1 000 / 1 500 = 2/3 ⇒ y/x = 1 ⇒ y = x.',
        '3. Dans la contrainte budgétaire : 1 000x + 1 500x = 50 000 ⇒ 2 500x = 50 000 ⇒ x* = 20 et y* = 20.',
        '4. Dépense en X = 20 × 1 000 = 20 000 FCFA (soit 40 % de R, égal à l’exposant 0,4). Dépense en Y = 20 × 1 500 = 30 000 FCFA (soit 60 % de R, égal à l’exposant 0,6).'
      ]
    },
    example: {
      title: 'Synthèse — Équilibre optimal Cobb-Douglas',
      context: 'Choix optimal entre repas et forfaits internet.',
      data: [{ label: 'Utilité', value: 'U = x·y' }, { label: 'Budget', value: '24 000 FCFA (Px=1 000, Py=2 000)' }],
      calculation: ['TMS = y/x = 1 000/2 000 = 0,5 ⇒ y = 0,5x', '1 000x + 1 000x = 24 000 ⇒ x*=12, y*=6'],
      conclusion: 'Le consommateur répartit équitablement 50 % du budget sur chaque bien.'
    },
    takeaways: [
      'L’utilité marginale décroît à mesure que la consommation augmente (loi de Gossen).',
      'Le point de satiété est atteint quand Um = 0 et U est maximale.',
      'Les courbes d’indifférence sont décroissantes, convexes et ne se croisent jamais.',
      'Plus une courbe d’indifférence est haute, plus le niveau de satisfaction est grand.',
      'Le TMS vaut Umx / Umy et mesure le taux d’échange subjectif du consommateur.',
      'À l’optimum intérieur : TMS = Px / Py (soit Umx/Px = Umy/Py) sur la droite de budget.',
      'Pour des compléments parfaits min(ax, by), on pose directement ax = by.',
      'Pour U = x^α · y^β (α+β=1), la part du budget en X est toujours α et en Y est β.'
    ],
    quizQuestions: [
      { id: 'micro5-q1', subjectId: 'microeconomie', question: 'Au point de satiété, l’utilité marginale vaut :', options: ['100', '1', '0', '−10'], correctIndex: 2, explanation: 'Quand Um = 0, l’utilité totale atteint son maximum.' },
      { id: 'micro5-q2', subjectId: 'microeconomie', question: 'Quelle propriété est FAUSSE pour une courbe d’indifférence standard ?', options: ['Elle est décroissante', 'Elle est convexe vers l’origine', 'Elle peut croiser une autre courbe d’indifférence', 'Plus elle est éloignée de l’origine, plus U est grande'], correctIndex: 2, explanation: 'Deux courbes d’indifférence ne se croisent jamais (transitivité).' },
      { id: 'micro5-q3', subjectId: 'microeconomie', question: 'La formule du Taux Marginal de Substitution est :', options: ['Px · Py', 'Umx / Umy', 'R / Px', 'Umy − Umx'], correctIndex: 1, explanation: 'TMS = Umx / Umy.' },
      { id: 'micro5-q4', subjectId: 'microeconomie', question: 'La condition d’équilibre intérieur du consommateur est :', options: ['TMS = Px / Py', 'TMS = Px + Py', 'Umx = 0', 'x = y'], correctIndex: 0, explanation: 'La pente de la courbe d’indifférence égale celle de la droite de budget.' },
      { id: 'micro5-q5', subjectId: 'microeconomie', question: 'Si Umx/Px > Umy/Py, le consommateur devrait :', options: ['Acheter moins de X et plus de Y', 'Acheter plus de X et moins de Y', 'Ne rien changer', 'Diminuer son revenu'], correctIndex: 1, explanation: 'Le dernier franc dépensé en X apporte plus d’utilité qu’en Y.' },
      { id: 'micro5-q6', subjectId: 'microeconomie', question: 'Des biens parfaitement complémentaires ont des courbes d’indifférence :', options: ['Linéaires décroissantes', 'En forme de L (angle droit)', 'Verticales', 'En forme de cloche'], correctIndex: 1, explanation: 'Ils sont consommés dans une proportion fixe.' },
      { id: 'micro5-q7', subjectId: 'microeconomie', question: 'Pour U(x, y) = x·y, le TMS vaut :', options: ['x/y', 'y/x', 'x+y', 'x·y'], correctIndex: 1, explanation: 'Umx = y et Umy = x, donc TMS = y/x.' },
      { id: 'micro5-q8', subjectId: 'microeconomie', question: 'Pour U = x^0,3 · y^0,7 avec R = 10 000 FCFA, la dépense optimale en X est :', options: ['3 000 FCFA', '7 000 FCFA', '5 000 FCFA', '1 000 FCFA'], correctIndex: 0, explanation: 'Cobb-Douglas : part de X = α/(α+β) = 0,3 = 30 %.' },
      { id: 'micro5-q9', subjectId: 'microeconomie', question: 'Lorsque l’utilité marginale devient négative :', options: ['L’utilité totale augmente vite', 'L’utilité totale diminue', 'Le prix tombe à zéro', 'Le TMS est constant'], correctIndex: 1, explanation: 'Consommer davantage réduit alors la satisfaction totale.' },
      { id: 'micro5-q10', subjectId: 'microeconomie', question: 'Que mesure la décroissance du TMS ?', options: ['Un bien abondant devient moins précieux à la marge qu’un bien rare', 'Les prix augmentent toujours', 'Le budget est nul', 'L’inflation est négative'], correctIndex: 0, explanation: 'On sacrifie moins de Y quand Y devient rare et X abondant.' }
    ]
  },

  // =========================================================================
  // MICROÉCONOMIE — CHAPITRE 6
  // =========================================================================
  {
    id: 'micro-ch6',
    subjectId: 'microeconomie',
    order: 6,
    title: 'La demande du consommateur',
    readTimeMinutes: 15,
    introduction:
      'Quand le prix du riz augmente ou quand les salaires augmentent de 10 %, comment réagit concrètement un consommateur ? Et pourquoi certains biens de première nécessité continuent-ils à être achetés malgré la hausse des prix alors que les sorties ou vêtements chutent rapidement ? Ce chapitre relie directement le choix optimal (chapitre 5) à la courbe de demande individuelle et de marché, en détaillant les effets de substitution et de revenu ainsi que toutes les élasticités.',
    objectives: [
      'Dériver la courbe de demande individuelle à partir de la courbe consommation-prix.',
      'Classifier les biens selon la réaction au revenu (normaux, supérieurs, inférieurs) et selon les prix croisés (substituts, compléments).',
      'Expliquer les effets de substitution et de revenu (Hicks/Slutsky) lors d’une baisse de prix.',
      'Calculer et interpréter les trois élasticités : prix directe, revenu et croisée.',
      'Passer de la demande individuelle à la demande de marché par sommation horizontale.'
    ],
    sections: [
      {
        heading: 'I. De l’équilibre du consommateur à la courbe de demande',
        paragraphs: [
          'En répétant l’optimisation du consommateur pour plusieurs valeurs du revenu R (à prix constants), on obtient la courbe consommation-revenu et la courbe d’Engel, qui relie la quantité demandée au revenu. Selon son allure, on classe les biens en biens normaux (demande qui croît avec le revenu) et en biens inférieurs (demande qui baisse quand le revenu augmente, par exemple certains produits bas de gamme remplacés par des produits de meilleure qualité dès que le ménage s’enrichit).',
          'En répétant l’optimisation pour plusieurs prix Px (à revenu et Py constants), on trace la courbe consommation-prix, d’où l’on déduit directement la fonction de demande individuelle Marshallienne x*(Px, Py, R). La demande totale du marché est la somme horizontale des quantités demandées par tous les consommateurs à chaque niveau de prix.'
        ]
      },
      {
        heading: 'II. Effet de substitution et effet de revenu',
        paragraphs: [
          'Lorsque le prix du bien X baisse, le consommateur modifie ses achats pour deux raisons distinctes qu’analyse la décomposition de Hicks et Slutsky :'
        ],
        subsections: [
          {
            title: 'A. L’effet de substitution (ES)',
            paragraphs: [
              'Le bien X est devenu relativement moins cher que le bien Y. À pouvoir d’achat constant, le consommateur remplace automatiquement une partie de Y par X. L’effet de substitution est TOUJOURS négatif par rapport au prix : une baisse de Px augmente toujours la quantité de X demandée (et une hausse la réduit).'
            ]
          },
          {
            title: 'B. L’effet de revenu (ER) et le paradoxe de Giffen',
            paragraphs: [
              'En même temps, la baisse de Px libère de l’argent dans le portefeuille : le pouvoir d’achat réel augmente. Pour un bien normal, cet enrichissement incite à acheter ENCORE PLUS de X (ER renforce ES). Pour un bien inférieur, l’enrichissement pousse à acheter moins de X (ER va à l’encontre de ES). Dans le cas rarissime d’un bien de Giffen (bien très inférieur représentant une part énorme du budget de ménages très pauvres), l’effet de revenu l’emporte sur l’effet de substitution : la demande monte quand le prix monte !'
            ]
          }
        ]
      },
      {
        heading: 'III. Les élasticités de la demande',
        paragraphs: [
          'Pour un responsable marketing ou un économiste public, connaître le sens de la réaction ne suffit pas : il faut connaître son AMPLEUR grâce aux élasticités.'
        ],
        subsections: [
          {
            title: 'A. Élasticité-prix directe (ep)',
            paragraphs: [
              'Elle mesure la sensibilité de la demande de X à son propre prix Px. Elle est presque toujours négative. On distingue : |ep| > 1 (demande élastique : les ventes réagissent fortement aux prix ; une baisse de prix augmente le chiffre d’affaires), |ep| = 1 (élasticité unitaire), |ep| < 1 (demande inélastique ou rigide : produits de première nécessité comme le carburant ou le médicament ; une hausse de prix augmente le chiffre d’affaires).'
            ]
          },
          {
            title: 'B. Élasticité-revenu (eR) et élasticité-prix croisée (eXY)',
            paragraphs: [
              '• Élasticité-revenu : eR < 0 (bien inférieur) ; 0 < eR < 1 (bien normal de première nécessité, loi d’Engel sur l’alimentation) ; eR > 1 (bien de luxe ou supérieur : loisirs, voyages, électronique).\n• Élasticité-prix croisée : eXY > 0 (biens substituables : café et thé, transport bus et taxi — si le prix du taxi monte, la demande de bus augmente) ; eXY < 0 (biens complémentaires : téléphone et forfait data — si le prix du téléphone monte, la demande de data baisse) ; eXY = 0 (biens indépendants).'
            ]
          }
        ]
      }
    ],
    definitions: [
      { term: 'Bien normal / inférieur', meaning: 'Un bien normal voit sa demande augmenter quand le revenu augmente (eR > 0) ; un bien inférieur voit sa demande baisser quand le revenu augmente (eR < 0).' },
      { term: 'Biens substituables / complémentaires', meaning: 'Substituables (eXY > 0) : l’un remplace l’autre. Complémentaires (eXY < 0) : ils se consomment ensemble.' },
      { term: 'Effet de substitution (ES)', meaning: 'Variation de la demande due au changement de prix relatif, à utilité/pouvoir d’achat constant. Toujours opposé à la variation du prix.' },
      { term: 'Effet de revenu (ER)', meaning: 'Variation de la demande due au changement de pouvoir d’achat réel consécutif à une variation de prix.' },
      { term: 'Bien de Giffen', meaning: 'Bien très inférieur pour lequel l’effet de revenu négatif domine l’effet de substitution, rendant la courbe de demande croissante avec le prix.' }
    ],
    formulas: [
      {
        label: 'Élasticité-prix directe',
        expression: 'e_p = (ΔQ / Q) / (ΔP / P) = (dQ / dP) · (P / Q)',
        symbols: [
          { symbol: 'ΔQ / Q', meaning: 'Variation relative (en %) de la quantité demandée' },
          { symbol: 'ΔP / P', meaning: 'Variation relative (en %) du prix du bien' }
        ]
      },
      {
        label: 'Élasticité-revenu et élasticité croisée',
        expression: 'e_R = (ΔQ / Q) / (ΔR / R)   |   e_{X,Y} = (ΔQ_X / Q_X) / (ΔP_Y / P_Y)',
        symbols: [
          { symbol: 'R', meaning: 'Revenu disponible du ménage' },
          { symbol: 'P_Y', meaning: 'Prix du second bien Y' }
        ]
      },
      {
        label: 'Lien entre élasticité-prix et chiffre d’affaires (Recette Totale)',
        expression: 'Si |e_p| > 1 : baisser P augmente RT   |   Si |e_p| < 1 : augmenter P augmente RT',
        symbols: [{ symbol: 'RT = P·Q', meaning: 'Recette totale ou chiffre d’affaires des ventes' }]
      }
    ],
    workedExamples: [
      {
        title: 'Décision tarifaire d’une boulangerie artisanale à Dakar',
        statement:
          'Une boulangerie vend 500 croissants par jour à 300 FCFA. Elle passe le prix à 360 FCFA (+20 %) et constate que ses ventes chutent à 350 croissants (−30 %). Calculez l’élasticité-prix et dites si la hausse était une bonne décision pour son chiffre d’affaires.',
        steps: [
          'Élasticité-prix d’arc : ep = (−30 %) / (+20 %) = −1,5.',
          'Comme |ep| = 1,5 > 1, la demande de croissants est élastique.',
          'Chiffre d’affaires avant : 500 × 300 = 150 000 FCFA/jour.',
          'Chiffre d’affaires après : 350 × 360 = 126 000 FCFA/jour (−24 000 FCFA/jour).'
        ],
        result: 'ep = −1,5 (élastique) : la hausse de prix a fait baisser le chiffre d’affaires de 24 000 FCFA/jour'
      },
      {
        title: 'Interprétation d’une élasticité-revenu dans l’alimentation',
        statement:
          'Lorsqu’un ménage passe de 200 000 FCFA à 240 000 FCFA de revenu mensuel (+20 %), sa consommation de pain augmente de 5 %, sa consommation de sorties restaurant augmente de 35 % et sa consommation de sachets bas de gamme diminue de 8 %. Classez ces 3 biens.',
        steps: [
          'Pain : eR = +5 % / +20 % = +0,25 (compris entre 0 et 1 → bien normal de première nécessité).',
          'Restaurant : eR = +35 % / +20 % = +1,75 (> 1 → bien supérieur / de luxe).',
          'Sachets bas de gamme : eR = −8 % / +20 % = −0,40 (< 0 → bien inférieur).'
        ],
        result: 'Pain = nécessité (+0,25) ; Restaurant = supérieur (+1,75) ; Bas de gamme = inférieur (−0,40)'
      },
      {
        title: 'Élasticité croisée : transport taxi vs bus à Dakar',
        statement:
          'Suite à une hausse de 15 % du prix des courses de taxi, le nombre de passagers du bus DDD sur le même trajet augmente de 9 %. Calculez l’élasticité croisée et concluez.',
        steps: [
          'e(bus, taxi) = +9 % / +15 % = +0,6.',
          'Le signe est positif (eXY > 0).',
          'Conclusion : les deux moyens de transport sont des biens substituables.'
        ],
        result: 'eXY = +0,6 : taxi et bus sont substituables'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Oublier que pour un bien normal, baisser le prix renforce les ventes par ES ET par ER.',
        why: 'Les deux effets vont exactement dans la même direction lorsque Px baisse.',
        tip: 'Pour un bien normal : baisse Px ⇒ ES (+) et ER (+) ⇒ hausse nette garantie.'
      },
      {
        mistake: 'Croire qu’augmenter le prix augmente toujours le chiffre d’affaires.',
        why: 'C’est faux dès que |ep| > 1 car la chute en volume l’emporte sur la hausse de prix.',
        tip: 'Regarde toujours |ep| avant de recommander une hausse de tarif en marketing.'
      },
      {
        mistake: 'Confondre le signe de l’élasticité croisée.',
        why: 'Les étudiants associent à tort « positif = complémentaires ».',
        tip: 'Exemple mental : prix du café monte → demande de thé monte (+ / + = positif → substituts !).'
      }
    ],
    tdExercise: {
      title: 'Demande de marché et élasticités d’un fournisseur internet',
      scenario:
        'Un opérateur télécom à Dakar sert deux segments de clients : 100 particuliers ayant chacun une demande q1 = 10 − 0,0005P, et 20 PME ayant chacune une demande q2 = 30 − 0,001P (P en FCFA/mois, q en abonnements/Go).',
      data: [
        { label: 'Segment 1 (100 clients)', value: 'q1 = 10 − 0,0005P' },
        { label: 'Segment 2 (20 PME)', value: 'q2 = 30 − 0,001P' }
      ],
      questions: [
        'Déterminer la fonction de demande totale du marché QD(P) par sommation horizontale.',
        'Calculer la quantité totale demandée au prix P = 10 000 FCFA.',
        'Calculer l’élasticité-prix de la demande totale au prix P = 10 000 FCFA.',
        'L’opérateur a-t-il intérêt à baisser légèrement son prix à partir de 10 000 FCFA pour augmenter son chiffre d’affaires ?'
      ],
      correction: [
        '1. Sommation horizontale : QD = 100·q1 + 20·q2 = (1 000 − 0,05P) + (600 − 0,02P) = 1 600 − 0,07P.',
        '2. À P = 10 000 : QD = 1 600 − 0,07(10 000) = 1 600 − 700 = 900 unités.',
        '3. dQD/dP = −0,07. Élasticité : ep = (−0,07) × (10 000 / 900) = −700 / 900 ≈ −0,78.',
        '4. Comme |ep| = 0,78 < 1, la demande est INÉLASTIQUE à 10 000 FCFA. Baisser le prix ferait baisser le chiffre d’affaires : l’opérateur aurait plutôt intérêt à le maintenir ou à l’augmenter légèrement.'
      ]
    },
    example: {
      title: 'Synthèse — Élasticité-prix en boulangerie',
      context: 'Hausse de 20 % du prix des croissants.',
      data: [{ label: 'Variation du prix', value: '+20 %' }, { label: 'Variation des ventes', value: '−30 %' }],
      calculation: ['ep = −30 / 20 = −1,5 (élastique)'],
      conclusion: 'Le chiffre d’affaires baisse quand la demande est élastique.'
    },
    takeaways: [
      'La demande de marché est la somme horizontale des demandes individuelles.',
      'La baisse d’un prix déclenche un effet de substitution (toujours favorable) et un effet de revenu.',
      'Pour un bien normal, ES et ER vont dans le même sens.',
      'Un bien de Giffen est un bien très inférieur dont la demande monte avec le prix.',
      'Si |ep| > 1 (élastique), baisser le prix augmente le chiffre d’affaires.',
      'Si |ep| < 1 (inélastique), augmenter le prix augmente le chiffre d’affaires.',
      'eR < 0 : inférieur ; 0 < eR < 1 : nécessité ; eR > 1 : supérieur/luxe.',
      'eXY > 0 : substituables ; eXY < 0 : complémentaires.'
    ],
    quizQuestions: [
      { id: 'micro6-q1', subjectId: 'microeconomie', question: 'La demande de marché s’obtient par :', options: ['Sommation verticale des prix', 'Sommation horizontale des quantités individuelles', 'Moyenne des élasticités', 'Multiplication des revenus'], correctIndex: 1, explanation: 'On additionne les quantités demandées par tous les individus à chaque prix.' },
      { id: 'micro6-q2', subjectId: 'microeconomie', question: 'Un bien dont la demande baisse quand le revenu augmente est un bien :', options: ['De luxe', 'Normal', 'Inférieur', 'Complémentaire'], correctIndex: 2, explanation: 'Son élasticité-revenu est négative (eR < 0).' },
      { id: 'micro6-q3', subjectId: 'microeconomie', question: 'Si l’élasticité-prix croisée entre deux biens est positive (eXY > 0), ils sont :', options: ['Complémentaires', 'Substituables', 'Indépendants', 'De Giffen'], correctIndex: 1, explanation: 'La hausse du prix de l’un reporte la demande vers l’autre.' },
      { id: 'micro6-q4', subjectId: 'microeconomie', question: 'Une demande est dite inélastique lorsque :', options: ['|ep| > 1', '|ep| < 1', 'ep = 0 uniquement', 'eR > 1'], correctIndex: 1, explanation: 'Les quantités réagissent moins que proportionnellement au prix.' },
      { id: 'micro6-q5', subjectId: 'microeconomie', question: 'Si le prix du carburant est inélastique (|ep| = 0,3), une hausse de 10 % du prix :', options: ['Fait baisser le volume de 3 % et augmenter la recette', 'Fait chuter le volume de 30 %', 'Annule la recette', 'Double le volume'], correctIndex: 0, explanation: 'ΔQ/Q = −0,3 × 10 % = −3 % ; la hausse de prix (+10 %) domine.' },
      { id: 'micro6-q6', subjectId: 'microeconomie', question: 'Lors d’une baisse de prix, l’effet de substitution incite TOUJOURS à :', options: ['Consommer moins du bien devenu moins cher', 'Consommer plus du bien devenu moins cher', 'Ne rien acheter', 'Épargner 100 %'], correctIndex: 1, explanation: 'On remplace le bien relativement plus cher par celui devenu relativement moins cher.' },
      { id: 'micro6-q7', subjectId: 'microeconomie', question: 'Un bien avec eR = 2,1 est classé comme :', options: ['Bien inférieur', 'Bien de première nécessité', 'Bien supérieur / de luxe', 'Bien libre'], correctIndex: 2, explanation: 'eR > 1 indique une part budgétaire qui augmente avec le revenu.' },
      { id: 'micro6-q8', subjectId: 'microeconomie', question: 'Un téléphone et son forfait internet sont des biens :', options: ['Substituables (eXY > 0)', 'Complémentaires (eXY < 0)', 'Indépendants', 'Inférieurs'], correctIndex: 1, explanation: 'On les consomme ensemble.' },
      { id: 'micro6-q9', subjectId: 'microeconomie', question: 'Pour un bien de Giffen, une hausse de prix provoque :', options: ['Une baisse de demande', 'Une hausse paradoxale de demande', 'Une courbe horizontale', 'Aucune variation'], correctIndex: 1, explanation: 'L’effet de revenu négatif l’emporte sur l’effet de substitution.' },
      { id: 'micro6-q10', subjectId: 'microeconomie', question: 'La courbe d’Engel relie :', options: ['Le prix et le coût', 'La quantité demandée et le revenu', 'L’offre et la taxe', 'Le capital et le travail'], correctIndex: 1, explanation: 'Elle montre comment évolue la consommation d’un bien quand le revenu varie.' }
    ]
  }
];
