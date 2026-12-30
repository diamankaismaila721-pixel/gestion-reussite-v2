import { QuizQuestion, SubjectId } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // 1. COMPTABILITÉ GÉNÉRALE — SYSCOHADA RÉVISÉ (10 questions)
  // =========================================================================
  {
    id: 'compta-1',
    subjectId: 'comptabilite',
    question: 'Une boutique de vêtements achète un présentoir durable à crédit pour 1 200 000 FCFA. Quelle est la conséquence sur son bilan ?',
    options: [
      'L’actif augmente de 1 200 000 FCFA et le passif augmente de 1 200 000 FCFA',
      'L’actif diminue de 1 200 000 FCFA et le passif reste inchangé',
      'Seul le compte de résultat est modifié',
      'L’actif augmente de 1 200 000 FCFA et les capitaux propres augmentent de 1 200 000 FCFA'
    ],
    correctIndex: 0,
    explanation: 'Le présentoir est une immobilisation (classe 2) qui entre à l’Actif, et l’achat à crédit crée une dette fournisseur (481) au Passif. Le bilan reste équilibré.'
  },
  {
    id: 'compta-2',
    subjectId: 'comptabilite',
    question: 'Un client paie par virement bancaire une facture de 650 000 FCFA qu’il devait à la PME. Quel compte SYSCOHADA est débité ?',
    options: [
      '411 Clients',
      '521 Banques locales',
      '701 Ventes de marchandises',
      '401 Fournisseurs'
    ],
    correctIndex: 1,
    explanation: 'En SYSCOHADA révisé, le compte 521 Banques locales (Actif) augmente : il est donc débité. En contrepartie, 411 Clients est crédité.'
  },
  {
    id: 'compta-3',
    subjectId: 'comptabilite',
    question: 'À la fin de l’exercice, une boulangerie réalise 95 000 000 FCFA de produits (classe 7) et 78 500 000 FCFA de charges (classe 6). Quel est son résultat ?',
    options: [
      'Une perte de 16 500 000 FCFA',
      'Un bénéfice de 173 500 000 FCFA',
      'Un bénéfice de 16 500 000 FCFA',
      'Un résultat nul'
    ],
    correctIndex: 2,
    explanation: 'Résultat = Produits − Charges = 95 000 000 − 78 500 000 = +16 500 000 FCFA (compte 131 Résultat net : bénéfice).'
  },
  {
    id: 'compta-4',
    subjectId: 'comptabilite',
    question: 'Une PME possède un actif total de 55 000 000 FCFA et des dettes de 21 000 000 FCFA. Quel est le montant de ses capitaux propres ?',
    options: [
      '76 000 000 FCFA',
      '34 000 000 FCFA',
      '21 000 000 FCFA',
      '27 500 000 FCFA'
    ],
    correctIndex: 1,
    explanation: 'Actif = Capitaux propres + Dettes. Donc Capitaux propres = 55 000 000 − 21 000 000 = 34 000 000 FCFA.'
  },
  {
    id: 'compta-5',
    subjectId: 'comptabilite',
    question: 'Dans le plan comptable SYSCOHADA révisé, à quelle classe appartiennent les comptes 401 « Fournisseurs » et 411 « Clients » ?',
    options: [
      'Classe 2 (Actif immobilisé)',
      'Classe 3 (Stocks)',
      'Classe 4 (Comptes de tiers)',
      'Classe 5 (Comptes de trésorerie)'
    ],
    correctIndex: 2,
    explanation: 'Les comptes 401 (Fournisseurs d’exploitation) et 411 (Clients) appartiennent à la classe 4 (Comptes de tiers).'
  },
  {
    id: 'compta-6',
    subjectId: 'comptabilite',
    question: 'Un camion de livraison (245 Matériel de transport) acheté 15 000 000 FCFA HT est amorti en linéaire sur 5 ans. Quelle est son annuité ?',
    options: [
      '1 500 000 FCFA par an',
      '3 000 000 FCFA par an',
      '3 750 000 FCFA par an',
      '7 500 000 FCFA par an'
    ],
    correctIndex: 1,
    explanation: 'Annuité linéaire = 15 000 000 ÷ 5 = 3 000 000 FCFA/an (Débit 6813 / Crédit 2845 Amortissements du matériel de transport).'
  },
  {
    id: 'compta-7',
    subjectId: 'comptabilite',
    question: 'Dans quel document comptable enregistre-t-on les écritures de la boutique dans l’ordre chronologique, jour par jour ?',
    options: [
      'Le livre-journal',
      'Le bilan',
      'Le compte de résultat',
      'Le tableau des flux de trésorerie'
    ],
    correctIndex: 0,
    explanation: 'Le livre-journal enregistre chronologiquement chaque opération, tandis que le grand livre les classe ensuite par compte.'
  },
  {
    id: 'compta-8',
    subjectId: 'comptabilite',
    question: 'Une librairie enregistre une vente de marchandises au comptant par mobile money. Quel compte SYSCOHADA est crédité ?',
    options: [
      '551 Monnaie électronique',
      '601 Achats de marchandises',
      '701 Ventes de marchandises',
      '401 Fournisseurs'
    ],
    correctIndex: 2,
    explanation: 'Une vente de marchandises est un produit : on crédite 701 Ventes de marchandises (et on débite 551 Monnaie électronique).'
  },
  {
    id: 'compta-9',
    subjectId: 'comptabilite',
    question: 'Où apparaissent les emprunts bancaires à long terme (compte 162) dans le bilan SYSCOHADA révisé ?',
    options: [
      'À l’actif immobilisé',
      'À l’actif circulant',
      'Au passif dans les ressources durables (dettes financières)',
      'Dans les charges de personnel'
    ],
    correctIndex: 2,
    explanation: 'Le compte 162 Emprunts et dettes auprès des établissements de crédit est une ressource durable (classe 1) du Passif.'
  },
  {
    id: 'compta-10',
    subjectId: 'comptabilite',
    question: 'En SYSCOHADA révisé, quel compte enregistre la TVA collectée sur une vente de marchandises ?',
    options: [
      '4431 État, TVA facturée sur ventes',
      '4452 État, TVA récupérable sur achats',
      '521 Banques locales',
      '411 Clients'
    ],
    correctIndex: 0,
    explanation: '4431 enregistre la TVA facturée (collectée) sur les ventes ; 4452 enregistre la TVA récupérable sur les achats.'
  },

  // =========================================================================
  // 2. MATHÉMATIQUES — ANALYSE & STATISTIQUES (remapped + new)
  // =========================================================================
  {
    id: 'maths-1',
    subjectId: 'maths-analyse',
    question: 'Une boutique place 6 000 € à intérêts simples au taux annuel de 4 % pendant 6 mois. Quels intérêts perçoit-elle ?',
    options: [
      '240 €',
      '120 €',
      '60 €',
      '144 €'
    ],
    correctIndex: 1,
    explanation: 'I = C × t × (n/12) = 6 000 × 0,04 × (6/12) = 240 × 0,5 = 120 €.'
  },
  {
    id: 'maths-2',
    subjectId: 'maths-analyse',
    question: 'Une PME place 10 000 € à intérêts composés à 5 % par an pendant 2 ans. Quelle est la valeur acquise ?',
    options: [
      '11 000 €',
      '10 500 €',
      '11 025 €',
      '11 250 €'
    ],
    correctIndex: 2,
    explanation: 'Cn = 10 000 × (1 + 0,05)² = 10 000 × 1,1025 = 11 025 €. Les 25 € supplémentaires correspondent aux intérêts de l’intérêt de la 1re année.'
  },
  {
    id: 'maths-3',
    subjectId: 'statistiques',
    question: 'Le chiffre d’affaires d’un restaurant passe de 80 000 € à 100 000 €. Quel est le taux d’évolution ?',
    options: [
      '+20 %',
      '+25 %',
      '+15 %',
      '+30 %'
    ],
    correctIndex: 1,
    explanation: 'Taux = [(100 000 − 80 000) ÷ 80 000] × 100 = (20 000 ÷ 80 000) × 100 = +25 %.'
  },
  {
    id: 'maths-4',
    subjectId: 'statistiques',
    question: 'Un article subit une hausse de 10 % puis une remise de 10 %. Quel est son prix final par rapport au prix initial ?',
    options: [
      'Identique au prix initial',
      '1 % moins cher',
      '1 % plus cher',
      '2 % moins cher'
    ],
    correctIndex: 1,
    explanation: 'Coefficient global = 1,10 × 0,90 = 0,99, soit une baisse globale de 1 %. Deux pourcentages opposés ne se compensent pas.'
  },
  {
    id: 'maths-5',
    subjectId: 'statistiques',
    question: 'Les ventes mensuelles d’un vendeur sont : 12, 15, 18, 22 et 95 contrats. Quel indicateur résume le mieux sa performance habituelle ?',
    options: [
      'La médiane (18 contrats)',
      'La moyenne (32,4 contrats)',
      'L’étendue (83 contrats)',
      'La somme (162 contrats)'
    ],
    correctIndex: 0,
    explanation: 'La valeur extrême 95 tire fortement la moyenne vers le haut. La médiane (18) n’est pas sensible aux valeurs aberrantes.'
  },
  {
    id: 'maths-6',
    subjectId: 'statistiques',
    question: 'Quel coefficient multiplicateur correspond à une remise commerciale de 15 % sur une commande ?',
    options: [
      '1,15',
      '0,15',
      '0,85',
      '0,75'
    ],
    correctIndex: 2,
    explanation: 'Pour une baisse de 15 %, CM = 1 − (15 ÷ 100) = 0,85.'
  },
  {
    id: 'maths-7',
    subjectId: 'statistiques',
    question: 'Deux magasins ont la même moyenne de ventes (200 articles/jour). Le magasin A a un écart-type de 8 et le magasin B de 45. Que peut-on dire ?',
    options: [
      'Les ventes du magasin A sont plus régulières',
      'Les ventes du magasin B sont plus régulières',
      'Le magasin B vend forcément plus sur l’année',
      'Les deux magasins ont la même dispersion'
    ],
    correctIndex: 0,
    explanation: 'Plus l’écart-type est faible, plus les données sont groupées autour de la moyenne : l’activité du magasin A est donc plus stable.'
  },
  {
    id: 'maths-8',
    subjectId: 'statistiques',
    question: 'Une agence réalise 30 ventes de produits A (à 100 €) et 10 ventes de produits B (à 300 €). Quel est le prix moyen d’une vente ?',
    options: [
      '200 €',
      '150 €',
      '175 €',
      '225 €'
    ],
    correctIndex: 1,
    explanation: 'Moyenne pondérée = (30×100 + 10×300) ÷ (30+10) = (3 000 + 3 000) ÷ 40 = 6 000 ÷ 40 = 150 €.'
  },
  {
    id: 'maths-9',
    subjectId: 'statistiques',
    question: 'Sur un marché de 500 clients, 200 achètent en ligne. Quelle est la probabilité qu’un client tiré au hasard achète en ligne ?',
    options: [
      '0,20',
      '0,40',
      '0,50',
      '0,60'
    ],
    correctIndex: 1,
    explanation: 'P = cas favorables ÷ cas possibles = 200 ÷ 500 = 0,40 (soit 40 %).'
  },
  {
    id: 'ana-1',
    subjectId: 'maths-analyse',
    question: 'Soit f(x) = −2x² + 12x − 5 représentant un bénéfice. Pour quelle quantité x le bénéfice est-il maximal ?',
    options: ['x = 3', 'x = 6', 'x = 12', 'x = 2'],
    correctIndex: 0,
    explanation: 'f′(x) = −4x + 12 = 0 ⇒ x = 3. Comme f″(x) = −4 < 0 (concave), c’est bien un maximum.'
  },
  {
    id: 'ana-2',
    subjectId: 'maths-analyse',
    question: 'Une fonction f de deux variables admet un point critique où f″xx > 0 et la hessienne Δ = f″xx·f″yy − (f″xy)² > 0. Ce point est :',
    options: ['Un minimum local', 'Un maximum local', 'Un point selle', 'Impossible à savoir'],
    correctIndex: 0,
    explanation: 'Δ > 0 et f″xx > 0 caractérisent un minimum local (fonction localement convexe).'
  },
  {
    id: 'ana-3',
    subjectId: 'maths-analyse',
    question: 'Quel est le développement limité d’ordre 1 de f(x) = eˣ au voisinage de 0 ?',
    options: ['1 + x + o(x)', 'x + o(x)', '1 − x + o(x)', '1 + x² + o(x²)'],
    correctIndex: 0,
    explanation: 'f(0) = 1 et f′(0) = 1, donc eˣ = 1 + x + o(x).'
  },
  {
    id: 'ana-4',
    subjectId: 'maths-analyse',
    question: 'Dans la méthode du Lagrangien L(x, y, λ) = U(x, y) − λ(px·x + py·y − R), que représente λ économiquement ?',
    options: ['L’utilité marginale du revenu', 'Le prix du bien x', 'La quantité totale produite', 'La variance'],
    correctIndex: 0,
    explanation: 'Le multiplicateur λ mesure la variation de l’utilité optimale quand le budget R augmente d’une unité.'
  },
  {
    id: 'ana-5',
    subjectId: 'maths-analyse',
    question: 'Une suite géométrique a U0 = 500 000 FCFA et raison q = 1,04. Quelle est la valeur de U2 ?',
    options: ['540 800 FCFA', '540 000 FCFA', '520 000 FCFA', '580 000 FCFA'],
    correctIndex: 0,
    explanation: 'U2 = 500 000 × (1,04)² = 500 000 × 1,0816 = 540 800 FCFA.'
  },
  {
    id: 'ana-6',
    subjectId: 'maths-analyse',
    question: 'Quand une fonction deux fois dérivable est-elle convexe sur un intervalle I ?',
    options: ['Lorsque f″(x) ≥ 0 sur I', 'Lorsque f″(x) ≤ 0 sur I', 'Lorsque f(x) = 0', 'Lorsque f′(x) < 0'],
    correctIndex: 0,
    explanation: 'Une dérivée seconde positive ou nulle indique une courbe tournée vers le haut (convexe).'
  },

  // =========================================================================
  // 2b. MATHÉMATIQUES — ALGÈBRE (8 questions)
  // =========================================================================
  {
    id: 'alg-1',
    subjectId: 'maths-algebre',
    question: 'Quel est le déterminant de la matrice A = [[3, 2], [1, 4]] ?',
    options: ['10', '14', '12', '8'],
    correctIndex: 0,
    explanation: 'det(A) = (3 × 4) − (2 × 1) = 12 − 2 = 10.'
  },
  {
    id: 'alg-2',
    subjectId: 'maths-algebre',
    question: 'Si une matrice carrée A a det(A) = 0, que peut-on affirmer ?',
    options: ['Elle n’est pas inversible', 'Elle est toujours égale à la matrice identité', 'Son système AX = B a toujours une solution unique', 'Elle est symétrique'],
    correctIndex: 0,
    explanation: 'Une matrice carrée est inversible si et seulement si son déterminant est non nul.'
  },
  {
    id: 'alg-3',
    subjectId: 'maths-algebre',
    question: 'Pour pouvoir calculer le produit matriciel A × B (A de taille 2×3 et B de taille p×4), quelle doit être la valeur de p ?',
    options: ['p = 3', 'p = 2', 'p = 4', 'p = 1'],
    correctIndex: 0,
    explanation: 'Le nombre de colonnes de A (3) doit être égal au nombre de lignes de B (p = 3).'
  },
  {
    id: 'alg-4',
    subjectId: 'maths-algebre',
    question: 'Une boutique vend 2 produits (x et y) : x + y = 30 et 2x + 5y = 90. Que vaut y ?',
    options: ['10', '20', '15', '12'],
    correctIndex: 0,
    explanation: 'x = 30 − y ⇒ 2(30 − y) + 5y = 90 ⇒ 60 + 3y = 90 ⇒ y = 10 (et x = 20).'
  },
  {
    id: 'alg-5',
    subjectId: 'maths-algebre',
    question: 'Dans ℝ², les vecteurs u = (2, 1) et v = (4, 2) sont :',
    options: ['Liés (colinéaires)', 'Libres (base de ℝ²)', 'Orthogonaux', 'Nuls'],
    correctIndex: 0,
    explanation: 'v = 2u : les deux vecteurs sont proportionnels, donc la famille est liée.'
  },
  {
    id: 'alg-6',
    subjectId: 'maths-algebre',
    question: 'Si AX = B avec A inversible, comment exprime-t-on le vecteur solution X ?',
    options: ['X = A⁻¹ × B', 'X = B × A⁻¹', 'X = B − A', 'X = det(A) × B'],
    correctIndex: 0,
    explanation: 'En multipliant à gauche par A⁻¹, on obtient A⁻¹AX = A⁻¹B, soit X = A⁻¹B.'
  },
  {
    id: 'alg-7',
    subjectId: 'maths-algebre',
    question: 'Quelle est la dimension de l’espace vectoriel ℝ³ ?',
    options: ['3', '2', '6', '9'],
    correctIndex: 0,
    explanation: 'Une base canonique de ℝ³ possède 3 vecteurs : {(1,0,0), (0,1,0), (0,0,1)}.'
  },
  {
    id: 'alg-8',
    subjectId: 'maths-algebre',
    question: 'Quel est le résultat de la transposée d’une matrice de taille 2 × 3 ?',
    options: ['Une matrice de taille 3 × 2', 'Une matrice de taille 2 × 3', 'Un nombre réel', 'Une matrice 2 × 2'],
    correctIndex: 0,
    explanation: 'La transposée échange les lignes et les colonnes : une matrice 2×3 devient 3×2.'
  },

  // =========================================================================
  // 3a. MICROÉCONOMIE (8 questions)
  // =========================================================================
  {
    id: 'eco-1',
    subjectId: 'microeconomie',
    question: 'Sur le marché des tomates en été, la récolte est exceptionnelle et l’offre dépasse largement la demande. Que se passe-t-il normalement ?',
    options: [
      'Le prix d’équilibre tend à baisser',
      'Le prix d’équilibre tend à doubler',
      'La demande devient instantanément nulle',
      'Le gouvernement interdit la vente'
    ],
    correctIndex: 0,
    explanation: 'En situation d’excédent d’offre, les vendeurs baissent leurs prix pour écouler leurs stocks jusqu’à atteindre un nouvel équilibre.'
  },
  {
    id: 'eco-2',
    subjectId: 'microeconomie',
    question: 'Le prix du pain augmente de 5 % et la quantité achetée dans la boulangerie baisse seulement de 0,5 %. Comment est la demande ?',
    options: [
      'Très élastique au prix',
      'Rigide (peu élastique au prix)',
      'Parfaitement élastique',
      'Proportionnelle au revenu'
    ],
    correctIndex: 1,
    explanation: 'L’élasticité-prix vaut −0,5 / 5 = −0,1. Comme |e| < 1, la demande est peu sensible au prix : le pain est un bien de première nécessité.'
  },
  {
    id: 'eco-3',
    subjectId: 'microeconomie',
    question: 'Une usine de meubles produit 100 chaises ou 500 chaises par mois. Le loyer de l’atelier reste identique. De quel type de coût s’agit-il ?',
    options: [
      'Un coût variable',
      'Un coût marginal',
      'Un coût fixe',
      'Une consommation intermédiaire variable'
    ],
    correctIndex: 2,
    explanation: 'Le loyer ne dépend pas du volume de production : c’est un coût fixe (contrairement au bois ou à la colle qui sont variables).'
  },
  {
    id: 'micro-4',
    subjectId: 'microeconomie',
    question: 'Qu’exprime le Taux Marginal de Substitution (TMS) entre deux biens X et Y ?',
    options: ['La quantité de Y que le consommateur abandonne pour obtenir 1 unité de X à utilité constante', 'Le prix du bien X divisé par le PIB', 'La taxe sur la valeur ajoutée', 'Le bénéfice du producteur'],
    correctIndex: 0,
    explanation: 'TMS = Umx / Umy = |ΔY / ΔX| le long d’une même courbe d’indifférence.'
  },
  {
    id: 'micro-5',
    subjectId: 'microeconomie',
    question: 'Sur un marché de concurrence pure et parfaite (CPP), à quelle condition le producteur maximise-t-il son profit ?',
    options: ['Prix = Coût marginal (P = Cm)', 'Prix = Coût fixe', 'Quantité = 0', 'Recette = TVA'],
    correctIndex: 0,
    explanation: 'En CPP, l’entreprise est preneuse de prix et produit jusqu’à ce que le coût de la dernière unité égale le prix du marché.'
  },
  {
    id: 'micro-6',
    subjectId: 'microeconomie',
    question: 'Selon la loi de l’utilité marginale décroissante, lorsque l’on consomme une unité supplémentaire d’un même bien :',
    options: ['La satisfaction supplémentaire apportée finit par diminuer', 'La satisfaction devient infinie', 'Le prix tombe à zéro', 'Le budget double'],
    correctIndex: 0,
    explanation: 'Le premier verre d’eau procure une grande utilité, le 5e beaucoup moins : l’Um décroît.'
  },
  {
    id: 'micro-7',
    subjectId: 'microeconomie',
    question: 'Dans le panier optimal du consommateur, quelle égalité est toujours vérifiée ?',
    options: ['TMS = Px / Py', 'Umx = Py', 'R = Px + Py', 'Q = P'],
    correctIndex: 0,
    explanation: 'À l’équilibre, la pente de la courbe d’indifférence (TMS) égale la pente de la droite de budget (Px / Py).'
  },
  {
    id: 'micro-8',
    subjectId: 'microeconomie',
    question: 'Un monopole désigne une structure de marché caractérisée par :',
    options: ['Un seul vendeur face à une multitude d’acheteurs', 'Un seul acheteur face à plusieurs vendeurs', 'Une infinité de vendeurs identiques', 'L’absence de prix'],
    correctIndex: 0,
    explanation: 'Le monopoleur est faiseur de prix (price maker) car il contrôle seul l’offre du marché.'
  },

  // =========================================================================
  // 3b. MACROÉCONOMIE (8 questions)
  // =========================================================================
  {
    id: 'eco-4',
    subjectId: 'macroeconomie',
    question: 'Un fabricant de jus de fruits vend pour 50 000 000 FCFA et achète pour 20 000 000 FCFA de fruits et bouteilles. Quelle est sa valeur ajoutée ?',
    options: [
      '70 000 000 FCFA',
      '30 000 000 FCFA',
      '20 000 000 FCFA',
      '50 000 000 FCFA'
    ],
    correctIndex: 1,
    explanation: 'Valeur ajoutée = Chiffre d’affaires − Consommations intermédiaires = 50 000 000 − 20 000 000 = 30 000 000 FCFA.'
  },
  {
    id: 'eco-5',
    subjectId: 'macroeconomie',
    question: 'Qu’est-ce que l’inflation dans une économie ?',
    options: [
      'La baisse continue du chômage',
      'La hausse générale et durable du niveau des prix',
      'L’augmentation des exportations d’un pays',
      'La réduction de la masse monétaire'
    ],
    correctIndex: 1,
    explanation: 'L’inflation correspond à une hausse durable de l’indice général des prix, ce qui diminue le pouvoir d’achat de la monnaie.'
  },
  {
    id: 'eco-6',
    subjectId: 'macroeconomie',
    question: 'Pour freiner une forte inflation en zone UEMOA, quel levier la banque centrale (BCEAO) utilise-t-elle principalement ?',
    options: [
      'Elle baisse fortement les impôts locaux',
      'Elle relève ses taux d’intérêt directeurs',
      'Elle augmente les salaires des entreprises privées',
      'Elle imprime davantage de billets'
    ],
    correctIndex: 1,
    explanation: 'Relever les taux directeurs renchérit le crédit, ce qui ralentit la demande et calme la hausse des prix.'
  },
  {
    id: 'eco-7',
    subjectId: 'macroeconomie',
    question: 'Quel indicateur macroéconomique additionne l’ensemble des valeurs ajoutées produites dans un pays sur une année ?',
    options: [
      'Le taux de marge',
      'Le solde commercial',
      'Le PIB (Produit Intérieur Brut)',
      'L’indice des prix à la consommation'
    ],
    correctIndex: 2,
    explanation: 'Le PIB mesure la richesse créée sur un territoire en additionnant les valeurs ajoutées des entreprises et administrations.'
  },
  {
    id: 'eco-8',
    subjectId: 'macroeconomie',
    question: 'Un pays baisse la TVA et finance de grands travaux publics pour soutenir la croissance. De quelle politique s’agit-il ?',
    options: [
      'Une politique budgétaire de relance',
      'Une politique monétaire restrictive',
      'Une politique de rigueur budgétaire',
      'Une dévaluation compétitive'
    ],
    correctIndex: 0,
    explanation: 'Agir sur les recettes fiscales (impôts) et les dépenses publiques relève de la politique budgétaire menée par l’État.'
  },
  {
    id: 'macro-6',
    subjectId: 'macroeconomie',
    question: 'Quelle différence distingue le PNB (ou RNB) du PIB du Sénégal ?',
    options: ['Le PNB ajoute les revenus nets des résidents sénégalais reçus de l’étranger et retire ceux versés à l’étranger', 'Le PNB ne compte que l’agriculture', 'Le PIB est toujours en euros', 'Aucune différence'],
    correctIndex: 0,
    explanation: 'Le PIB suit le territoire géographique ; le PNB (RNB) suit la nationalité/résidence des agents économiques.'
  },
  {
    id: 'macro-7',
    subjectId: 'macroeconomie',
    question: 'Dans le circuit économique, quelle équation traduit l’équilibre emplois-ressources en économie ouverte ?',
    options: ['PIB + M = C + I + G + X', 'PIB = C − I', 'X = M + C', 'I = S − G'],
    correctIndex: 0,
    explanation: 'Ressources disponibles (production + importations) = Emplois (consommation + investissement + dépenses publiques + exportations).'
  },
  {
    id: 'macro-8',
    subjectId: 'macroeconomie',
    question: 'Si le Sénégal exporte pour 3 000 milliards FCFA et importe pour 4 500 milliards FCFA, quel est son taux de couverture ?',
    options: ['66,7 % (déficit)', '150 % (excédent)', '100 % (équilibre)', '50 % (déficit)'],
    correctIndex: 0,
    explanation: 'Taux de couverture = (3 000 ÷ 4 500) × 100 = 66,7 %, soit un déficit commercial de 1 500 milliards FCFA.'
  },

  // =========================================================================
  // 4. DROIT DE L'ENTREPRISE (8 questions)
  // =========================================================================
  {
    id: 'droit-1',
    subjectId: 'droit',
    question: 'Deux sœurs veulent ouvrir une boutique en limitant leur risque financier au montant de leur apport, dans un cadre simple et classique. Quelle forme choisir ?',
    options: [
      'SARL (Société à Responsabilité Limitée)',
      'Entreprise Individuelle à deux',
      'SNC (Société en Nom Collectif)',
      'Association loi 1901'
    ],
    correctIndex: 0,
    explanation: 'La SARL accueille de 2 à 100 associés et limite la responsabilité de chacune à ses apports. L’EI est réservée à une seule personne.'
  },
  {
    id: 'droit-2',
    subjectId: 'droit',
    question: 'Quel est le capital social minimum légal pour créer une Société Anonyme (SA) ?',
    options: [
      '1 €',
      '7 500 €',
      '37 000 €',
      '100 000 €'
    ],
    correctIndex: 2,
    explanation: 'La SA est conçue pour les grandes entreprises (et l’entrée en bourse) : la loi exige un capital social d’au moins 37 000 €.'
  },
  {
    id: 'droit-3',
    subjectId: 'droit',
    question: 'À quel moment précis une société acquiert-elle la personnalité morale ?',
    options: [
      'Dès la signature du brouillon des statuts',
      'Lorsqu’elle réalise sa première vente',
      'Lors de son immatriculation au Registre du Commerce et des Sociétés (RCS)',
      'À l’ouverture du compte bancaire personnel du gérant'
    ],
    correctIndex: 2,
    explanation: 'C’est l’immatriculation au RCS (attestée par le Kbis) qui donne officiellement naissance à la société comme personne juridique.'
  },
  {
    id: 'droit-4',
    subjectId: 'droit',
    question: 'Un commerçant vend son local équipé à un repreneur. Lequel de ces éléments fait partie des éléments incorporels du fonds de commerce ?',
    options: [
      'Les rayonnages métalliques',
      'La clientèle et le nom commercial',
      'La caisse enregistreuse',
      'Le stock de marchandises'
    ],
    correctIndex: 1,
    explanation: 'La clientèle, le nom commercial, l’enseigne et le droit au bail sont incorporels. Le matériel et le mobilier sont corporels.'
  },
  {
    id: 'droit-5',
    subjectId: 'droit',
    question: 'Un fournisseur a volontairement menti sur les performances d’un logiciel pour pousser une PME à signer. Quel vice du consentement est en cause ?',
    options: [
      'Le dol',
      'La force majeure',
      'La prescription',
      'La clause pénale'
    ],
    correctIndex: 0,
    explanation: 'Le dol est une manœuvre frauduleuse (mensonge, dissimulation) destinée à tromper l’autre partie pour obtenir son consentement.'
  },
  {
    id: 'droit-6',
    subjectId: 'droit',
    question: 'Quelle forme juridique un créateur seul choisit-il souvent s’il veut une grande liberté dans la rédaction des statuts et être assimilé salarié ?',
    options: [
      'SASU',
      'EURL',
      'SNC',
      'SA'
    ],
    correctIndex: 0,
    explanation: 'La SASU (version unipersonnelle de la SAS) offre une grande souplesse statutaire et son président relève du régime général (assimilé salarié).'
  },
  {
    id: 'droit-7',
    subjectId: 'droit',
    question: 'Dans une SARL qui fait faillite avec 60 000 € de dettes, un associé a apporté 5 000 € au capital (sans commettre de faute de gestion). Combien risque-t-il de perdre ?',
    options: [
      '60 000 € sur ses biens personnels',
      '5 000 € maximum (le montant de son apport)',
      '30 000 € exactement',
      'Rien, la banque lui rembourse son apport'
    ],
    correctIndex: 1,
    explanation: 'En SARL, la responsabilité des associés est limitée au montant de leurs apports, sauf faute de gestion ou caution personnelle.'
  },
  {
    id: 'droit-8',
    subjectId: 'droit',
    question: 'Quel document officiel prouve l’existence juridique et l’identité d’une entreprise commerciale en France ?',
    options: [
      'Le devis signé',
      'L’extrait Kbis',
      'La fiche de paie',
      'La déclaration de TVA'
    ],
    correctIndex: 1,
    explanation: 'L’extrait Kbis est la « carte d’identité » officielle de l’entreprise délivrée par le greffe du tribunal de commerce.'
  },

  // =========================================================================
  // 5. MANAGEMENT ET ORGANISATION (8 questions)
  // =========================================================================
  {
    id: 'mgmt-1',
    subjectId: 'management',
    question: 'Selon Henri Fayol, que signifie l’acronyme POCCC qui décrit la fonction administrative du manager ?',
    options: [
      'Produire, Optimiser, Compter, Communiquer, Conclure',
      'Prévoir, Organiser, Commander, Coordonner, Contrôler',
      'Planifier, Offrir, Cibler, Créer, Convaincre',
      'Proposer, Ordonner, Consulter, Corriger, Capitaliser'
    ],
    correctIndex: 1,
    explanation: 'Fayol résume le métier de dirigeant en 5 verbes : Prévoir, Organiser, Commander, Coordonner et Contrôler.'
  },
  {
    id: 'mgmt-2',
    subjectId: 'management',
    question: 'Un café réalise son diagnostic SWOT et note l’arrivée d’une nouvelle ligne de métro juste devant sa porte. Dans quelle case va cette info ?',
    options: [
      'Force (interne)',
      'Faiblesse (interne)',
      'Opportunité (externe)',
      'Menace (externe)'
    ],
    correctIndex: 2,
    explanation: 'Une ligne de métro ne dépend pas du café (environnement externe) et va apporter de nouveaux clients : c’est une Opportunité.'
  },
  {
    id: 'mgmt-3',
    subjectId: 'management',
    question: 'Une directrice de magasin réunit toute l’équipe pour élaborer ensemble le planning d’été et décider des objectifs. Quel style de leadership applique-t-elle ?',
    options: [
      'Autoritaire',
      'Paternaliste',
      'Participatif',
      'Bureaucratique'
    ],
    correctIndex: 2,
    explanation: 'Dans le style participatif (Likert), le manager associe les équipes à la prise de décision et favorise la coopération.'
  },
  {
    id: 'mgmt-4',
    subjectId: 'management',
    question: 'Dans la pyramide des besoins de Maslow, offrir un CDI et des conditions de travail sûres répond à quel niveau de besoin ?',
    options: [
      'Besoin de sécurité',
      'Besoin d’accomplissement',
      'Besoin physiologique',
      'Besoin d’estime'
    ],
    correctIndex: 0,
    explanation: 'La stabilité de l’emploi, la rémunération régulière et la sécurité physique relèvent du 2e niveau : le besoin de sécurité.'
  },
  {
    id: 'mgmt-5',
    subjectId: 'management',
    question: 'Une PME vend trois gammes très différentes (cosmétiques, jouets, alimentation) et crée une branche autonome pour chacune. Quelle structure est-ce ?',
    options: [
      'Une structure divisionnelle',
      'Une structure fonctionnelle pure',
      'Une structure informelle',
      'Une structure solaire'
    ],
    correctIndex: 0,
    explanation: 'La structure divisionnelle découpe l’entreprise par produit, par type de client ou par zone géographique.'
  },
  {
    id: 'mgmt-6',
    subjectId: 'management',
    question: 'Quel est le principe majeur de l’Organisation Scientifique du Travail (OST) défendue par Frederick Taylor ?',
    options: [
      'Laisser chaque ouvrier inventer sa propre méthode',
      'La division poussée du travail entre conception et exécution',
      'Supprimer tout contrôle hiérarchique',
      'La semaine de travail de 20 heures'
    ],
    correctIndex: 1,
    explanation: 'Taylor sépare la conception des tâches (ingénieurs) de leur exécution (ouvriers) et spécialise chaque poste pour accroître la productivité.'
  },
  {
    id: 'mgmt-7',
    subjectId: 'management',
    question: 'Dans le diagnostic SWOT d’une boulangerie, le fait qu’elle n’ait pas de site web alors que ses clients commandent en ligne est :',
    options: [
      'Une faiblesse',
      'Une force',
      'Une opportunité',
      'Un coût variable'
    ],
    correctIndex: 0,
    explanation: 'L’absence de site web est un manque interne à l’entreprise : elle se classe dans les Faiblesses.'
  },
  {
    id: 'mgmt-8',
    subjectId: 'management',
    question: 'Selon Henry Mintzberg, un directeur qui négocie un accord avec le syndicat de l’usine joue avant tout un rôle :',
    options: [
      'Décisionnel',
      'Uniquement comptable',
      'Technique de production',
      'Académique'
    ],
    correctIndex: 0,
    explanation: 'Mintzberg classe le rôle de négociateur et de régulateur parmi les rôles décisionnels du manager.'
  },
  {
    id: 'mgmt-9',
    subjectId: 'management',
    question: '[TD] Dans une entreprise de BTP à Dakar, chaque ingénieur reçoit ses directives à la fois du directeur technique et du chef de chantier du projet autoroute. Quelle est cette structure ?',
    options: ['Structure matricielle', 'Structure simple', 'Structure fonctionnelle pure', 'Structure divisionnelle'],
    correctIndex: 0,
    explanation: 'La double ligne d’autorité (métier + projet) caractérise une structure matricielle.'
  },
  {
    id: 'mgmt-10',
    subjectId: 'management',
    question: 'Dans la chaîne de valeur de Porter, la logistique externe, la production et le SAV sont des activités :',
    options: ['Principales', 'De soutien', 'Hors exploitation', 'Fiscales'],
    correctIndex: 0,
    explanation: 'Les 5 activités principales créent directement le produit/service livré au client.'
  },

  // =========================================================================
  // 6. COMMUNICATION & ANGLAIS DES AFFAIRES (8 questions)
  // =========================================================================
  {
    id: 'com-1',
    subjectId: 'communication',
    question: 'Dans le schéma de communication de Shannon et Weaver, que désigne un « bruit » ?',
    options: [
      'Uniquement un volume sonore élevé',
      'Tout obstacle qui perturbe ou déforme le message transmis',
      'La signature en bas d’un email',
      'La réponse positive du client'
    ],
    correctIndex: 1,
    explanation: 'Un bruit peut être technique (mauvais réseau), sémantique (jargon incompris) ou psychologique (manque d’attention).'
  },
  {
    id: 'com-2',
    subjectId: 'communication',
    question: 'Un chef d’équipe demande à son collaborateur de reformuler les consignes. Quel est l’objectif principal ?',
    options: [
      'Obtenir du feedback pour vérifier la bonne compréhension',
      'Créer un bruit dans le canal',
      'Faire de la communication externe',
      'Remplacer le contrat de travail'
    ],
    correctIndex: 0,
    explanation: 'La reformulation provoque un feedback (rétroaction) qui évite les malentendus avant de passer à l’action.'
  },
  {
    id: 'com-3',
    subjectId: 'communication',
    question: 'En anglais des affaires, que signifie le mot « Turnover » ?',
    options: [
      'Le chiffre d’affaires',
      'La facture impayée',
      'Le délai de livraison',
      'Le salaire net'
    ],
    correctIndex: 0,
    explanation: 'En contexte financier britannique, « turnover » désigne le chiffre d’affaires (aux États-Unis on dit aussi « revenue »).'
  },
  {
    id: 'com-4',
    subjectId: 'communication',
    question: 'Quel email professionnel en anglais utilisez-vous pour envoyer une facture à un fournisseur ?',
    options: [
      'Please find attached invoice #402.',
      'Please find attached receipt paper #402.',
      'Give me money for bill #402 now.',
      'Look at this deadline #402.'
    ],
    correctIndex: 0,
    explanation: '« Please find attached... » est la formule standard polie et « invoice » signifie facture.'
  },
  {
    id: 'com-5',
    subjectId: 'communication',
    question: 'Laquelle de ces actions relève de la communication INTERNE dans un supermarché ?',
    options: [
      'Diffuser une publicité à la radio locale',
      'Publier le bilan social et les nouveaux horaires sur l’intranet',
      'Envoyer un communiqué de presse à un journal',
      'Lancer une campagne promotionnelle sur Instagram'
    ],
    correctIndex: 1,
    explanation: 'La communication interne s’adresse aux collaborateurs de l’entreprise (intranet, note de service, réunion d’équipe).'
  },
  {
    id: 'com-6',
    subjectId: 'communication',
    question: 'Que signifie l’expression anglaise « deadline » dans un projet d’entreprise ?',
    options: [
      'La date limite / échéance',
      'La ligne de crédit bancaire',
      'Le taux de marge',
      'Le siège social'
    ],
    correctIndex: 0,
    explanation: 'Une « deadline » est l’échéance à laquelle une tâche ou un livrable doit être terminé.'
  },
  {
    id: 'com-7',
    subjectId: 'communication',
    question: 'Vous commencez un email formel par « Dear Ms Martin, ». Quelle formule de politesse finale convient le mieux ?',
    options: [
      'See you soon,',
      'Yours sincerely,',
      'Lots of love,',
      'Hey there,'
    ],
    correctIndex: 1,
    explanation: 'Lorsqu’on connaît le nom de la personne (Dear Ms Martin), on termine en anglais formel par « Yours sincerely » (ou « Best regards »).'
  },
  {
    id: 'com-8',
    subjectId: 'communication',
    question: 'Quel comportement caractérise une communication assertive face à un client mécontent ?',
    options: [
      'Écouter calmement, reconnaître le problème et proposer une solution claire',
      'Répondre sèchement pour montrer son autorité',
      'Accepter tous les torts sans vérifier les faits',
      'Couper la parole pour finir l’appel vite'
    ],
    correctIndex: 0,
    explanation: 'L’assertivité consiste à s’affirmer avec respect et calme, sans être ni passif ni agressif.'
  },

  // =========================================================================
  // 7. INFORMATIQUE ET EXCEL (8 questions)
  // =========================================================================
  {
    id: 'info-1',
    subjectId: 'informatique',
    question: 'Dans Excel, vous calculez le prix TTC en multipliant B2 par le taux de TVA placé en E1. Pour recopier la formule vers le bas sans déplacer E1, que faut-il écrire ?',
    options: [
      '=B2*(1+E1)',
      '=B2*(1+$E$1)',
      '=$B$2*(1+E1)',
      '=B2*(1+#E#1)'
    ],
    correctIndex: 1,
    explanation: 'Le symbole $ fige la colonne et la ligne ($E$1 = référence absolue) : la cellule du taux de TVA ne bougera pas lors de la recopie.'
  },
  {
    id: 'info-2',
    subjectId: 'informatique',
    question: 'Quelle formule Excel affiche « Remise » si la vente en B2 dépasse 500 €, sinon « Tarif normal » ?',
    options: [
      '=SI(B2>500; "Remise"; "Tarif normal")',
      '=SOMME(B2>500; "Remise"; "Tarif normal")',
      '=NB.SI(B2; ">500"; "Remise")',
      '=RECHERCHEV(B2; 500; "Remise")'
    ],
    correctIndex: 0,
    explanation: 'La fonction =SI(condition; valeur_si_vrai; valeur_si_faux) permet de tester un critère et de renvoyer le texte adapté.'
  },
  {
    id: 'info-3',
    subjectId: 'informatique',
    question: 'Une responsable souhaite connaître le nombre de factures portant la mention « Impayée » dans la plage C2:C100. Quelle fonction utiliser ?',
    options: [
      '=SOMME.SI(C2:C100; "Impayée")',
      '=NB.SI(C2:C100; "Impayée")',
      '=MOYENNE(C2:C100)',
      '=MAX(C2:C100)'
    ],
    correctIndex: 1,
    explanation: 'NB.SI compte le nombre de cellules répondant à un critère précis (ici le mot « Impayée »).'
  },
  {
    id: 'info-4',
    subjectId: 'informatique',
    question: 'Dans la formule =RECHERCHEV(A2; Catalogue!A:C; 3; FAUX), à quoi sert l’argument FAUX ?',
    options: [
      'À ignorer les erreurs de frappe',
      'À exiger une correspondance exacte du code produit',
      'À trier le tableau par ordre décroissant',
      'À masquer le résultat à l’impression'
    ],
    correctIndex: 1,
    explanation: 'FAUX force Excel à chercher la référence exacte de A2 (essentiel pour un code produit ou un matricule salarié).'
  },
  {
    id: 'info-5',
    subjectId: 'informatique',
    question: 'Quel outil Excel permet de regrouper et résumer en quelques clics 5 000 lignes de ventes par ville et par mois ?',
    options: [
      'La mise en forme italique',
      'Le Tableau Croisé Dynamique (TCD)',
      'La correction orthographique',
      'Le figement des volets'
    ],
    correctIndex: 1,
    explanation: 'Le Tableau Croisé Dynamique synthétise rapidement de gros volumes de données sans écrire de formules complexes.'
  },
  {
    id: 'info-6',
    subjectId: 'informatique',
    question: 'Un salarié reçoit un email urgent imitant sa banque lui demandant ses identifiants. De quelle menace s’agit-il ?',
    options: [
      'Le phishing (hameçonnage)',
      'La sauvegarde incrémentale',
      'La défragmentation',
      'Le publipostage'
    ],
    correctIndex: 0,
    explanation: 'Le phishing utilise un message trompeur pour voler des identifiants ou données bancaires.'
  },
  {
    id: 'info-7',
    subjectId: 'informatique',
    question: 'Que permet la touche raccourci F4 quand le curseur est sur une référence de cellule comme E1 dans Excel ?',
    options: [
      'Supprimer la feuille',
      'Transformer E1 en référence absolue ($E$1)',
      'Ouvrir un graphique circulaire',
      'Enregistrer en PDF'
    ],
    correctIndex: 1,
    explanation: 'F4 ajoute ou alterne les symboles $ ($E$1, E$1, $E1, E1) très rapidement dans une formule.'
  },
  {
    id: 'info-8',
    subjectId: 'informatique',
    question: 'Que signifie le sigle RGPD pour une boutique e-commerce qui collecte les adresses email de ses clients ?',
    options: [
      'Règlement Général sur la Protection des Données',
      'Rapport de Gestion des Produits Durables',
      'Registre Global des Paiements Directs',
      'Réseau Gratuit de Partage de Documents'
    ],
    correctIndex: 0,
    explanation: 'Le RGPD encadre la collecte, le stockage et le consentement liés aux données personnelles des citoyens européens.'
  },

  // =========================================================================
  // 8. MARKETING (8 questions)
  // =========================================================================
  {
    id: 'mkt-1',
    subjectId: 'marketing',
    question: 'Quels sont les 4P du mix marketing classique ?',
    options: [
      'Produit, Prix, Distribution (Place), Communication (Promotion)',
      'Produit, Profit, Personnel, Publicité',
      'Partenaire, Prix, Promotion, Pouvoir',
      'Planification, Production, Prix, Partage'
    ],
    correctIndex: 0,
    explanation: 'Les 4P viennent de l’anglais : Product (Produit), Price (Prix), Place (Distribution) et Promotion (Communication).'
  },
  {
    id: 'mkt-2',
    subjectId: 'marketing',
    question: 'Une marque de smartphones lance un modèle innovant à un prix très élevé pour cibler les passionnés et affirmer son image haut de gamme. Quelle stratégie applique-t-elle ?',
    options: [
      'La stratégie de pénétration',
      'La stratégie d’écrémage',
      'La stratégie d’alignement',
      'La stratégie de déstockage'
    ],
    correctIndex: 1,
    explanation: 'L’écrémage consiste à fixer un prix élevé au lancement pour maximiser la marge unitaire et valoriser l’image de marque.'
  },
  {
    id: 'mkt-3',
    subjectId: 'marketing',
    question: 'Une chaîne de boulangeries interroge 1 200 passants avec un questionnaire fermé pour estimer la part de clients prêts à payer 4 € un sandwich. C’est une étude :',
    options: [
      'Qualitative',
      'Quantitative',
      'Comptable',
      'Juridique'
    ],
    correctIndex: 1,
    explanation: 'Une étude quantitative s’appuie sur un large échantillon et des chiffres pour mesurer des comportements (« combien ? »).'
  },
  {
    id: 'mkt-4',
    subjectId: 'marketing',
    question: 'Une PME réalise 300 000 € de chiffre d’affaires sur un marché local estimé à 2 000 000 €. Quelle est sa part de marché en valeur ?',
    options: [
      '10 %',
      '15 %',
      '20 %',
      '25 %'
    ],
    correctIndex: 1,
    explanation: 'Part de marché = (300 000 ÷ 2 000 000) × 100 = 15 %.'
  },
  {
    id: 'mkt-5',
    subjectId: 'marketing',
    question: 'Un fabricant de miel vend directement ses pots aux clients sur un stand de marché, sans intermédiaire. Quel canal de distribution utilise-t-il ?',
    options: [
      'Le canal direct',
      'Le canal long',
      'Le canal grossiste',
      'La franchise internationale'
    ],
    correctIndex: 0,
    explanation: 'Le canal direct (ou ultra-court) relie directement le producteur au consommateur final.'
  },
  {
    id: 'mkt-6',
    subjectId: 'marketing',
    question: 'Dans le cycle de vie d’un produit, à quelle phase les ventes plafonnent-elles et la concurrence devient-elle très intense ?',
    options: [
      'Lancement',
      'Croissance',
      'Maturité',
      'Conception'
    ],
    correctIndex: 2,
    explanation: 'En phase de maturité, le marché est équipé : les ventes se stabilisent et les marques se battent sur les promotions et la fidélisation.'
  },
  {
    id: 'mkt-7',
    subjectId: 'marketing',
    question: 'Une boutique en ligne enregistre 400 visiteurs sur la journée et 20 commandes validées. Quel est son taux de transformation ?',
    options: [
      '2 %',
      '5 %',
      '10 %',
      '20 %'
    ],
    correctIndex: 1,
    explanation: 'Taux de transformation = (20 ÷ 400) × 100 = 5 %.'
  },
  {
    id: 'mkt-8',
    subjectId: 'marketing',
    question: 'Dans la démarche marketing SCP (Segmenter, Cibler, Positionner), que signifie « positionner » un produit ?',
    options: [
      'Choisir l’étagère du bas dans le magasin',
      'Définir la place et l’image qu’il occupe dans l’esprit des clients',
      'Calculer son prix d’achat HT',
      'Déposer un brevet juridique'
    ],
    correctIndex: 1,
    explanation: 'Le positionnement précise ce qui rend l’offre unique et identifiable par rapport aux concurrents (ex. écolo, accessible, luxe).'
  },

  // =========================================================================
  // 9. FISCALITÉ (8 questions)
  // =========================================================================
  {
    id: 'fisc-1',
    subjectId: 'fiscalite',
    question: 'Un menuisier facture une table 400 € HT avec une TVA au taux normal de 20 %. Quel est le montant TTC ?',
    options: [
      '420 €',
      '480 €',
      '500 €',
      '460 €'
    ],
    correctIndex: 1,
    explanation: 'TTC = HT × 1,20 = 400 × 1,20 = 480 € (soit 80 € de TVA).'
  },
  {
    id: 'fisc-2',
    subjectId: 'fiscalite',
    question: 'Un client paie un aspirateur 240 € TTC (TVA à 20 %). Quel est le prix HT exact ?',
    options: [
      '192 €',
      '200 €',
      '220 €',
      '190 €'
    ],
    correctIndex: 1,
    explanation: 'HT = TTC ÷ 1,20 = 240 ÷ 1,20 = 200 €. Erreur classique à éviter : 240 × 0,80 = 192 € est faux !'
  },
  {
    id: 'fisc-3',
    subjectId: 'fiscalite',
    question: 'Ce mois-ci, une boutique a 9 000 € de TVA collectée sur ses ventes et 6 200 € de TVA déductible sur ses achats. Quelle est sa situation ?',
    options: [
      'Un crédit de TVA de 2 800 €',
      'Une TVA à décaisser de 2 800 €',
      'Une TVA à décaisser de 15 200 €',
      'Rien à déclarer'
    ],
    correctIndex: 1,
    explanation: 'TVA à décaisser = Collectée − Déductible = 9 000 − 6 200 = 2 800 € à verser au Trésor public.'
  },
  {
    id: 'fisc-4',
    subjectId: 'fiscalite',
    question: 'En France, quel est le taux normal de l’Impôt sur les Sociétés (IS) pour une grande entreprise ?',
    options: [
      '15 %',
      '20 %',
      '25 %',
      '33 %'
    ],
    correctIndex: 2,
    explanation: 'Le taux normal de l’IS est fixé à 25 %. Les PME éligibles bénéficient d’un taux réduit de 15 % sur la première tranche (jusqu’à 42 500 €).'
  },
  {
    id: 'fisc-5',
    subjectId: 'fiscalite',
    question: 'Qui supporte réellement la charge finale de la TVA ?',
    options: [
      'Le grossiste',
      'Le fabricant',
      'Le consommateur final',
      'La banque'
    ],
    correctIndex: 2,
    explanation: 'La TVA est neutre pour les entreprises assujetties qui la collectent et la déduisent ; seul le consommateur final la paie définitivement.'
  },
  {
    id: 'fisc-6',
    subjectId: 'fiscalite',
    question: 'Une librairie vend des livres papier. Quel taux de TVA s’applique en France métropolitaine ?',
    options: [
      '20 %',
      '10 %',
      '5,5 %',
      '2,1 %'
    ],
    correctIndex: 2,
    explanation: 'Les livres bénéficient du taux réduit de 5,5 % (tout comme les produits alimentaires de première nécessité).'
  },
  {
    id: 'fisc-7',
    subjectId: 'fiscalite',
    question: 'Un restaurant encaisse un repas servi sur place à 110 € TTC (TVA à 10 %). Quel est le montant de la TVA contenue dans ce repas ?',
    options: [
      '11 €',
      '10 €',
      '9 €',
      '20 €'
    ],
    correctIndex: 1,
    explanation: 'HT = 110 ÷ 1,10 = 100 €. Donc TVA = 110 − 100 = 10 €.'
  },
  {
    id: 'fisc-8',
    subjectId: 'fiscalite',
    question: 'Sur un exercice, une PME a 4 000 € de TVA collectée et 5 300 € de TVA déductible. Comment appelle-t-on le résultat de 1 300 € ?',
    options: [
      'Une amende fiscale',
      'Un crédit de TVA',
      'Une TVA collectée supplémentaire',
      'Un bénéfice exceptionnel'
    ],
    correctIndex: 1,
    explanation: 'Lorsque la TVA déductible dépasse la TVA collectée, l’entreprise dispose d’un crédit de TVA (reportable ou remboursable).'
  },

  // =========================================================================
  // 10. BANQUES ET CRÉDIT (8 questions)
  // =========================================================================
  {
    id: 'banq-1',
    subjectId: 'banques',
    question: 'Quel est l’intérêt principal de l’escompte commercial pour une PME qui détient une traite client payable dans 60 jours ?',
    options: [
      'Obtenir de la trésorerie immédiatement sans attendre l’échéance',
      'Annuler la facture du client',
      'Supprimer tous les frais bancaires',
      'Transformer la dette en action'
    ],
    correctIndex: 0,
    explanation: 'L’escompte permet de céder l’effet de commerce à la banque qui avance la somme tout de suite, moyennant des agios.'
  },
  {
    id: 'banq-2',
    subjectId: 'banques',
    question: 'Une traite de 12 000 € est escomptée 60 jours avant l’échéance au taux annuel de 6 % (base 360 jours). Quel est le montant de l’escompte ?',
    options: [
      '60 €',
      '120 €',
      '240 €',
      '720 €'
    ],
    correctIndex: 1,
    explanation: 'Escompte = (12 000 × 6 × 60) ÷ 36 000 = 4 320 000 ÷ 36 000 = 120 €.'
  },
  {
    id: 'banq-3',
    subjectId: 'banques',
    question: 'Une entreprise remet une traite de 5 000 € à l’escompte. Les agios TTC retenus par la banque s’élèvent à 92 €. Quelle est la valeur nette créditée ?',
    options: [
      '5 092 €',
      '4 908 €',
      '4 800 €',
      '4 950 €'
    ],
    correctIndex: 1,
    explanation: 'Valeur nette = Valeur nominale − Agios TTC = 5 000 − 92 = 4 908 €.'
  },
  {
    id: 'banq-4',
    subjectId: 'banques',
    question: 'Dans les agios d’un escompte commercial, quel élément est exonéré de TVA ?',
    options: [
      'L’escompte (les intérêts)',
      'La commission de service',
      'Les frais de dossier administratifs',
      'Aucun, tout est soumis à 20 %'
    ],
    correctIndex: 0,
    explanation: 'Les opérations financières d’intérêts (escompte) sont exonérées de TVA ; seules certaines commissions de service y sont soumises.'
  },
  {
    id: 'banq-5',
    subjectId: 'banques',
    question: 'Quelle différence existe-t-il entre une lettre de change (traite) et un billet à ordre ?',
    options: [
      'La lettre de change est émise par le créancier (fournisseur), le billet à ordre par le débiteur (client)',
      'Le billet à ordre est interdit en entreprise',
      'La lettre de change ne comporte pas de date d’échéance',
      'Il n’existe aucune différence'
    ],
    correctIndex: 0,
    explanation: 'Le fournisseur tire une lettre de change sur son client, tandis que le client souscrit lui-même un billet à ordre.'
  },
  {
    id: 'banq-6',
    subjectId: 'banques',
    question: 'Une annuité de remboursement d’emprunt bancaire de 1 250 € comprend 250 € d’intérêts. Quel est l’amortissement du capital ?',
    options: [
      '1 500 €',
      '1 000 €',
      '250 €',
      '500 €'
    ],
    correctIndex: 1,
    explanation: 'Annuité = Amortissement + Intérêts. Donc Amortissement = 1 250 − 250 = 1 000 €.'
  },
  {
    id: 'banq-7',
    subjectId: 'banques',
    question: 'Un commerçant a un léger décalage de trésorerie pendant 3 jours avant l’encaissement des salaires de ses clients. Quel concours bancaire correspond le mieux ?',
    options: [
      'La facilité de caisse',
      'Un emprunt immobilier sur 20 ans',
      'Une augmentation de capital',
      'Un crédit-bail camion'
    ],
    correctIndex: 0,
    explanation: 'La facilité de caisse est une autorisation très court terme (quelques jours par mois) pour absorber un décalage ponctuel.'
  },
  {
    id: 'banq-8',
    subjectId: 'banques',
    question: 'Dans un tableau d’emprunt à amortissement constant, comment évoluent les intérêts à chaque échéance ?',
    options: [
      'Ils augmentent',
      'Ils diminuent car le capital restant dû baisse',
      'Ils restent toujours identiques',
      'Ils deviennent négatifs'
    ],
    correctIndex: 1,
    explanation: 'Les intérêts sont calculés sur le capital restant dû : comme on rembourse du capital à chaque période, les intérêts baissent.'
  },

  // =========================================================================
  // 11. GESTION DES STOCKS (8 questions)
  // =========================================================================
  {
    id: 'stk-1',
    subjectId: 'stocks',
    question: 'Un magasin de sport démarre l’année avec 18 000 € de stock initial et termine avec 22 000 € de stock final. Quel est son stock moyen ?',
    options: [
      '40 000 €',
      '20 000 €',
      '4 000 €',
      '19 000 €'
    ],
    correctIndex: 1,
    explanation: 'Stock moyen = (SI + SF) ÷ 2 = (18 000 + 22 000) ÷ 2 = 20 000 €.'
  },
  {
    id: 'stk-2',
    subjectId: 'stocks',
    question: 'Si le coût d’achat des marchandises vendues (CAMV) est de 120 000 € et le stock moyen de 20 000 €, quel est le coefficient de rotation ?',
    options: [
      '4 fois par an',
      '6 fois par an',
      '12 fois par an',
      '60 jours'
    ],
    correctIndex: 1,
    explanation: 'Rotation = CAMV ÷ Stock moyen = 120 000 ÷ 20 000 = 6. Le stock se renouvelle 6 fois dans l’année.'
  },
  {
    id: 'stk-3',
    subjectId: 'stocks',
    question: 'Avec un coefficient de rotation de 6 fois par an (base 360 jours), quelle est la durée moyenne de stockage ?',
    options: [
      '30 jours',
      '45 jours',
      '60 jours',
      '90 jours'
    ],
    correctIndex: 2,
    explanation: 'Durée moyenne de stockage = 360 ÷ Rotation = 360 ÷ 6 = 60 jours.'
  },
  {
    id: 'stk-4',
    subjectId: 'stocks',
    question: 'Une épicerie bio gère des yaourts avec date de péremption. Quelle méthode de sortie de stock doit-elle privilégier ?',
    options: [
      'PEPS (FIFO : Premier Entré, Premier Sorti)',
      'DEPS (LIFO : Dernier Entré, Premier Sorti)',
      'Ne jamais compter les entrées',
      'Stocker le plus longtemps possible'
    ],
    correctIndex: 0,
    explanation: 'La méthode PEPS (FIFO) fait sortir en premier les lots les plus anciens, limitant ainsi les pertes liées aux péremptions.'
  },
  {
    id: 'stk-5',
    subjectId: 'stocks',
    question: 'Une boutique consomme 10 cartouches par jour, le fournisseur livre en 5 jours, et le stock de sécurité est de 20 cartouches. Quel est le stock d’alerte ?',
    options: [
      '50 cartouches',
      '70 cartouches',
      '30 cartouches',
      '100 cartouches'
    ],
    correctIndex: 1,
    explanation: 'Stock d’alerte = (Conso. moyenne × Délai) + Stock de sécurité = (10 × 5) + 20 = 70 cartouches.'
  },
  {
    id: 'stk-6',
    subjectId: 'stocks',
    question: 'Dans la valorisation des stocks, que signifie l’acronyme CMUP ?',
    options: [
      'Coût Moyen Unitaire Pondéré',
      'Calcul Mensuel des Unités Perdues',
      'Coût Minimal d’Urgence Production',
      'Compte Marchandises Utilisé en priorité'
    ],
    correctIndex: 0,
    explanation: 'Le CMUP calcule un prix unitaire moyen pondéré par les quantités en stock pour valoriser les sorties.'
  },
  {
    id: 'stk-7',
    subjectId: 'stocks',
    question: 'Quel risque concret court une boutique en cas de surstock permanent ?',
    options: [
      'Immobiliser de la trésorerie et augmenter les coûts de stockage',
      'Rupture immédiate devant les clients',
      'Diminuer ses frais d’entrepôt',
      'Accélérer la rotation des stocks'
    ],
    correctIndex: 0,
    explanation: 'Le surstock bloque de l’argent qui dort dans l’entrepôt, coûte cher en loyer/assurance et expose à l’obsolescence.'
  },
  {
    id: 'stk-8',
    subjectId: 'stocks',
    question: 'Un commerçant a SI = 5 000 €, Achats de l’année = 45 000 €, SF = 8 000 €. Quel est le CAMV ?',
    options: [
      '42 000 €',
      '58 000 €',
      '48 000 €',
      '32 000 €'
    ],
    correctIndex: 0,
    explanation: 'CAMV = Stock initial + Achats − Stock final = 5 000 + 45 000 − 8 000 = 42 000 €.'
  }
];

export function getQuestionsBySubject(subjectId: SubjectId): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter((q) => q.subjectId === subjectId);
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildDailyQuiz(count = 10): QuizQuestion[] {
  // Pick at most 1 question per subject first for balanced coverage
  const subjects = Array.from(new Set(QUIZ_QUESTIONS.map((q) => q.subjectId)));
  const picked: QuizQuestion[] = [];
  for (const subjectId of shuffleArray(subjects)) {
    if (picked.length >= count) break;
    const pool = getQuestionsBySubject(subjectId);
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    if (chosen) picked.push(chosen);
  }
  if (picked.length < count) {
    const usedIds = new Set(picked.map((q) => q.id));
    const extras = shuffleArray(QUIZ_QUESTIONS.filter((q) => !usedIds.has(q.id)));
    picked.push(...extras.slice(0, count - picked.length));
  }
  return shuffleArray(picked);
}

export function buildSubjectQuiz(subjectId: SubjectId, count = 10): QuizQuestion[] {
  const pool = shuffleArray(getQuestionsBySubject(subjectId));
  return pool.slice(0, Math.min(count, pool.length));
}
