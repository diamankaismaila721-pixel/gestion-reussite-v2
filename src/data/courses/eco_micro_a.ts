import { CourseChapter } from '../../types';

export const MICRO_CHAPTERS_A: CourseChapter[] = [
  // =========================================================================
  // MICROÉCONOMIE — CHAPITRE 1
  // =========================================================================
  {
    id: 'micro-ch1',
    subjectId: 'microeconomie',
    order: 1,
    title: 'Introduction à l’économie',
    readTimeMinutes: 14,
    introduction:
      'Pourquoi le riz importé coûte-t-il parfois plus cher au marché Sandaga ? Pourquoi une étudiante de DUT1 Gestion doit-elle choisir entre acheter un manuel de comptabilité, payer son abonnement bus Dakar Dem Dikk ou financer un crédit téléphone ? Ce chapitre pose les bases de toute la science économique : comprendre comment les individus, les entreprises et l’État gèrent des ressources limitées pour satisfaire des besoins quasiment illimités. Il fournit le vocabulaire, la logique du coût d’opportunité et la frontière des possibilités de production indispensables pour réussir l’ensemble des matières de gestion.',
    objectives: [
      'Expliquer le problème économique fondamental de la rareté et des choix sous contrainte.',
      'Distinguer les besoins, les biens économiques, les biens libres et les facteurs de production.',
      'Calculer et interpréter un coût d’opportunité et la frontière des possibilités de production (FPP).',
      'Différencier microéconomie et macroéconomie, ainsi que l’analyse positive et l’analyse normative.',
      'Identifier les acteurs du circuit économique élémentaire dans le contexte sénégalais.'
    ],
    sections: [
      {
        heading: 'I. L’objet de la science économique : rareté, besoins et choix',
        paragraphs: [
          'L’économie est la science sociale qui étudie la façon dont une société utilise des ressources rares pour produire des biens et des services utiles, puis les répartit entre ses membres. Le mot « économie » vient du grec oikonomia, qui signifie littéralement « administration de la maison ». Dans la vie quotidienne, un ménage de Pikine, une boutique de quartier à Thiès ou le ministère des Finances à Dakar font face au même problème : leurs moyens sont limités alors que leurs besoins ne le sont pas.',
          'Si le temps, l’argent, les terres agricoles et l’énergie étaient disponibles en quantité infinie, la science économique n’existerait pas : chacun prendrait tout ce qu’il désire sans renoncer à rien. En réalité, chaque franc CFA dépensé dans une opération ne peut plus servir à une autre, et chaque heure passée en ville ne peut plus servir à réviser ou à travailler. C’est cette tension permanente entre rareté des ressources et abondance des besoins qui oblige à arbitrer.'
        ],
        subsections: [
          {
            title: 'A. Les besoins humains et leur hiérarchie',
            paragraphs: [
              'Un besoin est un sentiment de manque accompagné du désir de le faire disparaître par la consommation d’un bien ou d’un service. Les économistes classent traditionnellement les besoins en deux grandes familles : les besoins primaires (vitaux), indispensables à la survie biologique comme se nourrir, boire de l’eau potable, se loger et se soigner ; et les besoins secondaires ou de civilisation, liés au confort, à l’éducation, à la communication, aux loisirs ou à la reconnaissance sociale (posséder un smartphone, suivre une formation supérieure, voyager).',
              'La pyramide de Maslow précise cette intuition en cinq niveaux successifs : besoins physiologiques, sécurité, appartenance sociale, estime et accomplissement de soi. En gestion, comprendre les besoins est essentiel car une entreprise ne survit que si elle propose un bien ou un service capable de répondre à un besoin réel et solvable — c’est-à-dire un besoin appuyé par un pouvoir d’achat suffisant.'
            ]
          },
          {
            title: 'B. Biens libres et biens économiques',
            paragraphs: [
              'Un bien libre existe naturellement en quantité surabondante et s’obtient sans travail ni paiement : l’air que nous respirons à l’air libre ou la lumière du soleil. À l’inverse, un bien économique est rare, utile et nécessite un effort de production (travail, capital, matières premières). Il a donc un coût de fabrication et généralement un prix sur le marché.',
              'Les biens économiques se divisent en biens matériels (un sac de riz, une moto Jakarta, un cahier) et en services immatériels (un trajet en TER Dakar-Diamniadio, un transfert Wave, un cours de comptabilité, une coupe de cheveux). Ils peuvent aussi être durables (un réfrigérateur qui sert plusieurs années), semi-durables (une paire de chaussures) ou non durables (un pain qui disparaît dès la première consommation). Enfin, on distingue les biens de consommation finale (achetés par les ménages) des biens de production ou d’équipement (une machine à coudre achetée par un tailleur).'
            ]
          },
          {
            title: 'C. Les trois questions économiques fondamentales',
            paragraphs: [
              'Toute société, qu’elle soit libérale, mixte ou planifiée, doit répondre à trois questions incontournables. Premièrement : QUE produire et en quelles quantités ? Faut-il cultiver davantage d’arachide ou de riz ? Produire des logements sociaux ou des bureaux ? Deuxièmement : COMMENT produire ? Quelle combinaison de travail humain et de machines adopter ? Un chantier de construction peut employer beaucoup de maçons avec des outils simples ou moins d’ouvriers avec une grue moderne. Troisièmement : POUR QUI produire ? Comment répartir les richesses créées entre les travailleurs, les propriétaires de capital, les agriculteurs et les personnes vulnérables ?'
            ]
          }
        ]
      },
      {
        heading: 'II. Ressources productives, coût d’opportunité et FPP',
        paragraphs: [
          'Pour produire des biens et des services, les entreprises combinent des facteurs de production. L’analyse économique classique en retient trois principaux : la terre (ou ressources naturelles : sols cultivables du Sénégal, phosphate, gaz, poisson, soleil), le travail (l’effort physique et intellectuel rémunéré des salariés, artisans, ingénieurs, commerciaux) et le capital technique (bâtiments, machines, véhicules, logiciels, fours de boulangerie). Les économistes modernes ajoutent souvent le capital humain (compétences, santé, formation) et l’esprit d’entreprise (capacité de l’entrepreneur à innover et à prendre des risques).',
          'Comme ces facteurs sont limités, tout choix implique un renoncement. C’est ici qu’intervient l’un des concepts les plus puissants de l’économie : le coût d’opportunité. Le coût d’opportunité d’une décision est la valeur de la meilleure alternative à laquelle on renonce pour réaliser ce choix. Il ne se limite donc pas à la dépense monétaire inscrite sur une facture : il inclut le gain perdu en ne choisissant pas l’autre option.'
        ],
        subsections: [
          {
            title: 'A. Comprendre le coût d’opportunité dans la vie courante',
            paragraphs: [
              'Imaginons un commerçant de Kaolack qui possède un local vacant. S’il décide d’y ouvrir sa propre boutique, le local ne lui coûte pas zéro franc CFA même s’il ne paie aucun loyer : son coût d’opportunité comprend le loyer qu’il aurait pu encaisser en louant ce local à un tiers. De même, pour un étudiant qui choisit de suivre un DUT1 à plein temps plutôt que d’accepter un emploi de vendeur payé 120 000 FCFA par mois, le coût économique de son année d’études est égal aux frais de scolarité et fournitures ajoutés aux salaires auxquels il a renoncé.'
            ]
          },
          {
            title: 'B. La Frontière des Possibilités de Production (FPP)',
            paragraphs: [
              'La Frontière des Possibilités de Production est une courbe qui représente la quantité maximale d’un bien Y qu’une économie ou une entreprise peut produire pour chaque niveau de production d’un bien X, lorsque tous ses facteurs de production sont pleinement utilisés avec la technologie disponible. Tous les points situés sur la courbe correspondent à des combinaisons efficaces : on ne peut pas produire plus de X sans sacrifier une partie de Y.',
              'Un point situé à l’intérieur de la courbe est réalisable mais inefficace : cela révèle du chômage, des machines arrêtées ou une mauvaise organisation du travail. Un point situé à l’extérieur de la courbe est impossible à atteindre à court terme avec les ressources actuelles. Pour repousser la FPP vers l’extérieur (croissance économique), il faut augmenter la quantité de facteurs (nouveaux investissements, plus de travailleurs formés) ou améliorer la technologie (irrigation moderne, numérisation, nouvelles machines).'
            ]
          },
          {
            title: 'C. La loi des coûts d’opportunité croissants',
            paragraphs: [
              'Dans la réalité, la FPP est généralement concave (bombée vers l’extérieur). Cela traduit la loi des coûts d’opportunité croissants : plus une économie consacre de ressources à un seul bien, plus chaque unité supplémentaire de ce bien oblige à sacrifier une quantité grandissante de l’autre bien. Pourquoi ? Parce que les facteurs de production ne sont pas parfaitement polyvalents : une terre adaptée au maraîchage dans les Niayes est moins performante pour la riziculture intensive.'
            ]
          }
        ]
      },
      {
        heading: 'III. Les grandes branches et méthodes de l’économie',
        paragraphs: [
          'La science économique s’est structurée autour de deux niveaux d’analyse complémentaires et de deux postures scientifiques distinctes. Maîtriser ces distinctions évite de confondre un raisonnement personnel, une décision d’entreprise et une politique économique nationale.'
        ],
        subsections: [
          {
            title: 'A. Microéconomie versus Macroéconomie',
            paragraphs: [
              'La microéconomie observe l’économie « à la loupe ». Elle étudie les décisions individuelles des consommateurs (comment un ménage répartit son budget entre nourriture et transport), des producteurs (quelle quantité de pain fabrique une boulangerie pour maximiser son bénéfice) et le fonctionnement d’un marché particulier (le marché de la tomate à Dakar, celui des télécoms ou du crédit bancaire).',
              'La macroéconomie observe l’économie « par satellite ». Elle raisonne sur de grands agrégats nationaux ou régionaux : le Produit Intérieur Brut (PIB), le taux de croissance, le taux de chômage, l’inflation, la masse monétaire de la zone UEMOA, la balance commerciale du Sénégal ou le déficit budgétaire de l’État. Les deux branches sont liées : les agrégats macroéconomiques résultent de millions de décisions microéconomiques.'
            ]
          },
          {
            title: 'B. Analyse positive versus Analyse normative',
            paragraphs: [
              'L’analyse positive décrit le monde tel qu’il est, à partir de faits observables, de statistiques et de modèles vérifiables. Elle répond à la question « Que se passe-t-il ? ». Exemple : « Une hausse de 10 % du prix du carburant entraîne une baisse de la demande de trajets longue distance. » Une proposition positive peut être vraie ou fausse, et on peut la tester avec des données.',
              'L’analyse normative exprime un jugement de valeur sur ce que le monde devrait être. Elle répond à la question « Que faut-il faire ? ». Exemple : « L’État devrait subventionner le riz local pour protéger le pouvoir d’achat des ménages modestes. » Cette affirmation dépend de préférences sociales, politiques et morales ; elle oriente les décisions publiques.'
            ]
          },
          {
            title: 'C. Les agents économiques et les grands systèmes',
            paragraphs: [
              'Pour simplifier l’observation d’un pays, on regroupe les acteurs en agents économiques selon leur fonction principale : les ménages (consomment et fournissent le travail), les entreprises non financières (produisent des biens et services marchands), les institutions financières comme les banques et assurances (collectent l’épargne et accordent des crédits), les administrations publiques (produisent des services non marchands financés par l’impôt et redistribuent les revenus) et le reste du monde (échanges d’importations et d’exportations). Ces agents interagissent soit dans une économie de marché (les prix guident l’allocation), soit dans une économie planifiée (l’État décide centralement), soit — cas le plus fréquent comme au Sénégal — dans une économie mixte combinant marché libre et régulation publique.'
            ]
          }
        ]
      }
    ],
    definitions: [
      { term: 'Rareté', meaning: 'Caractère limité des ressources disponibles (argent, temps, matières premières, main-d’œuvre qualifiée) par rapport aux besoins humains potentiellement illimités.' },
      { term: 'Coût d’opportunité', meaning: 'Valeur de la meilleure alternative à laquelle on renonce lorsqu’on fait un choix économique. Il comprend à la fois le coût explicite (dépensé) et le coût implicite (gain sacrifié).' },
      { term: 'Bien économique', meaning: 'Bien rare et utile dont la mise à disposition exige un effort de production et implique généralement le paiement d’un prix.' },
      { term: 'Facteurs de production', meaning: 'Ensemble des ressources mobilisées pour produire des biens et services : terre (ressources naturelles), travail, capital technique, capital humain et organisation entrepreneuriale.' },
      { term: 'Frontière des possibilités de production (FPP)', meaning: 'Courbe montrant les quantités maximales de deux biens qu’une économie peut produire en utilisant pleinement et efficacement ses ressources et sa technologie.' },
      { term: 'Analyse positive', meaning: 'Démarche scientifique qui décrit, explique et prédit des phénomènes économiques observables sans porter de jugement de valeur.' },
      { term: 'Analyse normative', meaning: 'Démarche qui formule des recommandations et des jugements sur ce que devrait être la politique économique en fonction d’objectifs sociaux.' }
    ],
    formulas: [
      {
        label: 'Coût d’opportunité unitaire (passage d’un point A à un point B sur la FPP)',
        expression: 'CO(X en unités de Y) = |ΔY / ΔX| = |(Y_B − Y_A) / (X_B − X_A)|',
        symbols: [
          { symbol: 'CO', meaning: 'Coût d’opportunité d’une unité supplémentaire du bien X' },
          { symbol: 'ΔY', meaning: 'Quantité de bien Y sacrifiée (variation de Y entre A et B)' },
          { symbol: 'ΔX', meaning: 'Quantité supplémentaire de bien X obtenue (variation de X)' }
        ],
        note: 'Si pour produire 20 kg de mil en plus on renonce à 10 kg d’arachide, le coût d’opportunité de 1 kg de mil est de 10 / 20 = 0,5 kg d’arachide.'
      },
      {
        label: 'Coût économique total d’une décision',
        expression: 'Coût économique = Coût explicite (dépenses réelles) + Coût implicite (revenu sacrifié)',
        symbols: [
          { symbol: 'Coût explicite', meaning: 'Sorties d’argent réellement payées (factures, loyers, achats)' },
          { symbol: 'Coût implicite', meaning: 'Valeur des ressources propres utilisées (loyer perdu, salaire auquel on renonce)' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Coût d’opportunité d’un étudiant de DUT1 à Dakar',
        statement:
          'Moussa hésite entre s’inscrire à une année de DUT1 Gestion (scolarité 450 000 FCFA, fournitures et transport 250 000 FCFA) ou travailler à plein temps dans une boutique à Médina où il gagnerait 125 000 FCFA par mois pendant 9 mois. Quel est le coût économique réel de son année d’études ?',
        steps: [
          'Calcul du coût explicite (argent réellement déboursé) : 450 000 + 250 000 = 700 000 FCFA.',
          'Calcul du coût implicite (salaire auquel il renonce pendant 9 mois) : 125 000 × 9 = 1 125 000 FCFA.',
          'Addition des deux composantes : Coût économique = 700 000 + 1 125 000 = 1 825 000 FCFA.',
          'Interprétation : même si Moussa paie 700 000 FCFA, sa décision mobilise en réalité 1 825 000 FCFA de ressources.'
        ],
        result: '1 825 000 FCFA (700 000 FCFA explicites + 1 125 000 FCFA implicites)'
      },
      {
        title: 'Frontière des possibilités de production d’une coopérative agricole à Thiès',
        statement:
          'Une coopérative dispose de 100 heures de travail par semaine pour cultiver des oignons (en sacs) et des tomates (en caisses). Produire 1 sac d’oignons prend 2 heures et produire 1 caisse de tomates prend 5 heures. Déterminez les combinaisons extrêmes, la production de tomates si elle produit 30 sacs d’oignons, et le coût d’opportunité de 1 sac d’oignons.',
        steps: [
          'Si tout le temps va aux oignons : 100 / 2 = 50 sacs d’oignons (et 0 caisse de tomates).',
          'Si tout le temps va aux tomates : 100 / 5 = 20 caisses de tomates (et 0 sac d’oignons).',
          'Si la coopérative produit 30 sacs d’oignons, elle consomme 30 × 2 = 60 heures. Il reste 100 − 60 = 40 heures pour les tomates, soit 40 / 5 = 8 caisses.',
          'Coût d’opportunité de 1 sac d’oignons : 2 heures libèrent 2 / 5 = 0,4 caisse de tomates. Vérification : passer de (0 oignon ; 20 tomates) à (30 oignons ; 8 tomates) sacrifie 12 tomates pour 30 oignons, soit 12 / 30 = 0,4.'
        ],
        result: 'Max : 50 sacs ou 20 caisses ; avec 30 sacs : 8 caisses ; CO(1 sac d’oignons) = 0,4 caisse de tomates'
      },
      {
        title: 'Arbitrage d’un commerçant de Touba : ouvrir une deuxième boutique ou placer son épargne',
        statement:
          'Fatou dispose de 2 000 000 FCFA d’épargne. Elle peut soit ouvrir un kiosque de transfert d’argent qui lui rapporte 420 000 FCFA de bénéfice net comptable par an après paiement des charges, soit placer cet argent dans un dépôt à terme rémunéré à 6 % par an. En plus, si elle gère elle-même le kiosque, elle quitte un emploi à temps partiel payé 30 000 FCFA par mois. Quel est son bénéfice économique réel ?',
        steps: [
          'Revenu financier perdu (coût implicite du capital) : 2 000 000 × 6 % = 120 000 FCFA par an.',
          'Salaire sacrifié (coût implicite du travail) : 30 000 × 12 = 360 000 FCFA par an.',
          'Coût implicite total : 120 000 + 360 000 = 480 000 FCFA.',
          'Bénéfice économique = bénéfice comptable − coûts implicites = 420 000 − 480 000 = −60 000 FCFA.'
        ],
        result: '−60 000 FCFA par an : comptablement rentable, mais économiquement moins avantageux que l’alternative'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Confondre coût d’opportunité et prix payé en caisse.',
        why: 'Le prix payé ne reflète que la sortie d’argent directe, alors que beaucoup de ressources propres (temps, local, épargne) ont aussi une valeur marchande.',
        tip: 'Pose-toi toujours la question : « Qu’aurais-je gagné avec la meilleure autre option ? »'
      },
      {
        mistake: 'Mélanger analyse positive et analyse normative.',
        why: 'En examen, qualifier une opinion politique d’« analyse positive » fait perdre des points car elle n’est pas vérifiable par les faits.',
        tip: 'Repère les mots « devrait », « il faut », « injuste » : ils signalent presque toujours une phrase normative.'
      },
      {
        mistake: 'Croire qu’un point sous la FPP est impossible à atteindre.',
        why: 'Un point à l’intérieur de la FPP est parfaitement réalisable ; il indique simplement que des ressources sont gaspillées ou inutilisées.',
        tip: 'Retiens la règle des 3 zones : dedans = inefficace, sur la courbe = efficace, dehors = impossible à court terme.'
      }
    ],
    tdExercise: {
      title: 'Production d’une PME textile à Dakar (boubous et chemises)',
      scenario:
        'Un atelier de confection de la zone industrielle dispose de 120 heures de machines à coudre par semaine. Un boubou nécessite 3 heures de machine et une chemise nécessite 2 heures.',
      data: [
        { label: 'Capacité hebdomadaire', value: '120 heures' },
        { label: 'Temps par boubou (X)', value: '3 heures' },
        { label: 'Temps par chemise (Y)', value: '2 heures' }
      ],
      questions: [
        'Écrire l’équation de la frontière des possibilités de production reliant X (boubous) et Y (chemises).',
        'Calculer la production maximale si l’atelier ne fabrique que des boubous, puis que des chemises.',
        'La combinaison (20 boubous ; 25 chemises) est-elle efficace, inefficace ou impossible ? Justifier par le calcul.',
        'Quel est le coût d’opportunité d’un boubou supplémentaire exprimé en chemises ?',
        'Si l’atelier achète une nouvelle machine ajoutant 30 heures par semaine, que devient la FPP ?'
      ],
      correction: [
        '1. Équation de la FPP : 3X + 2Y = 120, ce qui s’écrit aussi Y = 60 − 1,5X.',
        '2. Si Y = 0 : Xmax = 120 / 3 = 40 boubous. Si X = 0 : Ymax = 120 / 2 = 60 chemises.',
        '3. Pour (20 ; 25) : temps utilisé = 3(20) + 2(25) = 60 + 50 = 110 heures. Comme 110 < 120, il reste 10 heures inutilisées : la combinaison est réalisable mais INEFFICACE (située à l’intérieur de la FPP).',
        '4. Coût d’opportunité d’un boubou : pente |ΔY/ΔX| = 1,5. Produire 1 boubou (3 h) oblige à renoncer à 3 / 2 = 1,5 chemise.',
        '5. Nouvelle capacité : 120 + 30 = 150 heures. Nouvelle FPP : 3X + 2Y = 150 (max 50 boubous ou 75 chemises). La courbe se déplace parallèlement vers l’extérieur : c’est une croissance des capacités.'
      ]
    },
    example: {
      title: 'Synthèse — Arbitrage temps/ressources d’une boutique de quartier',
      context:
        'Un gérant de boutique à Parcelles Assainies dispose d’un budget hebdomadaire limité pour réapprovisionner son stock entre riz parfumé et huile végétale.',
      data: [
        { label: 'Budget disponible', value: '300 000 FCFA' },
        { label: 'Sac de riz', value: '20 000 FCFA' },
        { label: 'Bidon d’huile', value: '15 000 FCFA' }
      ],
      calculation: [
        'Max riz = 300 000 / 20 000 = 15 sacs',
        'Max huile = 300 000 / 15 000 = 20 bidons',
        'CO(1 sac de riz) = 20 000 / 15 000 = 1,33 bidon d’huile'
      ],
      conclusion: 'Chaque sac de riz supplémentaire oblige à renoncer à 1,33 bidon d’huile.'
    },
    takeaways: [
      'La rareté des ressources face aux besoins illimités est le fondement de la science économique.',
      'Tout choix entraîne un coût d’opportunité égal à la meilleure alternative sacrifiée.',
      'Le coût économique additionne toujours coûts explicites (payés) et coûts implicites (renoncés).',
      'Sur la FPP : intérieur = inefficace, sur la courbe = efficace, extérieur = impossible à court terme.',
      'Le progrès technique et l’accumulation de facteurs déplacent la FPP vers l’extérieur.',
      'La microéconomie étudie les décisions individuelles et les marchés ; la macroéconomie étudie les agrégats nationaux.',
      'L’analyse positive décrit les faits vérifiables ; l’analyse normative exprime des jugements de valeur.',
      'Au Sénégal comme dans la plupart des pays, le système économique est mixte (marché + régulation de l’État).'
    ],
    quizQuestions: [
      { id: 'micro1-q1', subjectId: 'microeconomie', question: 'Quel problème central fonde l’existence de la science économique ?', options: ['La rareté des ressources face aux besoins illimités', 'L’absence totale d’entreprises privées', 'La surabondance permanente de monnaie', 'La disparition des besoins primaires'], correctIndex: 0, explanation: 'Sans rareté, aucun arbitrage ni prix ne serait nécessaire.' },
      { id: 'micro1-q2', subjectId: 'microeconomie', question: 'Le coût d’opportunité d’une décision correspond à :', options: ['La TVA facturée sur l’achat', 'La meilleure alternative à laquelle on renonce', 'Le bénéfice comptable de l’année passée', 'Uniquement les frais bancaires'], correctIndex: 1, explanation: 'Il mesure la valeur de l’option suivante la plus avantageuse que l’on sacrifie.' },
      { id: 'micro1-q3', subjectId: 'microeconomie', question: 'Parmi les éléments suivants, lequel est un bien libre ?', options: ['Une bouteille d’eau minérale', 'Un ticket de bus', 'L’air naturel respiré en plein air', 'Un téléphone portable'], correctIndex: 2, explanation: 'L’air naturel est abondant et ne nécessite aucun travail de production.' },
      { id: 'micro1-q4', subjectId: 'microeconomie', question: 'Un point situé à l’intérieur de la FPP indique :', options: ['Une situation impossible à court terme', 'Une utilisation pleinement efficace des ressources', 'Une sous-utilisation ou une inefficacité des ressources', 'Une inflation élevée'], correctIndex: 2, explanation: 'On pourrait produire davantage des deux biens sans ressources supplémentaires.' },
      { id: 'micro1-q5', subjectId: 'microeconomie', question: 'Quelle phrase relève d’une analyse normative ?', options: ['Le prix du sucre a augmenté de 5 % cette année', 'Le PIB du Sénégal a progressé de 4,5 %', 'L’État devrait augmenter le salaire minimum', 'La demande diminue quand le prix augmente'], correctIndex: 2, explanation: 'Le verbe « devrait » traduit un jugement de valeur et une recommandation.' },
      { id: 'micro1-q6', subjectId: 'microeconomie', question: 'Laquelle de ces questions relève de la microéconomie ?', options: ['Le taux de chômage national au Sénégal', 'L’inflation dans la zone UEMOA', 'La décision d’une boulangerie sur le nombre de pains à produire', 'Le déficit budgétaire de l’État'], correctIndex: 2, explanation: 'La microéconomie analyse les décisions individuelles d’un consommateur, d’une entreprise ou d’un marché précis.' },
      { id: 'micro1-q7', subjectId: 'microeconomie', question: 'Quel facteur permet de déplacer toute la FPP vers l’extérieur ?', options: ['La baisse de la durée de travail', 'Le progrès technique et la formation de la main-d’œuvre', 'Le chômage structurel', 'La destruction d’usines'], correctIndex: 1, explanation: 'De meilleures technologies et compétences augmentent la capacité productive totale.' },
      { id: 'micro1-q8', subjectId: 'microeconomie', question: 'Si produire 10 sacs de mil oblige à sacrifier 5 sacs d’arachide, le coût d’opportunité de 1 sac de mil est :', options: ['2 sacs d’arachide', '0,5 sac d’arachide', '5 sacs d’arachide', '15 sacs d’arachide'], correctIndex: 1, explanation: 'CO(mil) = |Δarachide / Δmil| = 5 / 10 = 0,5 sac d’arachide.' },
      { id: 'micro1-q9', subjectId: 'microeconomie', question: 'Un four acheté par une boulangerie à Dakar est :', options: ['Un bien libre', 'Un service non marchand', 'Un bien de production (capital technique)', 'Un besoin primaire'], correctIndex: 2, explanation: 'Il sert durablement à fabriquer d’autres biens destinés à la vente.' },
      { id: 'micro1-q10', subjectId: 'microeconomie', question: 'Quel est le coût économique d’un commerce rapportant un bénéfice comptable si son propriétaire renonce à un loyer et à un salaire ?', options: ['Uniquement ses achats de marchandises', 'Ses coûts explicites additionnés aux coûts implicites (loyer et salaire sacrifiés)', 'Uniquement la patente', 'Zéro franc CFA'], correctIndex: 1, explanation: 'Le coût économique intègre toujours la valeur des ressources propres mobilisées.' }
    ]
  },

  // =========================================================================
  // MICROÉCONOMIE — CHAPITRE 2
  // =========================================================================
  {
    id: 'micro-ch2',
    subjectId: 'microeconomie',
    order: 2,
    title: 'Introduction à la microéconomie',
    readTimeMinutes: 14,
    introduction:
      'Comment se forme le prix du kilo d’oignon à la foire de Sandaga sans qu’aucune autorité ne fixe chaque étiquette à la minute ? Pourquoi une baisse des récoltes fait-elle grimper les prix alors qu’une promotion massive attire les foules ? Ce chapitre présente les fondements de la démarche microéconomique : le postulat de rationalité, l’hypothèse « toutes choses égales par ailleurs », la distinction entre variables endogènes et exogènes, ainsi que le fonctionnement général d’un marché par l’offre et la demande.',
    objectives: [
      'Comprendre les hypothèses de base de la microéconomie néoclassique (rationalité, information, ceteris paribus).',
      'Distinguer raisonnement marginal, analyse statique et statique comparative.',
      'Représenter et interpréter les courbes d’offre, de demande et le prix d’équilibre.',
      'Calculer un équilibre de marché simple ainsi que l’excès de demande (pénurie) ou d’offre (surplus).',
      'Différencier un déplacement le long de la courbe d’un déplacement de la courbe elle-même.'
    ],
    sections: [
      {
        heading: 'I. La méthode et les hypothèses de la microéconomie',
        paragraphs: [
          'La microéconomie modélise les comportements individuels à partir de simplifications volontaires appelées hypothèses. Un modèle économique n’est pas une photographie parfaite du réel — tout comme une carte routière de Dakar n’affiche pas chaque arbre — mais il isole les mécanismes essentiels pour prédire des réactions face à un changement de prix, de revenu ou de taxe.',
          'Au cœur de cette approche figure l’individualisme méthodologique : pour expliquer un phénomène collectif (par exemple la hausse du prix des billets d’avion ou le succès d’un service de mobile money), on part des choix rationnels des individus qui composent ce marché.'
        ],
        subsections: [
          {
            title: 'A. L’homo œconomicus et la rationalité',
            paragraphs: [
              'En microéconomie standard, chaque agent est supposé rationnel. Pour un consommateur, être rationnel signifie classer ses préférences de manière cohérente et choisir le panier qui lui procure la plus grande satisfaction possible compte tenu de son budget. Pour une entreprise, être rationnel signifie chercher à maximiser son profit compte tenu des coûts de production et du prix du marché. Attention : être rationnel ne veut pas dire être égoïste ou calculateur en permanence ; cela signifie simplement agir de façon cohérente avec ses objectifs et ses contraintes.'
            ]
          },
          {
            title: 'B. L’hypothèse « ceteris paribus » (toutes choses égales par ailleurs)',
            paragraphs: [
              'Dans le monde réel, plusieurs facteurs changent en même temps : pendant que le prix du carburant monte, les salaires ou le climat peuvent aussi varier. Pour isoler l’effet d’une seule variable (par exemple le prix), les économistes utilisent la clause latine ceteris paribus, qui signifie « toutes choses égales par ailleurs ». On fait donc varier le prix tout en supposant provisoirement que le revenu, les goûts et les prix des autres biens ne bougent pas.'
            ]
          },
          {
            title: 'C. Le raisonnement à la marge',
            paragraphs: [
              'Les bonnes décisions économiques se prennent rarement en « tout ou rien », mais à la marge — c’est-à-dire en comparant ce que rapporte une unité supplémentaire (bénéfice marginal) et ce qu’elle coûte (coût marginal). Une compagnie de transport Dakar–Saint-Louis ne se demande pas seulement combien lui coûte l’ensemble de la ligne, mais si ajouter un départ supplémentaire rapporte plus de recettes qu’il n’entraîne de carburant et de salaire supplémentaire. Tant que le gain marginal dépasse le coût marginal, l’activité vaut la peine d’être étendue.'
            ]
          }
        ]
      },
      {
        heading: 'II. Le fonctionnement d’un marché : offre, demande et équilibre',
        paragraphs: [
          'Un marché n’est pas nécessairement un lieu physique comme le marché Kermel ou Tilène : c’est l’ensemble des rencontres, physiques ou numériques (boutique, téléphone, plateforme en ligne), entre des acheteurs (la demande) et des vendeurs (l’offre) autour d’un bien ou d’un service donné. Le prix joue le rôle de signal et de mécanisme d’ajustement entre leurs désirs souvent opposés.'
        ],
        subsections: [
          {
            title: 'A. La demande et la loi de la demande',
            paragraphs: [
              'La quantité demandée d’un bien est la quantité que les acheteurs souhaitent et peuvent acheter à un prix donné. La loi de la demande établit que, toutes choses égales par ailleurs, lorsque le prix d’un bien augmente, la quantité demandée diminue ; et lorsque son prix baisse, la quantité demandée augmente. Graphiquement, la courbe de demande est donc décroissante (pente négative).',
              'Attention à la distinction fondamentale : une variation du prix du bien lui-même provoque un déplacement LE LONG de la courbe de demande. En revanche, une variation d’un autre facteur (hausse du revenu des ménages, campagne publicitaire, variation du prix d’un bien concurrent ou saison de fête comme la Tabaski) provoque un déplacement DE TOUTE la courbe vers la droite (hausse de demande) ou vers la gauche (baisse de demande).'
            ]
          },
          {
            title: 'B. L’offre et la loi de l’offre',
            paragraphs: [
              'La quantité offerte est la quantité que les producteurs ou commerçants sont prêts à vendre à un prix donné. La loi de l’offre indique que, toutes choses égales par ailleurs, plus le prix est élevé, plus la quantité offerte est importante, car vendre devient plus rentable et permet de couvrir des coûts marginaux plus élevés. La courbe d’offre est donc croissante (pente positive).',
              'Là encore, un changement de prix fait bouger l’économie le long de la courbe d’offre. Un changement des coûts de production (prix de la farine, électricité Senelec, carburant), une innovation technologique, la météo agricole ou l’arrivée de nouveaux vendeurs déplacent l’ensemble de la courbe d’offre.'
            ]
          },
          {
            title: 'C. L’équilibre de marché et le rôle autorégulateur du prix',
            paragraphs: [
              'L’équilibre du marché est atteint au point d’intersection des courbes d’offre et de demande : la quantité demandée égale exactement la quantité offerte (Qd = Qo). On obtient le prix d’équilibre (P*) et la quantité d’équilibre (Q*).',
              'Si le prix pratiqué est supérieur à P*, les vendeurs proposent plus que ce que les acheteurs veulent prendre : il y a un excès d’offre (surplus ou invendus). Pour écouler leurs stocks, les vendeurs baissent leurs prix, ce qui ramène le marché vers P*. Si le prix est inférieur à P*, les acheteurs veulent plus que ce qui est disponible : il y a un excès de demande (pénurie ou file d’attente), qui pousse les prix à la hausse jusqu’à l’équilibre.'
            ]
          }
        ]
      },
      {
        heading: 'III. Variables, modèles et statique comparative',
        paragraphs: [
          'En microéconomie, un modèle écrit mathématiquement comprend deux types de variables : les variables endogènes, expliquées et déterminées À L’INTÉRIEUR du modèle (par exemple P* et Q* sur un marché), et les variables exogènes, données de l’extérieur (par exemple le revenu R des ménages ou le prix de l’engrais).',
          'La statique comparative consiste à comparer deux états d’équilibre : l’équilibre initial avant un choc (par exemple avant la hausse du prix du carburant) et le nouvel équilibre après le choc. Cette méthode en trois étapes sert de base à tous les exercices d’examen : (1) déterminer quelle courbe se déplace (offre, demande ou les deux) ; (2) indiquer le sens du déplacement (droite ou gauche) ; (3) lire le nouvel impact sur P* et Q*.'
        ]
      }
    ],
    definitions: [
      { term: 'Ceteris paribus', meaning: 'Expression latine signifiant « toutes choses égales par ailleurs ». Elle permet d’étudier l’effet d’une seule variable en maintenant toutes les autres constantes.' },
      { term: 'Rationalité économique', meaning: 'Hypothèse selon laquelle un agent choisit de façon cohérente la meilleure option possible (utilité maximale ou profit maximal) sous ses contraintes.' },
      { term: 'Raisonnement marginal', meaning: 'Méthode d’analyse consistant à comparer le gain apporté par une unité supplémentaire (marginal) à son coût supplémentaire.' },
      { term: 'Équilibre de marché', meaning: 'Situation où le prix égalise exactement la quantité offerte et la quantité demandée (Qo = Qd), sans surplus ni pénurie.' },
      { term: 'Variable endogène / exogène', meaning: 'Une variable endogène est déterminée par le modèle (ex. P* et Q*), tandis qu’une variable exogène est imposée de l’extérieur (ex. fiscalité, météo, revenu).' },
      { term: 'Statique comparative', meaning: 'Comparaison entre un équilibre initial et un nouvel équilibre après modification d’une variable exogène.' }
    ],
    formulas: [
      {
        label: 'Équilibre de marché linéaire',
        expression: 'Qd(P) = a − b·P   ;   Qo(P) = c + d·P   ;   À l’équilibre : Qd(P*) = Qo(P*)',
        symbols: [
          { symbol: 'Qd, Qo', meaning: 'Quantités demandée et offerte' },
          { symbol: 'P', meaning: 'Prix unitaire du bien (en FCFA)' },
          { symbol: 'a, c', meaning: 'Constantes (demande/offre autonomes)' },
          { symbol: 'b, d', meaning: 'Paramètres positifs mesurant la sensibilité au prix' },
          { symbol: 'P*, Q*', meaning: 'Prix et quantité d’équilibre' }
        ]
      },
      {
        label: 'Formule directe du prix d’équilibre (formes linéaires)',
        expression: 'P* = (a − c) / (b + d)',
        symbols: [
          { symbol: 'a − c', meaning: 'Écart entre la constante de demande et celle d’offre' },
          { symbol: 'b + d', meaning: 'Somme des pentes (sensibilités absolues au prix)' }
        ],
        note: 'Substituez ensuite P* dans Qd ou Qo pour obtenir Q* et vérifiez toujours que Qd(P*) = Qo(P*).'
      },
      {
        label: 'Mesure du déséquilibre à un prix P donné',
        expression: 'Surplus = Qo(P) − Qd(P) (si P > P*)   |   Pénurie = Qd(P) − Qo(P) (si P < P*)',
        symbols: [
          { symbol: 'Surplus', meaning: 'Excès d’offre (marchandises invendues)' },
          { symbol: 'Pénurie', meaning: 'Excès de demande (acheteurs non servis)' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Équilibre du marché de l’oignon local au marché de Thiès',
        statement:
          'Sur le marché hebdomadaire de Thiès, les fonctions de demande et d’offre journalières d’oignon (en kg, prix P en FCFA) sont : Qd = 1 200 − 1,5P et Qo = 200 + 0,5P. Calculez le prix et la quantité d’équilibre.',
        steps: [
          'À l’équilibre : Qd = Qo, donc 1 200 − 1,5P = 200 + 0,5P.',
          'Regroupons les constantes et les termes en P : 1 200 − 200 = 0,5P + 1,5P → 1 000 = 2P.',
          'D’où le prix d’équilibre : P* = 1 000 / 2 = 500 FCFA le kilo.',
          'Quantité d’équilibre : Q* = 1 200 − 1,5(500) = 1 200 − 750 = 450 kg. Vérification : Qo = 200 + 0,5(500) = 450 kg.'
        ],
        result: 'P* = 500 FCFA/kg et Q* = 450 kg par jour'
      },
      {
        title: 'Effet d’un prix plafond fixé à 350 FCFA/kg',
        statement:
          'En reprenant le même marché de Thiès (Qd = 1 200 − 1,5P ; Qo = 200 + 0,5P), que se passe-t-il si une décision administrative plafonne le prix de vente à 350 FCFA le kg ?',
        steps: [
          'Calcul de la quantité demandée à 350 FCFA : Qd = 1 200 − 1,5(350) = 1 200 − 525 = 675 kg.',
          'Calcul de la quantité offerte à 350 FCFA : Qo = 200 + 0,5(350) = 200 + 175 = 375 kg.',
          'Comparaison : Qd (675) > Qo (375). Il y a donc un excès de demande (pénurie).',
          'Ampleur de la pénurie : 675 − 375 = 300 kg non satisfaits chaque jour.'
        ],
        result: 'Pénurie de 300 kg/jour au prix plafond de 350 FCFA/kg'
      },
      {
        title: 'Statique comparative : choc de demande avant la Tabaski',
        statement:
          'Toujours sur le marché de Thiès (offre inchangée Qo = 200 + 0,5P), la demande augmente de 200 kg à tout niveau de prix à l’approche de la fête : Qd2 = 1 400 − 1,5P. Quel est le nouvel équilibre ?',
        steps: [
          'La courbe de demande se déplace vers la droite (+200 kg).',
          'Nouvel équilibre : 1 400 − 1,5P = 200 + 0,5P → 1 200 = 2P.',
          'Nouveau prix d’équilibre : P2* = 1 200 / 2 = 600 FCFA/kg (+100 FCFA par rapport à 500).',
          'Nouvelle quantité d’équilibre : Q2* = 200 + 0,5(600) = 500 kg (+50 kg par rapport à 450).'
        ],
        result: 'Nouvel équilibre : P2* = 600 FCFA/kg et Q2* = 500 kg'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Confondre « variation de la quantité demandée » et « variation de la demande ».',
        why: 'La première est un simple glissement le long de la courbe dû au prix du bien ; la seconde est un déplacement entier de la courbe dû à un facteur extérieur (revenu, mode, météo).',
        tip: 'Si seul P change, on reste sur la courbe. Si un autre élément change, on trace une nouvelle courbe.'
      },
      {
        mistake: 'Écrire la courbe d’offre avec une pente négative.',
        why: 'Sauf cas très particuliers, un vendeur souhaite vendre davantage quand le prix est élevé car sa marge augmente.',
        tip: 'Mémorise : Demande = Descendante ; Offre = ascendante (en montant).'
      },
      {
        mistake: 'Oublier de vérifier l’égalité Qd(P*) = Qo(P*) en fin d’exercice.',
        why: 'Une petite erreur de signe lors de la résolution donne deux quantités différentes sans qu’on s’en aperçoive.',
        tip: 'Calcule toujours Q* dans les deux équations pour être sûr à 100 % de ton résultat.'
      }
    ],
    tdExercise: {
      title: 'Analyse complète du marché de la mangue à Ziguinchor',
      scenario:
        'Pendant la saison des mangues, un groupement de commerçants étudie les équations suivantes (Q en caisses, P en FCFA) : Qd = 800 − 0,4P et Qo = −100 + 0,5P.',
      data: [
        { label: 'Demande initiale', value: 'Qd = 800 − 0,4P' },
        { label: 'Offre initiale', value: 'Qo = −100 + 0,5P' },
        { label: 'Prix minimum testé', value: '1 200 FCFA/caisse' }
      ],
      questions: [
        'Déterminer le prix à partir duquel les vendeurs acceptent de proposer des mangues (prix plancher de l’offre).',
        'Calculer le prix et la quantité d’équilibre initiaux.',
        'Au prix de 1 200 FCFA la caisse, existe-t-il un surplus ou une pénurie ? Calculer son montant.',
        'Une mauvaise météo réduit l’offre de 180 caisses à tout prix. Donner la nouvelle fonction Qo2 et calculer le nouvel équilibre.'
      ],
      correction: [
        '1. L’offre devient positive lorsque Qo = 0 → −100 + 0,5P = 0 → P = 200 FCFA/caisse.',
        '2. À l’équilibre : 800 − 0,4P = −100 + 0,5P → 900 = 0,9P → P* = 1 000 FCFA/caisse. Q* = 800 − 0,4(1 000) = 400 caisses (vérif. : −100 + 0,5(1 000) = 400).',
        '3. À P = 1 200 FCFA : Qd = 800 − 480 = 320 caisses ; Qo = −100 + 600 = 500 caisses. Comme Qo > Qd, il y a un SURPLUS (excès d’offre) de 500 − 320 = 180 caisses.',
        '4. Nouvelle offre : Qo2 = (−100 − 180) + 0,5P = −280 + 0,5P. Équilibre : 800 − 0,4P = −280 + 0,5P → 1 080 = 0,9P → P2* = 1 200 FCFA/caisse. Q2* = 800 − 0,4(1 200) = 320 caisses. Le prix monte et la quantité échangée baisse.'
      ]
    },
    example: {
      title: 'Synthèse — Marché local de l’oignon',
      context: 'Équilibre journalier d’un marché alimentaire de quartier à Dakar.',
      data: [
        { label: 'Demande', value: 'Qd = 1 200 − 1,5P' },
        { label: 'Offre', value: 'Qo = 200 + 0,5P' }
      ],
      calculation: ['1 200 − 1,5P = 200 + 0,5P ⇒ 2P = 1 000 ⇒ P* = 500 FCFA', 'Q* = 450 kg'],
      conclusion: 'Le prix s’ajuste spontanément à 500 FCFA/kg.'
    },
    takeaways: [
      'Un modèle microéconomique simplifie la réalité pour isoler les relations de cause à effet.',
      'La rationalité consiste à optimiser son objectif (utilité ou profit) sous contrainte.',
      'Ceteris paribus signifie « toutes choses égales par ailleurs ».',
      'Le raisonnement marginal compare toujours le gain et le coût d’une unité supplémentaire.',
      'La courbe de demande décroît avec le prix ; la courbe d’offre croît avec le prix.',
      'Une variation du prix crée un déplacement le long de la courbe ; un autre facteur déplace toute la courbe.',
      'À l’équilibre, Qd = Qo : il n’existe ni surplus ni pénurie.',
      'La statique comparative compare l’équilibre avant et après un choc exogène.'
    ],
    quizQuestions: [
      { id: 'micro2-q1', subjectId: 'microeconomie', question: 'Que signifie l’expression « ceteris paribus » ?', options: ['Les prix augmentent toujours', 'Toutes choses égales par ailleurs', 'L’État fixe les prix', 'Le marché est en pénurie'], correctIndex: 1, explanation: 'On isole une variable en gardant toutes les autres constantes.' },
      { id: 'micro2-q2', subjectId: 'microeconomie', question: 'Selon la loi de la demande, quand le prix d’un bien augmente (toutes choses égales par ailleurs) :', options: ['La quantité demandée augmente', 'La quantité demandée diminue', 'La courbe d’offre s’inverse', 'Le revenu double'], correctIndex: 1, explanation: 'Une hausse de prix réduit la quantité demandée.' },
      { id: 'micro2-q3', subjectId: 'microeconomie', question: 'Que provoque une hausse du revenu des ménages sur la demande d’un bien normal ?', options: ['Un glissement vers le haut sur la même courbe', 'Un déplacement de la courbe de demande vers la droite', 'Une disparition du marché', 'Un déplacement vers la gauche'], correctIndex: 1, explanation: 'À tout prix donné, les ménages achètent davantage.' },
      { id: 'micro2-q4', subjectId: 'microeconomie', question: 'Si le prix pratiqué est supérieur au prix d’équilibre P*, on observe :', options: ['Une pénurie', 'Un surplus (excès d’offre)', 'Une demande infinie', 'Un équilibre stable'], correctIndex: 1, explanation: 'Les vendeurs proposent plus que ce que les acheteurs veulent acquérir.' },
      { id: 'micro2-q5', subjectId: 'microeconomie', question: 'Résoudre l’équilibre : Qd = 500 − P et Qo = 100 + P.', options: ['P* = 100 ; Q* = 400', 'P* = 200 ; Q* = 300', 'P* = 300 ; Q* = 200', 'P* = 250 ; Q* = 250'], correctIndex: 1, explanation: '500 − P = 100 + P ⇒ 2P = 400 ⇒ P* = 200 et Q* = 300.' },
      { id: 'micro2-q6', subjectId: 'microeconomie', question: 'Dans un modèle de marché, le prix et la quantité d’équilibre sont des variables :', options: ['Exogènes', 'Endogènes', 'Normatives', 'Comptables'], correctIndex: 1, explanation: 'Elles sont déterminées à l’intérieur du modèle.' },
      { id: 'micro2-q7', subjectId: 'microeconomie', question: 'Le raisonnement marginal consiste à :', options: ['Calculer la moyenne de l’année passée', 'Comparer le gain et le coût d’une unité supplémentaire', 'Ignorer les coûts variables', 'Fixer un prix au hasard'], correctIndex: 1, explanation: 'Une action est intéressante tant que le bénéfice marginal excède le coût marginal.' },
      { id: 'micro2-q8', subjectId: 'microeconomie', question: 'Un prix plafond inférieur à P* crée généralement :', options: ['Un surplus durable', 'Une pénurie (excès de demande)', 'Une baisse de la demande', 'Aucune réaction'], correctIndex: 1, explanation: 'À un prix trop bas, la demande dépasse la quantité offerte.' },
      { id: 'micro2-q9', subjectId: 'microeconomie', question: 'Si une sécheresse détruit une partie des récoltes d’arachide :', options: ['La courbe d’offre se déplace vers la gauche', 'La courbe d’offre se déplace vers la droite', 'Le prix baisse automatiquement', 'La demande disparaît'], correctIndex: 0, explanation: 'Moins de quantité est offerte à chaque niveau de prix.' },
      { id: 'micro2-q10', subjectId: 'microeconomie', question: 'Comparer l’équilibre avant et après une hausse de taxe s’appelle :', options: ['La comptabilité analytique', 'La statique comparative', 'L’audit interne', 'La macroéconomie normative'], correctIndex: 1, explanation: 'On compare deux états d’équilibre suite à un choc exogène.' }
    ]
  }
];
