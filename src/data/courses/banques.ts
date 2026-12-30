import { CourseChapter } from '../../types';

export const BANQUES_CHAPTERS: CourseChapter[] = [
  // =========================================================================
  // MODULE 1 : Acteurs clés du système Bancaire dans l'UMOA (Pages 2–12)
  // =========================================================================
  {
    id: 'banq-ch1',
    subjectId: 'banques',
    order: 1,
    title: 'Module 1 : Acteurs clés du système bancaire dans l’UMOA',
    readTimeMinutes: 22,
    introduction:
      'Cours : BANQUE — Niveau : DUT 1 (Enseignant : Aly-Karmel KEITA, École Supérieure Polytechnique / ELYASOPH). Ce premier module présente le rôle fondamental de la banque dans l’économie, les attentes de ses parties prenantes, l’architecture institutionnelle et réglementaire de l’UMOA / UEMOA, la typologie des acteurs du secteur bancaire et les conditions légales d’agrément.',
    objectives: [
      'Comprendre le rôle de la banque dans le financement de l’économie et les attentes de ses parties prenantes',
      'Expliquer l’origine, les objectifs, les organes et les institutions de l’UMOA et de l’UEMOA',
      'Identifier tous les acteurs du secteur bancaire et la cartographie de la réglementation bancaire dans l’espace UMOA',
      'Maîtriser les conditions d’agrément des banques, établissements financiers, SFD et établissements de monnaie électronique (EME)'
    ],
    sections: [
      {
        heading: 'A. Rôle de la banque dans l’économie',
        paragraphs: [
          'Le rôle principal de la Banque est de financer les acteurs économiques en leur octroyant des prêts. À l’instar des autres entreprises, pour financer ces prêts, la Banque recourt à diverses sources de financement dont les trois principales sont : le capital des actionnaires, la collecte des dépôts auprès d’autres acteurs économiques (à charge pour elle de restituer ces fonds dès que ceux-ci en font la demande) et l’emprunt auprès de la Banque Centrale.',
          'La relation entre la Banque et ses différentes parties prenantes est une relation d’affaires : chaque partie a des attentes précises vis-à-vis de l’autre.'
        ],
        subsections: [
          {
            title: '1. Les attentes des actionnaires',
            paragraphs: [
              'Les actionnaires apportent le capital social de la banque. Ils attendent en retour qu’elle soit rentable et qu’elle leur paie des dividendes.'
            ]
          },
          {
            title: '2. Les missions et instruments de la BCEAO',
            paragraphs: [
              'Création monétaire : la BCEAO a pour mission de créer de la monnaie à travers des opérations de prêts aux banques (adjudication par avis d’appel d’offres). Les banques participent elles aussi à la création monétaire en prêtant cet argent aux acteurs économiques. Les prêts accordés par la BCEAO sont assortis de garanties prenant le plus souvent la forme de titres de créances privés ou publics (obligations, bons du Trésor).',
              'Politique monétaire et stabilité des prix : la BCEAO met en œuvre la politique monétaire, c’est-à-dire réguler la quantité de monnaie en circulation dans l’économie afin de garantir la stabilité des prix et éviter ainsi l’inflation.',
              'Opérations d’injection de liquidité : lorsque l’objectif est de redynamiser l’économie, la BCEAO lance des opérations d’injection de liquidité à taux de refinancement bas. Les banques se refinancent alors à moindre coût et accordent du crédit à des taux attractifs pour la clientèle (investissement ou consommation).',
              'Réserve obligatoire : il s’agit d’un montant moyen que chaque banque doit détenir chaque jour sur son compte à la BCEAO (exprimé en % des encours de dépôts). Pour redynamiser l’économie, la BCEAO baisse ce taux afin de libérer des avoirs pour le crédit ; en cas de surliquidité, elle l’augmente. Les banques sont donc le canal par lequel la BCEAO met en œuvre sa politique monétaire.'
            ]
          },
          {
            title: '3. Les attentes des clients déposants et des clients emprunteurs',
            paragraphs: [
              'Clients déposants : ils recherchent la sécurité des fonds, veulent pouvoir en disposer à tout moment, désirent des instruments facilitant leurs transactions commerciales et souhaitent être conseillés sur les placements.',
              'Clients emprunteurs : ils recherchent un financement à moindre coût, désirent des instruments facilitant leurs transactions commerciales et souhaitent être conseillés dans la structuration des financements de leurs besoins.'
            ]
          },
          {
            title: '4. Pourquoi l’activité bancaire est-elle soumise à agrément ?',
            paragraphs: [
              'La banque joue un rôle clé dans l’économie sur trois plans : (1) protéger les déposants (ménages, entreprises, administrations) en s’assurant de la qualité et de la crédibilité des établissements qui reçoivent leurs dépôts ; (2) assurer le financement de l’économie grâce à une solidité financière garantie (fonds propres suffisants) ; (3) être un acteur clé de la mise en œuvre de la politique monétaire.',
              'C’est pourquoi l’accès au secteur bancaire en qualité d’établissement de crédit est soumis à l’obtention préalable d’un agrément. Après l’agrément, l’entreprise demeure tenue de respecter les textes légaux et réglementaires qui encadrent l’exercice de cette activité.'
            ]
          }
        ]
      },
      {
        heading: 'B. Les acteurs en charge de la réglementation bancaire dans l’UMOA',
        paragraphs: [
          'Comprendre la supervision bancaire au Sénégal suppose de connaître la genèse de l’UMOA, sa transformation en UEMOA et les attributions de chacun de ses organes et institutions.'
        ],
        subsections: [
          {
            title: '1. L’origine de l’UMOA et de l’UEMOA',
            paragraphs: [
              'En avril 1959, la Côte d’Ivoire, le Sénégal, le Bénin (ex-Dahomey), le Burkina Faso (ex-Haute-Volta), le Niger et la Mauritanie signent avec la France un accord de coopération reconnaissant leur droit de disposer de leur propre monnaie et de leur institut d’émission : ils décident de créer la Banque Centrale des États de l’Afrique de l’Ouest (BCEAO).',
              'En 1962, afin de réglementer l’émission de la monnaie commune (FCFA : Franc de la Communauté Financière Africaine), la circulation des signes monétaires, la centralisation des réserves de change et la liberté des transferts internes, les 6 États fondateurs (rejoints par le Togo en 1963) créent l’Union Monétaire Ouest Africaine (UMOA). Sa mission porte exclusivement sur la gestion de la monnaie commune et sur la supervision bancaire.',
              'Dans les années 1980, deux chocs externes majeurs frappent la zone : l’effondrement des prix des matières premières (principales recettes d’exportation) et l’appréciation réelle du franc CFA (hausse du franc français combinée à la dépréciation des monnaies voisines hors Zone Franc). Face à la crise profonde, les États décident de renforcer la solidité de la monnaie commune par l’intégration économique : c’est la création de l’UEMOA.'
            ]
          },
          {
            title: '2. Les objectifs de l’UEMOA et la distinction UMOA / UEMOA',
            paragraphs: [
              'L’UEMOA poursuit cinq grands objectifs : (1) édifier un espace économique harmonisé et intégré (libre circulation des personnes, capitaux, biens, services et facteurs de production, liberté d’établissement et d’exercice) ; (2) harmoniser et renforcer le cadre juridique (réglementation bancaire commune) ; (3) permettre la convergence des performances et politiques économiques par une surveillance multilatérale (discipline budgétaire et stabilité macroéconomique) ; (4) coordonner les politiques sectorielles nationales ; (5) renforcer la compétitivité des activités économiques et financières des États membres.',
              'En conclusion : l’UMOA s’occupe des questions monétaires et de la supervision bancaire, tandis que l’UEMOA couvre le développement, l’harmonisation des politiques et l’intégration économique.',
              'Composition actuelle (8 États membres) : Bénin, Burkina Faso, Côte d’Ivoire, Guinée-Bissau, Mali, Niger, Sénégal et Togo. La Mauritanie, membre fondateur, s’est retirée ; la Guinée-Bissau et le Mali ont rejoint l’Union.'
            ]
          },
          {
            title: '3. Les organes de l’UMOA et leurs attributions',
            paragraphs: [
              'Conférence des chefs d’État et de Gouvernement : regroupe les présidents des 8 États membres. Elle définit les grandes orientations de la politique de l’UMOA, décide de l’adhésion de nouveaux membres, prend acte du retrait ou décide de l’exclusion des États membres, et tranche toute question n’ayant pas trouvé d’accord unanime au Conseil des Ministres. Ses décisions (« actes de la Conférence ») sont prises à l’unanimité.',
              'Conseil des Ministres : composé de deux représentants par État dont obligatoirement le ministre des Finances (seul habilité à exprimer la voix du pays). Il assure le suivi des orientations de la Conférence, définit l’environnement réglementaire du système bancaire et financier, conforte l’intégration monétaire et financière (surveillance multilatérale), définit la politique de change en concertation avec le Gouverneur de la BCEAO et approuve les accords de compensation et de paiement avec les instituts d’émission étrangers.',
              'Commission bancaire : présidée par le Gouverneur de la BCEAO, elle assure la solidité et la sécurité du système bancaire de l’UMOA. Elle assure l’organisation et le contrôle des banques (instruction des dossiers d’agrément et de retrait, audition des dirigeants en cas de difficultés financières, fixation de normes prudentielles différenciées). Elle supervise également les SFD dont les encours de dépôts ou de crédits atteignent au moins 2 milliards FCFA au terme de 2 ans consécutifs. Elle peut prendre des mesures administratives ou des sanctions disciplinaires à l’encontre des SFD, des banques et de leurs dirigeants.',
              'Autorité des marchés financiers de l’UMOA (ex-CREPMF : Conseil Régional de l’Épargne Publique et des Marchés Financiers) : chargée de la protection de l’épargne investie en valeurs mobilières et en tout placement faisant appel public à l’épargne. Elle assure la tutelle du marché financier régional (BRVM), organise et contrôle l’appel public à l’épargne, et habilite et contrôle les intervenants du marché.'
            ]
          },
          {
            title: '4. Les institutions de l’UMOA : BOAD et BCEAO',
            paragraphs: [
              'BOAD (Banque Ouest Africaine de Développement) : elle a pour objet de promouvoir le développement équilibré des États membres de l’UMOA et de contribuer à la réalisation de leur intégration économique.',
              'BCEAO (Banque Centrale des États de l’Afrique de l’Ouest) : elle a six attributions majeures : émettre la monnaie ; définir et mettre en œuvre la politique monétaire (objectif principal : stabilité des prix) ; veiller à la stabilité du système bancaire et financier ; promouvoir, superviser et sécuriser les systèmes de paiement ; mettre en œuvre la politique de change arrêtée par le Conseil des Ministres ; gérer les réserves de change de l’Union.',
              'Organes de la BCEAO : (a) Le Comité de Politique Monétaire (CPM), chargé de définir la politique monétaire et ses instruments — refinancements, taux d’escompte au guichet du réescompte (achat définitif d’effets à 12 mois au plus), taux de pension (achat temporaire d’effets à 30 jours au plus), taux monétaires par appel d’offres et réserve obligatoire. (b) Les Conseils nationaux du crédit, institués dans chaque État membre (présidés par le ministre des Finances), qui étudient le fonctionnement du système bancaire (relations clientèle, moyens de paiement, financement de l’économie) et peuvent être consultés sur toute question monétaire ou de crédit.'
            ]
          },
          {
            title: '5. Cartographie de la réglementation bancaire dans l’espace UMOA',
            paragraphs: [
              'UMOA : Directives (transposées par les États membres en textes de loi), Règlements, Décisions portant adoption de directive, de projet de loi ou autre texte réglementaire.',
              'ÉTAT : Loi nationale.',
              'BCEAO : Instructions (textes d’application des lois et décisions de l’UMOA), Avis, Plan comptable bancaire (PCB), Dispositions prudentielles.',
              'Comité de Politique Monétaire (CPM) : Décisions.',
              'Commission Bancaire : Circulaires.'
            ]
          }
        ]
      },
      {
        heading: 'C. Les acteurs du secteur bancaire',
        paragraphs: [
          'Il faut distinguer la notion large de secteur financier de celle, plus précise, de secteur bancaire.'
        ],
        subsections: [
          {
            title: '1. Secteur financier vs secteur bancaire',
            paragraphs: [
              'Le secteur financier regroupe toutes les activités se rapportant au domaine financier et comprend trois sous-secteurs : (i) le secteur bancaire ; (ii) le secteur des assurances (assurances et réassurance) ; (iii) le secteur des marchés financiers (SGI : Sociétés de Gestion et d’Intermédiation, SP : Sociétés de Patrimoine, OPCVM : Organismes de Placements Collectifs en Valeurs Mobilières, CI : Conseillers en Investissements, AA : Apporteurs d’Affaires et autres entités agréées).',
              'Conclusion à retenir : toutes les entreprises du secteur financier ne sont pas du secteur bancaire, mais toutes les entreprises du secteur bancaire appartiennent au secteur financier.'
            ]
          },
          {
            title: '2. Les différentes catégories d’entreprises du secteur bancaire',
            paragraphs: [
              '1) La banque : établissement de crédit dont l’agrément en qualité de banque lui confère le droit d’effectuer toutes les opérations de banque prévues par la loi bancaire.',
              '2) Les établissements financiers à caractère bancaire : établissements de crédit dont l’agrément leur permet d’exercer uniquement les opérations de banque pour lesquelles ils ont été agréés (tout changement de catégorie exige une autorisation préalable). La loi bancaire en distingue 5 types : établissements financiers de prêts ; crédit-bail ou location avec option d’achat (LOA) ; affacturage ; cautionnement ; établissements financiers de paiement (services de paiement : encaissements, versements, retraits, virements, paiements, prélèvements).',
              '3) Les établissements financiers de capital-risque et d’investissement en fonds propres : entreprises à capital fixe faisant profession habituelle de renforcer les fonds propres et assimilés d’autres entreprises, soumises à la loi bancaire sous réserve de règles spécifiques.',
              '4) Les compagnies financières : sociétés implantées dans l’UMOA prenant et gérant des participations financières et contrôlant au moins un établissement de crédit. Deux catégories : compagnie financière holding (maison-mère non agréée d’un groupe bancaire) et compagnie financière holding intermédiaire (détient les participations d’un groupe dans ses filiales établissements de crédit de l’UMOA).',
              '5) Les Systèmes Financiers Décentralisés (SFD) : institutions offrant des services financiers aux personnes qui n’ont généralement pas accès aux banques et établissements financiers classiques, habilitées par la loi portant réglementation des SFD.',
              '6) Les établissements de monnaie électronique (EME) : personnes morales (autres que banques, établissements de paiement et SFD) habilitées uniquement à l’émission et à la distribution de monnaie électronique.',
              '7) Les entreprises de services auxiliaires : fournissent des prestations aux entités ci-dessus ou détiennent des immobilisations affectées à leur exploitation.'
            ]
          }
        ]
      },
      {
        heading: 'D. Conditions d’agrément pour exercer dans le secteur bancaire',
        paragraphs: [
          'L’obtention de l’agrément implique plusieurs diligences réparties entre la BCEAO, la Commission bancaire et le ministre des Finances, selon la nature de l’établissement.'
        ],
        subsections: [
          {
            title: '1. Procédure d’agrément des banques et établissements financiers',
            paragraphs: [
              'Rôle de la BCEAO (réception des demandes adressées au ministre chargé des Finances et instruction des dossiers) : (a) Règles pour les dirigeants : être ressortissant de l’UMOA (ou dérogation du ministre des Finances après avis conforme de la Commission bancaire) ; être titulaire au minimum d’un BAC+4 et justifier de 5 ans d’expérience bancaire ou financière ; ne pas être condamné pour un crime (condition applicable aussi aux actionnaires).',
              '(b) Règles pour l’établissement : dépôt au greffe du RCCM de la liste des personnes exerçant des fonctions de direction ; forme de société anonyme (SA) à capital fixe (autre forme coopérative/mutualiste sur autorisation du ministre après avis conforme de la CB ; société unipersonnelle interdite) ; siège social sur le territoire d’un État membre de l’UMOA ; actions obligatoirement nominatives ; libération intégrale au jour de l’agrément du capital social minimum de 10 milliards FCFA pour les banques et 3 milliards FCFA pour les établissements financiers.',
              '(c) Appréciation de fond : examen du programme d’activités, des moyens techniques et financiers et du plan de développement du réseau d’agences/succursales/guichets ; examen de l’aptitude à réaliser ses objectifs dans le respect du système bancaire et d’une protection suffisante de la clientèle.',
              'Rôle de la Commission bancaire : donne son avis sur le dossier de demande d’agrément (uniquement pour les banques).',
              'Rôle du ministre des Finances : prononce l’agrément par arrêté après avis conforme de la Commission bancaire.'
            ]
          },
          {
            title: '2. Cas particuliers : SFD et Établissements de Monnaie Électronique (EME)',
            paragraphs: [
              'Cas des Systèmes Financiers Décentralisés (SFD) : les demandes d’agrément sont adressées au ministre chargé des Finances et déposées auprès de la structure ministérielle de suivi qui les instruit. L’agrément est prononcé par arrêté du ministre chargé des Finances, après avis conforme de la Banque Centrale (BCEAO).',
              'Cas des Établissements de Monnaie Électronique (EME) : le dossier de demande d’agrément ou d’autorisation est déposé pour instruction auprès de la Direction Nationale de la BCEAO de l’État de domiciliation. L’agrément ou l’autorisation est prononcé par Décision du Gouverneur de la BCEAO et notifié par écrit au requérant, avec information au ministre chargé des Finances.'
            ]
          },
          {
            title: '3. Sources du Module 1',
            paragraphs: [
              'Principes de technique bancaire (Luc Bernet-Rollande) · Loi bancaire et instructions d’application (www.bceao.net) · Règlement n°15/2002/CM/UEMOA · Droit et pratique bancaire dans l’OHADA (Manuel Roland Tcheumalieu Fansi) · La banque expliquée à tous (Mamadou Sene).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'UMOA vs UEMOA',
        meaning: 'L’UMOA gère exclusivement la monnaie commune (FCFA) et la supervision bancaire ; l’UEMOA élargit le mandat au développement, à l’harmonisation des politiques et à l’intégration économique.'
      },
      {
        term: 'Réserve obligatoire',
        meaning: 'Montant moyen quotidien qu’une banque doit maintenir sur son compte à la BCEAO, calculé en pourcentage de ses encours de dépôts.'
      },
      {
        term: 'Banque vs Établissement financier à caractère bancaire',
        meaning: 'La banque est agréée pour effectuer toutes les opérations de banque ; l’établissement financier à caractère bancaire n’exerce que les opérations pour lesquelles il a été agréé.'
      },
      {
        term: 'SFD (Système Financier Décentralisé)',
        meaning: 'Institution offrant des services financiers à des populations qui n’ont généralement pas accès aux banques et établissements financiers classiques.'
      },
      {
        term: 'EME (Établissement de Monnaie Électronique)',
        meaning: 'Personne morale distincte des banques, établissements de paiement et SFD, limitée à l’émission et à la distribution de monnaie électronique.'
      }
    ],
    example: {
      title: 'Action de la BCEAO via la réserve obligatoire et l’appel d’offres',
      context: 'Pour soutenir l’investissement des PME dans l’UEMOA, la BCEAO ajuste ses taux directeurs et le taux de réserve obligatoire auprès des banques commerciales.',
      data: [
        { label: 'Capital minimum — Banque', value: '10 milliards FCFA (intégralement libéré)' },
        { label: 'Capital minimum — Établissement financier', value: '3 milliards FCFA (intégralement libéré)' },
        { label: 'Seuil supervision CB des SFD', value: '2 milliards FCFA (dépôts ou crédits, 2 ans consécutifs)' }
      ],
      conclusion: 'En abaissant le taux de réserve obligatoire et son taux de refinancement, la BCEAO augmente la capacité de crédit des banques envers l’économie réelle.'
    },
    takeaways: [
      'La banque se finance par le capital des actionnaires, la collecte des dépôts et l’emprunt auprès de la BCEAO.',
      'La BCEAO émet la monnaie, met en œuvre la politique monétaire (stabilité des prix) via les appels d’offres, le réescompte (≤ 12 mois), la pension (≤ 30 jours) et la réserve obligatoire.',
      'L’UMOA regroupe 8 États membres (Bénin, Burkina, Côte d’Ivoire, Guinée-Bissau, Mali, Niger, Sénégal, Togo) ; UMOA = monnaie/supervision, UEMOA = intégration économique.',
      'Organes UMOA : Conférence des chefs d’État, Conseil des Ministres, Commission bancaire, Autorité des marchés financiers UMOA (ex-CREPMF) ; Institutions : BCEAO et BOAD.',
      'Toutes les entreprises du secteur bancaire appartiennent au secteur financier, mais l’inverse est faux (assurances, marchés financiers).',
      'Capital minimum intégralement libéré à l’agrément : 10 milliards FCFA (banques) et 3 milliards FCFA (établissements financiers) ; dirigeants : BAC+4 et 5 ans d’expérience.',
      'L’agrément d’un EME est délivré par Décision du Gouverneur de la BCEAO ; celui d’un SFD ou d’une banque par arrêté du ministre des Finances (après avis conforme BCEAO ou CB).'
    ],
    quizQuestions: [
      { id: 'c-banq1-1', subjectId: 'banques', question: 'Quelles sont les trois sources principales de financement d’une banque ?', options: ['Capital des actionnaires, collecte des dépôts et emprunt auprès de la Banque Centrale', 'TVA, impôts locaux et droits de douane', 'Ventes de marchandises, loyers et subventions', 'Uniquement les dons étrangers'], correctIndex: 0, explanation: 'La banque finance ses prêts grâce au capital des actionnaires, aux dépôts des clients et au refinancement auprès de la BCEAO.' },
      { id: 'c-banq1-2', subjectId: 'banques', question: 'Que fait la BCEAO sur le taux de réserve obligatoire pour redynamiser l’économie ?', options: ['Elle le baisse', 'Elle l’augmente fortement', 'Elle le supprime définitivement', 'Elle le remplace par la TVA'], correctIndex: 0, explanation: 'En baissant la réserve obligatoire, la banque dispose de davantage d’avoirs pour financer le crédit.' },
      { id: 'c-banq1-3', subjectId: 'banques', question: 'Quelle est la différence essentielle entre l’UMOA et l’UEMOA ?', options: ['L’UMOA gère la monnaie et la supervision bancaire ; l’UEMOA ajoute l’intégration économique', 'L’UMOA regroupe l’Afrique centrale', 'L’UEMOA remplace la BCEAO', 'Il n’y a aucune différence'], correctIndex: 0, explanation: 'Après les chocs des années 80, l’union monétaire (UMOA) a été complétée par l’union économique et monétaire (UEMOA).' },
      { id: 'c-banq1-4', subjectId: 'banques', question: 'Combien d’États membres composent actuellement l’UEMOA ?', options: ['6 États', '7 États', '8 États', '10 États'], correctIndex: 2, explanation: 'Les 8 États membres sont : Bénin, Burkina, Côte d’Ivoire, Guinée-Bissau, Mali, Niger, Sénégal et Togo.' },
      { id: 'c-banq1-5', subjectId: 'banques', question: 'À partir de quel seuil un SFD est-il supervisé par la Commission bancaire ?', options: ['500 millions FCFA sur 1 an', '2 milliards FCFA d’encours de dépôts ou de crédits au terme de 2 ans consécutifs', '10 milliards FCFA', '1 milliard FCFA de capital'], correctIndex: 1, explanation: 'La Commission bancaire supervise les SFD atteignant au moins 2 milliards FCFA de dépôts ou de crédits pendant 2 années consécutives.' },
      { id: 'c-banq1-6', subjectId: 'banques', question: 'Quelle est la durée maximale d’un achat temporaire d’effets au taux de pension de la BCEAO ?', options: ['7 jours', '30 jours au plus', '12 mois au plus', '5 ans'], correctIndex: 1, explanation: 'Le taux de pension porte sur l’achat temporaire d’effets à 30 jours au plus (contrairement au réescompte à 12 mois au plus).' },
      { id: 'c-banq1-7', subjectId: 'banques', question: 'Quelle affirmation décrit correctement le lien entre secteur financier et secteur bancaire ?', options: ['Toutes les entreprises du secteur bancaire sont du secteur financier, mais pas l’inverse', 'Toutes les assurances sont des banques', 'Les SGI font partie du secteur bancaire strict', 'Les deux secteurs sont totalement séparés'], correctIndex: 0, explanation: 'Le secteur financier englobe aussi les assurances et les marchés financiers (SGI, OPCVM, SP, etc.).' },
      { id: 'c-banq1-8', subjectId: 'banques', question: 'Quel est le capital social minimum intégralement libéré à l’agrément pour une banque dans l’UMOA ?', options: ['3 milliards FCFA', '5 milliards FCFA', '10 milliards FCFA', '2 milliards FCFA'], correctIndex: 2, explanation: 'Le minimum est fixé à 10 milliards FCFA pour les banques et à 3 milliards FCFA pour les établissements financiers.' },
      { id: 'c-banq1-9', subjectId: 'banques', question: 'Quelle qualification minimale est exigée des dirigeants d’un établissement de crédit ?', options: ['BAC+2 et 2 ans d’expérience', 'BAC+4 et 5 ans d’expérience bancaire ou financière', 'Doctorat obligatoire', 'Aucune condition de diplôme'], correctIndex: 1, explanation: 'Les dirigeants doivent détenir au moins un BAC+4 et justifier de 5 ans d’expérience dans le domaine bancaire ou financier.' },
      { id: 'c-banq1-10', subjectId: 'banques', question: 'Qui prononce l’agrément d’un Établissement de Monnaie Électronique (EME) ?', options: ['Le Gouverneur de la BCEAO (par Décision)', 'Le tribunal de commerce', 'Le maire de la commune', 'L’Autorité des marchés financiers'], correctIndex: 0, explanation: 'Le dossier est instruit par la Direction Nationale de la BCEAO et l’agrément est prononcé par Décision du Gouverneur de la BCEAO.' }
    ]
  },

  // =========================================================================
  // MODULE 2 : Les opérations de banque (Pages 13–14)
  // =========================================================================
  {
    id: 'banq-ch2',
    subjectId: 'banques',
    order: 2,
    title: 'Module 2 : Les opérations de banque',
    readTimeMinutes: 14,
    introduction:
      'Cours : BANQUE — Niveau : DUT 1 (Enseignant : Aly-Karmel KEITA, École Supérieure Polytechnique / ELYASOPH). La banque est agréée pour effectuer toutes les opérations de banque, tandis que les autres établissements de crédit n’ont l’agrément que pour une partie d’entre elles. Ce module définit précisément les trois opérations de banque et recense les activités connexes autorisées.',
    objectives: [
      'Identifier les trois opérations de banque définies par la loi bancaire dans l’UMOA',
      'Définir les fonds reçus du public, connaître leurs exceptions légales et les différents comptes de dépôts',
      'Distinguer les crédits de trésorerie, les crédits par signature et les opérations assimilées (crédit-bail / LOA)',
      'Recenser les moyens de paiement et les activités connexes aux opérations de banque'
    ],
    sections: [
      {
        heading: 'I. Définition des opérations de banque',
        paragraphs: [
          'La loi bancaire considère que les opérations de banque sont au nombre de trois : (1) la réception des fonds du public ; (2) les opérations de crédit ; (3) la gestion des moyens de paiement.',
          'Sous réserve des dispositions législatives et réglementaires spécifiques à certaines activités, la loi bancaire autorise également les établissements de crédit à exercer des activités connexes aux opérations de banque.'
        ]
      },
      {
        heading: 'II. Les fonds reçus du public (a)',
        paragraphs: [
          'Les fonds reçus du public sont les fonds recueillis d’un tiers, notamment sous forme de dépôts, avec le droit pour l’établissement d’en disposer pour son propre compte, mais à charge pour lui de les restituer.',
          'Les dépôts reçus des clients sont retracés dans des comptes appelés comptes de dépôts.'
        ],
        subsections: [
          {
            title: '1. Ce qui n’est PAS considéré comme des fonds reçus du public',
            paragraphs: [
              'La loi bancaire exclut expressément quatre sources : (1) le capital d’une entreprise ; (2) les fonds reçus des dirigeants ainsi que des actionnaires, associés ou sociétaires détenant au moins 10 % du capital social ; (3) les fonds reçus d’établissements de crédit à l’occasion d’opérations de crédit ; (4) les fonds reçus du personnel d’une entreprise, à condition que le montant global reste inférieur à 10 % des capitaux propres de ladite entreprise.'
            ]
          },
          {
            title: '2. Les différents comptes de dépôts',
            paragraphs: [
              'On distingue cinq grandes catégories de comptes de dépôts : le compte de dépôt à vue, le compte d’épargne, le compte de dépôt à terme (DAT), le plan d’épargne et le compte de titres.'
            ]
          }
        ]
      },
      {
        heading: 'III. Les opérations de crédit (b)',
        paragraphs: [
          'Une opération de crédit est un acte par lequel un établissement de crédit : soit met ou promet à titre onéreux de mettre des fonds à la disposition d’une autre personne ; soit prend, à titre onéreux et dans l’intérêt d’une autre personne, un engagement par signature tel que l’aval, le cautionnement ou la garantie.'
        ],
        subsections: [
          {
            title: '1. Les deux principaux types de crédits',
            paragraphs: [
              'Crédits de trésorerie : crédit par lequel l’établissement de crédit met directement des fonds à la disposition du client sous forme de prêt.',
              'Crédits par signature : engagement de la banque de mettre des fonds à disposition d’un client à une date ultérieure (engagement de financement) ou engagement de payer à la place du client en cas de défaillance de ce dernier (engagement de garantie).'
            ]
          },
          {
            title: '2. Opérations assimilées à des opérations de crédit',
            paragraphs: [
              'Sont assimilés à des opérations de crédit le crédit-bail et, de manière générale, toute opération de location assortie d’une option d’achat (LOA).'
            ]
          }
        ]
      },
      {
        heading: 'IV. Les moyens de paiement (c)',
        paragraphs: [
          'Les moyens de paiement désignent tout instrument, peu importe le support utilisé, permettant à toute personne de transférer des fonds.',
          'Il s’agit notamment : du chèque bancaire, de la carte de paiement et de retrait, du virement, de la lettre de change, du billet à ordre et du mobile paiement.'
        ]
      },
      {
        heading: 'V. Les activités connexes aux opérations de banque (d)',
        paragraphs: [
          'Les opérations suivantes sont considérées comme connexes aux opérations de banque et peuvent être exercées par les établissements de crédit habilités :'
        ],
        subsections: [
          {
            title: '1. Liste des 6 activités connexes autorisées',
            paragraphs: [
              '1) Opérations de change manuel ou scriptural ;',
              '2) Opérations de placement : prise de participation ou acquisition de valeurs mobilières ;',
              '3) Opérations de conseil et d’assistance en matière de gestion financière, gestion de patrimoine, gestion et placement de valeurs mobilières et produits financiers, opérations d’ingénierie financière et, plus généralement, toute opération destinée à faciliter la création et le développement des entreprises (notamment la recherche de financements et de partenaires) ;',
              '4) Opérations de location simple de biens mobiliers ou immobiliers par les établissements financiers à caractère bancaire habilités à effectuer des opérations de crédit-bail ;',
              '5) Opérations d’intermédiation dans les opérations de banque : commissionnaires, courtiers ;',
              '6) Activités commerciales, industrielles ou agricoles, à condition qu’elles soient accessoires aux activités principales.'
            ]
          },
          {
            title: '2. Sources du Module 2',
            paragraphs: [
              'Principes de technique bancaire (Luc Bernet-Rollande) · Loi bancaire et instructions d’application (www.bceao.net) · Règlement n°15/2002/CM/UEMOA · Droit et pratique bancaire dans l’OHADA (Manuel Roland Tcheumalieu Fansi) · La banque expliquée à tous (Mamadou Sene).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Fonds reçus du public',
        meaning: 'Fonds recueillis d’un tiers (notamment en dépôt) avec le droit d’en disposer pour son compte, à charge de les restituer.'
      },
      {
        term: 'Crédit de trésorerie',
        meaning: 'Crédit par lequel l’établissement de crédit met effectivement des fonds à la disposition du client sous forme de prêt.'
      },
      {
        term: 'Crédit par signature',
        meaning: 'Engagement pris à titre onéreux par la banque : soit de financer à une date ultérieure (financement), soit de payer à la place du client défaillant (garantie : aval, cautionnement).'
      },
      {
        term: 'Moyen de paiement',
        meaning: 'Tout instrument, quel que soit le support utilisé, permettant de transférer des fonds (chèque, carte, virement, lettre de change, billet à ordre, mobile paiement).'
      },
      {
        term: 'Crédit-bail (LOA)',
        meaning: 'Opération de location assortie d’une option d’achat, assimilée par la loi bancaire à une opération de crédit.'
      }
    ],
    example: {
      title: 'Distinction entre opérations de banque et fonds exclus du public',
      context: 'Une société reçoit simultanément un dépôt à vue d’un client commerçant, une avance en compte courant de son actionnaire détenant 25 % du capital et un financement par crédit-bail pour son véhicule.',
      data: [
        { label: 'Dépôt à vue du client', value: 'Fonds reçus du public (opération de banque)' },
        { label: 'Avance de l’actionnaire à 25 %', value: 'Exclue (≥ 10 % du capital social)' },
        { label: 'Crédit-bail du véhicule', value: 'Assimilé à une opération de crédit' }
      ],
      conclusion: 'Seules les opérations définies par la loi bancaire relèvent du monopole des établissements de crédit agréés.'
    },
    takeaways: [
      'Les 3 opérations de banque sont : la réception des fonds du public, les opérations de crédit et la gestion des moyens de paiement.',
      'Ne sont pas des fonds du public : le capital, les fonds d’actionnaires/associés ≥ 10 %, les prêts d’établissements de crédit et les dépôts du personnel < 10 % des capitaux propres.',
      'Cinq types de comptes de dépôts : dépôt à vue, épargne, dépôt à terme, plan d’épargne et compte de titres.',
      'On distingue crédits de trésorerie (remise de fonds) et crédits par signature (engagement de financement ou de garantie : aval, cautionnement).',
      'Le crédit-bail et toute location avec option d’achat sont assimilés à des opérations de crédit.',
      'Les moyens de paiement incluent chèque, carte, virement, lettre de change, billet à ordre et mobile paiement.',
      'Les activités connexes couvrent le change, le placement, le conseil/ingénierie financière, la location simple (EF crédit-bail), l’intermédiation et les activités accessoires.'
    ],
    quizQuestions: [
      { id: 'c-banq2-1', subjectId: 'banques', question: 'Quelles sont les trois opérations de banque prévues par la loi bancaire ?', options: ['Réception des fonds du public, opérations de crédit, gestion des moyens de paiement', 'Vente, location immobilière et assurance', 'Collecte fiscale, émission monétaire et audit', 'Publicité, change et courtage'], correctIndex: 0, explanation: 'La loi bancaire définit exactement ces trois opérations comme opérations de banque.' },
      { id: 'c-banq2-2', subjectId: 'banques', question: 'À partir de quel seuil de détention du capital les fonds reçus d’un actionnaire sont-ils exclus des « fonds du public » ?', options: ['2 % du capital', '5 % du capital', 'Au moins 10 % du capital social', '50 % du capital'], correctIndex: 2, explanation: 'Les fonds des dirigeants et actionnaires/associés détenant au moins 10 % du capital social ne sont pas considérés comme reçus du public.' },
      { id: 'c-banq2-3', subjectId: 'banques', question: 'À quelle condition les fonds reçus du personnel d’une entreprise ne sont-ils pas des fonds reçus du public ?', options: ['Le montant global reste inférieur à 10 % des capitaux propres', 'Ils dépassent 50 % du chiffre d’affaires', 'Ils sont en devises étrangères', 'Aucune condition n’existe'], correctIndex: 0, explanation: 'La loi fixe le plafond global des dépôts du personnel à moins de 10 % des capitaux propres de l’entreprise.' },
      { id: 'c-banq2-4', subjectId: 'banques', question: 'Quel compte ne figure PAS dans la liste des cinq comptes de dépôts présentés dans le cours ?', options: ['Compte de dépôt à vue', 'Compte d’épargne', 'Compte de dépôt à terme', 'Compte courant fournisseur'], correctIndex: 3, explanation: 'Les cinq comptes cités sont : dépôt à vue, épargne, dépôt à terme, plan d’épargne et compte de titres.' },
      { id: 'c-banq2-5', subjectId: 'banques', question: 'Un cautionnement ou un aval donné par une banque relève d’un :', options: ['Crédit par signature', 'Crédit de trésorerie', 'Dépôt à terme', 'Chèque certifié'], correctIndex: 0, explanation: 'Dans le crédit par signature, la banque prend un engagement (de financement ou de garantie) sans décaissement immédiat.' },
      { id: 'c-banq2-6', subjectId: 'banques', question: 'Quelle opération est légalement assimilée à une opération de crédit ?', options: ['Le crédit-bail (location avec option d’achat)', 'La vente au comptant en espèces', 'Le conseil patrimonial seul', 'La tenue d’un compte titre'], correctIndex: 0, explanation: 'Le crédit-bail et toute location assortie d’une option d’achat sont assimilés à des opérations de crédit.' },
      { id: 'c-banq2-7', subjectId: 'banques', question: 'Parmi ces éléments, lequel est cité comme un moyen de paiement ?', options: ['Le mobile paiement', 'Le bilan comptable', 'La garantie hypothécaire', 'L’agrément bancaire'], correctIndex: 0, explanation: 'Sont cités : chèque bancaire, carte de paiement/retrait, virement, lettre de change, billet à ordre et mobile paiement.' },
      { id: 'c-banq2-8', subjectId: 'banques', question: 'Les opérations de change manuel ou scriptural sont qualifiées de :', options: ['Activités connexes aux opérations de banque', 'Opérations interdites aux banques', 'Missions de la Commission bancaire', 'Opérations hors bilan de la BCEAO'], correctIndex: 0, explanation: 'Le change manuel ou scriptural fait partie des activités connexes autorisées aux établissements de crédit.' },
      { id: 'c-banq2-9', subjectId: 'banques', question: 'Qui peut exercer la location simple de biens mobiliers ou immobiliers en tant qu’activité connexe ?', options: ['Les établissements financiers à caractère bancaire habilités au crédit-bail', 'Toute entreprise industrielle', 'Les seuls SFD', 'Uniquement la BCEAO'], correctIndex: 0, explanation: 'La location simple est autorisée aux établissements financiers à caractère bancaire habilités à faire du crédit-bail.' },
      { id: 'c-banq2-10', subjectId: 'banques', question: 'À quelle condition un établissement de crédit peut-il exercer des activités commerciales, industrielles ou agricoles ?', options: ['Qu’elles soient accessoires à ses activités principales', 'Qu’elles représentent 90 % du chiffre d’affaires', 'Sans aucune restriction', 'Uniquement dans le secteur agricole'], correctIndex: 0, explanation: 'Ces activités ne sont admises comme connexes que si elles demeurent accessoires à l’activité principale.' }
    ]
  },

  // =========================================================================
  // MODULE 3 : Les obligations du banquier (Pages 15–16)
  // =========================================================================
  {
    id: 'banq-ch3',
    subjectId: 'banques',
    order: 3,
    title: 'Module 3 : Les obligations du banquier',
    readTimeMinutes: 12,
    introduction:
      'Cours : BANQUE — Niveau : DUT 1 (Enseignant : Aly-Karmel KEITA, École Supérieure Polytechnique / ELYASOPH). La relation entre le banquier et son client repose sur la confiance, la transparence et la rigueur professionnelle. Ce module détaille les trois grandes obligations qui pèsent sur le banquier : le secret bancaire (et ses limites légales), l’obligation d’information/renseignement et l’obligation de vigilance (notamment dans la lutte contre le blanchiment de capitaux et le financement du terrorisme).',
    objectives: [
      'Comprendre la portée du secret bancaire et mémoriser les autorités face auxquelles il ne peut être opposé',
      'Expliquer l’obligation d’information et de renseignement (moment, nature d’obligation de moyen, charge de la preuve)',
      'Maîtriser l’obligation de vigilance / diligence à chaque étape de la relation bancaire',
      'Définir précisément le blanchiment de capitaux et le financement du terrorisme'
    ],
    sections: [
      {
        heading: 'I. L’obligation au secret bancaire',
        paragraphs: [
          'Le secret bancaire est un principe au cœur de l’activité bancaire. Il est justifié par le silence ou la confidentialité qu’exigent la conduite des affaires et la gestion du patrimoine des personnes physiques et des entreprises.',
          'Ce devoir de silence s’impose à tout banquier, indistinctement du poste qu’il occupe dans la hiérarchie de son établissement. Le respect de ce principe conforte le client dans l’idée que son patrimoine est géré par un professionnel assurant la sécurisation et la gestion confidentielle de ses revenus.'
        ],
        subsections: [
          {
            title: '1. Les limitations légales au secret bancaire',
            paragraphs: [
              'Le secret bancaire n’est pas absolu. Aucun établissement de crédit ne peut se réfugier derrière le secret bancaire pour faire obstacle à : (1) une mission de contrôle de la BCEAO et de la Commission Bancaire ; (2) une autorité judiciaire agissant dans le cadre d’une procédure pénale ; (3) la CENTIF (Cellule Nationale de Traitement des Informations Financières) ; (4) le fisc (administration fiscale) ; (5) l’Administration des douanes.'
            ]
          }
        ]
      },
      {
        heading: 'II. L’obligation d’information, de renseignement de la clientèle',
        paragraphs: [
          'Ce devoir de renseignement ou d’information a pour but d’offrir au client, professionnel ou non professionnel, les éléments nécessaires qui sont de nature à orienter sa décision ou à le déterminer sur le choix de tel compte par rapport à tel autre, ou de tel produit bancaire par rapport à tel autre.',
          'Cette obligation pèse sur l’agent de banque tout au long de la relation bancaire : à l’entrée en compte, en cours de fonctionnement et même à la fin de la relation bancaire.'
        ],
        subsections: [
          {
            title: '1. Nature juridique et charge de la preuve',
            paragraphs: [
              'Qu’il s’agisse de l’obligation d’information ou de conseil, la nature de l’obligation qui pèse sur le banquier est une obligation de moyen et non de résultat. Le banquier doit tout mettre en œuvre pour informer correctement son client, mais c’est à ce dernier qu’il appartient ensuite d’agir pour parvenir au résultat qu’il escompte.',
              'En matière de preuve : il appartient à la banque de justifier qu’elle a tout mis en œuvre pour informer son client, et au client qui estime que son banquier a manqué à son devoir d’information de prouver la faute de celui-ci.'
            ]
          }
        ]
      },
      {
        heading: 'III. L’obligation de vigilance ou de diligence',
        paragraphs: [
          'L’obligation de vigilance fait référence avant tout au professionnalisme du banquier. Ainsi, toute légèreté ou négligence dans l’exercice de sa profession peut être appréhendée comme un manquement au devoir de vigilance.',
          'Le banquier intervient dans ce cadre à divers niveaux : au moment de l’ouverture du compte, au moment de l’octroi du crédit et lors de l’exécution du crédit, notamment dans le cadre de la lutte contre le blanchiment des capitaux et le financement du terrorisme (LBC/FT).'
        ],
        subsections: [
          {
            title: '1. Définition du blanchiment de capitaux',
            paragraphs: [
              'Le blanchiment de capitaux est le fait de recycler des flux financiers illicites, c’est-à-dire recycler de l’argent provenant d’activités criminelles dans le but de dissimuler l’origine illégale de cet argent et permettre ainsi son utilisation en toute impunité dans les circuits économiques légaux.',
              'Le fait d’apporter son concours à une opération de placement, de dissimulation ou de conversion du produit direct ou indirect d’un crime ou d’un délit est également considéré comme une opération de blanchiment de capitaux.'
            ]
          },
          {
            title: '2. Définition du financement du terrorisme',
            paragraphs: [
              'Le financement du terrorisme est le fait de fournir délibérément ou de réunir des biens, fonds et autres ressources financières qui sont utilisés, soit par lui soit par des tiers, en vue de commettre un ou plusieurs actes terroristes.'
            ]
          },
          {
            title: '3. Sources du Module 3',
            paragraphs: [
              'Principes de technique bancaire (Luc Bernet-Rollande) · Loi bancaire et instructions d’application (www.bceao.net) · Règlement n°15/2002/CM/UEMOA · Droit et pratique bancaire dans l’OHADA (Manuel Roland Tcheumalieu Fansi) · La banque expliquée à tous (Mamadou Sene).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Secret bancaire',
        meaning: 'Devoir absolu de silence et de confidentialité imposé à tout agent de banque, quel que soit son poste, sur les affaires et le patrimoine des clients.'
      },
      {
        term: 'Obligation de moyen',
        meaning: 'Obligation imposant à la banque de mettre en œuvre tous les moyens raisonnables pour informer le client, sans garantir le résultat final de la décision.'
      },
      {
        term: 'Obligation de vigilance (diligence)',
        meaning: 'Devoir de professionnalisme et de contrôle exercé par le banquier à l’ouverture du compte, à l’octroi et à l’exécution du crédit.'
      },
      {
        term: 'Blanchiment de capitaux',
        meaning: 'Recyclage, placement, dissimulation ou conversion de fonds provenant d’activités criminelles (crime ou délit) afin d’en masquer l’origine illégale.'
      },
      {
        term: 'Financement du terrorisme',
        meaning: 'Fait de fournir délibérément ou de réunir des biens, fonds ou ressources financières destinés à commettre un ou plusieurs actes terroristes.'
      }
    ],
    example: {
      title: 'Levée légale du secret bancaire face à la CENTIF',
      context: 'Une agence bancaire détecte un versement inhabituel en espèces d’origine non justifiée sur un compte nouvellement ouvert.',
      data: [
        { label: 'Obligation activée', value: 'Vigilance / diligence (LBC/FT)' },
        { label: 'Autorité habilitée', value: 'CENTIF (déclaration légale)' }
      ],
      conclusion: 'Le banquier ne peut opposer le secret bancaire ni à la CENTIF, ni à la BCEAO, ni à la Commission bancaire, ni au juge pénal, ni au fisc, ni aux douanes.'
    },
    takeaways: [
      'Le secret bancaire s’impose à tout employé de banque, quel que soit son rang hiérarchique.',
      'Le secret bancaire ne peut jamais être opposé à : la BCEAO, la Commission Bancaire, l’autorité judiciaire pénale, la CENTIF, le fisc et les douanes.',
      'L’obligation d’information s’applique avant (entrée), pendant (fonctionnement) et à la fin de la relation bancaire.',
      'L’information et le conseil constituent une obligation de moyen (et non de résultat).',
      'La banque doit prouver qu’elle a informé ; le client qui se plaint doit prouver la faute de la banque.',
      'La vigilance intervient à l’ouverture du compte, à l’octroi du crédit et lors de son exécution (LBC/FT).',
      'Le blanchiment recycle le produit d’un crime/délit ; le financement du terrorisme réunit des fonds en vue d’actes terroristes.'
    ],
    quizQuestions: [
      { id: 'c-banq3-1', subjectId: 'banques', question: 'À qui s’impose l’obligation au secret bancaire dans un établissement de crédit ?', options: ['Uniquement au directeur général', 'À tout banquier, quel que soit son poste dans la hiérarchie', 'Seulement aux chargés de clientèle', 'Aux stagiaires uniquement'], correctIndex: 1, explanation: 'Le devoir de silence pèse indistinctement sur tous les employés de la banque.' },
      { id: 'c-banq3-2', subjectId: 'banques', question: 'Face à quelle autorité une banque PEUT-elle légitimement opposer le secret bancaire ?', options: ['La CENTIF', 'La Commission Bancaire', 'Un tiers curieux sans mandat légal', 'Le juge pénal'], correctIndex: 2, explanation: 'Le secret protège contre les tiers ; il ne fait jamais obstacle aux autorités légales (BCEAO, CB, justice pénale, CENTIF, fisc, douanes).' },
      { id: 'c-banq3-3', subjectId: 'banques', question: 'Parmi ces organismes, lequel figure parmi les limitations légales au secret bancaire ?', options: ['L’Administration des douanes', 'Une agence immobilière concurrente', 'Un fournisseur commercial', 'Un voisin du client'], correctIndex: 0, explanation: 'Les douanes, le fisc, la CENTIF, la justice pénale, la BCEAO et la CB peuvent obtenir les informations.' },
      { id: 'c-banq3-4', subjectId: 'banques', question: 'À quel moment pèse l’obligation d’information et de renseignement sur l’agent de banque ?', options: ['Seulement le jour d’ouverture', 'À l’entrée, en cours de fonctionnement et à la fin de la relation bancaire', 'Uniquement en cas de litige', 'Jamais pour les professionnels'], correctIndex: 1, explanation: 'Cette obligation couvre toute la durée de la relation bancaire, y compris sa clôture.' },
      { id: 'c-banq3-5', subjectId: 'banques', question: 'Quelle est la nature juridique de l’obligation d’information et de conseil du banquier ?', options: ['Obligation de moyen et non de résultat', 'Obligation de résultat absolu', 'Simple courtoisie facultative', 'Obligation pénale automatique'], correctIndex: 0, explanation: 'La banque doit tout mettre en œuvre pour informer, mais ne garantit pas le succès final du choix du client.' },
      { id: 'c-banq3-6', subjectId: 'banques', question: 'En cas de contestation sur le devoir d’information, que doit prouver la banque ?', options: ['Qu’elle a tout mis en œuvre pour informer son client', 'Que le client est riche', 'Que l’économie est en croissance', 'Rien du tout'], correctIndex: 0, explanation: 'La banque justifie de sa diligence informative ; le client doit prouver la faute éventuelle.' },
      { id: 'c-banq3-7', subjectId: 'banques', question: 'À quels moments intervient principalement l’obligation de vigilance du banquier ?', options: ['Ouverture du compte, octroi du crédit et exécution du crédit', 'Uniquement à la fermeture du compte', 'Uniquement lors des audits annuels', 'Seulement lors d’un retrait DAB'], correctIndex: 0, explanation: 'La vigilance accompagne l’ouverture, l’octroi et l’exécution du crédit (notamment en LBC/FT).' },
      { id: 'c-banq3-8', subjectId: 'banques', question: 'En quoi consiste le blanchiment de capitaux ?', options: ['Recycler des flux financiers illicites pour en dissimuler l’origine criminelle', 'Épargner sur un compte à terme', 'Placer des dividendes légaux', 'Réduire les frais de tenue de compte'], correctIndex: 0, explanation: 'Il vise à rendre apparemment légaux des fonds issus d’un crime ou d’un délit (placement, dissimulation, conversion).' },
      { id: 'c-banq3-9', subjectId: 'banques', question: 'Comment se définit le financement du terrorisme ?', options: ['Fournir ou réunir délibérément des fonds ou ressources pour commettre des actes terroristes', 'Accorder un crédit PME non garanti', 'Refuser une carte bancaire', 'Transférer un salaire vers l’étranger'], correctIndex: 0, explanation: 'Il couvre la mise à disposition ou la collecte délibérée de biens/fonds destinés à un ou plusieurs actes terroristes.' },
      { id: 'c-banq3-10', subjectId: 'banques', question: 'Une négligence ou légèreté du banquier dans son travail constitue un manquement à :', options: ['Son obligation de vigilance (diligence)', 'Son obligation de résultat commercial', 'Son droit de grève', 'La liberté d’établissement'], correctIndex: 0, explanation: 'Toute légèreté ou négligence professionnelle peut caractériser un manquement au devoir de vigilance.' }
    ]
  },

  // =========================================================================
  // MODULE 4 : Les responsabilités du banquier (Pages 17–18)
  // =========================================================================
  {
    id: 'banq-ch4',
    subjectId: 'banques',
    order: 4,
    title: 'Module 4 : Les responsabilités du banquier',
    readTimeMinutes: 12,
    introduction:
      'Cours : BANQUE — Niveau : DUT 1 (Enseignant : Aly-Karmel KEITA, École Supérieure Polytechnique / ELYASOPH). Compte tenu du rôle sensible de la banque et des obligations strictes qui pèsent sur elle, tout manquement expose l’établissement et ses agents à des conséquences précises. Ce module examine les trois types de responsabilités du banquier : disciplinaire, civile et pénale.',
    objectives: [
      'Identifier les trois types de responsabilités de l’agent de banque (disciplinaire, civile et pénale)',
      'Distinguer la procédure administrative préalable (mise en garde, injonction) des 6 sanctions disciplinaires de la Commission bancaire',
      'Définir la responsabilité civile du banquier',
      'Comprendre les cas d’engagement de la responsabilité pénale, notamment le délit d’initié'
    ],
    sections: [
      {
        heading: 'I. Les trois responsabilités de l’agent de banque',
        paragraphs: [
          'Dans l’exercice de ses fonctions, l’agent de banque est tenu par une triple responsabilité : la responsabilité disciplinaire, la responsabilité civile et la responsabilité pénale.'
        ]
      },
      {
        heading: 'II. La responsabilité disciplinaire du banquier',
        paragraphs: [
          'La responsabilité disciplinaire du banquier est engagée dans deux cas principaux : (1) comportements portant atteinte à l’éthique et à la déontologie de la profession ; (2) non-respect de la réglementation bancaire (loi bancaire, dispositif prudentiel, Plan Comptable Bancaire — PCB, instructions, circulaires de la Commission bancaire, etc.).'
        ],
        subsections: [
          {
            title: '1. La procédure administrative préalable',
            paragraphs: [
              'Avant d’engager la procédure disciplinaire proprement dite, les autorités de contrôle mettent d’abord en œuvre une procédure préalable visant à amener l’établissement visé à s’amender et, au besoin, à éviter les poursuites disciplinaires : c’est la procédure administrative.',
              'Lorsque la Commission bancaire constate qu’une banque ou un établissement financier a manqué aux règles de bonne conduite de la profession, a compromis son équilibre financier, a pratiqué une gestion anormale ou ne remplit plus les conditions requises pour son agrément, elle peut, après en avoir informé le ministre des Finances dudit État, adresser : (1) soit une mise en garde ; (2) soit une injonction afin de prendre, dans un délai déterminé, les mesures de redressement nécessaires, toutes mesures conservatoires jugées appropriées ou de faire procéder à un audit externe.'
            ]
          },
          {
            title: '2. Les 6 sanctions disciplinaires de la Commission bancaire',
            paragraphs: [
              'Lorsque la Commission bancaire constate une infraction à la réglementation bancaire sur le territoire d’un État membre, elle en informe le ministre des Finances de cet État et, sans préjudice des sanctions pénales ou autres encourues, prononce une ou plusieurs des six sanctions suivantes :',
              '1) L’avertissement ;',
              '2) Le blâme ;',
              '3) La suspension ou l’interdiction de tout ou partie des opérations ;',
              '4) Toutes autres limitations dans l’exercice de la profession ;',
              '5) La démission d’office des dirigeants responsables ;',
              '6) Le retrait d’agrément.'
            ]
          }
        ]
      },
      {
        heading: 'III. La responsabilité civile du banquier',
        paragraphs: [
          'La responsabilité civile du banquier est celle qui sanctionne l’irrespect des clauses contractuelles liant le banquier et son client, et parfois les tiers.'
        ]
      },
      {
        heading: 'IV. La responsabilité pénale du banquier',
        paragraphs: [
          'La responsabilité pénale du banquier est mise en œuvre en cas de fausses déclarations, usurpations, renseignements inexacts et toutes violations très flagrantes et manifestement grossières de la réglementation bancaire nécessitant des sanctions sévères.'
        ],
        subsections: [
          {
            title: '1. Le délit d’initié',
            paragraphs: [
              'Est également engagée la responsabilité pénale des personnes tenues au secret professionnel qui concourent à la direction, à l’administration, à la gérance, au contrôle ou au fonctionnement des établissements de crédit, en cas d’utilisation d’informations confidentielles dont elles ont connaissance dans le cadre de leur activité, pour réaliser directement ou indirectement des opérations pour leur propre compte ou en faire bénéficier d’autres personnes (délit d’initié).'
            ]
          },
          {
            title: '2. Sources du Module 4',
            paragraphs: [
              'Principes de technique bancaire (Luc Bernet-Rollande) · Loi bancaire et instructions d’application (www.bceao.net) · Règlement n°15/2002/CM/UEMOA · Droit et pratique bancaire dans l’OHADA (Manuel Roland Tcheumalieu Fansi) · La banque expliquée à tous (Mamadou Sene).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Mise en garde',
        meaning: 'Mesure administrative préalable adressée par la Commission bancaire invitant un établissement à corriger des pratiques contraires aux règles de bonne conduite.'
      },
      {
        term: 'Injonction',
        meaning: 'Mesure administrative préalable ordonnant à la banque de prendre, dans un délai précis, des mesures de redressement, conservatoires ou un audit externe.'
      },
      {
        term: 'Responsabilité civile',
        meaning: 'Responsabilité sanctionnant l’irrespect des clauses contractuelles liant le banquier à son client, et parfois à des tiers.'
      },
      {
        term: 'Responsabilité pénale',
        meaning: 'Sanction des infractions graves (fausses déclarations, usurpations, renseignements inexacts, violations flagrantes, délit d’initié).'
      },
      {
        term: 'Délit d’initié',
        meaning: 'Utilisation directe ou indirecte d’informations confidentielles obtenues dans le cadre professionnel bancaire pour réaliser des opérations pour soi-même ou en faire profiter des tiers.'
      }
    ],
    example: {
      title: 'Gradation des interventions de la Commission bancaire',
      context: 'À la suite d’un contrôle révélant un non-respect prolongé du dispositif prudentiel malgré une première alerte, la Commission bancaire intervient après information du ministre des Finances.',
      data: [
        { label: 'Phase 1 — Procédure administrative', value: 'Mise en garde ou injonction (ex. audit externe)' },
        { label: 'Phase 2 — Sanctions disciplinaires', value: 'De l’avertissement jusqu’à la démission d’office ou au retrait d’agrément' }
      ],
      conclusion: 'Les sanctions disciplinaires s’appliquent sans préjudice des poursuites pénales ou civiles encourues.'
    },
    takeaways: [
      'L’agent de banque encourt trois types de responsabilités : disciplinaire, civile et pénale.',
      'La responsabilité disciplinaire sanctionne les atteintes à l’éthique/déontologie et le non-respect de la réglementation (loi bancaire, dispositif prudentiel, PCB, instructions, circulaires CB).',
      'La procédure administrative préalable comprend la mise en garde et l’injonction (redressement, mesures conservatoires, audit externe).',
      'Les 6 sanctions disciplinaires (graduées) : avertissement, blâme, suspension/interdiction d’opérations, autres limitations, démission d’office des dirigeants, retrait d’agrément.',
      'La Commission bancaire informe toujours le ministre des Finances de l’État concerné avant ces mesures.',
      'La responsabilité civile sanctionne l’irrespect des clauses contractuelles envers le client (et parfois les tiers).',
      'La responsabilité pénale réprime les fausses déclarations, usurpations, violations flagrantes et le délit d’initié.'
    ],
    quizQuestions: [
      { id: 'c-banq4-1', subjectId: 'banques', question: 'Quelles sont les trois responsabilités de l’agent de banque ?', options: ['Disciplinaire, civile et pénale', 'Fiscale, douanière et commerciale', 'Politique, militaire et sociale', 'Comptable, marketing et RH'], correctIndex: 0, explanation: 'L’agent de banque est soumis à une responsabilité disciplinaire, civile et pénale.' },
      { id: 'c-banq4-2', subjectId: 'banques', question: 'Quelles mesures relèvent de la procédure administrative préalable de la Commission bancaire ?', options: ['La mise en garde et l’injonction', 'La prison ferme et l’amende pénale', 'Le retrait immédiat du capital', 'La fermeture définitive des frontières'], correctIndex: 0, explanation: 'Avant de sanctionner disciplinairement, la Commission bancaire peut adresser une mise en garde ou une injonction.' },
      { id: 'c-banq4-3', subjectId: 'banques', question: 'Qui la Commission bancaire informe-t-elle lorsqu’elle prononce une mesure administrative ou disciplinaire ?', options: ['Le ministre des Finances de l’État concerné', 'La presse nationale', 'Les clients concurrents', 'Le maire du quartier'], correctIndex: 0, explanation: 'Elle informe systématiquement le ministre des Finances de l’État membre concerné.' },
      { id: 'c-banq4-4', subjectId: 'banques', question: 'Quelle est la sanction disciplinaire la plus lourde pouvant être prononcée par la Commission bancaire ?', options: ['L’avertissement', 'Le blâme', 'Le retrait d’agrément', 'La demande de devis'], correctIndex: 2, explanation: 'Les 6 sanctions vont de l’avertissement jusqu’à la démission d’office des dirigeants et au retrait d’agrément.' },
      { id: 'c-banq4-5', subjectId: 'banques', question: 'Que sanctionne spécifiquement la responsabilité civile du banquier ?', options: ['L’irrespect des clauses contractuelles liant le banquier et son client (et parfois les tiers)', 'Les infractions au code de la route', 'Les délits d’initié', 'La hausse des taux directeurs'], correctIndex: 0, explanation: 'La responsabilité civile répare l’inexécution ou le non-respect du contrat bancaire.' },
      { id: 'c-banq4-6', subjectId: 'banques', question: 'Une injonction de la Commission bancaire peut exiger de la banque :', options: ['Des mesures de redressement, conservatoires ou un audit externe dans un délai déterminé', 'De prêter à taux zéro à tous les clients', 'De fusionner avec une assurance', 'De quitter la zone UEMOA'], correctIndex: 0, explanation: 'L’injonction impose des actions concrètes dans un délai fixé pour rétablir la situation.' },
      { id: 'c-banq4-7', subjectId: 'banques', question: 'Qu’est-ce que le délit d’initié dans le domaine bancaire ?', options: ['Utiliser des informations confidentielles professionnelles pour réaliser des opérations pour soi ou pour des tiers', 'Ouvrir un compte à un jeune entrepreneur', 'Refuser un crédit sans garantie', 'Envoyer un relevé de compte par courrier'], correctIndex: 0, explanation: 'Le délit d’initié engage la responsabilité pénale de toute personne tenue au secret qui exploite des infos confidentielles.' },
      { id: 'c-banq4-8', subjectId: 'banques', question: 'Les sanctions disciplinaires empêchent-elles des poursuites pénales ?', options: ['Oui, elles les annulent toujours', 'Non, elles s’appliquent sans préjudice des sanctions pénales ou autres encourues', 'Uniquement pour les SFD', 'Seulement en cas de blâme'], correctIndex: 1, explanation: 'La loi précise expressément « sans préjudice des sanctions pénales ou autres encourues ».' },
      { id: 'c-banq4-9', subjectId: 'banques', question: 'Parmi ces éléments, lequel engage la responsabilité disciplinaire du banquier ?', options: ['Le non-respect de la loi bancaire, du dispositif prudentiel, du PCB ou d’une circulaire CB', 'Une variation du cours du pétrole', 'Le choix de la couleur du logo', 'Un jour férié national'], correctIndex: 0, explanation: 'Le non-respect de la réglementation bancaire et des règles d’éthique/déontologie fonde l’action disciplinaire.' },
      { id: 'c-banq4-10', subjectId: 'banques', question: 'Quelle faute peut déclencher la responsabilité pénale du banquier ?', options: ['Fausses déclarations, usurpations, renseignements inexacts ou violations flagrantes de la réglementation', 'Un léger retard dans un mail de courtoisie', 'Un taux d’épargne inférieur à 4 %', 'La fermeture d’une agence le samedi'], correctIndex: 0, explanation: 'Les violations flagrantes et grossières, fausses déclarations et usurpations relèvent du pénal.' }
    ]
  },

  // =========================================================================
  // MODULE 5 : Conditions d'ouverture, de fonctionnement et de clôture
  //            de compte bancaire (Pages 2–9)
  // =========================================================================
  {
    id: 'banq-ch5',
    subjectId: 'banques',
    order: 5,
    title: 'Module 5 : Conditions d’ouverture, de fonctionnement et de clôture de compte bancaire',
    readTimeMinutes: 20,
    introduction:
      'Cours : BANQUE — Niveau : DUT 1 (Enseignant : Aly-Karmel KEITA, École Supérieure Polytechnique / ELYASOPH). Le banquier établit le contact avec sa clientèle dès l’ouverture du compte bancaire grâce à un contrat d’ouverture de compte. C’est à partir de ce contrat qu’il pourra proposer services, prestations et produits afin de pérenniser la relation. Ce module détaille les conditions d’ouverture (capacité, identité, statut, modalités et procurations), le RIB/IBAN/BIC, les règles de tenue, la clôture et le régime des comptes dormants créditeurs dans l’UEMOA.',
    objectives: [
      'Définir le compte bancaire et vérifier les conditions de capacité juridique (mineur, majeur protégé, personne morale)',
      'Recenser les pièces d’identité, justificatifs, vérifications de statut (CIP) et règles de procuration exigés à l’ouverture',
      'Décomposer un RIB (24 caractères), un IBAN et un code BIC/SWIFT et appliquer les règles de tenue du compte',
      'Maîtriser les règles de clôture (initiative du client ou de la banque) et la gestion des comptes dormants créditeurs dans l’UEMOA'
    ],
    sections: [
      {
        heading: 'I. Définition et droit au compte bancaire',
        paragraphs: [
          'Le compte bancaire est une convention entre la Banque et son client qui conviennent que toutes les opérations effectuées pour le compte du client seront retracées de façon péremptoire et chronologique dans ce compte.',
          'Qui a droit à un compte ? Toute personne physique ou morale établie dans l’un des États Membres de l’UEMOA et possédant un revenu régulier a droit à l’ouverture d’un compte auprès d’une banque.'
        ]
      },
      {
        heading: 'II. Les conditions d’ouverture du compte bancaire',
        paragraphs: [
          'Le demandeur doit satisfaire quatre séries de conditions : sa capacité juridique, son identité, son statut et les modalités de fonctionnement du compte.'
        ],
        subsections: [
          {
            title: '1. La capacité juridique (personnes physiques et morales)',
            paragraphs: [
              'Un compte bancaire ne peut être ouvert qu’à une personne capable juridiquement, c’est-à-dire possédant la personnalité juridique et apte à exercer ses droits et obligations. Pour les personnes physiques, la capacité s’acquiert à la majorité (18 ans au Sénégal) ou par émancipation (mineur marié ; le mariage est autorisé à partir de 16 ans). Pour les personnes morales, la capacité est conférée par la personnalité juridique (RCCM).',
              'Cette exigence se justifie par la nature contractuelle du compte bancaire et par le fait qu’il retrace les éléments d’actif patrimonial et les obligations afférentes.',
              'Les incapables conservent néanmoins un droit d’accès au compte bancaire sous condition de représentation ou d’assistance.'
            ]
          },
          {
            title: '2. Incapacité du mineur',
            paragraphs: [
              'Mineur représenté (représentant agissant en son nom et pour son compte) : le compte peut lui être ouvert à l’initiative de son tuteur ou administrateur ; il fonctionne sous la seule signature du représentant légal ; le mineur peut effectuer seul des dépôts ; il lui est interdit d’emprunter ou de disposer.',
              'Mineur non représenté (muni d’une procuration établie par son représentant légal) : le compte peut être ouvert sans la présence de son tuteur ou administrateur ; le mineur peut effectuer seul des dépôts et des retraits ; il lui est cependant interdit d’emprunter et son compte est insusceptible de devenir débiteur.',
              'Mineur émancipé (âgé de moins de 18 ans et doté de la pleine capacité du fait du mariage) : il bénéficie des mêmes droits qu’un majeur capable, sans aucune obligation de représentation.'
            ]
          },
          {
            title: '3. Incapacité du majeur et vérification',
            paragraphs: [
              'Le majeur incapable a 18 ans révolus mais ne peut jouir totalement et personnellement de ses droits en raison d’une altération totale ou partielle de ses facultés mentales. Trois cas existent :',
              'Aliéné non protégé (écarts intermittents et alternatifs de lucidité) : il peut ouvrir un compte et accomplir seul les opérations, mais les actes passés sous l’emprise de la démence peuvent être contestés et annulés si le trouble mental est prouvé au moment de la conclusion. Par prudence, le banquier peut exiger une mise sous régime de protection légale ou la désignation d’un mandataire.',
              'Majeur sous tutelle : l’ouverture du compte et ses modalités relèvent de la compétence du tuteur ; le juge détermine certains actes que le majeur pourra accomplir seul ; possibilité d’ouverture avec limitations et plafonds de retraits.',
              'Majeur en curatelle (assisté d’un curateur désigné par le juge) : double signature (titulaire incapable et curateur) ; pour tout acte d’emprunt, l’accord du curateur est impératif.',
              'Vérification légale : demander un extrait d’acte de naissance à la mairie du lieu de naissance. Si l’extrait porte la mention « Répertoire civil n° », la personne est soit sous tutelle, soit sous curatelle, soit sous habilitation familiale.'
            ]
          },
          {
            title: '4. Le contrôle d’identité',
            paragraphs: [
              'Le contrôle d’identité vise à éviter l’utilisation d’une identité d’emprunt pour effectuer des opérations illicites.',
              'Pour une personne physique, le banquier doit exiger : la carte nationale d’identité (ou carte de séjour pour un étranger) ; des renseignements complémentaires comme la profession ; un justificatif d’adresse du domicile (facture d’électricité, d’eau ou de téléphone fixe établie au nom du client, ou certificat de résidence établi par la police).',
              'Pour une personne morale (qui agit via ses représentants légaux, statutaires ou non), le banquier doit exiger : la preuve de l’inscription au RCCM ; un exemplaire des statuts ; le procès-verbal de nomination ou de désignation des dirigeants (justifiant leur mandat d’engager la société) ; l’adresse exacte et complète du siège social avec justificatif. La capacité des dirigeants est vérifiée comme pour les personnes physiques.'
            ]
          },
          {
            title: '5. Le statut du client',
            paragraphs: [
              'Lorsque le compte donne droit à la délivrance de formules de chèques, le banquier est tenu de consulter la Centrale des Incidents de Paiement (CIP) afin de s’assurer que le client n’est pas interdit bancaire et donc interdit de chéquier.'
            ]
          },
          {
            title: '6. Les modalités d’opérations et la procuration',
            paragraphs: [
              'Dès l’ouverture, la Banque recueille : (1) le spécimen de signature du client (conservé sous format électronique pour vérifier la conformité lors des transactions) ; (2) le montant du plafond d’opérations au-delà duquel une confirmation du client est requise en plus du contrôle de signature. Pour les personnes morales, elle recueille les spécimens autorisés et les combinaisons de signatures selon les montants.',
              'Le client peut désigner un mandataire tiers via une procuration. Il en existe deux types : la procuration générale (aucune limitation de durée, de montant ni de nature d’opérations) et la procuration spéciale (limitée dans le temps, à certaines opérations et en montant).',
              'Mentions obligatoires : signature du mandant précédée de « Bon pour pouvoir », et signature du mandataire précédée de « Bon pour acceptation de pouvoir ».',
              'Fin de la procuration : elle cesse automatiquement au décès du titulaire, à l’échéance prévue (procuration spéciale), ou lorsque le mandataire renonce à son mandat (dans ce cas, le titulaire doit informer la Banque par courrier).'
            ]
          },
          {
            title: '7. Informations obligatoires à communiquer lors de l’ouverture',
            paragraphs: [
              'La Banque doit expliquer au client : les conditions d’utilisation du compte ouvert ; le fonctionnement des différents produits de placement et d’épargne ; les sanctions encourues en cas d’émission de chèques sans provision.',
              'Elle doit également communiquer à la Centrale des Incidents de Paiement les ouvertures de compte auxquelles sont adossés des instruments de paiement ainsi que les cartes de paiement interbancaires.'
            ]
          }
        ]
      },
      {
        heading: 'III. Matérialisation (RIB / IBAN / BIC) et règles de tenue du compte',
        paragraphs: [
          'L’ouverture d’un compte débouche automatiquement sur la remise au client du Relevé d’Identité Bancaire (RIB) afin qu’il puisse le communiquer à ses partenaires créanciers ou débiteurs.'
        ],
        subsections: [
          {
            title: '1. Structure du RIB (24 caractères), de l’IBAN et du BIC/SWIFT',
            paragraphs: [
              'Au niveau national et sous-régional, le RIB compte 24 caractères répartis ainsi : code de l’établissement (5 chiffres), code guichet (5 chiffres), numéro de compte (12 chiffres : 6 caractères pour le code client et 6 pour le type de compte) et clé RIB (2 chiffres permettant de vérifier la validité par algorithme sur le code banque, le code guichet et le numéro de compte).',
              'Pour les opérations internationales, le RIB doit être complété par : le code IBAN (International Bank Account Number), le code BIC (Bank Identifier Code, aussi appelé code SWIFT — identifiant international de l’établissement de crédit), ainsi que le nom et l’adresse du client.',
              'Décomposition de l’IBAN : 2 lettres pour le code pays + 2 chiffres pour la clé de contrôle + le RIB.'
            ]
          },
          {
            title: '2. Les règles de tenue du compte bancaire',
            paragraphs: [
              '1) Enregistrement chronologique des ordres permettant d’établir à chaque fois le solde provisoire : les versements et remises d’épargne sont inscrits au crédit, les retraits au débit (en diminution du solde).',
              '2) Rectification des erreurs commises par la banque par contrepassation de l’écriture erronée.',
              '3) Aucun ordre verbal ne doit être exécuté : même en cas d’ordre verbal initial (ex. opposition sur chéquier ou carte), le banquier demande au client une confirmation écrite.',
              '4) Envoi périodique des relevés de comptes récapitulant débits et crédits selon la périodicité convenue (trimestrielle).',
              '5) Communication au client d’un état récapitulatif de l’ensemble des frais et commissions perçus.'
            ]
          }
        ]
      },
      {
        heading: 'IV. La clôture du compte et les comptes dormants créditeurs',
        paragraphs: [
          'Le client comme la banque peuvent décider unilatéralement de clôturer un compte bancaire, en respectant des règles distinctes.'
        ],
        subsections: [
          {
            title: '1. Clôture à l’initiative du titulaire (a) ou de la Banque (b)',
            paragraphs: [
              'Demande du titulaire : simple lettre ou formulaire de clôture remis par la banque, afin de clôturer le compte et résilier les services payants rattachés, accompagné impérativement de la restitution des instruments de paiement (chéquier et carte bancaire).',
              'Clôture du fait de la Banque : possible sans motif même si le solde est créditeur (nul n’est indéfiniment lié par un contrat), mais deux conditions évitent tout abus de droit : (1) information écrite du client de la décision de rupture ; (2) respect d’un délai de préavis contractuel (en pratique au moins 2 mois / 60 jours) permettant au client d’organiser son départ. La banque ne peut s’y soustraire qu’en cas de faute caractérisée du client.'
            ]
          },
          {
            title: '2. Effets de la clôture du compte',
            paragraphs: [
              'La clôture met fin au fonctionnement du compte et entraîne sa liquidation : restitution des formules de chèques non utilisées et autres moyens de paiement ; déclaration à la Centrale des Incidents de Paiement de la BCEAO si un chéquier ou une carte y est adossé ; rejet des virements, prélèvements et ordres postérieurs.',
              'Concernant les effets escomptés susceptibles de revenir impayés à leur échéance, les deux parties conviennent des conditions de recouvrement : la banque ne saurait retenir leur montant.',
              'Solde définitif créditeur : mis à disposition du client aux guichets ou par chèque de banque. Solde définitif débiteur : remboursement immédiatement exigible ; tant qu’il n’est pas réglé, il continue à produire des intérêts débiteurs au taux légal (et non au taux conventionnel).'
            ]
          },
          {
            title: '3. Gestion des comptes dormants créditeurs dans l’UEMOA',
            paragraphs: [
              'Définition : dans l’UEMOA, un compte dormant est tout compte détenu par un établissement de crédit n’ayant fait l’objet d’aucune intervention depuis au moins 10 ans de la part du titulaire ou de ses ayants droit, sans manifestation malgré les tentatives de contact de la banque.',
              'Exceptions (ne sont pas considérés comme dormants) : tout compte dont le titulaire est intervenu sur un autre compte dans la même banque ; tout compte sous surveillance particulière par décision de justice ou de l’administration publique ; les dépôts à terme d’une durée contractuelle de 10 ans ou plus.',
              'Procédure à compter de la 8e année (si le solde est ≥ 20 000 FCFA) : l’établissement recherche le client pendant 2 ans (courrier électronique, lettre recommandée avec accusé de réception à la dernière adresse connue avec le RIB indiquant l’existence du compte, sa situation globale et la procédure à suivre, ou tout moyen approprié). Le titulaire ou ses ayants droit disposent de 3 mois pour prendre contact.',
              'En l’absence de réaction : inscription sur la liste des comptes inactifs (numéro de compte, noms/prénoms, nationalité), publiée au moins une fois par semestre sur le site internet de la banque et par affichage dans ses locaux. La BCEAO doit être informée dans les 10 jours suivant le semestre de cette formalité.',
              'Au terme de la 10e année sans manifestation : arrêt des frais de gestion et de toute rémunération ; clôture du compte et transfert des avoirs à la BCEAO dans un délai de 30 jours suivant la clôture. La BCEAO conserve ces avoirs pendant 20 ans ; passé ce délai, les fonds sont mis à disposition du Trésor public.'
            ]
          },
          {
            title: '4. Sources du Module 5',
            paragraphs: [
              'Principes de technique bancaire (Luc Bernet-Rollande) · Loi bancaire et instructions d’application (www.bceao.net) · Règlement n°15/2002/CM/UEMOA · Droit et pratique bancaire dans l’OHADA (Manuel Roland Tcheumalieu Fansi) · La banque expliquée à tous (Mamadou Sene).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Compte bancaire',
        meaning: 'Convention entre la Banque et son client convenant que toutes les opérations effectuées pour le compte du client seront retracées de façon péremptoire et chronologique.'
      },
      {
        term: 'Procuration générale / spéciale',
        meaning: 'Mandat donné à un tiers : général (sans limite de durée, montant ou nature) ou spécial (limité dans le temps, à certaines opérations et en montant).'
      },
      {
        term: 'RIB (24 caractères)',
        meaning: 'Relevé d’Identité Bancaire comprenant : code établissement (5), code guichet (5), numéro de compte (12 : 6 client + 6 type) et clé RIB (2).'
      },
      {
        term: 'IBAN / BIC (SWIFT)',
        meaning: 'Identifiants internationaux : IBAN = 2 lettres pays + 2 chiffres clé + RIB ; BIC/SWIFT = identifiant international de la banque.'
      },
      {
        term: 'Compte dormant créditeur',
        meaning: 'Compte sans intervention depuis au moins 10 ans malgré la procédure de recherche lancée dès la 8e année (si solde ≥ 20 000 FCFA).'
      }
    ],
    example: {
      title: 'Chronologie d’un compte dormant créditeur (UEMOA)',
      context: 'Un compte d’épargne présentant un solde de 150 000 FCFA (≥ 20 000 FCFA) ne connaît aucune opération depuis 8 ans.',
      data: [
        { label: 'À partir de la 8e année', value: 'Recherches pendant 2 ans (mail, RAR + RIB) ; délai client de 3 mois' },
        { label: 'Absence de réaction', value: 'Liste publiée 1×/semestre ; BCEAO informée sous 10 jours' },
        { label: 'Fin de la 10e année', value: 'Arrêt frais/rémunération, clôture et transfert à la BCEAO sous 30 jours' },
        { label: 'Après transfert BCEAO', value: 'Conservation 20 ans, puis versement au Trésor public' }
      ],
      conclusion: 'Passé 30 ans d’inactivité totale (10 ans en banque + 20 ans à la BCEAO), les avoirs reviennent définitivement au Trésor public.'
    },
    takeaways: [
      'Au Sénégal, la majorité bancaire est fixée à 18 ans (ou mineur émancipé par mariage dès 16 ans) ; les personnes morales tirent leur capacité du RCCM.',
      'Mineur non représenté : dépôts et retraits seuls autorisés, mais emprunt interdit et compte jamais débiteur ; majeur en curatelle : double signature + accord du curateur pour emprunter.',
      'La mention « Répertoire civil n° » sur l’extrait d’acte de naissance révèle une tutelle, curatelle ou habilitation familiale.',
      'Toute procuration comporte « Bon pour pouvoir » (mandant) et « Bon pour acceptation de pouvoir » (mandataire).',
      'RIB = 24 caractères (5 établissement + 5 guichet + 12 compte + 2 clé) ; IBAN = 2 lettres pays + 2 chiffres clé + RIB.',
      'Clôture par la banque : écrit obligatoire + préavis d’au moins 2 mois (60 jours), sauf faute caractérisée ; solde débiteur clos = intérêts au taux légal.',
      'Compte dormant : recherche dès la 8e année (solde ≥ 20 000 FCFA), clôture à la 10e année, transfert BCEAO sous 30 jours, conservation 20 ans puis Trésor public.'
    ],
    quizQuestions: [
      { id: 'c-banq5-1', subjectId: 'banques', question: 'À quel âge atteint-on la majorité civile pour ouvrir seul un compte bancaire au Sénégal ?', options: ['16 ans', '18 ans', '21 ans', '25 ans'], correctIndex: 1, explanation: 'Au Sénégal, la majorité est fixée à 18 ans (sauf mineur émancipé par le mariage dès 16 ans).' },
      { id: 'c-banq5-2', subjectId: 'banques', question: 'Que peut faire un mineur non représenté muni d’une procuration de son représentant légal ?', options: ['Effectuer seul dépôts et retraits, mais sans emprunter ni être débiteur', 'Emprunter librement sans limite', 'Signer des chèques à découvert', 'Aucun mouvement'], correctIndex: 0, explanation: 'Le mineur non représenté peut déposer et retirer seul, mais il lui est interdit d’emprunter et son compte ne peut devenir débiteur.' },
      { id: 'c-banq5-3', subjectId: 'banques', question: 'Quel régime impose une double signature (titulaire et assistant) et l’accord pour emprunter ?', options: ['Le mineur émancipé', 'Le majeur en curatelle', 'Le majeur pleinement capable', 'La procuration générale'], correctIndex: 1, explanation: 'En curatelle, les opérations exigent la double signature du titulaire et du curateur, ainsi que son accord pour tout emprunt.' },
      { id: 'c-banq5-4', subjectId: 'banques', question: 'Quelle mention sur un extrait d’acte de naissance signale un régime de protection (tutelle/curatelle) ?', options: ['« Bon pour pouvoir »', '« Répertoire civil n° »', '« Compte inactif »', '« Code SWIFT »'], correctIndex: 1, explanation: 'La mention « Répertoire civil n° » sur l’extrait de naissance révèle une tutelle, curatelle ou habilitation familiale.' },
      { id: 'c-banq5-5', subjectId: 'banques', question: 'Combien de caractères compose un RIB national et sous-régional dans l’UEMOA ?', options: ['16 caractères', '20 caractères', '24 caractères', '32 caractères'], correctIndex: 2, explanation: 'RIB = 5 (établissement) + 5 (guichet) + 12 (compte : 6 client + 6 type) + 2 (clé RIB) = 24 caractères.' },
      { id: 'c-banq5-6', subjectId: 'banques', question: 'Comment se décompose le code IBAN ?', options: ['2 lettres code pays + 2 chiffres clé de contrôle + le RIB', 'RIB + code banque + année', 'Nom du client + numéro de téléphone', 'BIC + adresse postale'], correctIndex: 0, explanation: 'L’IBAN ajoute au RIB un code pays (2 lettres) et une clé de contrôle (2 chiffres).' },
      { id: 'c-banq5-7', subjectId: 'banques', question: 'Quel est en pratique le délai de préavis que doit respecter la banque pour clôturer un compte sans faute caractérisée ?', options: ['24 heures', '7 jours', 'Au moins 2 mois (60 jours)', '1 an'], correctIndex: 2, explanation: 'La banque informe par écrit et respecte un préavis d’au moins 2 mois (60 jours) pour permettre au client de s’organiser.' },
      { id: 'c-banq5-8', subjectId: 'banques', question: 'Quel taux d’intérêt s’applique à un solde définitivement débiteur après clôture du compte ?', options: ['Le taux légal (et non le taux conventionnel)', 'Un taux nul (0 %)', 'Le double du taux de la BCEAO', 'Un taux libre fixé oralement'], correctIndex: 0, explanation: 'Une fois le compte clos, le solde débiteur continue de produire des intérêts au taux légal.' },
      { id: 'c-banq5-9', subjectId: 'banques', question: 'À partir de quelle année et de quel solde minimum la banque recherche-t-elle le titulaire d’un compte sans mouvement ?', options: ['5e année et 5 000 FCFA', '8e année et solde ≥ 20 000 FCFA', '10e année et 100 000 FCFA', '2e année quel que soit le solde'], correctIndex: 1, explanation: 'Dès la 8e année, la banque engage 2 ans de recherches si le solde du compte est supérieur ou égal à 20 000 FCFA.' },
      { id: 'c-banq5-10', subjectId: 'banques', question: 'Combien de temps la BCEAO conserve-t-elle les avoirs d’un compte dormant transférés avant de les verser au Trésor public ?', options: ['5 ans', '10 ans', '20 ans', '50 ans'], correctIndex: 2, explanation: 'Après transfert sous 30 jours à l’issue de la 10e année, la BCEAO conserve les fonds 20 ans avant mise à disposition du Trésor public.' }
    ]
  },

  // =========================================================================
  // MODULE 6 : Typologies de comptes de dépôts et particularités (Pages 10–12)
  // =========================================================================
  {
    id: 'banq-ch6',
    subjectId: 'banques',
    order: 6,
    title: 'Module 6 : Typologies de comptes de dépôts et particularités de certains comptes',
    readTimeMinutes: 16,
    introduction:
      'Cours : BANQUE — Niveau : DUT 1 (Enseignant : Aly-Karmel KEITA, École Supérieure Polytechnique / ELYASOPH). Au-delà du compte individuel classique, les banques proposent des comptes collectifs (compte joint, compte indivis), le compte courant (aux effets juridiques puissants) et une gamme complète de produits d’épargne adaptés à chaque besoin : précaution, projet immobilier ou rentabilité.',
    objectives: [
      'Comparer le fonctionnement juridique et pratique du compte joint et du compte indivis (solidarité, CIP, clôture, décès)',
      'Expliquer les caractéristiques (réciprocité, enchevêtrement) et les trois effets du compte courant (novatoire, indivisibilité, intérêts de plein droit)',
      'Distinguer les différents produits d’épargne : compte sur livret, PEL, CEL, dépôt à terme (DAT) et compte de titres'
    ],
    sections: [
      {
        heading: 'I. Les comptes collectifs : compte joint et compte indivis',
        paragraphs: [
          'Les comptes collectifs appartiennent à des associations, tontines, familles, groupes de personnes du même cercle ou groupements villageois : il s’agit de comptes ouverts au nom de plusieurs titulaires. Deux régimes principaux existent : le compte joint et le compte indivis.'
        ],
        subsections: [
          {
            title: '1. Le compte joint (principe de solidarité)',
            paragraphs: [
              'Le compte joint est ouvert au nom de plusieurs personnes qui sont toutes titulaires et solidaires à l’égard du banquier du solde qui en résultera. La solidarité s’applique autant aux incidents de paiement qu’au solde du compte.',
              'Chèque sans provision : en cas d’émission par un co-titulaire, la banque ne se limite pas au seul tireur. Elle demande à tous les co-titulaires de désigner entre eux la personne qui sera frappée d’interdiction d’émettre des chèques et déclarée à la CIP, dans un délai n’excédant généralement pas 1 mois. Passé ce délai sans désignation, tous les co-titulaires sont automatiquement déclarés à la CIP et frappés d’interdiction bancaire pour 5 ans maximum.',
              'Solde débiteur : tous les co-titulaires sont solidaires du remboursement. Le co-titulaire le plus solvable ou tous ensemble peuvent être poursuivis, même après le décès d’un co-titulaire (les survivants restent solidaires).',
              'Clôture : une seule signature suffit. Il revient alors à la banque d’en informer l’autre co-titulaire.',
              'Décès d’un co-titulaire : il n’entraîne pas d’office le blocage du compte joint, qui peut continuer à fonctionner avec le co-titulaire survivant tant que les héritiers du défunt ne s’y opposent pas (par lettre recommandée avec accusé de réception). La moitié des sommes figurant sur le compte au jour du décès est présumée appartenir au défunt et intègre donc sa succession.'
            ]
          },
          {
            title: '2. Le compte indivis ou compte en indivision',
            paragraphs: [
              'Le compte indivis est ouvert au nom de plusieurs personnes ou co-titulaires appelés indivisaires. Il est souvent utilisé dans le cadre d’une succession lorsque les héritiers reçoivent le compte du défunt.',
              'Fonctionnement : tous les titulaires doivent donner leur accord pour chaque opération. En pratique, pour éviter les blocages liés à la difficulté de réunir tout le monde, des procurations peuvent confier la gestion à un ou plusieurs co-indivisaires mandataires.',
              'Deux différences majeures avec le compte joint : (1) le décès d’un indivisaire entraîne d’office le blocage du compte indivis ; (2) la fermeture du compte indivis exige la signature de tous les co-indivisaires (contre une seule signature pour le compte joint).'
            ]
          }
        ]
      },
      {
        heading: 'II. Les comptes courants',
        paragraphs: [
          'Le compte courant représente les rapports entre l’établissement de crédit et son client qui, effectuant l’un avec l’autre des opérations réciproques, conviennent de fusionner les créances et les dettes résultant de ces opérations en un solde unitaire et exigible.',
          'Quelle que soit la nature du titulaire (personne physique ou morale), il centralise les versements/retraits en espèces, les encaissements et paiements par autres moyens (chèques, virements, effets de commerce, cartes) et les mouvements avec les autres comptes.',
          'Particularité unique : le compte courant est le seul compte de dépôt pouvant être alternativement créditeur et débiteur (facilité de courte durée sur autorisation expresse de la banque).'
        ],
        subsections: [
          {
            title: '1. Les deux caractéristiques du compte courant',
            paragraphs: [
              'La réciprocité des remises : les deux parties acceptent d’effectuer des remises réciproques ; chacune peut tour à tour être remettante ou réceptrice, débitrice ou créancière. Le compte perd sa nature de compte courant si l’une des parties refuse de faire de nouvelles remises.',
              'L’enchevêtrement des remises : aucun ordre d’entrée en compte n’est fixé ou prédéterminé ; les entrées se produisent de façon aléatoire selon l’évolution des affaires.'
            ]
          },
          {
            title: '2. Les trois effets juridiques du compte courant',
            paragraphs: [
              'L’effet novatoire : toute créance portée en compte courant perd les garanties et sûretés (et même les privilèges légaux) dont elle était assortie et devient un simple article du compte. Toutefois, les parties peuvent convenir mutuellement du report des sûretés et garanties sur le solde du compte à la clôture.',
              'L’indivisibilité : jusqu’à sa clôture, le compte courant forme un ensemble indivisible (bloc inséparable) dont on ne peut extraire aucune créance pour lui faire subir un sort différent.',
              'Le cours de plein droit des intérêts : les intérêts courent de plein droit sur la position débitrice d’un compte courant, et les intérêts échus des capitaux peuvent eux-mêmes produire des intérêts si la convention d’ouverture de compte le prévoit.'
            ]
          }
        ]
      },
      {
        heading: 'III. Les produits d’épargne',
        paragraphs: [
          'L’épargne constitue la partie non consommée du revenu. Plusieurs motivations conduisent le client particulier à épargner, chacune correspondant à un produit bancaire spécifique.'
        ],
        subsections: [
          {
            title: '1. Épargne de précaution : le compte d’épargne (compte sur livret)',
            paragraphs: [
              'Destiné à financer une dépense imprévue (court terme), le compte d’épargne (ou compte sur livret) est un compte sans chéquier dans lequel les fonds sont disponibles à vue uniquement par retrait d’espèces ou virement interne. Il est rémunéré à un taux d’intérêt encadré par les pouvoirs publics.'
            ]
          },
          {
            title: '2. Épargne projet immobilier : PEL et CEL',
            paragraphs: [
              'Plan d’Épargne Logement (PEL) : permet dans un premier temps de constituer une épargne durant une durée minimum, puis de bénéficier d’un prêt pour réaliser un projet immobilier. Pendant la phase de constitution progressive, les retraits ne sont pas possibles sous peine de résiliation du PEL.',
              'Compte d’Épargne Logement (CEL) : à la différence du PEL, les versements et les retraits y sont libres.'
            ]
          },
          {
            title: '3. Rentabiliser ses avoirs : Dépôt à terme (DAT) et Compte de titres',
            paragraphs: [
              'Dépôt à terme (DAT) : le client accepte de bloquer son épargne pendant une durée précise à un taux fixé dès la souscription (souvent fonction de la durée et du montant placé). Tout retrait avant terme entraîne le plus souvent des pénalités.',
              'Compte de titres : destiné à l’achat et au dépôt de valeurs mobilières telles que les actions boursières, les parts de fonds de placement / SICAV et les obligations.'
            ]
          },
          {
            title: '4. Sources du Module 6',
            paragraphs: [
              'Principes de technique bancaire (Luc Bernet-Rollande) · Loi bancaire et instructions d’application (www.bceao.net) · Règlement n°15/2002/CM/UEMOA · Droit et pratique bancaire dans l’OHADA (Manuel Roland Tcheumalieu Fansi) · La banque expliquée à tous (Mamadou Sene).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Compte joint',
        meaning: 'Compte collectif où tous les co-titulaires sont solidaires du solde et des incidents de paiement ; clôturable par une seule signature.'
      },
      {
        term: 'Compte indivis',
        meaning: 'Compte collectif (souvent successoral) exigeant l’accord de tous les indivisaires pour chaque opération et pour la clôture ; bloqué d’office en cas de décès.'
      },
      {
        term: 'Effet novatoire',
        meaning: 'Effet du compte courant faisant perdre à une créance entrée en compte ses sûretés et garanties initiales (sauf clause de report sur le solde de clôture).'
      },
      {
        term: 'Indivisibilité du compte courant',
        meaning: 'Principe selon lequel tous les éléments du compte forment un bloc inséparable jusqu’à la clôture, interdisant d’en extraire une créance isolée.'
      },
      {
        term: 'Dépôt à terme (DAT)',
        meaning: 'Placement bloqué pendant une durée définie à un taux fixé dès la souscription ; retrait anticipé généralement soumis à pénalités.'
      }
    ],
    example: {
      title: 'Comparatif rapide : compte joint vs compte indivis',
      context: 'Deux associés ou héritiers souhaitent ouvrir un compte collectif et évaluent les conséquences en cas de clôture, de chèque sans provision ou de décès.',
      data: [
        { label: 'Clôture du compte', value: 'Joint : 1 signature | Indivis : toutes les signatures' },
        { label: 'Décès d’un titulaire', value: 'Joint : non bloqué d’office | Indivis : bloqué d’office' },
        { label: 'Chèque sans provision (joint)', value: '1 mois pour désigner le responsable, sinon tous interdits (5 ans max)' }
      ],
      conclusion: 'Le compte joint privilégie la souplesse et la solidarité ; le compte indivis privilégie la sécurité et le contrôle collégial.'
    },
    takeaways: [
      'Compte joint = solidarité active et passive : 1 signature suffit pour clôturer et le décès ne bloque pas d’office le compte (opposition héritiers par RAR ; moitié présumée au défunt).',
      'Incident chèque sur compte joint : 1 mois pour désigner le co-titulaire interdit ; sinon tous sont déclarés à la CIP (interdiction jusqu’à 5 ans).',
      'Compte indivis : accord de tous pour agir (sauf procuration), blocage d’office au décès d’un indivisaire et signature de tous pour clôturer.',
      'Le compte courant est le seul compte de dépôt pouvant être alternativement créditeur et débiteur (sur autorisation expresse).',
      'Compte courant : réciprocité + enchevêtrement des remises ; 3 effets : effet novatoire, indivisibilité et cours de plein droit des intérêts.',
      'Compte d’épargne (sur livret) : sans chéquier, disponible à vue, taux encadré ; PEL : retraits interdits (résiliation) ; CEL : versements et retraits libres.',
      'DAT : épargne bloquée à taux fixe (pénalités si retrait anticipé) ; compte de titres : actions, parts de fonds/SICAV et obligations.'
    ],
    quizQuestions: [
      { id: 'c-banq6-1', subjectId: 'banques', question: 'Sur un compte joint, combien de signatures suffisent pour demander la clôture du compte ?', options: ['Toutes les signatures obligatoirement', 'Une seule signature suffit (la banque informe l’autre)', 'Trois signatures minimum', 'Seul le juge peut clôturer'], correctIndex: 1, explanation: 'Pour le compte joint, une seule signature suffit à clôturer, à charge pour la banque d’informer l’autre co-titulaire.' },
      { id: 'c-banq6-2', subjectId: 'banques', question: 'En cas de chèque sans provision sur un compte joint sans désignation d’un responsable sous 1 mois :', options: ['Personne n’est sanctionné', 'Tous les co-titulaires sont déclarés à la CIP (interdiction jusqu’à 5 ans)', 'La banque ferme définitivement', 'Seule la banque paie une amende'], correctIndex: 1, explanation: 'Passé le délai d’1 mois sans désignation, la solidarité s’applique : tous les co-titulaires sont inscrits à la CIP (5 ans max).' },
      { id: 'c-banq6-3', subjectId: 'banques', question: 'Que provoque le décès d’un co-indivisaire sur un compte indivis ?', options: ['Le compte reste librement utilisable', 'Le blocage d’office du compte indivis', 'La suppression automatique de la dette', 'La transformation en compte épargne'], correctIndex: 1, explanation: 'Contrairement au compte joint, le décès d’un indivisaire entraîne d’office le blocage du compte indivis.' },
      { id: 'c-banq6-4', subjectId: 'banques', question: 'Pour fermer un compte indivis, quelles signatures sont requises ?', options: ['Une seule signature', 'La signature de tous les co-indivisaires', 'La signature du notaire seul', 'La signature de la BCEAO'], correctIndex: 1, explanation: 'La clôture d’un compte indivis nécessite obligatoirement la signature de tous les co-indivisaires.' },
      { id: 'c-banq6-5', subjectId: 'banques', question: 'Quel est le seul compte de dépôt pouvant être alternativement créditeur et débiteur (sur autorisation) ?', options: ['Le compte d’épargne sur livret', 'Le compte courant', 'Le dépôt à terme (DAT)', 'Le plan d’épargne logement (PEL)'], correctIndex: 1, explanation: 'Seul le compte courant peut alterner position créditrice et débitrice grâce à une autorisation expresse.' },
      { id: 'c-banq6-6', subjectId: 'banques', question: 'Qu’est-ce que l’effet novatoire du compte courant ?', options: ['Une créance entrée en compte perd ses garanties/sûretés et devient simple article du compte', 'Le taux d’intérêt passe à 0 %', 'Le compte est clôturé chaque semaine', 'La créance est doublée'], correctIndex: 0, explanation: 'La novation éteint la créance initiale et ses garanties, sauf accord exprès pour reporter les sûretés sur le solde de clôture.' },
      { id: 'c-banq6-7', subjectId: 'banques', question: 'Quelle caractéristique signifie qu’aucun ordre d’entrée prédéterminé ne s’impose aux remises d’un compte courant ?', options: ['L’effet novatoire', 'L’enchevêtrement des remises', 'Le secret bancaire', 'La solidarité passive'], correctIndex: 1, explanation: 'L’enchevêtrement signifie que les remises entrent librement et aléatoirement selon l’évolution des affaires.' },
      { id: 'c-banq6-8', subjectId: 'banques', question: 'Quelle est la différence principale entre le PEL et le CEL ?', options: ['Sur le PEL, les retraits sont interdits pendant la phase d’épargne (sous peine de résiliation), alors qu’ils sont libres sur le CEL', 'Le CEL interdit tout retrait', 'Le PEL est un compte de titres boursiers', 'Aucune différence'], correctIndex: 0, explanation: 'Les deux servent à l’épargne logement, mais seuls les versements/retraits sur le CEL sont libres.' },
      { id: 'c-banq6-9', subjectId: 'banques', question: 'Quel produit bloque une épargne pour une durée précise à un taux fixé dès la souscription ?', options: ['Le dépôt à terme (DAT)', 'Le compte sur livret', 'Le compte courant', 'Le chèque bancaire'], correctIndex: 0, explanation: 'Le DAT rémunère une épargne bloquée ; tout retrait anticipé entraîne généralement des pénalités.' },
      { id: 'c-banq6-10', subjectId: 'banques', question: 'À quoi sert un compte de titres ?', options: ['À acheter et déposer des valeurs mobilières (actions, parts de SICAV, obligations)', 'À retirer des espèces au distributeur sans plafond', 'À payer les salaires mensuels', 'À enregistrer la TVA'], correctIndex: 0, explanation: 'Le compte de titres héberge les valeurs mobilières : actions boursières, fonds/SICAV et obligations.' }
    ]
  },

  // =========================================================================
  // MODULE 7 : Fonctionnement des opérations par chèque (Pages 2–8)
  // =========================================================================
  {
    id: 'banq-ch7',
    subjectId: 'banques',
    order: 7,
    title: 'Module 7 : Fonctionnement des opérations par chèque',
    readTimeMinutes: 22,
    introduction:
      'Cours : BANQUE — Niveau : DUT 1 (Enseignant : Aly-Karmel KEITA, École Supérieure Polytechnique / ELYASOPH). Ce module détaille le régime juridique et pratique du chèque dans l’espace OHADA/UEMOA : ses délais de validité et de présentation, ses formules particulières, les conditions de délivrance d’un chéquier, son cycle de vie (création, émission, endossement, encaissement) ainsi que les obligations de la banque en cas de rejet, d’interdiction bancaire ou de régularisation.',
    objectives: [
      'Connaître la définition du chèque, ses délais de validité/présentation OHADA et distinguer ses 6 formules particulières',
      'Maîtriser les mentions obligatoires, les règles de création, d’émission, d’endossement et les circuits d’encaissement (SICA)',
      'Expliquer les motifs légitimes de refus de paiement et les obligations précises de la banque en cas d’incident et de régularisation'
    ],
    sections: [
      {
        heading: 'I. Notion, durée de validité et formules particulières du chèque',
        paragraphs: [
          'Le chèque est une formule écrite par laquelle une personne appelée tireur donne l’ordre à son banquier (ou tiré) de payer au porteur ou au bénéficiaire le montant porté sur le titre.'
        ],
        subsections: [
          {
            title: '1. Durée de validité et délais de présentation (espace OHADA)',
            paragraphs: [
              'Dans l’espace OHADA, le chèque a une durée de vie (période de validité) d’un (01) an, à laquelle il faut ajouter une durée dite de présentation du titre :',
              '• 08 jours si le chèque émis est payable sur place (au lieu d’émission) ;',
              '• 20 jours lorsqu’il est émis et payable dans le même État d’une sous-région, mais dans un autre endroit que le lieu d’émission ;',
              '• 45 jours lorsqu’il est émis dans un pays membre d’une sous-région et payable dans un autre État membre de la même sous-région ;',
              '• 70 jours lorsqu’il est émis en dehors de la sous-région et doit être présenté en paiement dans la sous-région.'
            ]
          },
          {
            title: '2. Les formules particulières du chèque',
            paragraphs: [
              '• Chèque de retrait (chèque omnibus ou chèque de guichet) : permet d’effectuer des retraits d’espèces aux guichets des établissements de crédit du réseau de l’établissement émetteur.',
              '• Chèque de banque : le tireur est l’établissement de crédit lui-même (tiré). Le paiement est ainsi garanti pendant le délai de validité et de présentation d’un an et huit jours (1 an + 8 jours).',
              '• Chèque barré : le barrement consiste à tracer deux lignes parallèles au recto du chèque (souvent pré-imprimé). Il ne peut être payé qu’aux personnes désignées par la réglementation : un banquier, un chef de bureau de chèques postaux ou un client du tiré/du banquier. Il limite les risques de perte ou de vol. NB : un banquier ne peut acquérir un chèque barré que d’un de ses clients ou d’un autre banquier.',
              '• Chèque certifié : la certification permet au banquier de bloquer le montant indiqué sur le chèque jusqu’à l’expiration du délai d’un an et huit jours (1 an et 8 jours). Elle oblige la banque à garder la provision.',
              '• Lettre-chèque : formule réservée aux professionnels ou associations, combinant sur un même support une lettre de correspondance, un chèque détachable et un support publicitaire.',
              '• Chèque avalisé : chèque dont le paiement de tout ou partie du montant est garanti par un tiers (sauf le tiré/la banque) ou même par un signataire du chèque (tireur). Il s’exprime par « bon pour aval » (ou formule équivalente) sur le chèque, une allonge ou un acte séparé mentionnant la date, le lieu, la signature, le nom et l’adresse du donneur d’aval. Il doit indiquer pour le compte de qui il est donné ; à défaut, il est réputé donné pour le tireur.'
            ]
          },
          {
            title: '3. Conditions de délivrance d’un chéquier',
            paragraphs: [
              'Avant de délivrer des chèques, la banque doit obligatoirement consulter le fichier des incidents de paiements (CIP) pour s’assurer que le client ne fait pas l’objet d’une interdiction bancaire.',
              'Il est interdit à tout banquier informé de l’interdiction, sous peine d’amende et de dommages-intérêts envers le bénéficiaire, de délivrer à un interdit bancaire et à ses mandataires des formules de chèques.',
              'Règle impérative : le tiré doit payer, nonobstant l’absence, l’insuffisance ou l’indisponibilité de la provision, tout chèque émis au moyen d’une formule délivrée en violation de l’interdiction bancaire. À défaut, il est solidairement tenu de payer, outre une somme égale au montant du chèque, les dommages-intérêts accordés au bénéficiaire pour non-paiement.',
              'Les seules formules autorisées aux interdits bancaires sont les chèques de retrait de fonds et les chèques certifiés.'
            ]
          }
        ]
      },
      {
        heading: 'II. Création, émission, transmission et encaissement du chèque',
        paragraphs: [
          'La vie du chèque suit 3 ou 4 étapes clés : sa création, son émission, sa transmission (facultative) et son encaissement.'
        ],
        subsections: [
          {
            title: '1. Création du chèque : mentions obligatoires et facultatives',
            paragraphs: [
              'Six mentions substantielles confèrent au chèque sa validité (l’absence de l’une d’elles fait que le titre ne vaut pas chèque) : (1) la dénomination « chèque » insérée dans le texte et dans la langue de rédaction ; (2) le mandat pur et simple de payer une somme déterminée ; (3) le nom de celui qui doit payer (le tiré) ; (4) le lieu où le paiement doit s’effectuer ; (5) la date et le lieu de création (point de départ des délais de validité et de présentation) ; (6) la signature de celui qui émet le chèque (le tireur).',
              'Autres mentions portées lors de la création : la mention « à ordre » (le chèque est endossable ; l’absence de cette mention le rend également endossable, tandis que « non à ordre » ou « non endossable » interdit l’endossement) ; le nom du bénéficiaire (personne dénommée ou au porteur) ; le montant en toutes lettres et en chiffres.',
              'Règles de divergence de montants : en cas de différence entre le montant en lettres et en chiffres, le chèque vaut pour le montant écrit en lettres. S’il est écrit plusieurs fois (en lettres ou en chiffres), il vaut en cas de différence pour la moindre somme.'
            ]
          },
          {
            title: '2. Émission et transmission (endossement) du chèque',
            paragraphs: [
              'Émission : le tireur remet matériellement (physiquement) le chèque au bénéficiaire créancier.',
              'Transmission par endossement : le bénéficiaire peut transmettre la propriété du chèque à l’un de ses créanciers pour éteindre sa dette. Conditions cumulatives : (1) chèque stipulé payable à une personne dénommée avec ou sans clause « à ordre » (exclu si « non à ordre » / « non endossable ») ; (2) chèque non barré ; (3) endossement pur, simple et sans condition (ne peut être partiel) ; (4) l’endosseur ne doit pas être le tiré (son endossement ne vaudrait que comme quittance).',
              'Modalités pratiques : mention au dos du chèque ou sur une allonge : « endossé à l’ordre de » + date (attention : antidater est un faux en écriture commerciale) + signature du bénéficiaire (endosseur). L’endossement peut aussi être non nominatif : simple signature de l’endosseur (endossement en blanc).',
              'Effets de l’endossement : il transmet tous les droits du chèque, notamment la propriété de la provision. Sauf clause contraire, l’endosseur est garant du paiement ; il peut apposer une clause « non endossable » ou « de non garantie ». Selon la règle de l’inopposabilité des exceptions, les personnes actionnées ne peuvent opposer au porteur les exceptions issues de leurs rapports personnels avec le tireur ou les porteurs antérieurs (sauf si le porteur a agi sciemment au détriment du débiteur).'
            ]
          },
          {
            title: '3. L’encaissement et les circuits de recouvrement',
            paragraphs: [
              'Le chèque est un instrument de paiement à vue (sans délai). Son émission ne vaut paiement que si le compte du tireur dispose d’une provision préalable, suffisante et disponible. Seul l’encaissement effectif libère le tireur de son obligation.',
              'Trois circuits d’encaissement existent : (1) aux guichets de l’établissement tiré (essentiellement retraits d’espèces par chèque de retrait) ; (2) circuit interne de l’établissement tiré (tireur et bénéficiaire domiciliés dans la même banque : débit du tireur, crédit du bénéficiaire) ; (3) système interbancaire de compensation automatisée — SICA (banques distinctes : échange automatisé et compensation multilatérale des opérations entre participants).'
            ]
          }
        ]
      },
      {
        heading: 'III. Refus de paiement, incidents et obligations de la banque',
        paragraphs: [
          'La banque (tiré) peut légitimement refuser de payer un chèque dans quatre cas : (1) opposition pour motif légalement acceptable (perte, vol, utilisation frauduleuse, redressement judiciaire ou liquidation des biens contre le porteur) ; (2) insuffisance de provision (solde inférieur au montant du chèque) ; (3) défaut de provision (solde nul ou débiteur) ; (4) indisponibilité de la provision suite à une saisie-arrêt ordonnée par la justice.',
          'Toutefois, un chèque impayé constitue un incident de paiement dans deux cas précis : l’insuffisance de provision et le défaut de provision.'
        ],
        subsections: [
          {
            title: '1. Aucun incident dans les 3 mois précédant le refus',
            paragraphs: [
              'La banque doit : (1) délivrer au bénéficiaire une attestation de rejet ; (2) enregistrer l’incident dans ses livres ; (3) déclarer l’incident à la CIP (sous peine de pénalités de 3 000 000 F par incident non déclaré) ; (4) adresser au titulaire (sous peine de dommages-intérêts pouvant atteindre le montant du chèque) une lettre d’avertissement lui interdisant d’émettre des chèques jusqu’à régularisation dans un délai légal de 30 jours, en précisant le motif du rejet et les sanctions encourues.',
              'Si, malgré l’avertissement, le tireur émet un chèque pendant les 30 jours alors qu’il dispose de la provision, la banque doit le payer, déclarer la violation de l’interdiction à la CIP et signifier l’interdiction bancaire au titulaire.'
            ]
          },
          {
            title: '2. Incident dans les 3 mois précédents ou non-régularisation sous 30 jours',
            paragraphs: [
              'La banque « tiré » doit alors : (1) délivrer au bénéficiaire, via son banquier, un certificat de non-paiement ; (2) déclarer l’incident à la CIP le 2e jour ouvrable suivant l’expiration du délai de 30 jours (ou au plus tard le 2e jour ouvrable après enregistrement si la lettre d’avertissement n’a pas été transmise) ; (3) adresser au titulaire une lettre d’injonction valant interdiction bancaire pendant 5 ans, l’obligeant à restituer tous les carnets de chèques (y compris ceux des autres banques — la personne reste toutefois autorisée à émettre en qualité de mandataire sur le compte d’un mandant non interdit) ; (4) adresser aux mandataires une lettre d’information les frappant également d’interdiction sur ce compte.',
              'Sanction du tiré négligent : le tiré doit payer tout chèque émis sur une formule dont il n’a pas obtenu la restitution faute d’avoir accompli ces diligences (à défaut, solidarité + somme égale au montant du chèque + dommages-intérêts).'
            ]
          },
          {
            title: '3. Obligations en cas de régularisation de l’incident par le tireur',
            paragraphs: [
              'Régularisation dans les 30 jours (règlement direct au bénéficiaire avec preuve, ou approvisionnement suffisant et ordre de paiement) : la banque délivre à l’émetteur une attestation de paiement et déclare la régularisation à la CIP.',
              'Régularisation au-delà des 30 jours (mêmes modalités + paiement des pénalités libératoires dues au Trésor public) : la banque exige le reçu de la pénalité libératoire du Trésor Public, délivre une attestation de paiement et déclare la levée de l’interdiction bancaire à la CIP.'
            ]
          },
          {
            title: '4. Sources du Module 7',
            paragraphs: [
              'Principes de technique bancaire (Luc Bernet-Rollande) · Loi bancaire et instructions d’application (www.bceao.net) · Règlement n°15/2002/CM/UEMOA · Droit et pratique bancaire dans l’OHADA (Manuel Roland Tcheumalieu Fansi) · La banque expliquée à tous (Mamadou Sene).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Chèque certifié',
        meaning: 'Chèque sur lequel la banque bloque la provision au profit du bénéficiaire jusqu’à expiration du délai d’un an et huit jours.'
      },
      {
        term: 'Chèque barré',
        meaning: 'Chèque portant deux lignes parallèles au recto, payable uniquement à un banquier, un chef de bureau de chèques postaux ou un client du tiré/banquier pour limiter vol et perte.'
      },
      {
        term: 'Endossement',
        meaning: 'Mécanisme de transmission de la propriété d’un chèque non barré (sauf clause « non à ordre ») par mention et signature au dos ou sur une allonge.'
      },
      {
        term: 'Inopposabilité des exceptions',
        meaning: 'Règle interdisant aux personnes actionnées en vertu du chèque d’opposer au porteur légitime les litiges personnels avec le tireur ou des porteurs antérieurs.'
      },
      {
        term: 'SICA',
        meaning: 'Système Interbancaire de Compensation Automatisée assurant l’échange et la compensation multilatérale des chèques et paiements entre banques distinctes.'
      }
    ],
    example: {
      title: 'Délais OHADA et gestion d’un incident de chèque sans provision',
      context: 'Un commerçant émet à Dakar un chèque de 500 000 FCFA payable à Dakar alors que le solde de son compte est insuffisant (aucun incident dans les 3 mois précédents).',
      data: [
        { label: 'Délai total (sur place)', value: '1 an (validité) + 8 jours (présentation)' },
        { label: 'Pénalité banque si oubli CIP', value: '3 000 000 FCFA par incident non déclaré' },
        { label: 'Délai de régularisation', value: '30 jours (sinon interdiction bancaire de 5 ans)' }
      ],
      conclusion: 'Si le tireur régularise après 30 jours, il devra en plus payer la pénalité libératoire au Trésor public et remettre le reçu à sa banque pour la levée à la CIP.'
    },
    takeaways: [
      'Durée de vie OHADA = 1 an + présentation : 8 j (sur place), 20 j (même pays), 45 j (autre État UEMOA/sous-région), 70 j (hors sous-région).',
      '6 mentions obligatoires (dénomination chèque, mandat pur et simple, tiré, lieu de paiement, date/lieu de création, signature du tireur) ; divergence lettres/chiffres = lettres.',
      'Chèque de banque et chèque certifié garantissent le paiement pendant 1 an et 8 jours ; seuls les chèques de retrait et certifiés sont autorisés aux interdits bancaires.',
      'Endossement : possible si non barré, nominatif sans « non à ordre », pur/simple/total, endosseur ≠ tiré ; antidater = faux en écriture commerciale.',
      '4 motifs de refus légitime (opposition légale, insuffisance, défaut, saisie-arrêt) ; seuls insuffisance et défaut de provision sont des incidents CIP.',
      '1er incident depuis 3 mois : attestation de rejet, déclaration CIP (pénalité 3 000 000 F si omission), lettre d’avertissement + 30 jours pour régulariser.',
      'Non-régularisation sous 30 jours (ou récidive < 3 mois) : certificat de non-paiement, déclaration CIP le 2e j ouvrable, injonction = interdiction 5 ans ; après 30 j, pénalité libératoire Trésor public exigée.'
    ],
    quizQuestions: [
      { id: 'c-banq7-1', subjectId: 'banques', question: 'Quel est le délai de présentation d’un chèque émis et payable dans le même lieu (sur place) dans l’espace OHADA ?', options: ['8 jours (en plus d’1 an de validité)', '20 jours', '45 jours', '70 jours'], correctIndex: 0, explanation: 'Un chèque payable sur place a un délai de présentation de 8 jours (ajouté à 1 an de validité).' },
      { id: 'c-banq7-2', subjectId: 'banques', question: 'Quel est le délai de présentation d’un chèque émis dans un État membre et payable dans un autre État de la même sous-région ?', options: ['8 jours', '20 jours', '45 jours', '70 jours'], correctIndex: 2, explanation: 'Les délais sont de 8 j (sur place), 20 j (même pays, autre lieu), 45 j (autre État de la sous-région) et 70 j (hors sous-région).' },
      { id: 'c-banq7-3', subjectId: 'banques', question: 'Quelles sont les seules formules de chèques autorisées aux interdits bancaires ?', options: ['Chèques barrés et lettres-chèques', 'Chèques de retrait de fonds et chèques certifiés', 'Chèques avalisés uniquement', 'Aucune formule absolument'], correctIndex: 1, explanation: 'La réglementation n’autorise aux interdits bancaires que les chèques de retrait de fonds et les chèques certifiés.' },
      { id: 'c-banq7-4', subjectId: 'banques', question: 'En cas de différence entre le montant écrit en lettres et le montant écrit en chiffres sur un chèque :', options: ['Le chèque est nul', 'Le montant en chiffres prévaut', 'Le montant en lettres prévaut', 'La moyenne est retenue'], correctIndex: 2, explanation: 'En cas de divergence lettres/chiffres, le chèque vaut pour la somme écrite en toutes lettres.' },
      { id: 'c-banq7-5', subjectId: 'banques', question: 'Quelle condition rend un chèque NON transmissible par endossement ?', options: ['Il porte la mention « non à ordre » ou est barré', 'Il porte la date du jour', 'Il est écrit en français', 'Il comporte le nom du tiré'], correctIndex: 0, explanation: 'Un chèque barré ou comportant la mention « non à ordre » / « non endossable » ne peut être transmis par endossement.' },
      { id: 'c-banq7-6', subjectId: 'banques', question: 'Quel circuit sert à compenser les chèques entre deux banques distinctes dans l’UEMOA ?', options: ['Le guichet du tiré', 'Le circuit interne', 'Le SICA (Système Interbancaire de Compensation Automatisée)', 'Le Trésor public'], correctIndex: 2, explanation: 'Le SICA assure l’échange et la compensation multilatérale automatisée entre banques distinctes.' },
      { id: 'c-banq7-7', subjectId: 'banques', question: 'Quelle pénalité encourt une banque qui omet de déclarer un incident de paiement à la CIP ?', options: ['100 000 F', '500 000 F', '3 000 000 F par incident non déclaré', 'Aucune pénalité'], correctIndex: 2, explanation: 'Le défaut de déclaration à la CIP expose la banque à une pénalité de 3 000 000 F par incident non déclaré.' },
      { id: 'c-banq7-8', subjectId: 'banques', question: 'Quel délai de régularisation est accordé après une lettre d’avertissement (1er incident depuis 3 mois) ?', options: ['8 jours', '15 jours', '30 jours', '60 jours'], correctIndex: 2, explanation: 'Le tireur dispose d’un délai légal de 30 jours pour régulariser l’incident avant l’interdiction bancaire de 5 ans.' },
      { id: 'c-banq7-9', subjectId: 'banques', question: 'Quelle est la durée de l’interdiction bancaire prononcée en cas de non-régularisation dans les 30 jours ?', options: ['1 an', '2 ans', '5 ans', '10 ans'], correctIndex: 2, explanation: 'La lettre d’injonction emporte interdiction bancaire d’émettre des chèques pendant 5 ans et obligation de restituer tous les carnets.' },
      { id: 'c-banq7-10', subjectId: 'banques', question: 'Que faut-il fournir en plus pour régulariser un incident APRÈS l’expiration du délai de 30 jours ?', options: ['Un chèque de banque vierge', 'Le reçu de paiement des pénalités libératoires dues au Trésor public', 'Une autorisation du maire', 'Rien de plus'], correctIndex: 1, explanation: 'Au-delà de 30 jours, la banque doit exiger le reçu de la pénalité libératoire payée au Trésor public avant de déclarer la levée à la CIP.' }
    ]
  },

  // =========================================================================
  // MODULE 8 : Fonctionnement des opérations par virement (Pages 9–11)
  // =========================================================================
  {
    id: 'banq-ch8',
    subjectId: 'banques',
    order: 8,
    title: 'Module 8 : Fonctionnement des opérations par virement',
    readTimeMinutes: 12,
    introduction:
      'Cours : BANQUE — Niveau : DUT 1 (Enseignant : Aly-Karmel KEITA, École Supérieure Polytechnique / ELYASOPH). Le virement permet de déplacer des fonds d’un compte à un autre sans manipulation d’espèces. Ce module présente les typologies classiques et récentes (TIP, avis de prélèvement), les enjeux de sécurité des virements en ligne et les deux grands systèmes de paiement de l’UEMOA : SICA et STAR.',
    objectives: [
      'Définir le virement et distinguer ses 6 typologies classiques (interne/externe, domestique/international, ponctuel/permanent)',
      'Différencier le Titre Interbancaire de Paiement (TIP) de l’avis de prélèvement',
      'Expliquer les mesures de sécurité des virements en ligne et le seuil de 50 000 000 FCFA entre SICA UEMOA et STAR UEMOA'
    ],
    sections: [
      {
        heading: 'I. Définition et typologies du virement',
        paragraphs: [
          'Le virement est un mécanisme qui contribue au déplacement de valeurs ou de fonds du patrimoine d’un donneur d’ordre au bénéfice du patrimoine d’un bénéficiaire (le donneur d’ordre peut parfois être lui-même le bénéficiaire). C’est une opération de transfert de valeurs ou de fonds d’un compte bancaire à un autre.'
        ],
        subsections: [
          {
            title: '1. Les typologies classiques du virement',
            paragraphs: [
              '• Virement interne : concerne deux comptes bancaires ouverts dans le même établissement de crédit.',
              '• Virement externe : réalisé entre deux comptes bancaires ouverts dans deux établissements de crédit différents.',
              '• Virement domestique : réalisé au sein d’un même pays ou au sein de l’espace UEMOA.',
              '• Virement international : réalisé entre deux espaces juridiques aux législations bancaires différentes.',
              '• Virement ponctuel : réalisé pour une opération isolée et spontanée.',
              '• Virement permanent : ordonné dans la durée pour des besoins répétitifs (par exemple : paiement des charges locatives ou des factures de téléphonie).'
            ]
          },
          {
            title: '2. Les typologies récentes : TIP et avis de prélèvement',
            paragraphs: [
              'Bien qu’encore peu vulgarisés dans les pays membres de l’UEMOA, deux instruments dérivés complètent le virement classique :',
              '• Le Titre Interbancaire de Paiement (TIP) : document permettant de régler des factures à distance. Le créancier envoie un TIP à son client, qui le remplit, le signe et le renvoie (éventuellement accompagné de son RIB). Le débiteur l’envoie avant l’échéance à sa banque (qui le saisit dans le système interbancaire de télécompensation) ; sans révocation, le compte du donneur d’ordre est débité au profit du bénéficiaire.',
              '• L’avis de prélèvement : mécanisme par lequel le donneur d’ordre s’adresse à deux personnes — à son créancier (formule normalisée lui recommandant de s’adresser à sa banque pour le recouvrement) et à son banquier (formule l’autorisant à débiter son compte au prorata des créances réclamées par le fournisseur).',
              'Différence principale entre TIP et avis de prélèvement : le TIP correspond à une opération précise (un document doit être émis à chaque transaction), tandis que l’avis de prélèvement n’est conféré au créancier fournisseur qu’une seule fois, sauf révocation expresse du donneur d’ordre.'
            ]
          }
        ]
      },
      {
        heading: 'II. Virements en ligne et systèmes de paiement dans l’UEMOA',
        paragraphs: [
          'La digitalisation bancaire transforme l’exécution des virements et impose des mécanismes de sécurité ainsi que des infrastructures de règlement interbancaires adaptées aux montants.'
        ],
        subsections: [
          {
            title: '1. Cas des virements en ligne et cybersécurité',
            paragraphs: [
              'La plupart des banques proposent des plateformes de virement à distance intégrées au Système d’Information Bancaire (SIB) et aux systèmes de paiement. Le client se connecte avec un identifiant et un mot de passe pour ordonner ses virements.',
              'Risque majeur : le vol d’identifiants par ingénierie sociale ou cyberattaques.',
              'Outils de protection recommandés : (1) renforcer la sécurité par une authentification multi-facteurs (ex. : en plus du mot de passe, un code additionnel reçu par SMS à saisir pour valider l’ordre) ; (2) définir des plafonds de validation en back-office ainsi que des mécanismes de confirmation auprès des clients donneurs d’ordre.'
            ]
          },
          {
            title: '2. SICA UEMOA et STAR UEMOA',
            paragraphs: [
              '• Virement par SICA UEMOA : les virements domestiques de montants inférieurs à 50 000 000 FCFA peuvent être exécutés par le Système Interbancaire de Compensation Automatisée.',
              '• Virement par STAR UEMOA : les virements domestiques de montants supérieurs à 50 000 000 FCFA sont traités par STAR UEMOA, système électronique centralisé de règlement en temps réel et en continu, en FCFA, des instructions de paiement. STAR-UEMOA permet de traiter les opérations d’importance systémique.'
            ]
          },
          {
            title: '3. Sources du Module 8',
            paragraphs: [
              'Principes de technique bancaire (Luc Bernet-Rollande) · Loi bancaire et instructions d’application (www.bceao.net) · Règlement n°15/2002/CM/UEMOA · Droit et pratique bancaire dans l’OHADA (Manuel Roland Tcheumalieu Fansi) · La banque expliquée à tous (Mamadou Sene).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Ordre de virement',
        meaning: 'Opération de transfert de valeurs ou de fonds d’un compte bancaire (donneur d’ordre) à un autre (bénéficiaire).'
      },
      {
        term: 'TIP (Titre Interbancaire de Paiement)',
        meaning: 'Document de règlement de facture à distance, émis et signé pour chaque opération précise, saisi en télécompensation.'
      },
      {
        term: 'Avis de prélèvement',
        meaning: 'Autorisation unique (sauf révocation expresse) donnée au créancier et à la banque pour débiter le compte au prorata des factures réclamées.'
      },
      {
        term: 'SICA UEMOA',
        meaning: 'Système Interbancaire de Compensation Automatisée exécutant les virements domestiques inférieurs à 50 000 000 FCFA.'
      },
      {
        term: 'STAR UEMOA',
        meaning: 'Système électronique centralisé de règlement en temps réel et en continu (en FCFA) pour les virements domestiques supérieurs à 50 000 000 FCFA et opérations systémiques.'
      }
    ],
    example: {
      title: 'Choisir le bon canal de virement dans l’UEMOA',
      context: 'Une PME sénégalaise effectue deux virements domestiques dans la zone UEMOA : un règlement fournisseur de 12 000 000 FCFA et un virement trésorerie de 85 000 000 FCFA.',
      data: [
        { label: 'Virement de 12 000 000 FCFA (< 50 M)', value: 'Exécuté via SICA UEMOA (compensation automatisée)' },
        { label: 'Virement de 85 000 000 FCFA (> 50 M)', value: 'Exécuté via STAR UEMOA (temps réel et continu)' },
        { label: 'Validation en ligne', value: 'Authentification multi-facteurs (mot de passe + code SMS) + plafond back-office' }
      ],
      conclusion: 'Le seuil de 50 000 000 FCFA sépare les opérations domestiques de détail (SICA) des opérations d’importance systémique (STAR).'
    },
    takeaways: [
      'Virement = transfert de fonds de compte à compte (le donneur d’ordre peut aussi être le bénéficiaire).',
      '6 typologies classiques : interne/externe, domestique (pays ou UEMOA)/international, ponctuel/permanent (ex. loyer, téléphone).',
      'TIP = émis à chaque opération précise ; avis de prélèvement = autorisation donnée une seule fois sauf révocation expresse.',
      'Virements en ligne : risque de vol d’identifiants (ingénierie sociale, cyberattaques) → authentification multi-facteurs (ex. SMS) et plafonds back-office.',
      'SICA UEMOA : virements domestiques < 50 000 000 FCFA (compensation automatisée).',
      'STAR UEMOA : virements domestiques > 50 000 000 FCFA (règlement électronique centralisé en temps réel et continu, opérations systémiques).'
    ],
    quizQuestions: [
      { id: 'c-banq8-1', subjectId: 'banques', question: 'Un virement effectué entre deux comptes ouverts dans deux banques différentes est qualifié de :', options: ['Virement interne', 'Virement externe', 'Virement permanent', 'Virement ponctuel'], correctIndex: 1, explanation: 'Le virement externe relie deux comptes ouverts dans deux établissements de crédit distincts.' },
      { id: 'c-banq8-2', subjectId: 'banques', question: 'Quel type de virement est utilisé pour régler automatiquement un loyer mensuel ?', options: ['Virement ponctuel', 'Virement permanent', 'TIP unique', 'Virement international'], correctIndex: 1, explanation: 'Le virement permanent est ordonné dans la durée pour des paiements répétitifs (loyers, abonnements).' },
      { id: 'c-banq8-3', subjectId: 'banques', question: 'Un virement entre Dakar et Abidjan est un virement :', options: ['Interne', 'Domestique (espace UEMOA)', 'Exclusivement international hors zone', 'Par chèque'], correctIndex: 1, explanation: 'Un virement domestique couvre les transferts dans un même pays ou à l’intérieur de l’espace UEMOA.' },
      { id: 'c-banq8-4', subjectId: 'banques', question: 'Quelle est la principale différence entre le TIP et l’avis de prélèvement ?', options: ['Le TIP correspond à une opération précise (émis à chaque fois), tandis que l’avis de prélèvement est donné une seule fois sauf révocation', 'Le TIP ne nécessite aucune signature', 'L’avis de prélèvement n’utilise pas de banque', 'Aucune différence'], correctIndex: 0, explanation: 'Le TIP est renouvelé à chaque facture, alors que l’avis de prélèvement reste valable jusqu’à révocation expresse.' },
      { id: 'c-banq8-5', subjectId: 'banques', question: 'Quel système traite les virements domestiques inférieurs à 50 000 000 FCFA dans l’UEMOA ?', options: ['STAR UEMOA', 'SICA UEMOA', 'SWIFT uniquement', 'BRVM'], correctIndex: 1, explanation: 'Les virements domestiques inférieurs à 50 000 000 FCFA passent par SICA UEMOA.' },
      { id: 'c-banq8-6', subjectId: 'banques', question: 'Quel système assure le règlement en temps réel et en continu des virements supérieurs à 50 000 000 FCFA ?', options: ['SICA UEMOA', 'STAR UEMOA', 'CIP', 'BOAD'], correctIndex: 1, explanation: 'STAR UEMOA est le système électronique centralisé de règlement en temps réel et continu pour les opérations systémiques (> 50 M FCFA).' },
      { id: 'c-banq8-7', subjectId: 'banques', question: 'Quelle mesure protège efficacement une plateforme de virement en ligne contre le vol d’identifiants ?', options: ['Supprimer les mots de passe', 'Authentification multi-facteurs (ex. code SMS) et plafonds back-office', 'Communiquer son code par téléphone', 'Désactiver la confirmation client'], correctIndex: 1, explanation: 'L’authentification multi-facteurs (ex. code SMS) et les plafonds de validation limitent les fraudes en ligne.' },
      { id: 'c-banq8-8', subjectId: 'banques', question: 'Le donneur d’ordre d’un virement peut-il être lui-même le bénéficiaire ?', options: ['Oui, parfois (ex. transfert entre deux de ses comptes)', 'Non, jamais', 'Seulement pour les mineurs', 'Seulement au-dessus de 100 millions'], correctIndex: 0, explanation: 'Le cours précise expressément que le donneur d’ordre peut parfois être lui-même le bénéficiaire.' },
      { id: 'c-banq8-9', subjectId: 'banques', question: 'À qui le donneur d’ordre remet-il un document dans le cadre d’un avis de prélèvement ?', options: ['Uniquement au Trésor public', 'À son créancier ET à son banquier dépositaire', 'À la BCEAO', 'Uniquement au notaire'], correctIndex: 1, explanation: 'Il adresse une formule au créancier (autorisant le recouvrement) et une formule à sa banque (autorisant le débit).' },
      { id: 'c-banq8-10', subjectId: 'banques', question: 'À quoi servent principalement les opérations traitées via STAR UEMOA ?', options: ['Aux micro-paiements de moins de 1 000 F', 'Aux opérations d’importance systémique en FCFA', 'Aux retraits d’espèces aux GAB', 'Aux découverts sur livret d’épargne'], correctIndex: 1, explanation: 'STAR-UEMOA traite en temps réel et continu les instructions d’importance systémique (> 50 000 000 FCFA).' }
    ]
  },

  // =========================================================================
  // MODULE 9 : Fonctionnement des opérations par carte (Page 12)
  // =========================================================================
  {
    id: 'banq-ch9',
    subjectId: 'banques',
    order: 9,
    title: 'Module 9 : Fonctionnement des opérations par carte',
    readTimeMinutes: 8,
    introduction:
      'Cours : BANQUE — Niveau : DUT 1 (Enseignant : Aly-Karmel KEITA, École Supérieure Polytechnique / ELYASOPH). Ce module présente la carte bancaire comme instrument de retrait et de paiement, puis distingue clairement ses trois grandes catégories : carte de débit/retrait, carte de paiement (débit immédiat ou différé) et carte de crédit.',
    objectives: [
      'Définir la carte bancaire et ses caractéristiques techniques (puce électronique, piste magnétique, réseau monétique)',
      'Distinguer les fonctions de la carte de retrait, de la carte de paiement et de la carte de crédit',
      'Différencier débit immédiat et débit différé ainsi que les comptes auxquels chaque carte peut être rattachée'
    ],
    sections: [
      {
        heading: 'I. Définition de la carte bancaire',
        paragraphs: [
          'La carte bancaire est un instrument comportant le plus souvent une puce électronique et une piste magnétique. Elle est remise par un établissement de crédit (organisme émetteur adhérent à un réseau de cartes bancaires) à un client, titulaire d’un compte (porteur) ou non.',
          'Elle permet au porteur de retirer des espèces ou de transférer des fonds au profit d’un fournisseur de biens ou de services.'
        ]
      },
      {
        heading: 'II. Typologies des cartes bancaires',
        paragraphs: [
          'On distingue trois grandes catégories de cartes selon les usages et le lien avec un compte ou un crédit.'
        ],
        subsections: [
          {
            title: '1. La carte bancaire de débit / de retrait',
            paragraphs: [
              'Elle permet exclusivement à son titulaire de retirer des espèces monétaires aux GAB (Guichets Automatiques de Banque) du réseau monétique dont sa banque est membre. Elle permet aussi de consulter son compte, de vérifier le solde disponible et d’éditer un mini-relevé.',
              'Comptes éligibles : peut être délivrée à l’ouverture des comptes bancaires d’épargne et des comptes courants.'
            ]
          },
          {
            title: '2. La carte de paiement',
            paragraphs: [
              'Elle permet au porteur d’effectuer des achats auprès des commerçants ou fournisseurs agréés par un établissement de crédit membre du groupement inter-monétique dont sa banque est membre.',
              'Deux modalités de débit après achat : (1) débit immédiat ; (2) débit différé (le débit du compte est reporté à une date convenue, généralement en fin de mois).',
              'Comptes éligibles : peut être délivrée à l’ouverture des comptes bancaires courants.'
            ]
          },
          {
            title: '3. La carte de crédit',
            paragraphs: [
              'Elle permet de retirer de l’argent et d’effectuer des paiements, mais sa particularité majeure est de pouvoir être adossée à un crédit renouvelable (découvert). Le client est libre d’utiliser ce crédit renouvelable ou non.'
            ]
          },
          {
            title: '4. Sources du Module 9',
            paragraphs: [
              'Principes de technique bancaire (Luc Bernet-Rollande) · Loi bancaire et instructions d’application (www.bceao.net) · Règlement n°15/2002/CM/UEMOA · Droit et pratique bancaire dans l’OHADA (Manuel Roland Tcheumalieu Fansi) · La banque expliquée à tous (Mamadou Sene).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Carte de débit / retrait',
        meaning: 'Carte permettant uniquement le retrait d’espèces aux GAB, la consultation de solde et l’édition de mini-relevé (comptes d’épargne et courants).'
      },
      {
        term: 'Carte de paiement',
        meaning: 'Carte permettant de régler des achats chez les commerçants agréés du groupement inter-monétique, à débit immédiat ou différé (comptes courants).'
      },
      {
        term: 'Débit différé',
        meaning: 'Modalité de paiement par carte où les achats effectués sont débités du compte à une date convenue, généralement en fin de mois.'
      },
      {
        term: 'Carte de crédit',
        meaning: 'Carte permettant retraits et paiements, adossée à un crédit renouvelable (découvert) que le porteur choisit d’utiliser ou non.'
      }
    ],
    example: {
      title: 'Quel type de carte pour quel profil client ?',
      context: 'Trois clients d’une banque à Dakar souhaitent une carte adaptée à leur compte et à leurs besoins.',
      data: [
        { label: 'Étudiant (compte d’épargne)', value: 'Carte de retrait : GAB, solde, mini-relevé' },
        { label: 'Salarié (compte courant)', value: 'Carte de paiement : achats commerçants (débit immédiat ou fin de mois)' },
        { label: 'Cadre / entrepreneur', value: 'Carte de crédit : retraits + paiements + crédit renouvelable optionnel' }
      ],
      conclusion: 'Seule la carte de retrait est délivrable sur un compte d’épargne ; la carte de paiement est rattachée aux comptes courants.'
    },
    takeaways: [
      'Carte bancaire : puce électronique + piste magnétique, émise par un établissement adhérent à un réseau monétique.',
      'Carte de retrait : exclusivement GAB (espèces, consultation, solde, mini-relevé) ; comptes d’épargne et courants.',
      'Carte de paiement : achats chez les commerçants agréés, à débit immédiat ou différé (fin de mois) ; comptes courants.',
      'Carte de crédit : retraits et paiements + adossable à un crédit renouvelable (découvert) utilisable au choix du client.'
    ],
    quizQuestions: [
      { id: 'c-banq9-1', subjectId: 'banques', question: 'Quels éléments techniques comporte le plus souvent une carte bancaire ?', options: ['Un timbre fiscal et une signature au dos seulement', 'Une puce électronique et une piste magnétique', 'Un chéquier détachable', 'Un QR code papier'], correctIndex: 1, explanation: 'Le cours définit la carte bancaire comme comportant le plus souvent une puce électronique et une piste magnétique.' },
      { id: 'c-banq9-2', subjectId: 'banques', question: 'Quelle carte peut être délivrée sur un compte d’épargne ?', options: ['La carte de débit/retrait', 'La carte de paiement à débit différé', 'La carte de crédit renouvelable', 'Aucune carte jamais'], correctIndex: 0, explanation: 'Les cartes de retrait peuvent être délivrées à l’ouverture des comptes d’épargne et des comptes courants.' },
      { id: 'c-banq9-3', subjectId: 'banques', question: 'Que signifie « débit différé » sur une carte de paiement ?', options: ['La transaction est annulée', 'Le compte est débité à une date convenue, généralement en fin de mois', 'La banque paie définitivement à la place du client', 'Le paiement se fait en espèces'], correctIndex: 1, explanation: 'Avec le débit différé, le compte est débité globalement à une date fixée (en général fin de mois).' },
      { id: 'c-banq9-4', subjectId: 'banques', question: 'Quelle est la particularité distinctive de la carte de crédit ?', options: ['Elle interdit les achats en magasin', 'Elle peut être adossée à un crédit renouvelable (découvert)', 'Elle ne fonctionne qu’en agence', 'Elle est réservée aux mineurs'], correctIndex: 1, explanation: 'La carte de crédit permet retraits et paiements et peut surtout être adossée à un crédit renouvelable utilisable ou non.' },
      { id: 'c-banq9-5', subjectId: 'banques', question: 'Sur quel type de compte la carte de paiement est-elle délivrée ?', options: ['Uniquement sur un compte à terme (DAT)', 'Sur les comptes bancaires courants', 'Uniquement sur un PEL', 'Sur un compte de titres'], correctIndex: 1, explanation: 'La carte de paiement est délivrée à l’ouverture des comptes bancaires courants.' },
      { id: 'c-banq9-6', subjectId: 'banques', question: 'Outre le retrait d’espèces aux GAB, que permet la carte de retrait ?', options: ['Obtenir un crédit immobilier', 'Consulter le compte, vérifier le solde et éditer un mini-relevé', 'Certifier un chèque', 'Endosser une lettre de change'], correctIndex: 1, explanation: 'Elle permet de consulter son compte, vérifier le solde disponible et éditer un mini-relevé.' },
      { id: 'c-banq9-7', subjectId: 'banques', question: 'Le porteur d’une carte bancaire doit-il obligatoirement être le titulaire du compte ?', options: ['Oui, toujours sans exception', 'Non (client titulaire d’un compte ou non)', 'Seulement pour les comptes joints', 'Uniquement si c’est une entreprise'], correctIndex: 1, explanation: 'Le cours précise que la carte est remise à un client titulaire d’un compte (porteur) ou non.' },
      { id: 'c-banq9-8', subjectId: 'banques', question: 'Une carte de paiement fonctionne auprès des commerçants :', options: ['De n’importe quel pays sans réseau', 'Agréés par un établissement membre du groupement inter-monétique', 'Uniquement dans la rue de l’agence', 'Uniquement le week-end'], correctIndex: 1, explanation: 'Les paiements s’effectuent chez les commerçants/fournisseurs agréés du groupement inter-monétique.' },
      { id: 'c-banq9-9', subjectId: 'banques', question: 'Le client titulaire d’une carte de crédit est-il obligé d’utiliser le crédit renouvelable ?', options: ['Oui, chaque mois', 'Non, il peut décider de l’utiliser ou non', 'Oui, dès la 1re semaine', 'Seulement pour les retraits GAB'], correctIndex: 1, explanation: 'Le client peut décider librement d’utiliser son crédit renouvelable ou pas.' },
      { id: 'c-banq9-10', subjectId: 'banques', question: 'Quels deux modes de débit existent pour une carte de paiement ?', options: ['Débit instantané et débit annuel', 'Débit immédiat et débit différé', 'Débit partiel et débit nul', 'Débit oral et débit écrit'], correctIndex: 1, explanation: 'Après un achat par carte de paiement, le débit peut être immédiat ou différé (en fin de mois).' }
    ]
  },

  // =========================================================================
  // MODULE 10 : Fonctionnement des opérations par effets de commerce (Pages 13–17)
  // =========================================================================
  {
    id: 'banq-ch10',
    subjectId: 'banques',
    order: 10,
    title: 'Module 10 : Fonctionnement des opérations par effets de commerce',
    readTimeMinutes: 20,
    introduction:
      'Cours : BANQUE — Niveau : DUT 1 (Enseignant : Aly-Karmel KEITA, École Supérieure Polytechnique / ELYASOPH). Un effet de commerce est un titre de créance permettant au débiteur de disposer des marchandises et d’en différer le paiement à une échéance convenue. Ce module couvre intégralement la lettre de change (traite), le billet à ordre, leurs conditions de validité, le protêt, l’aval et les trois modes d’endossement.',
    objectives: [
      'Maîtriser les conditions de fond, de forme, les modalités de paiement, l’aval et le protêt de la lettre de change (traite)',
      'Comparer le billet à ordre avec la lettre de change (parties, absence d’acceptation, mentions obligatoires)',
      'Expliquer la solidarité cambiaire et distinguer les 3 modes d’endossement (procuration, translatif, pignoratif)'
    ],
    sections: [
      {
        heading: 'I. La lettre de change (ou traite)',
        paragraphs: [
          'La lettre de change est un écrit par lequel une personne (le tireur) donne à un débiteur (le tiré) l’ordre de payer à l’échéance fixée une certaine somme à une troisième personne (bénéficiaire ou porteur). Le plus souvent, le tireur et le bénéficiaire sont la même personne.'
        ],
        subsections: [
          {
            title: '1. Conditions de fond (3 conditions impératives)',
            paragraphs: [
              '• Capacité commerciale du tireur et du tiré : la lettre de change est un acte de commerce par la forme. Les personnes physiques doivent être capables d’exercer le commerce (sont exclus : mineur non émancipé et majeurs incapables). Les personnes morales doivent être constituées et immatriculées au RCCM. L’absence de capacité entraîne la nullité de la lettre de change.',
              '• Provision de la lettre de change : il doit exister une créance du tireur sur le tiré, certaine, liquide et exigible.',
              '• Acceptation du débiteur tiré (sous peine de nullité) : le tiré reconnaît la créance et s’engage cambiairement à payer à l’échéance. Elle est matérialisée par la signature au recto précédée de « bon pour acceptation ». Le bénéficiaire doit s’assurer du mandat du signataire, bien que le porteur ne soit pas tenu de vérifier les pouvoirs.'
            ]
          },
          {
            title: '2. Conditions de forme (6 mentions obligatoires sous peine de nullité)',
            paragraphs: [
              'Pour être valide et offrir ses garanties, la traite doit obligatoirement comporter : (1) la dénomination « lettre de change » ; (2) le mandat pur et simple de payer une somme déterminée ; (3) le nom du tiré et du porteur (sans confusion ni erreur sur leur identité) ; (4) l’indication de l’échéance et du lieu de paiement ; (5) l’indication de la date et du lieu d’émission ; (6) la signature du tireur par tous moyens.'
            ]
          },
          {
            title: '3. Modalités de paiement, aval et interdiction du délai de grâce',
            paragraphs: [
              'Trois modalités d’échéance : (1) payable à vue (dès présentation au tiré ou à son banquier) ; (2) payable à un certain délai de vue (le décompte démarre à la présentation / acceptation) ; (3) payable à une certaine date (date fixe connue d’avance, ex. le 5 juin ; paiement généralement effectué dans les 2 jours ouvrables suivant l’échéance).',
              'Garantie par un avaliste (aval) : garantie personnelle cambiaire donnée par un tiers (donneur d’aval / avaliste / avaliseur) pour tout ou partie du montant. Il s’engage solidairement envers le porteur par signature au verso accompagnée de son identité et de la mention « bon pour aval ».',
              'Délai de grâce et protêt : l’octroi d’un délai de grâce au débiteur tiré est en principe interdit. Sauf clause « sans frais » ou « sans protêt », le porteur doit obligatoirement faire constater le défaut de paiement par un protêt (acte d’huissier en la forme authentique), sous peine de perdre ses recours cambiaires. Le protêt permet au porteur d’exercer un recours solidaire contre tous les signataires antérieurs.'
            ]
          }
        ]
      },
      {
        heading: 'II. Le billet à ordre',
        paragraphs: [
          'Le billet à ordre est un écrit par lequel une personne (le souscripteur, client débiteur) s’engage envers une autre (le bénéficiaire, fournisseur créancier) à lui payer une somme déterminée (facture de marchandises à crédit) à une échéance stipulée.'
        ],
        subsections: [
          {
            title: '1. Conditions de fond',
            paragraphs: [
              'Comme pour la lettre de change, le souscripteur doit disposer de la capacité commerciale. En revanche, la condition d’acceptation n’est pas exigée ici : le billet à ordre émane directement du débiteur qui reconnaît sa dette et s’engage à la payer à l’échéance.'
            ]
          },
          {
            title: '2. Conditions de forme (7 mentions obligatoires)',
            paragraphs: [
              'L’écrit doit contenir : (1) la clause à ordre ou la dénomination « billet à ordre » insérée dans le texte et dans la langue de rédaction ; (2) la promesse pure et simple de payer une somme déterminée ; (3) l’indication de l’échéance ; (4) l’indication du lieu où le paiement doit s’effectuer ; (5) le nom de celui auquel ou à l’ordre duquel le paiement doit être fait ; (6) l’indication de la date et du lieu de souscription ; (7) la signature du souscripteur.',
              'Sanction : si l’une des mentions obligatoires fait défaut, le titre ne vaut pas billet à ordre mais simple reconnaissance de dette.'
            ]
          },
          {
            title: '3. Mode de paiement',
            paragraphs: [
              'Le billet à ordre est payable au lieu indiqué sur l’effet, qui est généralement l’établissement de crédit teneur du compte bancaire du débiteur souscripteur.'
            ]
          }
        ]
      },
      {
        heading: 'III. Circulation des effets de commerce et recours du porteur',
        paragraphs: [
          'Les effets de commerce circulent par endossement : l’endosseur appose sa signature au dos du titre précédée de la mention « payer à l’ordre de » pour transmettre le montant à l’endossataire. À l’échéance, le porteur présente l’effet à l’encaissement auprès de la banque du débiteur initial.'
        ],
        subsections: [
          {
            title: '1. Voies de recours en cas d’impayé (solidarité cambiaire)',
            paragraphs: [
              'Le dernier porteur bénéficie de la solidarité cambiaire : toutes les personnes ayant apposé leur signature sur l’effet s’obligent abstraitement et solidairement envers lui jusqu’à paiement intégral. En cas de non-paiement à l’échéance, il peut agir collectivement ou individuellement, sans ordre prédéfini, contre les endosseurs antérieurs et les donneurs d’aval.'
            ]
          },
          {
            title: '2. Les trois modes d’endossement',
            paragraphs: [
              '• Endossement de procuration : mandat d’encaissement confié à l’endossataire (simple mandataire). Les fonds encaissés reviennent au patrimoine de l’endosseur. Exemple : le bénéficiaire d’un billet à ordre l’endosse à son banquier pour encaissement ; le montant est crédité sur son compte.',
              '• Endossement translatif : transfère la propriété du montant du patrimoine de l’endosseur vers celui de l’endossataire. Exemple : pour couvrir un découvert bancaire, un client endosse une lettre de change dont il est bénéficiaire au profit de son banquier.',
              '• Endossement à titre pignoratif : remise en gage de l’effet. Si l’endosseur paie sa dette à l’échéance, l’effet lui est restitué ; sinon, le créancier endossataire retient l’effet et réalise son gage en le présentant au paiement pour être payé par préférence au prorata de sa créance.'
            ]
          },
          {
            title: '3. Sources du Module 10',
            paragraphs: [
              'Principes de technique bancaire (Luc Bernet-Rollande) · Loi bancaire et instructions d’application (www.bceao.net) · Règlement n°15/2002/CM/UEMOA · Droit et pratique bancaire dans l’OHADA (Manuel Roland Tcheumalieu Fansi) · La banque expliquée à tous (Mamadou Sene).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Lettre de change (traite)',
        meaning: 'Écrit par lequel un tireur donne ordre à un tiré de payer à échéance une somme déterminée au bénéficiaire/porteur (acte de commerce par la forme).'
      },
      {
        term: 'Billet à ordre',
        meaning: 'Écrit par lequel un souscripteur (débiteur) s’engage à payer une somme déterminée à un bénéficiaire (créancier) à une échéance stipulée (sans acceptation préalable).'
      },
      {
        term: 'Aval',
        meaning: 'Garantie personnelle cambiaire donnée par un tiers (avaliste) par signature + « bon pour aval », engageant sa solidarité au paiement de l’effet.'
      },
      {
        term: 'Protêt',
        meaning: 'Acte authentique d’huissier constatant officiellement le défaut de paiement à l’échéance ; indispensable (sauf clause sans frais) pour conserver les recours cambiaires.'
      },
      {
        term: 'Solidarité cambiaire',
        meaning: 'Principe rendant tous les signataires d’un effet solidairement tenus envers le dernier porteur, qui peut agir contre eux sans ordre prédéfini.'
      }
    ],
    example: {
      title: 'Comparer les trois modes d’endossement d’une traite de 2 000 000 FCFA',
      context: 'Un grossiste sénégalais détient une lettre de change de 2 000 000 FCFA tirée sur un client et décide de l’endosser à sa banque selon son besoin.',
      data: [
        { label: 'Endossement de procuration', value: 'La banque encaisse pour le compte du grossiste et crédite son compte' },
        { label: 'Endossement translatif', value: 'La propriété passe à la banque (ex. pour régler un découvert)' },
        { label: 'Endossement pignoratif', value: 'La traite est remise en gage d’un crédit ; restituée si la dette est remboursée' }
      ],
      conclusion: 'Le choix du mode d’endossement détermine qui devient propriétaire de la créance et comment l’effet garantit ou éteint une dette.'
    },
    takeaways: [
      'Effet de commerce = titre de créance permettant de différer un paiement à échéance (lettre de change et billet à ordre).',
      'Lettre de change (traite) : 3 parties (tireur, tiré, bénéficiaire) ; 3 conditions de fond (capacité commerciale, provision certaine/liquide/exigible, acceptation « bon pour acceptation ») ; 6 mentions de forme obligatoires.',
      'Paiement de la traite : à vue, à délai de vue ou à date fixe (généralement sous 2 j ouvrables) ; délai de grâce interdit ; protêt d’huissier obligatoire (sauf clause sans frais).',
      'Aval : garantie personnelle solidaire (« bon pour aval » + signature au verso + identité).',
      'Billet à ordre : émane du souscripteur (pas d’acceptation requise) ; 7 mentions obligatoires sinon simple reconnaissance de dette.',
      'Solidarité cambiaire : recours collectif ou individuel sans ordre prédéfini contre endosseurs antérieurs et avalistes.',
      '3 modes d’endossement : procuration (mandat d’encaissement), translatif (transfert de propriété), pignoratif (remise en gage).'
    ],
    quizQuestions: [
      { id: 'c-banq10-1', subjectId: 'banques', question: 'Comment appelle-t-on le débiteur qui reçoit l’ordre de payer une lettre de change ?', options: ['Le tireur', 'Le tiré', 'Le souscripteur', 'L’avaliste'], correctIndex: 1, explanation: 'Dans la lettre de change, le tireur donne l’ordre au tiré (le débiteur) de payer le bénéficiaire/porteur.' },
      { id: 'c-banq10-2', subjectId: 'banques', question: 'Quelle mention est apposée au recto de la lettre de change par le tiré qui s’engage à payer ?', options: ['« Bon pour pouvoir »', '« Bon pour acceptation »', '« Bon pour aval »', '« Non à ordre »'], correctIndex: 1, explanation: 'L’acceptation du tiré se matérialise par sa signature au recto précédée de « bon pour acceptation ».' },
      { id: 'c-banq10-3', subjectId: 'banques', question: 'Quels caractères doit réunir la créance constituant la provision d’une lettre de change ?', options: ['Conditionnelle et verbale', 'Certaine, liquide et exigible', 'Future et incertaine', 'Gratuitement offerte'], correctIndex: 1, explanation: 'Pour être valable, la créance du tireur sur le tiré (provision) doit être certaine, liquide et exigible.' },
      { id: 'c-banq10-4', subjectId: 'banques', question: 'Quel acte authentique d’huissier constate le défaut de paiement d’une traite (sauf clause sans frais) ?', options: ['Le RIB', 'Le protêt', 'L’avis de prélèvement', 'La lettre d’avertissement'], correctIndex: 1, explanation: 'Le protêt est l’acte d’huissier authentique permettant de conserver les recours cambiaires en cas d’impayé.' },
      { id: 'c-banq10-5', subjectId: 'banques', question: 'Un délai de grâce peut-il en principe être accordé au débiteur tiré d’une lettre de change ?', options: ['Oui, toujours 3 mois', 'Non, il est en principe interdit', 'Oui, par décision orale du banquier', 'Oui, 1 an automatiquement'], correctIndex: 1, explanation: 'Le cours rappelle que l’octroi d’un délai de grâce au débiteur tiré est en principe interdit.' },
      { id: 'c-banq10-6', subjectId: 'banques', question: 'Quelle condition exigée pour la lettre de change NE l’est PAS pour le billet à ordre ?', options: ['La capacité commerciale', 'La signature', 'L’acceptation par le débiteur', 'L’échéance'], correctIndex: 2, explanation: 'Le billet à ordre émane du débiteur (souscripteur) lui-même : il n’a donc pas besoin d’acceptation.' },
      { id: 'c-banq10-7', subjectId: 'banques', question: 'Que vaut un billet à ordre auquel il manque une mention obligatoire ?', options: ['Un chèque certifié', 'Une simple reconnaissance de dette', 'Un acte nul sans aucune valeur', 'Un virement permanent'], correctIndex: 1, explanation: 'Faute d’une mention obligatoire, le titre ne vaut pas billet à ordre mais simple reconnaissance de dette.' },
      { id: 'c-banq10-8', subjectId: 'banques', question: 'Quel mode d’endossement confie simplement un mandat d’encaissement à son banquier ?', options: ['Endossement translatif', 'Endossement de procuration', 'Endossement pignoratif', 'Aval'], correctIndex: 1, explanation: 'L’endossement de procuration confie un simple mandat d’encaissement ; les fonds reviennent au patrimoine de l’endosseur.' },
      { id: 'c-banq10-9', subjectId: 'banques', question: 'Quel mode d’endossement correspond à une remise en gage de l’effet de commerce ?', options: ['Endossement de procuration', 'Endossement translatif', 'Endossement à titre pignoratif', 'Endossement en blanc'], correctIndex: 2, explanation: 'L’endossement pignoratif constitue une garantie (gage) : l’effet est restitué si la dette est payée, sinon réalisé par préférence.' },
      { id: 'c-banq10-10', subjectId: 'banques', question: 'En cas d’impayé, comment s’exerce le recours du dernier porteur grâce à la solidarité cambiaire ?', options: ['Uniquement contre le 1er endosseur', 'Collectivement ou individuellement, sans ordre prédéfini, contre les signataires antérieurs et avalistes', 'Uniquement contre l’État', 'Il n’existe aucun recours'], correctIndex: 1, explanation: 'La solidarité cambiaire permet au dernier porteur de poursuivre collectivement ou individuellement les endosseurs antérieurs et donneurs d’aval.' }
    ]
  },

  // =========================================================================
  // MODULE 11 : Fonctionnement des opérations par crédit aux particuliers (Pages 2–3)
  // =========================================================================
  {
    id: 'banq-ch11',
    subjectId: 'banques',
    order: 11,
    title: 'Module 11 : Fonctionnement des opérations par crédit aux particuliers',
    readTimeMinutes: 12,
    introduction:
      'Cours : BANQUE — Niveau : DUT 1 (Enseignant : Aly-Karmel KEITA, École Supérieure Polytechnique / ELYASOPH). Un client particulier peut solliciter sa banque pour faire face à des difficultés passagères de trésorerie, des dépenses exceptionnelles, des dépenses d’équipement ou des investissements immobiliers. Un crédit est un acte par lequel l’établissement de crédit met à la disposition de son client des fonds qui devront faire l’objet d’un remboursement et d’un paiement d’intérêt.',
    objectives: [
      'Distinguer les 5 grandes catégories de crédits aux particuliers (consommation, facilité de caisse, découvert, LOA, immobilier)',
      'Expliquer les 3 étapes de la LOA, l’intérêt de l’apport personnel et la différence entre période de différé et période de franchise',
      'Identifier les 6 documents à fournir par un particulier pour l’analyse d’une demande de financement'
    ],
    sections: [
      {
        heading: 'I. Les catégories de crédits aux particuliers',
        paragraphs: [
          'Pour répondre aux différents besoins du client particulier, l’établissement de crédit propose cinq grandes formes de financement.'
        ],
        subsections: [
          {
            title: '1. Les crédits à la consommation',
            paragraphs: [
              'Le crédit à la consommation permet au particulier de financer des besoins de trésorerie ou l’achat de biens de consommation à usage domestique tels que les appareils ménagers, le mobilier, les véhicules, etc. Ils peuvent aussi servir à financer certains aménagements immobiliers.'
            ]
          },
          {
            title: '2. La facilité de caisse',
            paragraphs: [
              'La facilité de caisse a pour objet de faire face à des difficultés de trésorerie de courte durée. Le bénéficiaire prévoyant une entrée de fonds dans les prochains jours, la banque accepte sur cette base d’honorer des ordres de paiement initiés par son client malgré l’absence ou l’insuffisance de provision. Le compte peut ainsi rester débiteur pendant quelques jours (par exemple 15 jours).'
            ]
          },
          {
            title: '3. Le découvert',
            paragraphs: [
              'Le découvert est une autorisation, durant une période plus longue que celle de la facilité de caisse, de rendre le compte courant débiteur dans la limite d’un montant défini. Il est accordé pour faire face à des besoins structurels de trésorerie nés du décalage d’échéance entre les dates d’entrées de fonds attendues et les dates des dépenses à honorer.'
            ]
          },
          {
            title: '4. La location avec option d’achat (LOA)',
            paragraphs: [
              'La LOA est offerte surtout par les établissements financiers de crédit-bail, mais certaines banques la proposent également. Elle se déroule en trois étapes :',
              '• Étape 1 : le client choisit son équipement auprès d’un fournisseur.',
              '• Étape 2 : l’établissement de crédit achète le bien choisi par le client et le lui loue pendant un certain temps.',
              '• Étape 3 : le locataire peut se porter acquéreur du bien loué en fin de contrat à un prix convenu à l’avance. Ce prix d’acquisition est relativement faible, généralement de l’ordre de 5 % à 10 % de la valeur d’origine, et est souvent égal au montant du dépôt de garantie qui constitue en fait une forme d’apport personnel du client.'
            ]
          },
          {
            title: '5. Le crédit immobilier',
            paragraphs: [
              'Le crédit immobilier est un prêt finançant une acquisition immobilière ou des travaux de construction. Le montant accordé peut aller jusqu’à 100 % de l’investissement, mais les établissements exigent la plupart du temps un apport personnel.',
              'Pourquoi exiger un apport personnel ? Il permet d’une part de s’assurer de la capacité financière du client et surtout de diminuer le risque de la banque : en cas de réalisation de la garantie, le bien immobilier financé doit avoir une valeur supérieure au montant d’exposition de l’établissement.',
              'Aménagements possibles — période de différé vs période de franchise : durant la période de différé, les échéances ne comprennent que les intérêts sans remboursement du capital. Durant la période de franchise, aucun remboursement ni des intérêts ni du capital n’est opéré.'
            ]
          }
        ]
      },
      {
        heading: 'II. Documents fournis pour l’analyse des demandes de financement',
        paragraphs: [
          'Pour l’instruction des demandes de financement des particuliers, les clients doivent fournir les éléments suivants :',
          '• Les bulletins de salaire ;',
          '• Le contrat de travail ;',
          '• Le CV (afin de mieux connaître le client et son parcours) ;',
          '• Une attestation de travail ;',
          '• Les relevés bancaires ;',
          '• La facture pro-forma des équipements.'
        ],
        subsections: [
          {
            title: 'Sources du Module 11',
            paragraphs: [
              'Principes de technique bancaire (Luc Bernet-Rollande) · Loi bancaire et instructions d’application (www.bceao.net) · Règlement n°15/2002/CM/UEMOA · Droit et pratique bancaire dans l’OHADA (Manuel Roland Tcheumalieu Fansi) · La banque expliquée à tous (Mamadou Sene).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Crédit',
        meaning: 'Acte par lequel un établissement de crédit met à la disposition de son client des fonds devant être remboursés avec paiement d’intérêts.'
      },
      {
        term: 'Facilité de caisse',
        meaning: 'Autorisation de compte débiteur de courte durée (ex. 15 jours) pour combler un décalage passager dans l’attente d’une entrée de fonds imminente.'
      },
      {
        term: 'Location avec option d’achat (LOA)',
        meaning: 'Financement en 3 étapes (choix, achat/location par la banque, rachat optionnel en fin de contrat à prix convenu de 5 % à 10 % de la valeur d’origine).'
      },
      {
        term: 'Période de différé',
        meaning: 'Période durant laquelle les échéances d’un crédit immobilier ne comprennent que le paiement des intérêts, sans remboursement du capital.'
      },
      {
        term: 'Période de franchise',
        meaning: 'Période durant laquelle aucun remboursement n’est effectué, ni des intérêts ni du capital.'
      }
    ],
    example: {
      title: 'Financement d’un véhicule par LOA vs acquisition immobilière',
      context: 'Un salarié sénégalais étudie une LOA pour un véhicule de 10 000 000 FCFA et un crédit immobilier avec différé.',
      data: [
        { label: 'Prix d’achat en fin de LOA (5 % à 10 %)', value: '500 000 à 1 000 000 FCFA (souvent égal au dépôt de garantie)' },
        { label: 'Crédit immobilier : différé', value: 'Paiement des intérêts seuls (capital reporté)' },
        { label: 'Crédit immobilier : franchise', value: 'Aucun paiement (ni intérêts, ni capital)' }
      ],
      conclusion: 'L’apport personnel rassure la banque sur la capacité financière du client et réduit son risque en cas de réalisation de la garantie immobilière.'
    },
    takeaways: [
      'Crédit = mise à disposition de fonds contre remboursement + paiement d’intérêt.',
      'Crédit à la consommation : besoins de trésorerie, biens domestiques (ménager, mobilier, véhicules) et aménagements immobiliers.',
      'Facilité de caisse = courte durée (ex. 15 jours, entrée imminente) ; découvert = plus long, plafond défini, besoin structurel.',
      'LOA : (1) choix fournisseur, (2) achat + location par la banque, (3) rachat optionnel à 5 %–10 % de la valeur d’origine.',
      'Crédit immobilier : apport personnel demandé pour limiter le risque ; différé = intérêts seuls ; franchise = ni intérêts ni capital.',
      '6 documents particuliers : bulletins de salaire, contrat de travail, CV, attestation de travail, relevés bancaires, facture pro-forma des équipements.'
    ],
    quizQuestions: [
      { id: 'c-banq11-1', subjectId: 'banques', question: 'Quel crédit répond à une difficulté de trésorerie de très courte durée (ex. 15 jours) dans l’attente d’une entrée de fonds ?', options: ['Le crédit immobilier', 'La facilité de caisse', 'La LOA', 'Le crédit à long terme'], correctIndex: 1, explanation: 'La facilité de caisse autorise un solde débiteur pendant quelques jours (ex. 15 jours) en prévision d’une rentrée de fonds prochaine.' },
      { id: 'c-banq11-2', subjectId: 'banques', question: 'Comment se distingue le découvert de la facilité de caisse ?', options: ['Le découvert dure plus longtemps et répond à un besoin structurel dans la limite d’un plafond', 'Le découvert est interdit sur compte courant', 'La facilité de caisse est réservée à l’immobilier', 'Aucune différence'], correctIndex: 0, explanation: 'Le découvert porte sur une période plus longue que la facilité de caisse, avec un montant défini, pour des besoins structurels.' },
      { id: 'c-banq11-3', subjectId: 'banques', question: 'Dans une LOA, à combien se situe généralement le prix d’acquisition convenu en fin de contrat ?', options: ['50 % à 80 % de la valeur d’origine', '5 % à 10 % de la valeur d’origine', '100 % de la valeur d’origine', '0 % obligatoirement'], correctIndex: 1, explanation: 'Le prix d’achat final est généralement de 5 % à 10 % de la valeur d’origine, souvent égal au dépôt de garantie.' },
      { id: 'c-banq11-4', subjectId: 'banques', question: 'Quelle est la 1re étape d’une opération de LOA ?', options: ['La banque revend le bien', 'Le client choisit son équipement auprès d’un fournisseur', 'Le client paie le prix résiduel', 'La banque saisit le bien'], correctIndex: 1, explanation: 'La LOA commence par le choix de l’équipement par le client auprès d’un fournisseur, avant l’achat et la location par la banque.' },
      { id: 'c-banq11-5', subjectId: 'banques', question: 'Pourquoi les banques exigent-elles généralement un apport personnel pour un crédit immobilier ?', options: ['Pour supprimer le contrat de prêt', 'Pour vérifier la capacité financière du client et diminuer leur risque en cas de réalisation de la garantie', 'Pour éviter de payer le notaire', 'Pour allonger la durée'], correctIndex: 1, explanation: 'L’apport personnel prouve la capacité financière et garantit que la valeur du bien dépasse l’exposition de la banque.' },
      { id: 'c-banq11-6', subjectId: 'banques', question: 'Durant une période de différé sur un crédit immobilier, que paie le client ?', options: ['Le capital seul', 'Uniquement les intérêts, sans remboursement du capital', 'Ni intérêts ni capital', 'Double mensualité'], correctIndex: 1, explanation: 'La période de différé ne comporte que le paiement des intérêts, sans amortissement du capital.' },
      { id: 'c-banq11-7', subjectId: 'banques', question: 'Durant une période de franchise sur un crédit immobilier, que paie le client ?', options: ['Uniquement les intérêts', 'Uniquement le capital', 'Aucun remboursement, ni des intérêts ni du capital', '10 % du capital chaque mois'], correctIndex: 2, explanation: 'La période de franchise suspend tout remboursement : ni intérêts ni capital.' },
      { id: 'c-banq11-8', subjectId: 'banques', question: 'Quel type de besoin finance un crédit à la consommation ?', options: ['Des investissements industriels lourds', 'Des biens domestiques (ménager, mobilier, véhicules) ou besoins de trésorerie', 'Le capital social d’une banque', 'Des obligations d’État'], correctIndex: 1, explanation: 'Le crédit à la consommation finance la trésorerie personnelle, les biens domestiques et certains aménagements immobiliers.' },
      { id: 'c-banq11-9', subjectId: 'banques', question: 'Parmi ces documents, lequel est demandé à un particulier pour instruire une demande de financement ?', options: ['Le procès-verbal du Conseil d’Administration', 'Les rapports du Commissaire aux comptes', 'Les bulletins de salaire et relevés bancaires', 'Les statuts de la société'], correctIndex: 2, explanation: 'Le particulier fournit : bulletins de salaire, contrat de travail, CV, attestation de travail, relevés bancaires et facture pro-forma.' },
      { id: 'c-banq11-10', subjectId: 'banques', question: 'Quelle est la définition du crédit rappelée dans le Module 11 ?', options: ['Un don gratuit de la banque', 'La mise à disposition de fonds devant faire l’objet d’un remboursement et d’un paiement d’intérêt', 'Un simple dépôt à vue', 'Un chèque barré'], correctIndex: 1, explanation: 'Le crédit est un acte par lequel l’établissement met des fonds à disposition en contrepartie d’un remboursement et d’intérêts.' }
    ]
  },

  // =========================================================================
  // MODULE 12 : Fonctionnement des opérations par crédit aux entreprises (Pages 4–7)
  // =========================================================================
  {
    id: 'banq-ch12',
    subjectId: 'banques',
    order: 12,
    title: 'Module 12 : Fonctionnement des opérations par crédit aux entreprises',
    readTimeMinutes: 18,
    introduction:
      'Cours : BANQUE — Niveau : DUT 1 (Enseignant : Aly-Karmel KEITA, École Supérieure Polytechnique / ELYASOPH). Pour se développer et renouveler leurs actifs productifs, les entreprises recourent à leurs capitaux propres ou sollicitent des financements bancaires. Ce module couvre les trois grandes familles de crédits aux entreprises : crédits d’investissements, crédits de trésorerie (y compris crédit de campagne, spot, escompte et affacturage) et crédits par signature, ainsi que les pièces exigées pour l’étude du dossier.',
    objectives: [
      'Distinguer les crédits d’investissements (moyen terme 2–10 ans, long terme > 10 ans, crédit-bail en 4 étapes)',
      'Maîtriser les 6 crédits de trésorerie (facilité de caisse, découvert, campagne, spot, escompte, affacturage) et les crédits par signature',
      'Connaître les 7 documents exigés d’une entreprise pour l’instruction de sa demande de financement'
    ],
    sections: [
      {
        heading: 'I. Les crédits d’investissements',
        paragraphs: [
          'Le crédit d’investissement permet à l’entreprise de réaliser des investissements professionnels destinés au développement ou au renouvellement de son outil de travail. Il prend la forme de prêts à moyen/long terme ou d’un crédit-bail.'
        ],
        subsections: [
          {
            title: '1. Crédit à moyen terme et crédit à long terme',
            paragraphs: [
              '• Crédit à moyen terme : financement accordé sur une durée de 2 ans à 10 ans, destiné aux investissements de durée d’utilisation moyenne.',
              '• Crédit à long terme : financements accordés sur une durée supérieure à 10 ans.'
            ]
          },
          {
            title: '2. Le crédit-bail',
            paragraphs: [
              'Le crédit-bail est une technique de financement d’une immobilisation par laquelle un établissement de crédit acquiert un bien meuble ou immeuble pour le louer à son client, avec possibilité pour ce dernier de racheter le bien en fin de contrat pour une valeur résiduelle généralement faible.',
              'Déroulement en 4 étapes : (1) l’entreprise choisit son équipement ; (2) le fournisseur est réglé par l’établissement de crédit ; (3) l’établissement de crédit met le bien acquis en location ; (4) à la fin du contrat, le locataire peut acquérir le bien loué ou le restituer.'
            ]
          }
        ]
      },
      {
        heading: 'II. Les crédits de trésorerie',
        paragraphs: [
          'Les entreprises connaissent des décalages entre les dates d’échéance des créances et celles des dettes (les dettes étant souvent antérieures aux créances). Ce besoin courant est financé par des crédits par caisse et techniques de mobilisation de créances.'
        ],
        subsections: [
          {
            title: '1. Facilité de caisse et découvert',
            paragraphs: [
              '• Facilité de caisse : difficultés de trésorerie de courte durée (ex. dans l’attente du règlement d’un important marché). La banque honore les ordres de paiement malgré l’insuffisance de provision, laissant le compte débiteur quelques jours (ex. 15 jours).',
              '• Découvert : autorisation plus longue que la facilité de caisse, dans la limite d’un montant défini, pour couvrir des besoins structurels de trésorerie lorsque les actionnaires ne veulent ou ne peuvent pas apporter de fonds supplémentaires.'
            ]
          },
          {
            title: '2. Crédit de campagne et crédit « spot »',
            paragraphs: [
              '• Crédit de campagne : destiné aux entreprises à activité saisonnière (qui fabriquent toute l’année mais ne vendent que sur une partie de l’année). Il couvre le décalage entre les dépenses importantes engagées hors saison et les entrées de fonds concentrées sur la phase de vente.',
              '• Crédit « spot » : financement à court terme prenant la forme d’une avance de trésorerie d’un montant très important, consentie pour une durée allant de quelques heures à quelques mois, afin de régler un besoin ponctuel dans le cycle d’exploitation.'
            ]
          },
          {
            title: '3. L’escompte et l’affacturage',
            paragraphs: [
              '• L’escompte : opération par laquelle la banque rachète à une entreprise les effets de commerce dont elle est porteuse avant leur échéance. Trois parties interviennent : le cédant (l’entreprise bénéficiaire de l’escompte), le cédé (le débiteur de l’effet) et le cessionnaire (le banquier).',
              '• L’affacturage : contrat par lequel un établissement de crédit (le plus souvent spécialisé dans l’affacturage), appelé Factor, achète ferme, moyennant rémunération, les créances détenues par un client (appelé vendeur) sur ses débiteurs (appelés acheteurs ou bénéficiaires de services).'
            ]
          }
        ]
      },
      {
        heading: 'III. Crédits par signature et dossier de financement',
        paragraphs: [
          'En plus des concours en trésorerie et d’investissement, la banque peut aider l’entreprise en s’engageant par sa seule signature.'
        ],
        subsections: [
          {
            title: '1. Les crédits par signature',
            paragraphs: [
              'Les crédits par signature consistent pour la banque à prêter sa signature sans supporter de charge de trésorerie : elle s’engage par écrit auprès de tiers à satisfaire les obligations contractées par ses clients si ceux-ci venaient à défaillir.',
              'Caractéristiques : l’engagement est limité dans son montant et peut être limité ou non dans le temps. Sauf dispositions spécifiques, la banque ne peut revenir sur son engagement quelle que soit l’évolution de la situation de son client. L’étude doit donc être aussi minutieuse que pour tout autre crédit, car cet engagement peut entraîner des décaissements futurs importants.',
              'Principaux engagements en faveur des tiers : la caution, les crédits par acceptation ou aval.'
            ]
          },
          {
            title: '2. Les 7 documents exigés pour l’instruction du dossier entreprise',
            paragraphs: [
              '• Les statuts de la société (forme juridique, capital et sa composition) ;',
              '• La résolution des assemblées générales ayant approuvé les comptes ;',
              '• Le procès-verbal du Conseil d’Administration ayant arrêté les comptes ;',
              '• Les rapports du Commissaire aux comptes ;',
              '• Les états financiers (évaluer la situation financière du client) ;',
              '• Les états financiers prévisionnels (évaluer l’impact de l’investissement sur la structure du bilan pour s’assurer du bon dénouement du crédit) ;',
              '• Le plan de trésorerie (évaluer les possibilités futures de l’entreprise de rembourser les fonds empruntés).'
            ]
          },
          {
            title: '3. Sources du Module 12',
            paragraphs: [
              'Principes de technique bancaire (Luc Bernet-Rollande) · Loi bancaire et instructions d’application (www.bceao.net) · Règlement n°15/2002/CM/UEMOA · Droit et pratique bancaire dans l’OHADA (Manuel Roland Tcheumalieu Fansi) · La banque expliquée à tous (Mamadou Sene).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Crédit-bail',
        meaning: 'Technique de financement d’une immobilisation achetée par la banque puis louée à l’entreprise, avec option de rachat à faible valeur résiduelle ou restitution en fin de contrat.'
      },
      {
        term: 'Crédit de campagne',
        meaning: 'Crédit de trésorerie destiné aux entreprises saisonnières qui supportent des dépenses toute l’année mais encaissent leurs ventes sur une période limitée.'
      },
      {
        term: 'Crédit « spot »',
        meaning: 'Avance de trésorerie à court terme d’un montant très important, de quelques heures à quelques mois, pour un besoin ponctuel d’exploitation.'
      },
      {
        term: 'Escompte',
        meaning: 'Rachat avant échéance par le banquier (cessionnaire) des effets de commerce d’une entreprise (cédant) tirés sur son débiteur (cédé).'
      },
      {
        term: 'Affacturage',
        meaning: 'Contrat par lequel un Factor achète ferme, moyennant rémunération, les créances commerciales d’un vendeur sur ses acheteurs.'
      },
      {
        term: 'Crédit par signature',
        meaning: 'Engagement écrit (caution, acceptation, aval) par lequel la banque prête sa signature sans décaissement immédiat, s’obligeant à payer si le client défaille.'
      }
    ],
    example: {
      title: 'Choisir le bon financement pour une PME agro-alimentaire au Sénégal',
      context: 'Une PME sénégalaise de transformation d’arachide et de fruits a trois besoins distincts sur l’année.',
      data: [
        { label: 'Ligne de production (durée 6 ans)', value: 'Crédit à moyen terme (2 à 10 ans) ou crédit-bail' },
        { label: 'Achats de matières hors saison', value: 'Crédit de campagne (couvre le cycle saisonnier)' },
        { label: 'Mobilisation immédiate de factures', value: 'Escompte (effets) ou affacturage (créances via Factor)' }
      ],
      conclusion: 'Pour appuyer sa candidature auprès de la banque, la PME devra joindre les 7 pièces du dossier, dont le plan de trésorerie et les états financiers prévisionnels.'
    },
    takeaways: [
      'Investissements : moyen terme (2 à 10 ans), long terme (> 10 ans) et crédit-bail (choix, paiement fournisseur par la banque, location, rachat résiduel ou restitution).',
      'Trésorerie courte : facilité de caisse (ex. 15 j, rentrée imminente) vs découvert (plus long, plafond, besoin structurel).',
      'Trésorerie spécifique : crédit de campagne (activité saisonnière) et crédit « spot » (gros montant ponctuel, quelques heures à quelques mois).',
      'Mobilisation de créances : escompte (cédant / cédé / cessionnaire) et affacturage (achat ferme des créances par un Factor moyennant rémunération).',
      'Crédits par signature (caution, acceptation, aval) : pas de charge de trésorerie immédiate, montant limité, engagement irrévocable sauf clause contraire → étude minutieuse.',
      '7 documents entreprise : statuts, résolutions AG, PV CA, rapports CAC, états financiers, états prévisionnels et plan de trésorerie.'
    ],
    quizQuestions: [
      { id: 'c-banq12-1', subjectId: 'banques', question: 'Quelle est la durée d’un crédit d’investissement à moyen terme selon le cours ?', options: ['Moins d’un an', 'De 2 ans à 10 ans', 'Plus de 10 ans', 'De 15 jours à 6 mois'], correctIndex: 1, explanation: 'Le crédit à moyen terme couvre une durée de 2 ans à 10 ans ; au-delà de 10 ans, il s’agit d’un crédit à long terme.' },
      { id: 'c-banq12-2', subjectId: 'banques', question: 'Quelle option s’offre au locataire à la fin d’un contrat de crédit-bail ?', options: ['Détruire l’équipement', 'Acquérir le bien loué (valeur résiduelle faible) ou le restituer', 'Le louer à une autre banque', 'Aucune option'], correctIndex: 1, explanation: 'À l’échéance du crédit-bail, le locataire peut racheter le bien à sa valeur résiduelle généralement faible ou le restituer.' },
      { id: 'c-banq12-3', subjectId: 'banques', question: 'Quel crédit de trésorerie est conçu pour une entreprise ayant une activité saisonnière ?', options: ['Le crédit immobilier', 'Le crédit de campagne', 'L’aval', 'Le crédit à long terme'], correctIndex: 1, explanation: 'Le crédit de campagne comble le décalage entre les dépenses engagées toute l’année et les ventes concentrées sur une saison.' },
      { id: 'c-banq12-4', subjectId: 'banques', question: 'Qu’est-ce qu’un crédit « spot » ?', options: ['Une avance de trésorerie ponctuelle d’un montant très important (quelques heures à quelques mois)', 'Un prêt immobilier de 25 ans', 'Une carte de retrait GAB', 'Un crédit réservé aux étudiants'], correctIndex: 0, explanation: 'Le crédit spot est une avance court terme très importante destinée à régler un besoin ponctuel d’exploitation.' },
      { id: 'c-banq12-5', subjectId: 'banques', question: 'Dans une opération d’escompte, comment appelle-t-on le banquier qui rachète l’effet avant l’échéance ?', options: ['Le cédant', 'Le cédé', 'Le cessionnaire', 'Le souscripteur'], correctIndex: 2, explanation: 'L’escompte réunit le cédant (entreprise), le cédé (débiteur de l’effet) et le cessionnaire (banquier).' },
      { id: 'c-banq12-6', subjectId: 'banques', question: 'Quel contrat consiste pour un Factor à acheter ferme, moyennant rémunération, les créances d’un vendeur ?', options: ['Le crédit-bail', 'L’affacturage', 'La facilité de caisse', 'Le virement permanent'], correctIndex: 1, explanation: 'L’affacturage est l’achat ferme de créances commerciales par un établissement spécialisé appelé Factor.' },
      { id: 'c-banq12-7', subjectId: 'banques', question: 'Pourquoi un crédit par signature n’engendre-t-il pas de charge de trésorerie immédiate pour la banque ?', options: ['Parce qu’il est interdit par la BCEAO', 'Parce que la banque prête sa signature et n’intervient qu’en cas de défaillance du client', 'Parce que le client paie 100 % d’avance', 'Parce qu’il ne comporte jamais de risque'], correctIndex: 1, explanation: 'La banque s’engage par écrit à payer à la place du client s’il défaille ; l’engagement peut toutefois entraîner de lourds décaissements futurs.' },
      { id: 'c-banq12-8', subjectId: 'banques', question: 'Parmi ces engagements, lequel est un exemple de crédit par signature ?', options: ['La caution, les crédits par acceptation ou aval', 'Le compte sur livret', 'Le DAT', 'Le crédit à la consommation'], correctIndex: 0, explanation: 'Les engagements par signature en faveur des tiers regroupent la caution, les crédits par acceptation et l’aval.' },
      { id: 'c-banq12-9', subjectId: 'banques', question: 'Quel document permet à la banque d’évaluer l’impact de l’investissement sur la structure du bilan ?', options: ['Le CV du gérant', 'Les états financiers prévisionnels', 'Les bulletins de salaire', 'La carte nationale d’identité seule'], correctIndex: 1, explanation: 'Les états financiers prévisionnels mesurent l’impact de l’investissement sur la structure du bilan.' },
      { id: 'c-banq12-10', subjectId: 'banques', question: 'Quel document évalue les possibilités futures de l’entreprise de rembourser les fonds empruntés ?', options: ['Le plan de trésorerie', 'Le RIB', 'La lettre-chèque', 'Le TIP'], correctIndex: 0, explanation: 'Le plan de trésorerie permet d’évaluer la capacité future de remboursement des fonds empruntés.' }
    ]
  }
];


