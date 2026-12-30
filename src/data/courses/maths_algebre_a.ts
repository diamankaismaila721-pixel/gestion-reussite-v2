import { CourseChapter } from '../../types';

export const MATHS_ALGEBRE_A: CourseChapter[] = [
  // =========================================================================
  // MATHS ALGÈBRE — CHAPITRE 1
  // =========================================================================
  {
    id: 'alg-ch1',
    subjectId: 'maths-algebre',
    order: 1,
    title: 'Mise en équation (ou écriture algébrique), exemples de gestion : prix, quantités, coûts, bénéfice',
    readTimeMinutes: 14,
    introduction:
      'Avant de résoudre un système linéaire ou une matrice, la compétence numéro 1 d’un gestionnaire est de savoir TRADUIRE un problème concret en langage mathématique. Combien de sacs de riz faut-il vendre pour atteindre le point mort ? Quel prix fixer pour dégager 200 000 FCFA de bénéfice ? Comment répartir un budget entre deux commandes ? Ce chapitre enseigne la méthode infaillible de mise en équation appliquée aux prix, quantités, coûts, chiffre d’affaires et bénéfice.',
    objectives: [
      'Identifier et nommer clairement les inconnues et leurs unités dans un énoncé de gestion.',
      'Traduire des phrases en français courant en équations ou inéquations algébriques exactes.',
      'Modéliser chiffre d’affaires (CA), coût total (CT), bénéfice (B) et seuil de rentabilité (SR).',
      'Résoudre des problèmes de gestion à 1 et 2 inconnues par substitution et combinaison.'
    ],
    sections: [
      {
        heading: 'I. La méthode en 4 étapes de la mise en équation',
        paragraphs: [
          '1. Choix des inconnues : lisez la question finale et nommez précisément ce que vous cherchez avec son unité (ex. « Soit x le nombre de sacs vendus par mois, x ≥ 0 »).\n2. Traduction des relations : transformez chaque phrase de l’énoncé en équation (« coûte le double de » → 2x ; « augmente de 18 % » → × 1,18 ; « totalise 450 000 FCFA » → = 450 000).\n3. Résolution algébrique : regroupez les termes en x d’un côté, les nombres de l’autre (ou résolvez le système par substitution/combinaison).\n4. Vérification et conclusion en français : replacez la valeur trouvée dans l’énoncé de départ, vérifiez la cohérence (une quantité ne peut pas être négative !) et répondez par une phrase complète.'
        ]
      },
      {
        heading: 'II. Équations fondamentales de gestion',
        paragraphs: [
          'Toutes les entreprises de commerce et de production utilisent les mêmes briques algébriques :\n• Chiffre d’affaires (Recette totale) : CA(x) = P · x (prix de vente unitaire × quantité vendue).\n• Coût total : CT(x) = CF + v · x (coût fixe indépendant des ventes + coût variable unitaire × quantité).\n• Marge sur coût variable : MCV(x) = CA(x) − CV(x) = (P − v) · x.\n• Bénéfice (Résultat) : B(x) = CA(x) − CT(x) = (P − v) · x − CF.\n• Seuil de rentabilité (point mort) : quantité x* telle que B(x*) = 0 ⇔ CA(x*) = CT(x*) ⇒ x* = CF / (P − v).'
        ]
      },
      {
        heading: 'III. Systèmes à deux inconnues (prix et quantités)',
        paragraphs: [
          'Dès qu’un problème concerne deux articles (ex. cahiers et stylos, ou billets adulte et étudiant), deux tarifs ou deux équations (nombre total d’articles + recette totale), on obtient un système linéaire 2×2. On le résout très vite par substitution (isoler une variable dans l’équation la plus simple) ou par combinaison linéaire (multiplier les lignes pour éliminer une variable).'
        ]
      }
    ],
    definitions: [
      { term: 'Inconnue', meaning: 'Grandeur recherchée désignée par une lettre (x, y, Q, P) accompagnée obligatoirement de son unité.' },
      { term: 'Marge sur coût variable unitaire (mcv)', meaning: 'Différence entre prix de vente unitaire et coût variable unitaire (P − v) servant à couvrir les coûts fixes.' },
      { term: 'Seuil de rentabilité (SR)', meaning: 'Quantité (ou CA) pour laquelle le bénéfice est exactement nul (CA = CT).' }
    ],
    formulas: [
      { label: 'Équation du bénéfice et seuil de rentabilité', expression: 'B(x) = (P − v)·x − CF   ⇒   SR (quantité) : x* = CF / (P − v)', symbols: [{ symbol: 'P', meaning: 'Prix de vente unitaire HT' }, { symbol: 'v', meaning: 'Coût variable unitaire' }, { symbol: 'CF', meaning: 'Coûts fixes totaux' }] },
      { label: 'Coefficient multiplicateur de variation en %', expression: 'Hausse de t % : × (1 + t/100)   |   Baisse de t % : × (1 − t/100)', symbols: [{ symbol: 't', meaning: 'Taux en pourcentage (ex. TVA 18 % → × 1,18)' }] }
    ],
    workedExamples: [
      {
        title: 'Seuil de rentabilité d’un kiosque de sandwichs à l’UCAD',
        statement:
          'Un kiosque paie 150 000 FCFA de loyer et frais fixes par mois. Chaque sandwich lui coûte 350 FCFA en ingrédients et se vend 600 FCFA. Combien de sandwichs faut-il vendre pour atteindre le point mort, puis pour gagner 250 000 FCFA ?',
        steps: [
          'Marge sur coût variable unitaire : 600 − 350 = 250 FCFA.',
          'Bénéfice mensuel : B(x) = 250x − 150 000.',
          'Point mort (B = 0) : 250x = 150 000 ⇒ x* = 600 sandwichs/mois.',
          'Pour B = 250 000 : 250x − 150 000 = 250 000 ⇒ 250x = 400 000 ⇒ x = 1 600 sandwichs.'
        ],
        result: '600 sandwichs pour l’équilibre ; 1 600 pour 250 000 FCFA de bénéfice'
      },
      {
        title: 'Prix HT à partir d’un prix TTC (TVA sénégalaise 18 %)',
        statement:
          'Un fournisseur facture un lot de marchandises à 590 000 FCFA TTC (TVA 18 %). Retrouvez le prix HT et le montant de la TVA par mise en équation.',
        steps: [
          'Soit x le prix HT. L’énoncé donne : x + 0,18x = 590 000 ⇒ 1,18x = 590 000.',
          'Résolution : x = 590 000 / 1,18 = 500 000 FCFA HT.',
          'TVA = 590 000 − 500 000 = 90 000 FCFA (vérif. : 500 000 × 18 % = 90 000).'
        ],
        result: '500 000 FCFA HT et 90 000 FCFA de TVA'
      },
      {
        title: 'Système 2×2 : ventes de la journée d’une librairie à Thiès',
        statement:
          'Une librairie a vendu 90 articles composés de cahiers (x, 1 000 FCFA) et de livres de gestion (y, 5 000 FCFA) pour une recette totale de 210 000 FCFA. Trouvez le nombre de cahiers et de livres vendus.',
        steps: [
          'Mise en équation : (1) x + y = 90 et (2) 1 000x + 5 000y = 210 000.',
          'Simplifions (2) par 1 000 : x + 5y = 210.',
          'Soustrayons (1) de (2) : 4y = 120 ⇒ y = 30 livres.',
          'Déduction : x = 90 − 30 = 60 cahiers. Vérif. : 60×1 000 + 30×5 000 = 210 000 FCFA.'
        ],
        result: '60 cahiers et 30 livres'
      }
    ],
    commonMistakes: [
      { mistake: 'Retirer 18 % au TTC pour trouver le HT.', why: 'La TVA de 18 % s’applique au HT et non au TTC.', tip: 'Divise toujours le TTC par 1,18.' },
      { mistake: 'Oublier le signe négatif devant −CF dans B(x).', why: 'Les coûts fixes réduisent le bénéfice.', tip: 'Vérifie qu’à x = 0, le bénéfice vaut −CF.' },
      { mistake: 'Ne pas vérifier l’unité finale (jours, mois, milliers de FCFA).', why: 'Mélanger CF annuel et ventes mensuelles fausse tout par un facteur 12.', tip: 'Convertis toutes les données dans la même période avant de calculer.' }
    ],
    tdExercise: {
      title: 'Gestion de la salle de cinéma / formation à Dakar',
      scenario:
        'Un centre organise une conférence avec des billets Étudiants (x à 2 000 FCFA) et Professionnels (y à 5 000 FCFA). Les coûts fixes d’organisation s’élèvent à 320 000 FCFA. La salle a accueilli exactement 100 participants pour une recette totale de 350 000 FCFA.',
      data: [{ label: 'Participants', value: '100' }, { label: 'Recette totale', value: '350 000 FCFA' }, { label: 'Coûts fixes', value: '320 000 FCFA' }],
      questions: [
        'Mettre le problème en système de deux équations à deux inconnues.',
        'Résoudre pour trouver le nombre d’étudiants et de professionnels.',
        'Calculer le bénéfice ou la perte de la conférence.',
        'À prix moyen constant, combien de participants fallait-il au minimum pour équilibrer les coûts ?'
      ],
      correction: [
        '1. x + y = 100 et 2 000x + 5 000y = 350 000 (soit 2x + 5y = 350).',
        '2. Substitution x = 100 − y dans la 2e : 2(100 − y) + 5y = 350 ⇒ 3y = 150 ⇒ y = 50 professionnels et x = 50 étudiants.',
        '3. Bénéfice = 350 000 − 320 000 = +30 000 FCFA.',
        '4. Prix moyen = 350 000 / 100 = 3 500 FCFA. Seuil = 320 000 / 3 500 ≈ 91,43 ⇒ 92 participants minimum.'
      ]
    },
    example: {
      title: 'Synthèse — Seuil de rentabilité',
      context: 'Kiosque sandwichs (CF = 150 000, P = 600, v = 350).',
      data: [{ label: 'mcv', value: '250 FCFA' }],
      calculation: ['x* = 150 000 / 250 = 600 sandwichs'],
      conclusion: 'En dessous de 600 ventes, le kiosque est en perte.'
    },
    takeaways: [
      'Toujours nommer clairement les inconnues avec leurs unités.',
      'Bénéfice B(x) = (P − v)·x − CF.',
      'Seuil de rentabilité en quantité : x* = CF / (P − v).',
      'Passer du TTC au HT (TVA 18 %) : diviser par 1,18.',
      'Une hausse de t % multiplie par (1 + t/100) ; une baisse de t % par (1 − t/100).',
      'Convertir toutes les charges et ventes sur la même période (mois ou année).',
      'Résoudre un système 2×2 par substitution ou combinaison linéaire.',
      'Vérifier systématiquement la solution dans l’énoncé initial.'
    ],
    quizQuestions: [
      { id: 'alg1-q1', subjectId: 'maths-algebre', question: 'Pour retrouver le HT à partir d’un prix TTC (TVA 18 %), on :', options: ['Multiplie par 0,82', 'Divise par 1,18', 'Retire 18 FCFA', 'Multiplie par 1,18'], correctIndex: 1, explanation: 'TTC = 1,18 × HT ⇒ HT = TTC / 1,18.' },
      { id: 'alg1-q2', subjectId: 'maths-algebre', question: 'Si CF = 200 000, P = 1 500 et v = 1 000, le seuil de rentabilité vaut :', options: ['200 unités', '400 unités', '500 unités', '133 unités'], correctIndex: 1, explanation: '200 000 / (1 500 − 1 000) = 400.' },
      { id: 'alg1-q3', subjectId: 'maths-algebre', question: 'Une baisse de 20 % puis une hausse de 20 % donnent :', options: ['0 % de variation', '−4 % de variation', '+4 % de variation', '+20 %'], correctIndex: 1, explanation: '0,80 × 1,20 = 0,96 ⇒ −4 %.' },
      { id: 'alg1-q4', subjectId: 'maths-algebre', question: 'Dans B(x) = (P − v)x − CF, que représente (P − v) ?', options: ['Le coût fixe', 'La marge sur coût variable unitaire', 'La TVA', 'Le résultat net'], correctIndex: 1, explanation: 'Contribution de chaque unité à la couverture des CF.' },
      { id: 'alg1-q5', subjectId: 'maths-algebre', question: 'Résoudre : x + y = 10 et 2x + y = 14.', options: ['x = 4 ; y = 6', 'x = 6 ; y = 4', 'x = 5 ; y = 5', 'x = 2 ; y = 8'], correctIndex: 0, explanation: 'En soustrayant : x = 4, donc y = 6.' },
      { id: 'alg1-q6', subjectId: 'maths-algebre', question: 'Augmenter un prix de 15 % revient à le multiplier par :', options: ['0,15', '1,15', '15', '0,85'], correctIndex: 1, explanation: '1 + 15/100 = 1,15.' },
      { id: 'alg1-q7', subjectId: 'maths-algebre', question: 'Au seuil de rentabilité, le bénéfice est égal à :', options: ['CF', '0', 'CA', 'P × v'], correctIndex: 1, explanation: 'CA = CT donc B = 0.' },
      { id: 'alg1-q8', subjectId: 'maths-algebre', question: 'Un bénéfice négatif signifie :', options: ['Une perte', 'Un seuil atteint', 'Une hausse des prix', 'Une erreur de calcul'], correctIndex: 0, explanation: 'Les coûts dépassent les recettes.' },
      { id: 'alg1-q9', subjectId: 'maths-algebre', question: 'Si x = 0 dans CT(x) = 80 000 + 500x, alors CT(0) représente :', options: ['Le prix de vente', 'Les coûts fixes', 'La marge', 'Le chiffre d’affaires'], correctIndex: 1, explanation: '80 000 FCFA sont dus même sans vente.' },
      { id: 'alg1-q10', subjectId: 'maths-algebre', question: 'La première étape indispensable d’une mise en équation est :', options: ['Diviser par 2', 'Définir clairement les inconnues et leurs unités', 'Tracer une parabole', 'Calculer la dérivée'], correctIndex: 1, explanation: 'Évite les confusions d’unités et de sens.' }
    ]
  },

  // =========================================================================
  // MATHS ALGÈBRE — CHAPITRE 2
  // =========================================================================
  {
    id: 'alg-ch2',
    subjectId: 'maths-algebre',
    order: 2,
    title: 'Espace vectoriel',
    readTimeMinutes: 15,
    introduction:
      'Dès qu’un gestionnaire manipule un panier de 3 ou 4 produits, un portefeuille d’actifs ou une liste de coûts mensuels, un simple nombre ne suffit plus : il faut manipuler des VECTEURS (x, y, z). Ce chapitre introduit de manière très concrète les espaces vectoriels (ℝ², ℝ³), les sous-espaces vectoriels, la combinaison linéaire, la liberté/dépendance linéaire, les bases et la dimension.',
    objectives: [
      'Effectuer les opérations sur les vecteurs de ℝⁿ (addition, multiplication par un scalaire).',
      'Vérifier si un sous-ensemble est un sous-espace vectoriel (3 conditions).',
      'Tester si une famille de vecteurs est libre ou liée (combinaison linéaire).',
      'Reconnaître une base et déterminer sa dimension.'
    ],
    sections: [
      {
        heading: 'I. Vecteurs et espace vectoriel ℝⁿ',
        paragraphs: [
          'Dans ℝ², un vecteur u = (x, y) est un couple de réels (par exemple les quantités de 2 marchandises en stock). Dans ℝ³, u = (x, y, z) est un triplet (3 agences ou 3 produits). Un espace vectoriel est un ensemble muni de deux opérations : l’addition interne (u + v) et la multiplication par un nombre réel λ (λ·u), respectant des règles naturelles (associativité, commutativité, vecteur nul 0, opposé −u, distributivité).',
          'Une combinaison linéaire de vecteurs u₁, u₂, ..., u_p est tout vecteur de la forme α₁u₁ + α₂u₂ + ... + α_pu_p où α₁, ..., α_p sont des nombres réels.'
        ]
      },
      {
        heading: 'II. Sous-espace vectoriel (SEV)',
        paragraphs: [
          'Une partie F de ℝⁿ est un sous-espace vectoriel si et seulement si elle vérifie trois conditions rapides :\n1. Non-vacuité : le vecteur nul 0 appartient à F.\n2. Stabilité par addition : si u ∈ F et v ∈ F, alors u + v ∈ F.\n3. Stabilité par multiplication scalaire : si u ∈ F et λ ∈ ℝ, alors λ·u ∈ F.',
          'Astuce pratique : dans ℝ², toute droite passant par l’origine (ax + by = 0) est un SEV. Une droite qui ne passe pas par l’origine (ex. x + y = 5) n’est PAS un SEV car (0, 0) n’y appartient pas !'
        ]
      },
      {
        heading: 'III. Famille libre, génératrice, base et dimension',
        paragraphs: [
          'Une famille {u₁, ..., u_p} est LIBRE (vecteurs linéairement indépendants) si la seule façon d’obtenir le vecteur nul par combinaison linéaire est de prendre tous les coefficients égaux à zéro (α₁u₁ + ... + α_pu_p = 0 ⇒ α₁ = ... = α_p = 0). Sinon, elle est LIÉE (au moins un vecteur est redondant : il s’écrit avec les autres).',
          'Une BASE de ℝⁿ est une famille à la fois libre et génératrice. Elle compte toujours exactement n vecteurs : c’est la DIMENSION de l’espace (dim ℝ² = 2, dim ℝ³ = 3). La base canonique de ℝ² est {(1, 0), (0, 1)} ; celle de ℝ³ est {(1, 0, 0), (0, 1, 0), (0, 0, 1)}.'
        ]
      }
    ],
    definitions: [
      { term: 'Combinaison linéaire', meaning: 'Somme pondérée α₁u₁ + ... + α_pu_p de vecteurs.' },
      { term: 'Sous-espace vectoriel (SEV)', meaning: 'Sous-ensemble non vide contenant 0 et stable par addition et multiplication par un scalaire.' },
      { term: 'Famille libre / liée', meaning: 'Libre : aucun vecteur n’est redondant. Liée : au moins un vecteur est combinaison linéaire des autres.' },
      { term: 'Base et dimension', meaning: 'Une base est une famille libre et génératrice ; son nombre de vecteurs est la dimension de l’espace.' }
    ],
    formulas: [
      { label: 'Test rapide de liberté de 2 vecteurs dans ℝ²', expression: 'u=(x₁, y₁) et v=(x₂, y₂) libres ⇔ det(u, v) = x₁y₂ − x₂y₁ ≠ 0', symbols: [{ symbol: 'det = 0', meaning: 'Vecteurs colinéaires (famille liée)' }] },
      { label: 'Combinaison linéaire dans ℝⁿ', expression: 'α₁·u₁ + α₂·u₂ + ... + α_p·u_p = 0', symbols: [{ symbol: 'α_i = 0 ∀i', meaning: 'Condition d’indépendance linéaire' }] }
    ],
    workedExamples: [
      {
        title: 'Vérifier qu’un ensemble budgétaire homogène est un SEV',
        statement: 'Soit F = {(x, y) ∈ ℝ² / 2x − y = 0}. Montrez que F est un sous-espace vectoriel de ℝ².',
        steps: [
          'Vecteur nul : 2(0) − 0 = 0, donc (0, 0) ∈ F.',
          'Stabilité par addition : si 2x₁ − y₁ = 0 et 2x₂ − y₂ = 0, alors 2(x₁+x₂) − (y₁+y₂) = 0+0 = 0 ⇒ u + v ∈ F.',
          'Stabilité par scalaire : 2(λx) − (λy) = λ(2x − y) = λ·0 = 0 ⇒ λu ∈ F.'
        ],
        result: 'F est bien un sous-espace vectoriel de ℝ² (dimension 1)'
      },
      {
        title: 'Tester si deux vecteurs de commandes forment une base de ℝ²',
        statement: 'Soit u = (2, 1) et v = (1, 3) représentant deux lots types de fournitures. Montrez que {u, v} est une base de ℝ² puis exprimez w = (5, 7) dans cette base.',
        steps: [
          'Déterminant : det(u, v) = 2×3 − 1×1 = 6 − 1 = 5 ≠ 0 ⇒ la famille est libre.',
          'Dans ℝ² (dimension 2), toute famille libre de 2 vecteurs est une base.',
          'Cherchons α, β tels que α(2,1) + β(1,3) = (5,7) : 2α + β = 5 et α + 3β = 7.',
          'Résolution : β = 5 − 2α ⇒ α + 3(5 − 2α) = 7 ⇒ −5α = −8 ⇒ α = 8/5 = 1,6 ; β = 5 − 3,2 = 1,8.'
        ],
        result: '{u, v} est une base de ℝ² ; w = 1,6u + 1,8v'
      },
      {
        title: 'Détecter une famille liée dans ℝ³',
        statement: 'Les vecteurs u₁ = (1, 2, 0), u₂ = (0, 1, 1) et u₃ = (2, 5, 1) sont-ils libres ou liés ?',
        steps: [
          'Remarquons que 2u₁ + u₂ = (2, 4, 0) + (0, 1, 1) = (2, 5, 1) = u₃.',
          'Donc 2u₁ + u₂ − u₃ = 0 avec des coefficients non tous nuls (2, 1, −1).',
          'Conclusion : la famille est LIÉE.'
        ],
        result: 'Famille liée (u₃ = 2u₁ + u₂)'
      }
    ],
    commonMistakes: [
      { mistake: 'Oublier de tester si le vecteur nul appartient au sous-ensemble.', why: 'C’est le test le plus rapide qui élimine immédiatement les ensembles comme x + y = 1.', tip: 'Remplace toujours toutes les variables par 0 en premier !' },
      { mistake: 'Dire qu’une famille de 4 vecteurs dans ℝ³ peut être libre.', why: 'Dans un espace de dimension n, toute famille de plus de n vecteurs est obligatoirement liée.', tip: 'Nb vecteurs > dimension ⇒ immédiatement liée.' },
      { mistake: 'Confondre base et simple famille génératrice.', why: 'Une famille génératrice peut contenir des vecteurs redondants.', tip: 'Base = Libre + Génératrice.' }
    ],
    tdExercise: {
      title: 'Sous-espace vectoriel et base dans ℝ³',
      scenario: 'On considère F = {(x, y, z) ∈ ℝ³ / x + y − z = 0} et les vecteurs e₁ = (1, 0, 1), e₂ = (0, 1, 1).',
      data: [{ label: 'Espace ambiant', value: 'ℝ³ (dim = 3)' }, { label: 'Équation de F', value: 'x + y − z = 0' }],
      questions: [
        'Montrer que F est un sous-espace vectoriel de ℝ³.',
        'Vérifier que e₁ et e₂ appartiennent à F et qu’ils forment une famille libre.',
        'Montrer que tout vecteur de F s’écrit comme combinaison linéaire de e₁ et e₂. En déduire dim(F).'
      ],
      correction: [
        '1. (0,0,0) vérifie 0+0−0=0. La combinaison linéaire de deux solutions donne encore 0 : F est donc un SEV.',
        '2. e₁ : 1+0−1=0 (∈ F). e₂ : 0+1−1=0 (∈ F). Si αe₁ + βe₂ = (0,0,0), alors (α, β, α+β) = (0,0,0) ⇒ α=0 et β=0 (libre).',
        '3. Pour tout (x, y, z) ∈ F, z = x + y, donc (x, y, x+y) = x(1,0,1) + y(0,1,1) = x·e₁ + y·e₂. Ainsi {e₁, e₂} est une base de F et dim(F) = 2.'
      ]
    },
    example: {
      title: 'Synthèse — Indépendance de deux vecteurs',
      context: 'Test par déterminant dans ℝ².',
      data: [{ label: 'Vecteurs', value: 'u = (2, 1), v = (1, 3)' }],
      calculation: ['det = 2×3 − 1×1 = 5 ≠ 0'],
      conclusion: 'Libre ⇒ forme une base de ℝ².'
    },
    takeaways: [
      'Un SEV contient toujours le vecteur nul 0 et est stable par + et ×λ.',
      'Si (0, 0) n’est pas dans l’ensemble, ce n’est jamais un SEV.',
      'Libre = seule la combinaison nulle (tous α_i = 0) donne 0.',
      'Dans ℝ², u et v sont libres ⇔ x₁y₂ − x₂y₁ ≠ 0.',
      'Dans ℝⁿ, toute famille de plus de n vecteurs est liée.',
      'Une base est une famille libre et génératrice.',
      'dim(ℝ²) = 2, dim(ℝ³) = 3, dim(ℝⁿ) = n.',
      'Tout vecteur de l’espace s’écrit de manière UNIQUE dans une base.'
    ],
    quizQuestions: [
      { id: 'alg2-q1', subjectId: 'maths-algebre', question: 'Lequel est un sous-espace vectoriel de ℝ² ?', options: ['x + y = 5', 'x − 3y = 0', 'x² + y² = 1', 'x ≥ 1'], correctIndex: 1, explanation: 'Contient (0,0) et linéaire homogène.' },
      { id: 'alg2-q2', subjectId: 'maths-algebre', question: 'Quelle est la dimension de ℝ³ ?', options: ['1', '2', '3', '9'], correctIndex: 2, explanation: 'Base canonique à 3 vecteurs.' },
      { id: 'alg2-q3', subjectId: 'maths-algebre', question: 'Les vecteurs u = (2, 4) et v = (1, 2) sont :', options: ['Libres', 'Liés (colinéaires)', 'Une base de ℝ²', 'Orthogonaux'], correctIndex: 1, explanation: 'u = 2v et det = 2×2 − 4×1 = 0.' },
      { id: 'alg2-q4', subjectId: 'maths-algebre', question: 'Une famille de 4 vecteurs dans ℝ³ est forcément :', options: ['Libre', 'Une base', 'Liée', 'Vide'], correctIndex: 2, explanation: '4 > dim(ℝ³) = 3.' },
      { id: 'alg2-q5', subjectId: 'maths-algebre', question: 'Une base est une famille :', options: ['Seulement libre', 'Seulement génératrice', 'À la fois libre et génératrice', 'Contenant 0'], correctIndex: 2, explanation: 'Définition fondamentale d’une base.' },
      { id: 'alg2-q6', subjectId: 'maths-algebre', question: 'Le vecteur nul seul forme une famille :', options: ['Libre', 'Liée', 'Base de ℝ²', 'Génératrice de ℝ³'], correctIndex: 1, explanation: '1·0 = 0 avec coefficient 1 ≠ 0.' },
      { id: 'alg2-q7', subjectId: 'maths-algebre', question: 'Dans ℝ², {(1,0), (0,1)} est appelée :', options: ['La base canonique', 'Une famille liée', 'La matrice identité', 'Le déterminant'], correctIndex: 0, explanation: 'Base standard de ℝ².' },
      { id: 'alg2-q8', subjectId: 'maths-algebre', question: 'Calculer 2(1, −3) + (4, 5) :', options: ['(6, −1)', '(5, 2)', '(6, 11)', '(2, −15)'], correctIndex: 0, explanation: '(2+4, −6+5) = (6, −1).' },
      { id: 'alg2-q9', subjectId: 'maths-algebre', question: 'Le déterminant de u=(3, 1) et v=(2, 4) vaut :', options: ['10', '14', '6', '−10'], correctIndex: 0, explanation: '3×4 − 1×2 = 10.' },
      { id: 'alg2-q10', subjectId: 'maths-algebre', question: 'Quel condition échoue en premier pour {(x, y) / x·y = 0} ?', options: ['Contient (0,0)', 'Stabilité par addition', 'Stabilité par scalaire', 'Dimension'], correctIndex: 1, explanation: '(1,0) et (0,1) sont dedans, mais leur somme (1,1) a 1×1 = 1 ≠ 0.' }
    ]
  }
];
