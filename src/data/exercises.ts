import { CalculationExercise, SubjectId } from '../types';

export const CALCULATION_EXERCISES: CalculationExercise[] = [
  // ---- COMPTABILITÉ GÉNÉRALE (4) ----
  {
    id: 'ex-compta-1',
    subjectId: 'comptabilite',
    title: 'Calcul du résultat de l’exercice',
    scenario: 'La petite épicerie « Chez Malik » clôt son année comptable avec les montants suivants.',
    dataPoints: [
      { label: 'Ventes de marchandises (701)', value: '185 000 €' },
      { label: 'Autres produits (758)', value: '5 000 €' },
      { label: 'Achats et charges (classe 6)', value: '162 500 €' }
    ],
    question: 'Quel est le résultat net (bénéfice) de l’exercice ?',
    expectedAnswer: 27500,
    tolerance: 0.5,
    unit: '€',
    placeholder: 'Ex. 25000',
    hint: 'Additionne tous les produits (classe 7) puis soustrais le total des charges (classe 6).',
    steps: [
      'Total des produits = 185 000 + 5 000 = 190 000 €',
      'Total des charges = 162 500 €',
      'Résultat = 190 000 − 162 500 = 27 500 € (bénéfice)'
    ]
  },
  {
    id: 'ex-compta-2',
    subjectId: 'comptabilite',
    title: 'Capitaux propres à partir du bilan',
    scenario: 'Tu consultes le bilan d’une PME de maintenance informatique en fin d’année.',
    dataPoints: [
      { label: 'Actif immobilisé', value: '64 000 €' },
      { label: 'Actif circulant', value: '48 000 €' },
      { label: 'Total des dettes', value: '39 000 €' }
    ],
    question: 'Calcule le montant des capitaux propres.',
    expectedAnswer: 73000,
    tolerance: 0.5,
    unit: '€',
    placeholder: 'Ex. 70000',
    hint: 'Calcule d’abord le total de l’Actif, puis soustrais les dettes.',
    steps: [
      'Total Actif = 64 000 + 48 000 = 112 000 €',
      'Capitaux propres = Total Actif − Dettes',
      'Capitaux propres = 112 000 − 39 000 = 73 000 €'
    ]
  },
  {
    id: 'ex-compta-3',
    subjectId: 'comptabilite',
    title: 'Amortissement linéaire d’un véhicule',
    scenario: 'Une société de livraison achète une fourgonnette neuve le 1er janvier et la met en service immédiatement.',
    dataPoints: [
      { label: 'Valeur d’origine HT', value: '32 000 €' },
      { label: 'Durée d’utilisation', value: '4 ans' },
      { label: 'Mode', value: 'Linéaire' }
    ],
    question: 'Quelle est l’annuité d’amortissement annuelle ?',
    expectedAnswer: 8000,
    tolerance: 0.5,
    unit: '€',
    placeholder: 'Ex. 8000',
    hint: 'Divise la valeur d’origine par le nombre d’années de durée d’utilisation.',
    steps: [
      'Taux linéaire = 100 % ÷ 4 = 25 % par an',
      'Annuité = 32 000 ÷ 4 = 8 000 € par an',
      '(Vérification : 32 000 × 25 % = 8 000 €)'
    ]
  },
  {
    id: 'ex-compta-4',
    subjectId: 'comptabilite',
    title: 'Valeur Nette Comptable (VNC)',
    scenario: 'Une machine à coudre industrielle a été achetée pour 15 000 € HT et amortie sur 5 ans (soit 3 000 € par an).',
    dataPoints: [
      { label: 'Valeur d’origine HT', value: '15 000 €' },
      { label: 'Années déjà écoulées', value: '2 ans' },
      { label: 'Annuité annuelle', value: '3 000 €' }
    ],
    question: 'Quelle est sa Valeur Nette Comptable (VNC) au bout de 2 ans ?',
    expectedAnswer: 9000,
    tolerance: 0.5,
    unit: '€',
    placeholder: 'Ex. 9000',
    hint: 'VNC = Valeur d’origine − Amortissements cumulés.',
    steps: [
      'Amortissements cumulés sur 2 ans = 3 000 × 2 = 6 000 €',
      'VNC = 15 000 − 6 000 = 9 000 €'
    ]
  },

  // ---- MATHÉMATIQUES — ANALYSE (2) ----
  {
    id: 'ex-maths-1',
    subjectId: 'maths-analyse',
    title: 'Intérêt simple à court terme',
    scenario: 'Une librairie place son excédent de trésorerie sur un livret rémunéré à intérêts simples (base 12 mois).',
    dataPoints: [
      { label: 'Capital placé (C)', value: '8 000 €' },
      { label: 'Taux annuel (t)', value: '3 %' },
      { label: 'Durée (n)', value: '9 mois' }
    ],
    question: 'Quel est le montant des intérêts gagnés ?',
    expectedAnswer: 180,
    tolerance: 0.5,
    unit: '€',
    placeholder: 'Ex. 180',
    hint: 'Formule : I = (C × t × n) ÷ 1 200 lorsque n est exprimé en mois.',
    steps: [
      'I = (8 000 × 3 × 9) ÷ 1 200',
      'I = 216 000 ÷ 1 200 = 180 €'
    ]
  },
  {
    id: 'ex-maths-2',
    subjectId: 'maths-analyse',
    title: 'Valeur acquise à intérêts composés',
    scenario: 'Un entrepreneur place 5 000 € sur un compte bloqué à intérêts composés annuels.',
    dataPoints: [
      { label: 'Capital initial (C0)', value: '5 000 €' },
      { label: 'Taux annuel (t)', value: '4 %' },
      { label: 'Durée (n)', value: '2 ans' }
    ],
    question: 'Quelle somme obtiendra-t-il au bout de 2 ans ?',
    expectedAnswer: 5408,
    tolerance: 1,
    unit: '€',
    placeholder: 'Ex. 5408',
    hint: 'Multiplie le capital par (1 + 0,04) puissance 2.',
    steps: [
      'C2 = 5 000 × (1 + 0,04)²',
      'C2 = 5 000 × 1,0816 = 5 408 €'
    ]
  },
  {
    id: 'ex-ana-3',
    subjectId: 'maths-analyse',
    title: 'Quantité optimale maximisant le bénéfice',
    scenario: 'Le bénéfice mensuel (en milliers FCFA) d’un atelier est donné par B(x) = −2x² + 40x − 50.',
    dataPoints: [
      { label: 'Fonction bénéfice', value: 'B(x) = −2x² + 40x − 50' },
      { label: 'Dérivée', value: 'B′(x) = −4x + 40' }
    ],
    question: 'Pour quelle quantité x le bénéfice est-il maximal ?',
    expectedAnswer: 10,
    tolerance: 0.1,
    unit: 'unités',
    placeholder: 'Ex. 10',
    hint: 'Résous B′(x) = 0.',
    steps: [
      'B′(x) = −4x + 40 = 0',
      '4x = 40 ⇒ x = 10 unités',
      'Vérification : B″(x) = −4 < 0 → c’est bien un maximum.'
    ]
  },

  // ---- MATHÉMATIQUES — ALGÈBRE (3) ----
  {
    id: 'ex-alg-1',
    subjectId: 'maths-algebre',
    title: 'Calcul d’un déterminant 2 × 2',
    scenario: 'Tu vérifies si la matrice A d’un système linéaire de gestion est inversible.',
    dataPoints: [
      { label: 'Ligne 1', value: '[ 5   3 ]' },
      { label: 'Ligne 2', value: '[ 2   4 ]' }
    ],
    question: 'Calcule le déterminant det(A).',
    expectedAnswer: 14,
    tolerance: 0.1,
    unit: '',
    placeholder: 'Ex. 14',
    hint: 'det([[a, b], [c, d]]) = a·d − b·c.',
    steps: [
      'det(A) = (5 × 4) − (3 × 2)',
      'det(A) = 20 − 6 = 14 (non nul : A est inversible)'
    ]
  },
  {
    id: 'ex-alg-2',
    subjectId: 'maths-algebre',
    title: 'Résoudre un système 2 × 2 (ventes boutique)',
    scenario: 'Une boutique vend des cahiers (x) et stylos (y). Total d’articles vendus : 20. Recette totale : 2x + 5y = 58 (en centaines de FCFA).',
    dataPoints: [
      { label: 'Équation 1', value: 'x + y = 20' },
      { label: 'Équation 2', value: '2x + 5y = 58' }
    ],
    question: 'Combien de stylos (y) ont été vendus ?',
    expectedAnswer: 6,
    tolerance: 0.1,
    unit: 'stylos',
    placeholder: 'Ex. 6',
    hint: 'Exprime x = 20 − y puis remplace dans la 2e équation.',
    steps: [
      '2(20 − y) + 5y = 58',
      '40 − 2y + 5y = 58 ⇒ 3y = 18',
      'y = 6 stylos (et x = 14 cahiers)'
    ]
  },
  {
    id: 'ex-alg-3',
    subjectId: 'maths-algebre',
    title: 'Mise en équation du coût de commande',
    scenario: 'Deux fournisseurs livrent un produit : A demande 40 000 FCFA fixes + 300 FCFA/unité ; B demande 10 000 FCFA fixes + 600 FCFA/unité.',
    dataPoints: [
      { label: 'Fournisseur A', value: '40 000 + 300x' },
      { label: 'Fournisseur B', value: '10 000 + 600x' }
    ],
    question: 'Pour quelle quantité x les deux coûts sont-ils exactement égaux ?',
    expectedAnswer: 100,
    tolerance: 0.5,
    unit: 'unités',
    placeholder: 'Ex. 100',
    hint: 'Pose 40 000 + 300x = 10 000 + 600x.',
    steps: [
      '40 000 − 10 000 = 600x − 300x',
      '30 000 = 300x',
      'x = 100 unités'
    ]
  },

  // ---- STATISTIQUES (5) ----
  {
    id: 'ex-maths-3',
    subjectId: 'statistiques',
    title: 'Taux d’évolution du chiffre d’affaires',
    scenario: 'Entre mars et avril, une boutique de fleurs voit ses ventes augmenter.',
    dataPoints: [
      { label: 'CA de mars (Vi)', value: '12 000 €' },
      { label: 'CA d’avril (Vf)', value: '15 000 €' }
    ],
    question: 'Quel est le taux d’évolution en pourcentage ?',
    expectedAnswer: 25,
    tolerance: 0.2,
    unit: '%',
    placeholder: 'Ex. 25',
    hint: 'Calcule (Vf − Vi) ÷ Vi puis multiplie par 100.',
    steps: [
      'Écart = 15 000 − 12 000 = 3 000 €',
      'Taux = (3 000 ÷ 12 000) × 100 = 25 %'
    ]
  },
  {
    id: 'ex-maths-4',
    subjectId: 'statistiques',
    title: 'Moyenne pondérée des commandes',
    scenario: 'Une boutique en ligne analyse le montant de ses commandes de la matinée.',
    dataPoints: [
      { label: '15 commandes à', value: '20 €' },
      { label: '5 commandes à', value: '60 €' }
    ],
    question: 'Quel est le panier moyen de ces 20 commandes ?',
    expectedAnswer: 30,
    tolerance: 0.2,
    unit: '€',
    placeholder: 'Ex. 30',
    hint: 'Calcule le chiffre d’affaires total puis divise par le nombre total de commandes (15 + 5).',
    steps: [
      'Total ventes = (15 × 20) + (5 × 60) = 300 + 300 = 600 €',
      'Nombre de commandes = 15 + 5 = 20',
      'Panier moyen = 600 ÷ 20 = 30 €'
    ]
  },
  {
    id: 'ex-stat-3',
    subjectId: 'statistiques',
    title: 'Écart-type des ventes quotidiennes',
    scenario: 'Les ventes d’un kiosque à café sur 4 jours sont : 16, 20, 20 et 24 paquets (moyenne x̄ = 20).',
    dataPoints: [
      { label: 'Série', value: '16 · 20 · 20 · 24' },
      { label: 'Moyenne (x̄)', value: '20 paquets' }
    ],
    question: 'Calcule la variance V de cette série.',
    expectedAnswer: 8,
    tolerance: 0.2,
    unit: '',
    placeholder: 'Ex. 8',
    hint: 'Calcule la moyenne des carrés des écarts : [(16−20)² + 0 + 0 + (24−20)²] ÷ 4.',
    steps: [
      'Écarts au carré : 16, 0, 0 et 16',
      'Somme = 16 + 0 + 0 + 16 = 32',
      'Variance V = 32 ÷ 4 = 8 (écart-type σ = √8 ≈ 2,83)'
    ]
  },
  {
    id: 'ex-stat-4',
    subjectId: 'statistiques',
    title: 'Indice élémentaire base 100',
    scenario: 'Le prix d’un bidon d’huile passe de 12 000 FCFA (année base 2022) à 15 000 FCFA en 2025.',
    dataPoints: [
      { label: 'Prix base 2022 (V0)', value: '12 000 FCFA' },
      { label: 'Prix 2025 (Vt)', value: '15 000 FCFA' }
    ],
    question: 'Quel est l’indice du prix en 2025 (base 100 en 2022) ?',
    expectedAnswer: 125,
    tolerance: 0.5,
    unit: '',
    placeholder: 'Ex. 125',
    hint: 'I = (Vt ÷ V0) × 100.',
    steps: [
      'I = (15 000 ÷ 12 000) × 100',
      'I = 1,25 × 100 = 125 (+25 %)'
    ]
  },
  {
    id: 'ex-stat-5',
    subjectId: 'statistiques',
    title: 'Coefficient de variation (CV)',
    scenario: 'Les ventes mensuelles d’une PME ont une moyenne de 500 000 FCFA et un écart-type de 75 000 FCFA.',
    dataPoints: [
      { label: 'Moyenne (x̄)', value: '500 000 FCFA' },
      { label: 'Écart-type (σ)', value: '75 000 FCFA' }
    ],
    question: 'Quel est le coefficient de variation (en %) ?',
    expectedAnswer: 15,
    tolerance: 0.2,
    unit: '%',
    placeholder: 'Ex. 15',
    hint: 'CV = (σ ÷ x̄) × 100.',
    steps: [
      'CV = (75 000 ÷ 500 000) × 100',
      'CV = 0,15 × 100 = 15 %'
    ]
  },

  // ---- FISCALITÉ (4) ----
  {
    id: 'ex-fisc-1',
    subjectId: 'fiscalite',
    title: 'Calcul d’un prix TTC',
    scenario: 'Une agence web facture la création d’un site vitrine à un artisan.',
    dataPoints: [
      { label: 'Montant HT', value: '1 450 €' },
      { label: 'Taux de TVA', value: '20 %' }
    ],
    question: 'Quel est le montant TTC de la facture ?',
    expectedAnswer: 1740,
    tolerance: 0.5,
    unit: '€',
    placeholder: 'Ex. 1740',
    hint: 'Multiplie le montant HT par 1,20.',
    steps: [
      'TVA = 1 450 × 0,20 = 290 €',
      'TTC = 1 450 + 290 = 1 740 € (ou 1 450 × 1,20)'
    ]
  },
  {
    id: 'ex-fisc-2',
    subjectId: 'fiscalite',
    title: 'Retrouver le prix HT depuis le TTC',
    scenario: 'Un salarié rapporte un ticket de fournitures de bureau déjà TTC (taux normal 20 %).',
    dataPoints: [
      { label: 'Montant TTC', value: '360 €' },
      { label: 'Taux de TVA', value: '20 %' }
    ],
    question: 'Quel est le montant Hors Taxe (HT) ?',
    expectedAnswer: 300,
    tolerance: 0.5,
    unit: '€',
    placeholder: 'Ex. 300',
    hint: 'Divise le TTC par 1,20 (ne soustrais surtout pas 20 % !).',
    steps: [
      'HT = TTC ÷ (1 + 0,20)',
      'HT = 360 ÷ 1,20 = 300 €',
      '(Vérification : 300 × 1,20 = 360 €)'
    ]
  },
  {
    id: 'ex-fisc-3',
    subjectId: 'fiscalite',
    title: 'TVA à décaisser du mois',
    scenario: 'Tu prépares la déclaration mensuelle CA3 d’une boutique de téléphonie.',
    dataPoints: [
      { label: 'TVA collectée (ventes)', value: '14 800 €' },
      { label: 'TVA déductible sur biens', value: '9 300 €' },
      { label: 'TVA déductible sur immobilisations', value: '1 100 €' }
    ],
    question: 'Quel montant de TVA l’entreprise doit-elle payer à l’État ?',
    expectedAnswer: 4400,
    tolerance: 0.5,
    unit: '€',
    placeholder: 'Ex. 4400',
    hint: 'Totalise toute la TVA déductible, puis soustrais-la de la TVA collectée.',
    steps: [
      'Total TVA déductible = 9 300 + 1 100 = 10 400 €',
      'TVA à décaisser = 14 800 − 10 400 = 4 400 €'
    ]
  },
  {
    id: 'ex-fisc-4',
    subjectId: 'fiscalite',
    title: 'Impôt sur les Sociétés (PME)',
    scenario: 'Une SARL éligible au taux réduit PME (15 % jusqu’à 42 500 €) réalise un bénéfice fiscal de 30 000 €.',
    dataPoints: [
      { label: 'Résultat fiscal', value: '30 000 €' },
      { label: 'Taux réduit applicable', value: '15 %' }
    ],
    question: 'Quel est le montant d’Impôt sur les Sociétés (IS) dû ?',
    expectedAnswer: 4500,
    tolerance: 0.5,
    unit: '€',
    placeholder: 'Ex. 4500',
    hint: 'Comme 30 000 € est inférieur au plafond de 42 500 €, tout le bénéfice est taxé à 15 %.',
    steps: [
      '30 000 € ≤ 42 500 € donc taux unique de 15 %',
      'IS = 30 000 × 0,15 = 4 500 €'
    ]
  },

  // ---- BANQUES ET CRÉDIT (3) ----
  {
    id: 'ex-banq-1',
    subjectId: 'banques',
    title: 'Calcul d’un escompte commercial',
    scenario: 'Une PME remet à sa banque un effet de commerce (traite) avant son échéance (base 360 jours).',
    dataPoints: [
      { label: 'Valeur nominale (V)', value: '18 000 €' },
      { label: 'Taux d’escompte (t)', value: '8 %' },
      { label: 'Nombre de jours (n)', value: '45 jours' }
    ],
    question: 'Quel est le montant de l’escompte retenu ?',
    expectedAnswer: 180,
    tolerance: 0.5,
    unit: '€',
    placeholder: 'Ex. 180',
    hint: 'Applique la formule E = (V × t × n) ÷ 36 000.',
    steps: [
      'E = (18 000 × 8 × 45) ÷ 36 000',
      'E = 6 480 000 ÷ 36 000 = 180 €'
    ]
  },
  {
    id: 'ex-banq-2',
    subjectId: 'banques',
    title: 'Valeur nette versée après agios',
    scenario: 'La banque prélève l’escompte et une commission de service soumise à 20 % de TVA.',
    dataPoints: [
      { label: 'Valeur nominale de la traite', value: '10 000 €' },
      { label: 'Escompte (exonéré TVA)', value: '110 €' },
      { label: 'Commission HT', value: '25 €' },
      { label: 'TVA sur commission (20 %)', value: '5 €' }
    ],
    question: 'Quelle somme nette est créditée sur le compte de la PME ?',
    expectedAnswer: 9860,
    tolerance: 0.5,
    unit: '€',
    placeholder: 'Ex. 9860',
    hint: 'Additionne tous les frais (agios TTC) puis déduis-les de la valeur nominale.',
    steps: [
      'Total agios TTC = 110 + 25 + 5 = 140 €',
      'Valeur nette = 10 000 − 140 = 9 860 €'
    ]
  },
  {
    id: 'ex-banq-3',
    subjectId: 'banques',
    title: 'Première annuité d’un emprunt',
    scenario: 'Un restaurateur emprunte 20 000 € à 5 % remboursable par amortissement constant sur 4 ans.',
    dataPoints: [
      { label: 'Capital emprunté', value: '20 000 €' },
      { label: 'Taux d’intérêt annuel', value: '5 %' },
      { label: 'Durée', value: '4 ans' }
    ],
    question: 'Quel est le montant total de la 1re annuité (amortissement + intérêts) ?',
    expectedAnswer: 6000,
    tolerance: 1,
    unit: '€',
    placeholder: 'Ex. 6000',
    hint: 'Amortissement constant = 20 000 ÷ 4. Intérêts 1re année = 5 % de 20 000 €.',
    steps: [
      'Amortissement annuel = 20 000 ÷ 4 = 5 000 €',
      'Intérêts de l’année 1 = 20 000 × 0,05 = 1 000 €',
      '1re annuité = 5 000 + 1 000 = 6 000 €'
    ]
  },

  // ---- GESTION DES STOCKS (3) ----
  {
    id: 'ex-stk-1',
    subjectId: 'stocks',
    title: 'Stock moyen et rotation annuelle',
    scenario: 'Un grossiste en fournitures te transmet ses chiffres de l’exercice.',
    dataPoints: [
      { label: 'Stock initial (SI)', value: '25 000 €' },
      { label: 'Stock final (SF)', value: '35 000 €' },
      { label: 'CAMV annuel', value: '150 000 €' }
    ],
    question: 'Quel est le coefficient de rotation du stock ?',
    expectedAnswer: 5,
    tolerance: 0.1,
    unit: 'fois/an',
    placeholder: 'Ex. 5',
    hint: 'Calcule d’abord le stock moyen = (SI + SF) ÷ 2, puis divise le CAMV par ce stock moyen.',
    steps: [
      'Stock moyen = (25 000 + 35 000) ÷ 2 = 30 000 €',
      'Rotation = 150 000 ÷ 30 000 = 5 fois par an'
    ]
  },
  {
    id: 'ex-stk-2',
    subjectId: 'stocks',
    title: 'Durée moyenne de stockage',
    scenario: 'Une boutique de chaussures renouvelle intégralement son stock 9 fois par an (base commerciale 360 jours).',
    dataPoints: [
      { label: 'Coefficient de rotation', value: '9 fois / an' },
      { label: 'Année commerciale', value: '360 jours' }
    ],
    question: 'Combien de jours une paire reste-t-elle en stock en moyenne ?',
    expectedAnswer: 40,
    tolerance: 0.5,
    unit: 'jours',
    placeholder: 'Ex. 40',
    hint: 'Divise 360 jours par le coefficient de rotation.',
    steps: [
      'Durée moyenne = 360 ÷ Rotation',
      'Durée moyenne = 360 ÷ 9 = 40 jours'
    ]
  },
  {
    id: 'ex-stk-3',
    subjectId: 'stocks',
    title: 'Stock d’alerte (point de commande)',
    scenario: 'Une pharmacie commande des boîtes de vitamines et veut éviter toute rupture de stock.',
    dataPoints: [
      { label: 'Ventes moyennes', value: '12 boîtes / jour' },
      { label: 'Délai de livraison', value: '6 jours' },
      { label: 'Stock de sécurité', value: '18 boîtes' }
    ],
    question: 'À quel niveau de stock faut-il déclencher la commande ?',
    expectedAnswer: 90,
    tolerance: 0.5,
    unit: 'boîtes',
    placeholder: 'Ex. 90',
    hint: 'Stock d’alerte = (Ventes moyennes × Délai) + Stock de sécurité.',
    steps: [
      'Consommation pendant le délai = 12 × 6 = 72 boîtes',
      'Stock d’alerte = 72 + 18 = 90 boîtes'
    ]
  }
];

export function getExercisesBySubject(subjectId: SubjectId): CalculationExercise[] {
  return CALCULATION_EXERCISES.filter((ex) => ex.subjectId === subjectId);
}
