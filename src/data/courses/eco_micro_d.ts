import { CourseChapter } from '../../types';

export const MICRO_CHAPTERS_D: CourseChapter[] = [
  // =========================================================================
  // MICROÉCONOMIE — CHAPITRE 7
  // =========================================================================
  {
    id: 'micro-ch7',
    subjectId: 'microeconomie',
    order: 7,
    title: 'La théorie du producteur',
    readTimeMinutes: 16,
    introduction:
      'Une boulangerie à Dakar, un atelier de couture à Thiès ou une usine agroalimentaire de la région de Saint-Louis font tous face à la même question technique et financière : comment combiner au mieux les travailleurs (L) et les machines (K) pour produire à moindre coût ? Ce chapitre présente la face miroir de la théorie du consommateur : la fonction de production, les rendements factoriels et d’échelle, les isoquantes, le TMST et l’analyse complète des coûts de production.',
    objectives: [
      'Distinguer le court terme (capital fixe) et le long terme (tous les facteurs variables).',
      'Calculer productivité moyenne, productivité marginale et identifier la loi des rendements décroissants.',
      'Représenter isoquantes, isocoûts et déterminer la combinaison productive optimale (TMST = w/r).',
      'Analyser les rendements d’échelle (croissants, constants, décroissants).',
      'Calculer et relier coûts fixes, variables, total, moyen et marginal.'
    ],
    sections: [
      {
        heading: 'I. Fonction de production et rendements à court terme',
        paragraphs: [
          'La fonction de production Q = F(K, L) exprime la quantité maximale de biens qu’une entreprise peut produire en combinant du capital technique K (machines, véhicules, locaux) et du travail L (heures ou effectif de salariés), avec une technologie donnée.',
          'En microéconomie, le court terme désigne la période durant laquelle au moins un facteur (souvent le capital K) est fixe : une boulangerie ne peut pas agrandir son bâtiment en une semaine, mais elle peut embaucher des ouvriers supplémentaires. Le long terme est la période suffisamment longue pour faire varier simultanément K et L.'
        ],
        subsections: [
          {
            title: 'A. Productivité totale, moyenne et marginale',
            paragraphs: [
              'À court terme (K fixé), la Productivité Moyenne du travail vaut PML = Q / L (production par salarié). La Productivité Marginale du travail vaut PmL = ∂Q/∂L (production supplémentaire apportée par le dernier salarié embauché).',
              'La loi des rendements factoriels décroissants stipule qu’au-delà d’un certain nombre de travailleurs sur un équipement fixe, chaque travailleur supplémentaire apporte moins de production que le précédent (encombrement, files d’attente devant le four ou la machine). Graphiquement, la courbe PmL coupe la courbe PML exactement au maximum de PML.'
            ]
          }
        ]
      },
      {
        heading: 'II. Long terme : isoquantes, TMST et rendements d’échelle',
        paragraphs: [
          'À long terme, l’entreprise peut remplacer des travailleurs par des machines (et inversement). Une isoquante regroupe toutes les combinaisons (K, L) qui permettent de produire exactement le même volume Q₀. Elle joue exactement le rôle de la courbe d’indifférence pour le producteur.',
          'Le Taux Marginal de Substitution Technique (TMST) mesure combien de capital K l’entreprise peut supprimer si elle embauche 1 travailleur L de plus tout en gardant sa production constante : TMST = PmL / PmK. L’entreprise minimise son coût (ou maximise sa production) lorsque la droite d’isocoût (C = w·L + r·K) est tangente à l’isoquante : TMST = w / r, soit PmL / w = PmK / r.',
          'Les rendements d’échelle mesurent ce qui se passe si l’entreprise multiplie TOUS ses facteurs par un même nombre λ > 1 : si F(λK, λL) > λ·F(K, L), rendements croissants (économies d’échelle) ; si = λ·F(K, L), rendements constants ; si < λ·F(K, L), rendements décroissants.'
        ]
      },
      {
        heading: 'III. Les coûts de production',
        paragraphs: [
          'Pour décider combien produire, le gestionnaire transforme ses choix techniques en coûts en FCFA. À court terme, le coût total se décompose en deux parties : le coût fixe CF (loyer, assurance, amortissement des machines — dû même si Q = 0) et le coût variable CV(Q) (matières premières, énergie, main-d’œuvre variable — augmente avec Q).',
          'On définit ensuite : le coût moyen CM(Q) = CT(Q)/Q = CFM + CVM, et le coût marginal Cm(Q) = CT’(Q) = CV’(Q) (les coûts fixes ont une dérivée nulle !). Une propriété géométrique majeure est à retenir pour tous les examens : la courbe du coût marginal Cm coupe toujours CM et CVM exactement à leurs points minimums.'
        ]
      }
    ],
    definitions: [
      { term: 'Fonction de production', meaning: 'Relation technique Q = F(K, L) donnant la production maximale obtenue à partir des facteurs capital (K) et travail (L).' },
      { term: 'Productivité marginale (PmL)', meaning: 'Production supplémentaire créée par une unité additionnelle de travail, à capital constant (∂Q/∂L).' },
      { term: 'Isoquante', meaning: 'Courbe regroupant toutes les combinaisons (K, L) générant le même volume de production Q₀.' },
      { term: 'TMST', meaning: 'Taux Marginal de Substitution Technique : quantité de capital remplaçable par 1 unité de travail à production constante (PmL / PmK).' },
      { term: 'Droite d’isocoût', meaning: 'Ensemble des combinaisons (K, L) coûtant la même somme C = w·L + r·K.' },
      { term: 'Rendements d’échelle', meaning: 'Réaction de la production lorsque tous les facteurs (K et L) sont multipliés par un même facteur λ.' }
    ],
    formulas: [
      {
        label: 'Productivités moyenne et marginale',
        expression: 'PML = Q / L   ;   PmL = ∂Q / ∂L   ;   PmK = ∂Q / ∂K',
        symbols: [
          { symbol: 'Q', meaning: 'Quantité produite' },
          { symbol: 'L, K', meaning: 'Facteurs travail et capital' }
        ]
      },
      {
        label: 'Choix optimal des facteurs (minimisation du coût)',
        expression: 'TMST = PmL / PmK = w / r   ⇔   PmL / w = PmK / r   ET   C = w·L + r·K',
        symbols: [
          { symbol: 'w', meaning: 'Taux de salaire (coût unitaire du travail)' },
          { symbol: 'r', meaning: 'Coût d’usage unitaire du capital' },
          { symbol: 'C', meaning: 'Coût total budgété' }
        ]
      },
      {
        label: 'Décomposition des coûts',
        expression: 'CT(Q) = CF + CV(Q)   ;   CM(Q) = CT(Q)/Q   ;   Cm(Q) = dCT/dQ = dCV/dQ',
        symbols: [
          { symbol: 'CF, CV', meaning: 'Coûts fixes et coûts variables' },
          { symbol: 'CM, Cm', meaning: 'Coût moyen et coût marginal' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Combinaison optimale travail/machines d’une menuiserie à Thiès',
        statement:
          'Une menuiserie produit des tables selon Q = K^0,5 · L^0,5. Le coût d’une unité de travail est w = 5 000 FCFA et celui du capital est r = 20 000 FCFA. Pour produire Q = 40 tables au moindre coût, quelles quantités K* et L* doit-elle choisir ?',
        steps: [
          'PmL = 0,5·K^0,5·L^(−0,5) et PmK = 0,5·K^(−0,5)·L^0,5. Donc TMST = PmL/PmK = K / L.',
          'Condition d’optimalité : K / L = w / r = 5 000 / 20 000 = 0,25 ⇒ L = 4K.',
          'On injecte dans l’objectif de production Q = 40 : K^0,5 · (4K)^0,5 = 40 ⇒ 2K = 40 ⇒ K* = 20.',
          'D’où L* = 4 × 20 = 80. Coût total minimal : C* = 5 000(80) + 20 000(20) = 400 000 + 400 000 = 800 000 FCFA.'
        ],
        result: 'K* = 20 machines, L* = 80 heures de travail, coût minimal = 800 000 FCFA'
      },
      {
        title: 'Nature des rendements d’échelle de trois PME',
        statement:
          'Testez les rendements d’échelle en multipliant K et L par λ > 1 pour : (a) Q = 5·K^0,6·L^0,6 ; (b) Q = 3·K^0,5·L^0,5 ; (c) Q = 10·K^0,3·L^0,4.',
        steps: [
          '(a) Somme des exposants = 0,6 + 0,6 = 1,2 > 1 : rendements d’échelle CROISSANTS.',
          '(b) Somme des exposants = 0,5 + 0,5 = 1 : rendements d’échelle CONSTANTS.',
          '(c) Somme des exposants = 0,3 + 0,4 = 0,7 < 1 : rendements d’échelle DÉCROISSANTS.'
        ],
        result: '(a) croissants ; (b) constants ; (c) décroissants'
      },
      {
        title: 'Analyse des coûts d’un atelier de couture à Rufisque',
        statement:
          'Le coût total de confection de Q tenues est CT(Q) = 100 000 + 2 000Q + 50Q². Calculez CF, CV(10), CT(10), CM(10) et Cm(10).',
        steps: [
          'Coût fixe : CF = CT(0) = 100 000 FCFA.',
          'Coût variable pour Q = 10 : CV(10) = 2 000(10) + 50(100) = 25 000 FCFA.',
          'Coût total : CT(10) = 100 000 + 25 000 = 125 000 FCFA.',
          'Coût moyen : CM(10) = 125 000 / 10 = 12 500 FCFA par tenue.',
          'Coût marginal : Cm(Q) = 2 000 + 100Q ⇒ Cm(10) = 2 000 + 1 000 = 3 000 FCFA.'
        ],
        result: 'CF = 100 000 ; CT(10) = 125 000 ; CM(10) = 12 500 ; Cm(10) = 3 000 FCFA'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Confondre rendements marginaux décroissants et rendements d’échelle décroissants.',
        why: 'Les premiers surviennent à court terme en faisant varier UN seul facteur ; les seconds à long terme en faisant varier TOUS les facteurs ensemble.',
        tip: 'Un facteur qui bouge = rendements factoriels. Tous les facteurs qui bougent = rendements d’échelle.'
      },
      {
        mistake: 'Inclure le coût fixe dans le coût marginal.',
        why: 'La dérivée d’une constante CF est toujours 0.',
        tip: 'Cm(Q) dépend uniquement des coûts variables.'
      },
      {
        mistake: 'Inverser le rapport w/r dans la condition d’équilibre.',
        why: 'Si TMST = PmL / PmK, on compare obligatoirement au rapport w / r (prix de L sur prix de K).',
        tip: 'Garde toujours L en numérateur des deux côtés (PmL / PmK = w / r).'
      }
    ],
    tdExercise: {
      title: 'Coûts minimums et seuil de rentabilité d’un pressing à Dakar',
      scenario:
        'Un pressing moderne supporte la fonction de coût total (en FCFA) CT(Q) = 200 000 + 400Q + 2Q², où Q est le nombre de lots traités par mois.',
      data: [
        { label: 'Coût total', value: 'CT(Q) = 200 000 + 400Q + 2Q²' }
      ],
      questions: [
        'Donner les expressions de CFM(Q), CVM(Q), CM(Q) et Cm(Q).',
        'Déterminer le niveau de production Q* qui minimise le coût moyen CM(Q).',
        'Vérifier que Cm(Q*) = CM(Q*).',
        'En dessous de quel prix unitaire l’entreprise ne couvre-t-elle même plus son coût variable moyen ?'
      ],
      correction: [
        '1. CFM = 200 000/Q ; CVM = 400 + 2Q ; CM = 200 000/Q + 400 + 2Q ; Cm = 400 + 4Q.',
        '2. CM’(Q) = −200 000/Q² + 2 = 0 ⇒ Q² = 100 000 ⇒ Q* ≈ 316,2 lots (minimum car CM’’ > 0).',
        '3. À Q* = 316,2 : Cm ≈ 400 + 4(316,2) = 1 665 FCFA. CM ≈ 200 000/316,2 + 400 + 2(316,2) ≈ 632,5 + 400 + 632,5 = 1 665 FCFA.',
        '4. Le minimum de CVM(Q) = 400 + 2Q est atteint en Q = 0 avec CVM = 400 FCFA. En dessous de 400 FCFA le lot, le pressing ferme à court terme.'
      ]
    },
    example: {
      title: 'Synthèse — Optimalité capital/travail',
      context: 'Menuiserie fabriquant 40 tables avec Q = √(K·L).',
      data: [{ label: 'Salaires / Capital', value: 'w = 5 000 ; r = 20 000' }],
      calculation: ['K/L = 5 000/20 000 = 0,25 ⇒ L = 4K', 'K* = 20, L* = 80'],
      conclusion: 'Le travail étant 4 fois moins cher que le capital, l’atelier emploie 4 fois plus de travail que de machines.'
    },
    takeaways: [
      'À court terme, au moins un facteur (souvent K) est fixe ; à long terme, tous les facteurs varient.',
      'La loi des rendements factoriels décroissants réduit la PmL au-delà d’un seuil.',
      'Une isoquante regroupe les combinaisons (K, L) produisant exactement le même output.',
      'À l’optimum du producteur : TMST = PmL / PmK = w / r.',
      'Pour Q = A·K^α·L^β : α+β > 1 (croissants), = 1 (constants), < 1 (décroissants).',
      'Le coût fixe ne dépend pas de Q et sa dérivée marginale est nulle.',
      'La courbe Cm coupe toujours CM et CVM en leurs points minimums.',
      'Le seuil de rentabilité correspond au min(CM) ; le seuil de fermeture au min(CVM).'
    ],
    quizQuestions: [
      { id: 'micro7-q1', subjectId: 'microeconomie', question: 'La différence principale entre court terme et long terme est :', options: ['Une durée fixe de 12 mois', 'À court terme au moins un facteur est fixe', 'À long terme le coût fixe augmente', 'À court terme la production est nulle'], correctIndex: 1, explanation: 'En microéconomie, court/long terme dépend de la variabilité des facteurs.' },
      { id: 'micro7-q2', subjectId: 'microeconomie', question: 'Une isoquante représente :', options: ['Les combinaisons (K, L) de même coût', 'Les combinaisons (K, L) donnant la même production', 'Le profit maximal', 'La courbe de demande'], correctIndex: 1, explanation: 'C’est l’équivalent producteur de la courbe d’indifférence.' },
      { id: 'micro7-q3', subjectId: 'microeconomie', question: 'La condition de minimisation du coût est :', options: ['PmL / PmK = w / r', 'PmL = 0', 'w = r', 'CF = CV'], correctIndex: 0, explanation: 'TMST = rapport des prix des facteurs w/r.' },
      { id: 'micro7-q4', subjectId: 'microeconomie', question: 'Si Q = 2·K^0,6·L^0,5, les rendements d’échelle sont :', options: ['Constants', 'Décroissants', 'Croissants', 'Nuls'], correctIndex: 2, explanation: 'α + β = 0,6 + 0,5 = 1,1 > 1.' },
      { id: 'micro7-q5', subjectId: 'microeconomie', question: 'Si CT(Q) = 80 000 + 300Q + 5Q², quel est le coût fixe ?', options: ['300 FCFA', '80 000 FCFA', '5 FCFA', '0 FCFA'], correctIndex: 1, explanation: 'CF = CT(0) = 80 000 FCFA.' },
      { id: 'micro7-q6', subjectId: 'microeconomie', question: 'Le coût marginal coupe toujours le coût moyen :', options: ['À son maximum', 'À son minimum', 'À l’origine (0 ; 0)', 'Jamais'], correctIndex: 1, explanation: 'Tant que Cm < CM, CM baisse ; dès que Cm > CM, CM monte.' },
      { id: 'micro7-q7', subjectId: 'microeconomie', question: 'La productivité moyenne du travail vaut :', options: ['Q / L', '∂Q / ∂L', 'L / Q', 'w · L'], correctIndex: 0, explanation: 'Production totale divisée par la quantité de travail.' },
      { id: 'micro7-q8', subjectId: 'microeconomie', question: 'Le coût marginal de CT(Q) = 500 + 10Q + 3Q² est :', options: ['500 + 10 + 6Q', '10 + 6Q', '10 + 3Q', '6Q'], correctIndex: 1, explanation: 'La dérivée de 500 est 0.' },
      { id: 'micro7-q9', subjectId: 'microeconomie', question: 'Le seuil de fermeture à court terme est atteint lorsque le prix passe sous :', options: ['min(CM)', 'min(CVM)', 'CF', 'w/r'], correctIndex: 1, explanation: 'En dessous de min(CVM), chaque unité produite aggrave la perte.' },
      { id: 'micro7-q10', subjectId: 'microeconomie', question: 'Un coût de production qui ne varie pas avec la quantité produite est :', options: ['Un coût marginal', 'Un coût variable', 'Un coût fixe', 'Une recette marginale'], correctIndex: 2, explanation: 'Ex. loyer, assurance, amortissement linéaire.' }
    ]
  },

  // =========================================================================
  // MICROÉCONOMIE — CHAPITRE 8
  // =========================================================================
  {
    id: 'micro-ch8',
    subjectId: 'microeconomie',
    order: 8,
    title: 'Les marchés et l’offre de l’entreprise',
    readTimeMinutes: 16,
    introduction:
      'Pourquoi une vendeuse de mangues au marché ne peut-elle pas fixer son prix librement alors qu’une grande compagnie unique fixe ses tarifs ? Pourquoi le nombre de concurrents transforme-t-il radicalement les bénéfices et les prix ? Ce dernier chapitre de microéconomie étudie les quatre grandes structures de marché (concurrence pure et parfaite, monopole, oligopole, concurrence monopolistique) et montre comment une entreprise détermine sa quantité optimale et sa courbe d’offre.',
    objectives: [
      'Citer et expliquer les 5 conditions de la concurrence pure et parfaite (CPP).',
      'Maximiser le profit en CPP (P = Cm) et déterminer le seuil de fermeture et le seuil de rentabilité.',
      'Déterminer l’équilibre d’un monopole (Rm = Cm) et expliquer sa perte sèche pour la société.',
      'Distinguer oligopole et concurrence monopolistique à travers des exemples sénégalais.',
      'Construire la courbe d’offre individuelle et de marché à court terme.'
    ],
    sections: [
      {
        heading: 'I. La concurrence pure et parfaite (CPP) et l’offre individuelle',
        paragraphs: [
          'La CPP est le modèle de référence théorique qui sert d’étalon pour analyser l’efficacité des marchés. Elle repose sur cinq hypothèses strictes : (1) atomicité (multitude de petits acheteurs et vendeurs ; personne n’influence seul le prix — ils sont « preneurs de prix ») ; (2) homogénéité du produit (biens strictement identiques) ; (3) libre entrée et libre sortie du marché (absence de barrières) ; (4) transparence de l’information (tout le monde connaît les prix et qualités) ; (5) mobilité parfaite des facteurs de production.',
          'Comme l’entreprise en CPP est preneuse de prix, sa recette totale est RT(Q) = P·Q et sa recette marginale vaut exactement le prix du marché : Rm = P. Pour maximiser son profit π(Q) = P·Q − CT(Q), elle produit la quantité Q* telle que P = Cm(Q*) (avec Cm croissante, donc π’’ < 0).',
          'À court terme, sa courbe d’offre individuelle correspond à la partie croissante de sa courbe de coût marginal située AU-DESSUS du minimum du coût variable moyen (min CVM = seuil de fermeture). À long terme, grâce à la libre entrée/sortie, les surprofits attirent de nouveaux concurrents, ce qui ramène le prix au minimum du coût moyen (P = min CM = seuil de rentabilité) et annule le profit économique (π = 0).'
        ]
      },
      {
        heading: 'II. Le monopole pur',
        paragraphs: [
          'À l’opposé de la CPP, le monopole se caractérise par un seul offreur face à une multitude d’acheteurs, sans substitut proche et protégé par des barrières à l’entrée (monopole naturel lié à d’énormes infrastructures comme l’électricité ou l’eau, brevet légal, contrôle d’une ressource rare).',
          'Le monopoleur est « faiseur de prix » (price maker) : pour vendre une unité supplémentaire, il doit baisser son prix sur toutes les unités vendues. Sa recette marginale est donc toujours INFÉRIEURE au prix : Rm(Q) < P(Q). Pour une demande linéaire inverse P(Q) = a − bQ, la recette totale est RT(Q) = aQ − bQ², d’où Rm(Q) = a − 2bQ (même ordonnée à l’origine, pente deux fois plus forte !).',
          'Le monopole maximise son profit en égalisant Rm = Cm (et non P = Cm). Il produit donc une quantité inférieure (Qm < Qcpp) et vend à un prix supérieur (Pm > Pcpp), ce qui lui assure un profit durable mais crée une perte de bien-être collectif appelée perte sèche.'
        ]
      },
      {
        heading: 'III. Les marchés intermédiaires : oligopole et concurrence monopolistique',
        paragraphs: [
          'La plupart des marchés réels au Sénégal se situent entre ces deux extrêmes. L’oligopole regroupe un petit nombre de grandes entreprises interdépendantes (ex. télécommunications : Orange, Free/Yas, Expresso ; banques majeures ; ciment : Sococim, Ciments du Sahel, Dangote). Chaque décision de prix ou de promotion provoque une réaction des concurrents, ce qui conduit à étudier des stratégies (théorie des jeux, dilemme du prisonnier) ou des ententes/cartels (souvent réglementés ou interdits).',
          'La concurrence monopolistique réunit de nombreux offreurs proposant des produits différenciés par la marque, la qualité, l’emplacement ou le service (ex. restaurants à Dakar, salons de coiffure, boutiques de vêtements, écoles privées). La différenciation donne à chaque entreprise un petit pouvoir de prix à court terme, mais la libre entrée tend à réduire les surprofits à long terme.'
        ]
      }
    ],
    definitions: [
      { term: 'Preneur de prix (price taker)', meaning: 'Entreprise en CPP qui subit le prix déterminé par le marché sans pouvoir l’influencer (Rm = P).' },
      { term: 'Seuil de fermeture', meaning: 'Prix égal au minimum du CVM. En dessous, l’entreprise arrête immédiatement de produire à court terme.' },
      { term: 'Seuil de rentabilité', meaning: 'Prix égal au minimum du CM. En dessous, l’entreprise réalise une perte comptable/économique.' },
      { term: 'Monopole', meaning: 'Structure de marché comportant un seul vendeur protégé par des barrières à l’entrée, sans substitut proche.' },
      { term: 'Oligopole', meaning: 'Marché dominé par quelques grandes entreprises interdépendantes dont les choix stratégiques s’influencent mutuellement.' },
      { term: 'Concurrence monopolistique', meaning: 'Marché avec de nombreux vendeurs offrant des produits différenciés (marques, emplacements, services).' }
    ],
    formulas: [
      {
        label: 'Optimum en Concurrence Pure et Parfaite (CPP)',
        expression: 'P = Cm(Q*)   avec   Cm’(Q*) > 0   et   P ≥ min(CVM)',
        symbols: [{ symbol: 'P', meaning: 'Prix de marché imposé' }, { symbol: 'Cm', meaning: 'Coût marginal de l’entreprise' }]
      },
      {
        label: 'Optimum en Monopole (demande linéaire inverse)',
        expression: 'P(Q) = a − b·Q   ⇒   Rm(Q) = a − 2b·Q   ;   Équilibre : Rm(Q_m) = Cm(Q_m)',
        symbols: [{ symbol: 'Q_m', meaning: 'Quantité de monopole' }, { symbol: 'P_m = P(Q_m)', meaning: 'Prix lu sur la courbe de demande' }]
      },
      {
        label: 'Indice de Lerner (pouvoir de monopole)',
        expression: 'L = (P − Cm) / P = −1 / e_p',
        symbols: [{ symbol: 'L', meaning: 'Compris entre 0 (CPP) et 1 (fort pouvoir de marché)' }, { symbol: 'e_p', meaning: 'Élasticité-prix de la demande' }]
      }
    ],
    workedExamples: [
      {
        title: 'Offre optimale d’un maraîcher en CPP à Niayes',
        statement:
          'Un producteur de carottes en CPP vend au prix du marché P = 600 FCFA/kg. Son coût total est CT(Q) = 20 000 + 200Q + 2Q². Trouvez sa quantité optimale et son profit.',
        steps: [
          'Coût marginal : Cm(Q) = 200 + 4Q.',
          'Règle CPP (P = Cm) : 600 = 200 + 4Q ⇒ 4Q = 400 ⇒ Q* = 100 kg.',
          'Recette totale : RT = 600 × 100 = 60 000 FCFA.',
          'Coût total : CT(100) = 20 000 + 200(100) + 2(10 000) = 60 000 FCFA.',
          'Profit : π = 60 000 − 60 000 = 0 FCFA (équilibre de rentabilité juste atteint).'
        ],
        result: 'Q* = 100 kg et profit = 0 FCFA'
      },
      {
        title: 'Fixation du prix par un monopole',
        statement:
          'Un monopole unique fait face à la demande P(Q) = 1 000 − 2Q et supporte un coût total CT(Q) = 10 000 + 200Q. Calculez Qm, Pm et son profit maximal.',
        steps: [
          'Recette totale : RT(Q) = (1 000 − 2Q)Q = 1 000Q − 2Q².',
          'Recette marginale : Rm(Q) = 1 000 − 4Q. Coût marginal : Cm(Q) = 200.',
          'Équilibre Rm = Cm : 1 000 − 4Q = 200 ⇒ 4Q = 800 ⇒ Qm = 200 unités.',
          'Prix de monopole (lu sur la demande !) : Pm = 1 000 − 2(200) = 600 FCFA.',
          'Profit : π = (600 × 200) − (10 000 + 200 × 200) = 120 000 − 50 000 = 70 000 FCFA.'
        ],
        result: 'Qm = 200 unités, Pm = 600 FCFA, Profit = 70 000 FCFA'
      },
      {
        title: 'Comparaison Monopole vs CPP sur le même marché',
        statement:
          'Sur le même marché que l’exemple 2 (P = 1 000 − 2Q ; Cm = 200), calculez ce que seraient la quantité et le prix si le marché devenait concurrentiel (CPP).',
        steps: [
          'En CPP : P = Cm ⇒ 1 000 − 2Q = 200 ⇒ 2Q = 800 ⇒ Qcpp = 400 unités.',
          'Prix concurrentiel : Pcpp = Cm = 200 FCFA.',
          'Comparaison : le monopole vend 2 fois moins cher ? Non ! Il vend 2 fois MOINS de volume (200 vs 400) et 3 fois PLUS cher (600 vs 200).'
        ],
        result: 'CPP : Q = 400, P = 200 FCFA vs Monopole : Q = 200, P = 600 FCFA'
      }
    ],
    commonMistakes: [
      {
        mistake: 'En monopole, lire le prix sur la courbe Rm au lieu de la courbe de demande P(Q).',
        why: 'La courbe Rm est sous la courbe de demande : ce n’est pas le prix que les clients sont prêts à payer.',
        tip: 'Une fois Qm trouvé par Rm = Cm, remonte toujours dans l’équation P(Q) !'
      },
      {
        mistake: 'Oublier la condition P ≥ min(CVM) pour la courbe d’offre en CPP.',
        why: 'Si le prix passe sous le coût variable moyen minimal, produire à perte aggrave la situation.',
        tip: 'Courbe d’offre court terme = partie croissante de Cm au-dessus de min(CVM).'
      },
      {
        mistake: 'Confondre oligopole et concurrence monopolistique.',
        why: 'Les deux ont de la différenciation parfois, mais pas le même nombre d’acteurs.',
        tip: 'Quelque grands acteurs interdépendants = oligopole (télécoms). Beaucoup de petits vendeurs différenciés = concurrence monopolistique (restaurants).'
      }
    ],
    tdExercise: {
      title: 'Offre de court terme d’un menuisier en CPP',
      scenario:
        'Un atelier évolue en CPP avec un coût total CT(Q) = 4 000 + 50Q + 0,5Q² (en FCFA, Q en chaises).',
      data: [{ label: 'Coût total', value: 'CT(Q) = 4 000 + 50Q + 0,5Q²' }, { label: 'Prix testés', value: 'P = 150 FCFA et P = 40 FCFA' }],
      questions: [
        'Calculer Cm(Q) et CVM(Q) puis déterminer le seuil de fermeture.',
        'Écrire la fonction d’offre individuelle Q(P) pour tout prix supérieur au seuil de fermeture.',
        'Calculer la quantité offerte et le profit lorsque P = 150 FCFA.',
        'Que doit décider l’atelier si P = 40 FCFA ? Justifier.'
      ],
      correction: [
        '1. Cm(Q) = 50 + Q. CVM(Q) = 50 + 0,5Q. Le minimum de CVM est 50 FCFA (en Q = 0) : seuil de fermeture = 50 FCFA.',
        '2. En CPP : P = Cm ⇒ P = 50 + Q ⇒ Q(P) = P − 50 (pour P ≥ 50), et Q = 0 si P < 50.',
        '3. Pour P = 150 : Q* = 150 − 50 = 100 chaises. RT = 15 000 ; CT = 4 000 + 5 000 + 5 000 = 14 000. Profit = +1 000 FCFA.',
        '4. Pour P = 40 < 50 (seuil de fermeture), l’atelier ferme temporairement (Q = 0) et limite sa perte au coût fixe (4 000 FCFA).'
      ]
    },
    example: {
      title: 'Synthèse — Équilibre de monopole',
      context: 'Comparaison entre P = 600 (monopole) et P = 200 (CPP).',
      data: [{ label: 'Demande', value: 'P = 1 000 − 2Q' }, { label: 'Cm', value: '200 FCFA' }],
      calculation: ['Monopole : Rm = 1 000 − 4Q = 200 ⇒ Qm=200, Pm=600', 'CPP : Qcpp=400, Pcpp=200'],
      conclusion: 'Le monopole restreint les quantités pour élever le prix.'
    },
    takeaways: [
      'La CPP repose sur 5 conditions : atomicité, homogénéité, libre entrée, transparence et mobilité.',
      'En CPP, l’entreprise est preneuse de prix (Rm = P) et maximise son profit quand P = Cm.',
      'La courbe d’offre court terme est la partie croissante de Cm au-dessus du min(CVM).',
      'À long terme en CPP, la libre entrée ramène le profit économique à zéro (P = min CM).',
      'En monopole, Rm = a − 2bQ < P et l’optimum vérifie Rm = Cm.',
      'Le monopole produit moins et vend plus cher qu’en CPP (perte sèche).',
      'L’indice de Lerner L = (P − Cm)/P mesure le pouvoir de marché.',
      'Oligopole = quelques grands acteurs ; concurrence monopolistique = nombreux acteurs différenciés.'
    ],
    quizQuestions: [
      { id: 'micro8-q1', subjectId: 'microeconomie', question: 'En CPP, quelle condition détermine le volume de production optimal ?', options: ['P = CT', 'P = Cm', 'Rm = 0', 'P = CF'], correctIndex: 1, explanation: 'Puisque Rm = P, la règle Rm = Cm devient P = Cm.' },
      { id: 'micro8-q2', subjectId: 'microeconomie', question: 'Un monopole face à P(Q) = 800 − 3Q a pour recette marginale :', options: ['800 − 3Q', '800 − 6Q', '400 − 3Q', '800 + 6Q'], correctIndex: 1, explanation: 'La pente double : Rm = a − 2bQ.' },
      { id: 'micro8-q3', subjectId: 'microeconomie', question: 'Le marché des opérateurs télécoms au Sénégal (Orange, Yas, Expresso) illustre :', options: ['Un monopole pur', 'Un oligopole', 'La CPP', 'Un monopsone'], correctIndex: 1, explanation: 'Quelques grandes entreprises interdépendantes.' },
      { id: 'micro8-q4', subjectId: 'microeconomie', question: 'À long terme en CPP, le profit économique tend vers :', options: ['L’infini', 'Zéro (P = min CM)', 'Le coût fixe', 'Le double de la recette'], correctIndex: 1, explanation: 'La libre entrée élimine les surprofits.' },
      { id: 'micro8-q5', subjectId: 'microeconomie', question: 'Quelle condition NE fait PAS partie de la CPP ?', options: ['Atomicité', 'Homogénéité', 'Barrières à l’entrée élevées', 'Transparence'], correctIndex: 2, explanation: 'La CPP exige au contraire la libre entrée et sortie.' },
      { id: 'micro8-q6', subjectId: 'microeconomie', question: 'Par rapport à la CPP, le monopole :', options: ['Produit plus et vend moins cher', 'Produit moins et vend plus cher', 'Donne les mêmes résultats', 'Vend toujours à perte'], correctIndex: 1, explanation: 'Qm < Qcpp et Pm > Pcpp.' },
      { id: 'micro8-q7', subjectId: 'microeconomie', question: 'L’indice de Lerner L = (P − Cm) / P vaut en CPP :', options: ['1', '0', '0,5', '−1'], correctIndex: 1, explanation: 'En CPP, P = Cm donc L = 0.' },
      { id: 'micro8-q8', subjectId: 'microeconomie', question: 'De nombreux restaurants proposant des menus différents illustrent :', options: ['La CPP', 'Le monopole', 'La concurrence monopolistique', 'L’oligopole pur'], correctIndex: 2, explanation: 'Beaucoup de vendeurs avec différenciation du produit.' },
      { id: 'micro8-q9', subjectId: 'microeconomie', question: 'Si P est inférieur au min(CVM), l’entreprise en CPP doit :', options: ['Produire à pleine capacité', 'Fermer temporairement (Q = 0)', 'Doubler ses prix', 'Embaucher'], correctIndex: 1, explanation: 'Produire augmente alors la perte par rapport à CF seul.' },
      { id: 'micro8-q10', subjectId: 'microeconomie', question: 'La perte sèche en monopole désigne :', options: ['La facture d’électricité', 'La perte de bien-être collectif due aux échanges empêchés', 'Le bénéfice du monopoleur', 'Les salaires versés'], correctIndex: 1, explanation: 'Les unités comprises entre Qm et Qcpp ne sont plus échangées.' }
    ]
  }
];
