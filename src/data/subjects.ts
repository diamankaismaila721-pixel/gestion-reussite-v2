import { Subject } from '../types';

export const SUBJECTS: Subject[] = [
  {
    id: 'comptabilite',
    name: 'Comptabilité générale',
    shortName: 'Compta',
    subtitle: 'SYSCOHADA révisé · Semestre 1 et Semestre 2 (12 chapitres)',
    icon: 'BookOpenCheck',
    accentHex: '#1D4ED8',
    softBg: 'bg-blue-50',
    textColor: 'text-blue-800',
    borderColor: 'border-blue-200',
    hasCalculations: true,
    concepts: [
      { title: 'SYSCOHADA révisé (classes 1 à 9)', detail: '1 Ressources durables, 2 Actif immobilisé, 3 Stocks, 4 Tiers, 5 Trésorerie, 6 Charges AO, 7 Produits AO, 8 HAO, 9 Hors bilan & analytique.' },
      { title: 'Le bilan comptable', detail: 'Actif (emplois) à gauche et Passif (ressources) à droite : Total Actif = Total Passif en permanence.' },
      { title: 'La partie double', detail: 'Chaque écriture équilibre Total Débit = Total Crédit. Actif et Charges augmentent au Débit ; Passif et Produits au Crédit.' },
      { title: 'Opérations courantes & TVA (18 %)', detail: 'Achats (601 + 4452 / 401) et Ventes (411 / 701 + 4431) avec remises commerciales en cascade avant TVA.' },
      { title: 'Rapprochement bancaire & paie', detail: 'Concordance entre le compte 521 Banques locales et le relevé bancaire ; enregistrement des salaires (661, 422, 431, 4472).' },
      { title: 'Travaux d’inventaire', detail: 'Amortissements (681 / 28), dépréciations (659 / 391 ou 491), provisions (691 / 191) et régularisations (476, 477, 408, 418).' },
      { title: 'États financiers annuels', detail: 'Bilan, Compte de résultat, Tableau des flux de trésorerie (TFT) et Notes annexes (36 notes).' }
    ],
    formulas: [
      { label: 'Équilibre du bilan', expression: 'Total Actif = Total Passif' },
      { label: 'Résultat net', expression: 'Résultat = Produits (cl. 7 + 8 paires) − Charges (cl. 6 + 8 impaires)' },
      { label: 'Annuité linéaire', expression: 'Annuité = Valeur d’origine ÷ Durée (ans)' },
      { label: 'VNC', expression: 'VNC = Valeur d’origine − Amortissements cumulés (28)' },
      { label: 'TVA nette à payer (Sénégal)', expression: 'TVA due (4441) = TVA facturée (4431) − TVA récupérable (445)' }
    ]
  },
  {
    id: 'microeconomie',
    name: 'Microéconomie',
    shortName: 'Microéco',
    subtitle: 'Consommateur, producteur, marchés et offre',
    icon: 'TrendingUp',
    accentHex: '#0F766E',
    softBg: 'bg-teal-50',
    textColor: 'text-teal-800',
    borderColor: 'border-teal-200',
    hasCalculations: false,
    concepts: [
      { title: 'Rareté et choix rationnel', detail: 'Face à des ressources limitées et des besoins illimités, les agents économiques arbitrent en comparant coûts et bénéfices marginaux.' },
      { title: 'Utilité totale et utilité marginale', detail: 'L’utilité totale croît avec la consommation mais l’utilité marginale (satisfaction de la dernière unité) est décroissante.' },
      { title: 'Courbes d’indifférence et TMS', detail: 'Une courbe d’indifférence relie des paniers donnant la même satisfaction. Le TMS mesure ce qu’on abandonne d’un bien pour une unité de l’autre.' },
      { title: 'Contrainte budgétaire', detail: 'R = Px·x + Py·y. L’équilibre du consommateur est atteint quand TMS = Px / Py.' },
      { title: 'Fonction de production & rendements', detail: 'Q = f(K, L). La productivité marginale mesure l’apport d’une unité supplémentaire de facteur.' },
      { title: 'Marchés et profit de l’entreprise', detail: 'En concurrence pure et parfaite, l’entreprise maximise son profit lorsque le prix égalise le coût marginal (P = Cm).' }
    ],
    formulas: [
      { label: 'Utilité marginale', expression: 'Um = ΔUT ÷ ΔQ' },
      { label: 'Taux Marginal de Substitution', expression: 'TMS = Umx ÷ Umy' },
      { label: 'Équilibre du consommateur', expression: 'TMS = Px ÷ Py  et  Px·x + Py·y = R' },
      { label: 'Maximisation du profit (CPP)', expression: 'P = Cm (coût marginal)' }
    ]
  },
  {
    id: 'macroeconomie',
    name: 'Macroéconomie',
    shortName: 'Macroéco',
    subtitle: 'Circuit économique, PIB, monnaie, UEMOA et échanges',
    icon: 'Globe2',
    accentHex: '#047857',
    softBg: 'bg-emerald-50',
    textColor: 'text-emerald-800',
    borderColor: 'border-emerald-200',
    hasCalculations: false,
    concepts: [
      { title: 'Circuit économique et secteurs', detail: 'Relie Ménages, Sociétés non financières, Banques, Administrations publiques et Reste du monde par des flux réels et monétaires.' },
      { title: 'PIB et PNB (RNB)', detail: 'Le PIB mesure la richesse créée sur le territoire (Sénégal). Le PNB ajoute les revenus reçus de l’étranger et retire ceux versés.' },
      { title: 'Inflation et chômage', detail: 'L’inflation érode le pouvoir d’achat (mesurée par l’IPC). Le chômage rapporte les chômeurs à la population active.' },
      { title: 'Monnaie et BCEAO', detail: 'Dans la zone UEMOA, la BCEAO émet le FCFA (parité fixe 1 € = 655,957 FCFA) et pilote les taux directeurs.' },
      { title: 'Commerce international', detail: 'La balance commerciale compare exportations (X) et importations (M) ; le taux de couverture = (X ÷ M) × 100.' }
    ],
    formulas: [
      { label: 'Équilibre emplois-ressources', expression: 'PIB + M = C + I + G + X' },
      { label: 'Taux de croissance du PIB', expression: 'g = [(PIBn − PIBn-1) ÷ PIBn-1] × 100' },
      { label: 'Solde commercial', expression: 'SC = Exportations (X) − Importations (M)' },
      { label: 'Taux de chômage', expression: 'T = (Chômeurs ÷ Population active) × 100' }
    ]
  },
  {
    id: 'maths-analyse',
    name: 'Maths — Analyse',
    shortName: 'Analyse',
    subtitle: 'Fonctions 1 & 2 variables, Lagrangien et suites',
    icon: 'FunctionSquare',
    accentHex: '#4338CA',
    softBg: 'bg-indigo-50',
    textColor: 'text-indigo-800',
    borderColor: 'border-indigo-200',
    hasCalculations: true,
    concepts: [
      { title: 'Continuité et dérivabilité', detail: 'f’(x) donne le sens de variation et le coût marginal. Un extremum annule la dérivée première : f’(x) = 0.' },
      { title: 'Convexité et concavité', detail: 'Si f’’(x) > 0, la fonction est convexe (minimum local). Si f’’(x) < 0, elle est concave (maximum local).' },
      { title: 'Développement limité (DL)', detail: 'Approximation polynomiale d’une fonction au voisinage d’un point (Taylor-Young) utile pour estimer de petites variations.' },
      { title: 'Dérivées partielles (2 variables)', detail: '∂f/∂x mesure l’effet de x en gardant y constant ; ∂f/∂y mesure l’effet de y en gardant x constant.' },
      { title: 'Méthode du Lagrangien', detail: 'L(x, y, λ) = f(x, y) + λ(c − g(x, y)) pour optimiser sous contrainte budgétaire ou technique.' },
      { title: 'Suites arithmétiques et géométriques', detail: 'Arithmétique (+r) pour des hausses constantes ; géométrique (×q) pour les taux de croissance et intérêts composés.' }
    ],
    formulas: [
      { label: 'DL d’ordre 1 et 2 en 0', expression: 'f(x) ≈ f(0) + f’(0)x + (f’’(0)/2)x²' },
      { label: 'Lagrangien', expression: 'L(x, y, λ) = f(x, y) + λ[R − g(x, y)]' },
      { label: 'Suites numériques', expression: 'Arithm : Un = U0 + nr | Géom : Un = U0·q^n' },
      { label: 'Intérêts composés', expression: 'Cn = C0 × (1 + t)^n' }
    ]
  },
  {
    id: 'maths-algebre',
    name: 'Maths — Algèbre',
    shortName: 'Algèbre',
    subtitle: 'Équations de gestion, espaces vectoriels et matrices',
    icon: 'Grid3x3',
    accentHex: '#6D28D9',
    softBg: 'bg-violet-50',
    textColor: 'text-violet-800',
    borderColor: 'border-violet-200',
    hasCalculations: true,
    concepts: [
      { title: 'Mise en équation en gestion', detail: 'Traduire prix, quantités, coûts fixes/variables et bénéfice en équations linéaires ou systèmes résolubles.' },
      { title: 'Espace vectoriel', detail: 'Ensemble muni d’une addition et d’une multiplication par un réel ; notions de combinaison linéaire, famille libre et base.' },
      { title: 'Opérations matricielles', detail: 'Addition (même format), produit par un scalaire et produit matriciel A × B (colonnes de A = lignes de B).' },
      { title: 'Déterminant et inverse (2×2)', detail: 'Une matrice carrée est inversible si det(A) ≠ 0. Pour 2×2 : det = ad − bc.' },
      { title: 'Résolution matricielle A·X = B', detail: 'Si A est inversible, la solution unique du système linéaire est X = A⁻¹·B.' }
    ],
    formulas: [
      { label: 'Déterminant 2×2', expression: 'det([[a, b], [c, d]]) = ad − bc' },
      { label: 'Inverse 2×2', expression: 'A⁻¹ = (1/det A) × [[d, −b], [−c, a]]' },
      { label: 'Système matriciel', expression: 'A·X = B  ⇒  X = A⁻¹·B' }
    ]
  },
  {
    id: 'statistiques',
    name: 'Statistiques',
    shortName: 'Stats',
    subtitle: 'Tableaux, position, dispersion, indices et probabilités',
    icon: 'BarChart2',
    accentHex: '#0369A1',
    softBg: 'bg-sky-50',
    textColor: 'text-sky-800',
    borderColor: 'border-sky-200',
    hasCalculations: true,
    concepts: [
      { title: 'Population, échantillon et variables', detail: 'Qualitative (nominale/ordinale) ou quantitative (discrète/continue). L’échantillon est une partie représentative de la population.' },
      { title: 'Tableaux et graphiques', detail: 'Effectifs (ni), fréquences (fi = ni/N), effectifs cumulés ; diagrammes en barres, secteurs, histogrammes.' },
      { title: 'Paramètres de position', detail: 'Moyenne pondérée, médiane (50 %), mode (plus grand effectif) et quartiles Q1 (25 %), Q2 (50 %), Q3 (75 %).' },
      { title: 'Paramètres de dispersion', detail: 'Étendue (Max − Min), écart interquartile (Q3 − Q1), variance et écart-type (σ = √V).' },
      { title: 'Indices et taux de variation', detail: 'Indice base 100 = (V1 ÷ V0) × 100. Taux de variation = Indice − 100.' },
      { title: 'Probabilités de base', detail: 'P(Ā) = 1 − P(A), P(A ∪ B) = P(A) + P(B) − P(A ∩ B), indépendance : P(A ∩ B) = P(A)·P(B).' }
    ],
    formulas: [
      { label: 'Moyenne pondérée', expression: 'x̄ = Σ(ni·xi) ÷ N' },
      { label: 'Variance & Écart-type', expression: 'V = [Σ ni(xi − x̄)²] ÷ N  |  σ = √V' },
      { label: 'Indice base 100', expression: 'I = (V1 ÷ V0) × 100' },
      { label: 'Réunion de probabilités', expression: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)' }
    ]
  },
  {
    id: 'management',
    name: 'Organisation & Management',
    shortName: 'Management',
    subtitle: 'Chaîne de valeur, structures, théories et culture',
    icon: 'Users',
    accentHex: '#0284C7',
    softBg: 'bg-sky-50',
    textColor: 'text-sky-900',
    borderColor: 'border-sky-200',
    hasCalculations: false,
    concepts: [
      { title: 'Formes d’organisations', detail: 'Entreprise privée (profit), organisation publique (service général) et association/ONG (but non lucratif).' },
      { title: 'Chaîne de valeur de Porter', detail: '5 activités principales (logistique interne/externe, production, marketing/ventes, services) + 4 activités de soutien (infra, RH, tech, achats).' },
      { title: 'Structures organisationnelles', detail: 'Simple (PME), fonctionnelle (par métier), divisionnelle (par produit/zone), matricielle (double autorité).' },
      { title: 'Configurations de Mintzberg', detail: 'Structure simple, bureaucratie mécaniste, bureaucratie professionnelle, forme divisionnalisée et adhocratie.' },
      { title: 'Théories des organisations', detail: 'Taylor (OST), Fayol (POCCC), Mayo (école des relations humaines), Mintzberg (rôles du manager).' },
      { title: 'Culture organisationnelle', detail: 'Valeurs partagées, normes, rites et symboles qui soudent l’équipe et orientent les comportements.' }
    ],
    formulas: [
      { label: 'POCCC (Fayol)', expression: 'Prévoir · Organiser · Commander · Coordonner · Contrôler' },
      { label: 'Chaîne de valeur (Porter)', expression: 'Activités principales + Activités de soutien = Marge' }
    ]
  },
  {
    id: 'marketing',
    name: 'Marketing',
    shortName: 'Marketing',
    subtitle: 'Étude de marché, ciblage et les 4P',
    icon: 'Megaphone',
    accentHex: '#BE185D',
    softBg: 'bg-pink-50',
    textColor: 'text-pink-800',
    borderColor: 'border-pink-200',
    hasCalculations: false,
    concepts: [
      { title: 'Démarche SCP', detail: 'Segmenter le marché, Cibler les segments pertinents et Positionner clairement l’offre dans l’esprit du client.' },
      { title: 'Étude quantitative vs qualitative', detail: 'Quantitative (sondage chiffré : combien ?) et qualitative (entretiens : pourquoi ? freins et motivations).' },
      { title: 'Les 4P du mix marketing', detail: 'Produit, Prix, Distribution (Place) et Communication (Promotion), toujours cohérents entre eux.' },
      { title: 'Stratégies de prix', detail: 'Écrémage (haut de gamme), pénétration (prix bas pour conquérir vite) et alignement (prix du marché).' },
      { title: 'Canaux de distribution', detail: 'Direct (0 intermédiaire), court (1 détaillant) et long (grossiste + détaillant).' }
    ],
    formulas: [
      { label: 'Part de marché', expression: 'PDM = (CA entreprise ÷ CA marché) × 100' },
      { label: 'Taux de marge', expression: 'Taux = [(PV HT − PA HT) ÷ PA HT] × 100' },
      { label: 'Taux de transformation', expression: 'Taux = (Acheteurs ÷ Visiteurs) × 100' }
    ]
  },
  {
    id: 'fiscalite',
    name: 'Fiscalité',
    shortName: 'Fiscalité',
    subtitle: 'Impôts, TVA (18 %), IS, IR et obligations fiscales',
    icon: 'ReceiptText',
    accentHex: '#C2410C',
    softBg: 'bg-orange-50',
    textColor: 'text-orange-800',
    borderColor: 'border-orange-200',
    hasCalculations: true,
    concepts: [
      { title: 'Impôts directs et indirects', detail: 'Direct (IS, IR) payé par le contribuable lui-même ; indirect (TVA) supporté par le client final.' },
      { title: 'TVA au Sénégal (18 %)', detail: 'TVA nette à payer = TVA facturée (collectée) − TVA récupérable (déductible).' },
      { title: 'Impôt sur les Sociétés (IS)', detail: 'Impôt sur le bénéfice fiscal des sociétés (taux normal 30 % au Sénégal ; 25 % en France).' },
      { title: 'Impôt sur le Revenu (IR)', detail: 'Barème progressif par tranches pour les entrepreneurs individuels et salariés.' },
      { title: 'Calendrier & NINEA', detail: 'Respecter les échéances mensuelles et annuelles évite pénalités et majorations de retard.' }
    ],
    formulas: [
      { label: 'Passage HT ↔ TTC (18 %)', expression: 'TTC = HT × 1,18  |  HT = TTC ÷ 1,18' },
      { label: 'TVA à payer', expression: 'TVA due = Collectée − Déductible − Crédit antérieur' },
      { label: 'Résultat fiscal', expression: 'RF = Résultat comptable + Réintégrations − Déductions' }
    ]
  },
  {
    id: 'banques',
    name: 'Banques et crédit',
    shortName: 'Banques',
    subtitle: 'Rôle des banques, crédits, escompte, agios et prêts',
    icon: 'Landmark',
    accentHex: '#0E7490',
    softBg: 'bg-cyan-50',
    textColor: 'text-cyan-800',
    borderColor: 'border-cyan-200',
    hasCalculations: true,
    concepts: [
      { title: 'Intermédiation bancaire', detail: 'Collecter les dépôts, financer les ménages/PME par le crédit et gérer les moyens de paiement sécurisés.' },
      { title: 'Court terme vs long terme', detail: 'Facilité de caisse, découvert et escompte pour la trésorerie ; prêt MT/LT et crédit-bail pour les immobilisations.' },
      { title: 'Escompte commercial', detail: 'Cession d’une traite à la banque avant échéance pour obtenir des liquidités immédiates moyennant des agios.' },
      { title: 'Tableau d’amortissement', detail: 'Chaque annuité = amortissement du capital + intérêts calculés sur le capital restant dû.' }
    ],
    formulas: [
      { label: 'Escompte commercial', expression: 'E = (V × t × n) ÷ 36 000' },
      { label: 'Valeur nette versée', expression: 'VN = Valeur nominale − Agios TTC' },
      { label: 'Annuité d’emprunt', expression: 'Annuité = Amortissement + Intérêts' }
    ]
  },
  {
    id: 'stocks',
    name: 'Gestion des stocks',
    shortName: 'Stocks',
    subtitle: 'Rotation, seuil d’alerte, FIFO et CMUP',
    icon: 'Boxes',
    accentHex: '#475569',
    softBg: 'bg-slate-100',
    textColor: 'text-slate-800',
    borderColor: 'border-slate-300',
    hasCalculations: true,
    concepts: [
      { title: 'Rupture vs surstock', detail: 'Éviter à la fois les ventes perdues (rupture) et la trésorerie immobilisée/péremption (surstock).' },
      { title: 'Stock moyen et rotation', detail: 'Mesure combien de fois le stock est renouvelé dans l’année et la durée moyenne en jours.' },
      { title: 'Stock de sécurité et d’alerte', detail: 'Déclenche la commande avant d’arriver à zéro en tenant compte du délai de livraison.' },
      { title: 'FIFO (PEPS) et CMUP', detail: 'Méthodes autorisées par le SYSCOHADA révisé pour valoriser les sorties et stocks finals.' }
    ],
    formulas: [
      { label: 'Stock moyen', expression: 'SM = (SI + SF) ÷ 2' },
      { label: 'Rotation & Durée', expression: 'R = CAMV ÷ SM  |  Durée = 360 ÷ R' },
      { label: 'Stock d’alerte', expression: 'SA = (Conso. moyenne × Délai) + Stock de sécurité' }
    ]
  },
  {
    id: 'droit',
    name: 'Droit de l’entreprise',
    shortName: 'Droit',
    subtitle: 'Introduction, statuts OHADA, contrats et responsabilité',
    icon: 'Scale',
    accentHex: '#B45309',
    softBg: 'bg-amber-50',
    textColor: 'text-amber-800',
    borderColor: 'border-amber-200',
    hasCalculations: false,
    concepts: [
      { title: 'Règle de droit & OHADA', detail: 'Générale, obligatoire et sanctionnée. Le droit des affaires au Sénégal est harmonisé par les Actes Uniformes OHADA.' },
      { title: 'Formes juridiques', detail: 'EI (1 personne), SARL (PME, risque limité), SAS (souplesse statutaire), SA (grands capitaux, RCCM).' },
      { title: 'Contrats & vices du consentement', detail: 'Validité : consentement, capacité, contenu licite. Vices : erreur, dol, violence.' },
      { title: 'Responsabilité civile & pénale', detail: 'Civile pour réparer un dommage (faute + dommage + lien causal) ; pénale pour sanctionner une infraction.' }
    ],
    formulas: [
      { label: 'Capital SA (zone OHADA)', expression: 'Capital minimum = 10 000 000 FCFA' },
      { label: 'Vices du consentement', expression: 'Erreur · Dol · Violence' }
    ]
  },
  {
    id: 'communication',
    name: 'Communication & Anglais',
    shortName: 'Com & Anglais',
    subtitle: 'Écrit pro, oral, vocabulaire et email anglais',
    icon: 'MessageSquare',
    accentHex: '#9333EA',
    softBg: 'bg-purple-50',
    textColor: 'text-purple-800',
    borderColor: 'border-purple-200',
    hasCalculations: false,
    concepts: [
      { title: 'Communication écrite pro', detail: 'Objet précis, phrases courtes, ton adapté (note de service, compte rendu, relance courtoise).' },
      { title: 'Communication orale & écoute active', detail: 'Structure en 3 temps, posture/regard, reformulation pour confirmer le feedback.' },
      { title: 'Business English clé', detail: 'Turnover (CA), Invoice (facture), Quote (devis), Supplier (fournisseur), Deadline (échéance), VAT (TVA).' },
      { title: 'Email formel en anglais', detail: 'Dear Sir/Madam ↔ Yours faithfully | Dear Mr/Ms ↔ Yours sincerely | Please find attached.' }
    ],
    formulas: [
      { label: 'Boucle de communication', expression: 'Émetteur → Message → Canal → Récepteur → Feedback' },
      { label: 'Lexique express', expression: 'Gross = Brut · Net = Net · Discount = Remise · Profit = Bénéfice' }
    ]
  },
  {
    id: 'informatique',
    name: 'Informatique et Excel',
    shortName: 'Excel & Info',
    subtitle: 'Bases info, formules, TCD, graphiques et SI',
    icon: 'Table2',
    accentHex: '#15803D',
    softBg: 'bg-green-50',
    textColor: 'text-green-800',
    borderColor: 'border-green-200',
    hasCalculations: false,
    concepts: [
      { title: 'Matériel, logiciel & sécurité', detail: 'Hardware/software, règle de sauvegarde 3-2-1, vigilance phishing et mots de passe robustes.' },
      { title: 'Formules Excel de base', detail: 'SOMME, MOYENNE, SI, NB.SI, RECHERCHEV et références absolues ($E$1 via touche F4).' },
      { title: 'Tableaux & graphiques', detail: 'TCD pour synthétiser ; courbe (évolution), barres (comparaison), secteurs (répartition).' },
      { title: 'Système d’information (SI / ERP)', detail: 'Collecter, stocker, traiter et diffuser l’information dans une base centralisée pour décider vite.' }
    ],
    formulas: [
      { label: 'Condition SI', expression: '=SI(B2>=100000; B2*0,05; 0)' },
      { label: 'TVA figée en E1', expression: '=B2*(1+$E$1)' },
      { label: 'Comptage conditionnel', expression: '=NB.SI(C2:C50; "Payée")' }
    ]
  }
];

export const SUBJECT_MAP: Record<string, Subject> = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s])
);
