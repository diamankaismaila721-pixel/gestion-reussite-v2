import { CourseChapter } from '../../types';

export const MANAGEMENT_ORG_B: CourseChapter[] = [
  // =========================================================================
  // ORGANISATION & MANAGEMENT — CHAPITRE 4
  // =========================================================================
  {
    id: 'mgt-ch4',
    subjectId: 'management',
    order: 4,
    title: 'Découvrir les modèles et les théories des organisations : Taylor, Fayol, école des relations humaines, Mintzberg',
    readTimeMinutes: 16,
    introduction:
      'Pourquoi chronomètre-t-on encore certaines chaînes de montage ? D’où vient le célèbre acronyme POCCC du management ? Pourquoi un bon salaire ne suffit-il pas toujours à motiver une équipe ? Ce chapitre retrace les quatre grands piliers théoriques qui fondent tout le management moderne : Taylor (OST), Fayol (fonction administrative), l’école des relations humaines (Elton Mayo, Maslow, Herzberg) et la synthèse de Mintzberg (contingence et rôles du manager).',
    objectives: [
      'Expliquer les principes et limites de l’OST de Frederick Taylor.',
      'Connaître les 5 fonctions de management (POCCC) et les principes clés d’Henri Fayol.',
      'Résumer les apports de l’école des relations humaines (Mayo, effet Hawthorne, Maslow, Herzberg).',
      'Comprendre les facteurs de contingence et les rôles du manager selon Mintzberg.'
    ],
    sections: [
      {
        heading: 'I. L’école classique : Taylor et Fayol',
        paragraphs: [
          'Frederick Taylor (Organisation Scientifique du Travail, OST) cherche la « one best way » (la meilleure méthode unique) pour maximiser la productivité ouvrière. Ses principes : division horizontale (tâches très simples et répétitives), division verticale (les ingénieurs conçoivent, les ouvriers exécutent), chronométrage et salaire au rendement. Limites majeures : monotonie, fatigue, démotivation, turnover et conflits sociaux.',
          'Henri Fayol s’intéresse non pas à l’atelier mais à la DIRECTION générale. Il définit les 5 tâches du dirigeant (POCCC) : Prévoir, Organiser, Commander, Coordonner, Contrôler. Il énonce 14 principes de gestion dont les plus célèbres sont l’unité de commandement (un salarié n’a qu’un seul chef), l’unité de direction, la discipline et la centralisation équilibrée.'
        ]
      },
      {
        heading: 'II. L’école des relations humaines : l’humain au cœur du travail',
        paragraphs: [
          'En réaction à la vision mécanique de Taylor, Elton Mayo découvre dans les années 1930 l’effet Hawthorne : la productivité des ouvriers augmente surtout parce qu’on s’intéresse à eux, qu’ils se sentent reconnus et que le climat d’équipe est bon, plus que par la seule lumière ou le salaire !',
          'Abraham Maslow classe les besoins humains en 5 niveaux (physiologiques, sécurité, appartenance, estime, accomplissement). Frederick Herzberg (théorie bi-factorielle) distingue les facteurs d’hygiène (salaire, conditions matérielles : leur absence mécontente, mais leur présence ne motive pas durablement) et les facteurs moteurs (reconnaissance, autonomie, responsabilités, évolution : eux seuls motivent réellement).'
        ]
      },
      {
        heading: 'III. Mintzberg : contingence et rôles concrets du manager',
        paragraphs: [
          'Pour Henry Mintzberg (école de la contingence), il n’existe PAS de « one best way » valable partout : l’organisation doit s’adapter à sa taille, son âge, sa technologie et son environnement (stable ou instable). Il identifie aussi 10 rôles concrets du manager regroupés en 3 familles : rôles interpersonnels (symbole, leader, agent de liaison), rôles informationnels (observateur actif, diffuseur, porte-parole) et rôles décisionnels (entrepreneur, régulateur, répartiteur de ressources, négociateur).'
        ]
      }
    ],
    definitions: [
      { term: 'OST (Taylor)', meaning: 'Organisation Scientifique du Travail reposant sur la division verticale/horizontale, le chronométrage et le salaire au rendement.' },
      { term: 'POCCC (Fayol)', meaning: 'Les 5 missions du manager : Prévoir, Organiser, Commander, Coordonner, Contrôler.' },
      { term: 'Effet Hawthorne (Mayo)', meaning: 'Hausse de productivité liée à l’attention portée aux salariés, à la reconnaissance et à la cohésion du groupe.' },
      { term: 'Facteurs d’hygiène / moteurs (Herzberg)', meaning: 'Hygiène : évitent l’insatisfaction (salaire, sécurité). Moteurs : créent la vraie motivation (autonomie, reconnaissance).' }
    ],
    workedExamples: [
      {
        title: 'Diagnostic managérial d’un centre d’appels à Dakar',
        statement: 'Un centre d’appels paie correctement mais impose des scripts stricts chronométrés et change les équipes chaque semaine. Le taux de démission atteint 40 % par an. Analysez avec Taylor, Mayo et Herzberg.',
        steps: [
          'Taylor : l’organisation applique un néo-taylorisme strict (chronométrage, exécution répétitive) qui épuise les téléconseillers.',
          'Mayo : casser les équipes chaque semaine détruit le lien social et le sentiment d’appartenance.',
          'Herzberg : le salaire correct (facteur d’hygiène) évite la grève mais ne suffit pas sans facteurs moteurs (autonomie, reconnaissance, perspectives).'
        ],
        result: 'Stabiliser les équipes, assouplir les scripts et valoriser la reconnaissance'
      },
      {
        title: 'Application de l’unité de commandement de Fayol',
        statement: 'Dans un hôtel à Saly, un réceptionniste reçoit un ordre urgent du chef de réception et un ordre contradictoire du directeur commercial. Quel principe est violé ?',
        steps: [
          'Le salarié subit deux ordres contradictoires.',
          'Violation directe du principe d’unité de commandement d’Henri Fayol.',
          'Correction : clarifier le canal hiérarchique unique pour les tâches quotidiennes.'
        ],
        result: 'Principe violé : unité de commandement (Fayol)'
      },
      {
        title: 'Les 3 familles de rôles d’une directrice de PME (Mintzberg)',
        statement: 'La gérante d’une PME présente les résultats aux banquiers, motive son équipe le lundi matin et négocie un délai de paiement avec un fournisseur. Classez ces rôles.',
        steps: [
          'Motiver l’équipe : rôle interpersonnel (leader).',
          'Présenter les résultats aux banquiers : rôle informationnel (porte-parole).',
          'Négocier avec le fournisseur : rôle décisionnel (négociateur).'
        ],
        result: 'Interpersonnel (leader), Informationnel (porte-parole), Décisionnel (négociateur)'
      }
    ],
    commonMistakes: [
      { mistake: 'Confondre Taylor et Fayol.', why: 'Taylor étudie l’ouvrier et l’atelier (OST) ; Fayol étudie le dirigeant et l’administration (POCCC).', tip: 'Taylor = Terrain/atelier ; Fayol = Fonction administrative/direction.' },
      { mistake: 'Croire que le salaire est un facteur moteur chez Herzberg.', why: 'Pour Herzberg, le salaire est un facteur d’hygiène : un mauvais salaire démotive, mais un salaire normal ne crée pas seul de l’engagement.', tip: 'Moteurs = contenu du travail (responsabilité, réussite, reconnaissance).' },
      { mistake: 'Penser que Mintzberg défend une structure unique idéale.', why: 'Il appartient à l’école de la contingence : tout dépend de la taille et de l’environnement.', tip: 'Associe toujours Mintzberg au mot « adaptation / contingence ».' }
    ],
    tdExercise: {
      title: 'Réorganisation d’une PME de transport routier à Thiès',
      scenario: 'La société « TransThiès » (65 salariés) voit ses pannes augmenter et ses chauffeurs se plaindre d’être traités comme de simples numéros. Le patron veut appliquer uniquement des primes financières sans écouter les chauffeurs.',
      data: [{ label: 'Effectif', value: '65 salariés' }, { label: 'Problème', value: 'Pannes + démotivation' }],
      questions: [
        'Quelle limite de l’approche de Taylor retrouve-t-on ici ?',
        'Selon Elton Mayo et Herzberg, pourquoi la simple prime risque-t-elle d’être insuffisante ?',
        'Proposer 3 actions concrètes inspirées de Fayol et Mintzberg.'
      ],
      correction: [
        '1. La division verticale stricte prive les chauffeurs de parole alors qu’ils connaissent le mieux l’état réel des camions.',
        '2. Selon Mayo, les salariés ont besoin de considération et de dialogue ; selon Herzberg, la prime (hygiène) doit s’accompagner de reconnaissance et de responsabilisation (moteurs).',
        '3. (a) Réunions mensuelles d’écoute (interpersonnel/Mayo) ; (b) Fiches de contrôle préventif simples et claires (Prévoir & Contrôler / Fayol) ; (c) Désigner des chefs de ligne référents (coordination adaptée / Mintzberg).'
      ]
    },
    example: {
      title: 'Synthèse — Évolution des théories',
      context: 'Du taylorisme mécanique à la contingence humaine.',
      data: [{ label: 'Classique', value: 'Taylor & Fayol' }, { label: 'Humain', value: 'Mayo, Maslow, Herzberg' }],
      calculation: ['Efficacité durable = Rigueur d’organisation + Motivation humaine + Adaptation'],
      conclusion: 'Un bon manager combine plusieurs écoles selon la situation.'
    },
    takeaways: [
      'Taylor (OST) : one best way, division horizontale/verticale, salaire au rendement.',
      'Fayol (POCCC) : Prévoir, Organiser, Commander, Coordonner, Contrôler.',
      'Fayol insiste sur l’unité de commandement (un seul chef par salarié).',
      'Mayo (effet Hawthorne) prouve l’impact de la reconnaissance et du groupe sur la productivité.',
      'Maslow hiérarchise 5 besoins (physiologiques à accomplissement).',
      'Herzberg oppose facteurs d’hygiène (évitent l’insatisfaction) et facteurs moteurs (motivent).',
      'Mintzberg défend la contingence : la bonne organisation dépend de son contexte.',
      'Les 3 rôles du manager (Mintzberg) : interpersonnels, informationnels, décisionnels.'
    ],
    quizQuestions: [
      { id: 'mgt4-q1', subjectId: 'management', question: 'Qui est le fondateur de l’Organisation Scientifique du Travail (OST) ?', options: ['Henri Fayol', 'Frederick Taylor', 'Elton Mayo', 'Henry Mintzberg'], correctIndex: 1, explanation: 'Division verticale et horizontale + chronométrage.' },
      { id: 'mgt4-q2', subjectId: 'management', question: 'Que signifie l’acronyme POCCC de Fayol ?', options: ['Produire, Organiser, Compter, Contrôler, Communiquer', 'Prévoir, Organiser, Commander, Coordonner, Contrôler', 'Payer, Orienter, Classer, Calculer, Clôturer', 'Planifier, Ouvrir, Cibler, Choisir, Conclure'], correctIndex: 1, explanation: 'Les 5 fonctions administratives du dirigeant.' },
      { id: 'mgt4-q3', subjectId: 'management', question: 'L’effet Hawthorne a été mis en évidence par :', options: ['Frederick Taylor', 'Elton Mayo', 'David Ricardo', 'Michael Porter'], correctIndex: 1, explanation: 'Fondateur de l’école des relations humaines.' },
      { id: 'mgt4-q4', subjectId: 'management', question: 'Dans la théorie de Herzberg, lequel est un facteur MOTEUR ?', options: ['La température du bureau', 'Le salaire de base', 'La reconnaissance et l’autonomie', 'La sécurité incendie'], correctIndex: 2, explanation: 'Les facteurs moteurs touchent au contenu du travail.' },
      { id: 'mgt4-q5', subjectId: 'management', question: 'L’unité de commandement de Fayol signifie :', options: ['Un salarié ne doit recevoir d’ordres que d’un seul chef', 'Toute l’entreprise a un seul client', 'Un seul salaire pour tous', 'Un seul produit vendu'], correctIndex: 0, explanation: 'Évite les ordres contradictoires.' },
      { id: 'mgt4-q6', subjectId: 'management', question: 'Selon Mintzberg, négocier un contrat fournisseur est un rôle :', options: ['Interpersonnel', 'Informationnel', 'Décisionnel', 'Comptable'], correctIndex: 2, explanation: 'Famille des rôles décisionnels.' },
      { id: 'mgt4-q7', subjectId: 'management', question: 'L’école de la contingence affirme que :', options: ['Il existe une seule structure parfaite', 'La meilleure organisation dépend du contexte (taille, environnement)', 'Les humains n’ont besoin que de salaire', 'Le manager ne contrôle jamais'], correctIndex: 1, explanation: 'Remise en cause de la « one best way ».' },
      { id: 'mgt4-q8', subjectId: 'management', question: 'La pyramide de Maslow comporte combien de niveaux de besoins ?', options: ['3', '4', '5', '7'], correctIndex: 2, explanation: 'Physiologiques, sécurité, appartenance, estime, accomplissement.' },
      { id: 'mgt4-q9', subjectId: 'management', question: 'La principale critique adressée au taylorisme est :', options: ['Il manque de chronomètres', 'Il déshumanise le travail et génère monotonie et démotivation', 'Il augmente trop l’autonomie', 'Il supprime la hiérarchie'], correctIndex: 1, explanation: 'Réduction du salarié à un simple exécutant.' },
      { id: 'mgt4-q10', subjectId: 'management', question: 'Présenter le rapport annuel à la presse est un rôle :', options: ['Informationnel (porte-parole)', 'Opérationnel', 'Technique', 'Logistique'], correctIndex: 0, explanation: 'Diffuser l’information vers l’extérieur.' }
    ]
  },

  // =========================================================================
  // ORGANISATION & MANAGEMENT — CHAPITRE 5
  // =========================================================================
  {
    id: 'mgt-ch5',
    subjectId: 'management',
    order: 5,
    title: 'Comprendre la culture organisationnelle et la gestion des organisations',
    readTimeMinutes: 14,
    introduction:
      'Pourquoi certains nouveaux employés se sentent-ils immédiatement à l’aise dans une entreprise et rejetés dans une autre ? Pourquoi certaines réformes échouent-elles malgré des logiciels coûteux ? Parce que toute organisation possède une culture invisible — ses valeurs, ses rites, son histoire, sa façon de parler et de travailler — qui influence puissamment le comportement collectif. Ce chapitre conclut le cours en analysant la culture d’entreprise, les styles de leadership et la conduite du changement.',
    objectives: [
      'Définir la culture organisationnelle et ses 4 composantes clés (valeurs, rites, symboles, mythes/histoire).',
      'Expliquer les fonctions de la culture (cohésion, identité, coordination, frein possible au changement).',
      'Distinguer les 4 styles de leadership (autocratique, paternaliste, consultatif, participatif) selon Likert.',
      'Comprendre les résistances au changement et les leviers d’une bonne gestion du changement.'
    ],
    sections: [
      {
        heading: 'I. La culture organisationnelle : composantes et fonctions',
        paragraphs: [
          'La culture organisationnelle est l’ensemble des valeurs, croyances, normes implicites, habitudes et symboles partagés par les membres d’une entreprise. Comme un iceberg, une partie est visible (tenues vestimentaires, locaux, logos, organigramme) et une grande partie est invisible (respect tacite de la hiérarchie, solidarité, tolérance à l’erreur, rapport au temps).',
          'Ses quatre piliers concrets : (1) les valeurs (intégrité, teranga/hospitalité client, excellence, ponctualité) ; (2) les rites et rituels (réunion matinale, fête annuelle, accueil d’intégration des stagiaires) ; (3) les symboles (logo, couleurs, dress code, aménagement open-space ou bureaux fermés) ; (4) les mythes et héros (histoire du fondateur parti de zéro, succès marquant).',
          'Ses rôles : créer de la cohésion et un sentiment d’appartenance, guider les décisions quand aucune règle écrite n’existe et renforcer l’image employeur. Attention au revers : une culture trop rigide peut bloquer l’innovation et rejeter toute idée nouvelle.'
        ]
      },
      {
        heading: 'II. Styles de leadership et gestion quotidienne',
        paragraphs: [
          'Rensis Likert distingue 4 styles de direction :\n• Autoritaire / Autocratique : le chef décide seul, impose et sanctionne. Utile en urgence de crise, mais étouffe l’initiative.\n• Paternaliste : autorité bienveillante (très fréquent dans certaines entreprises familiales sénégalaises), récompenses et protection mais décisions centralisées.\n• Consultatif : le manager demande l’avis des équipes avant de trancher lui-même.\n• Participatif (démocratique) : forte délégation, confiance, décisions collectives par objectifs. Stimule fortement l’innovation et la responsabilisation.'
        ]
      },
      {
        heading: 'III. Piloter le changement organisationnel',
        paragraphs: [
          'Introduire un nouveau logiciel comptable, ouvrir une succursale ou passer au paiement digital crée naturellement de l’inquiétude (peur de perdre son poste, perte de repères, surcharge temporaire). Pour réussir le changement, un manager suit 4 leviers : (1) expliquer le POURQUOI (vision claire et urgence) ; (2) communiquer avec transparence et écouter les freins ; (3) former et accompagner concrètement les équipes ; (4) valoriser les premières réussites rapides.'
        ]
      }
    ],
    definitions: [
      { term: 'Culture organisationnelle', meaning: 'Ensemble des valeurs, rites, symboles, normes et histoires partagés qui façonnent l’identité et les comportements d’une organisation.' },
      { term: 'Rite / Rituel', meaning: 'Pratique collective répétitive qui renforce la cohésion (briefing du lundi, journée d’intégration, célébration des objectifs).' },
      { term: 'Leadership participatif', meaning: 'Style de direction basé sur la confiance, la délégation et l’association active des collaborateurs aux décisions.' },
      { term: 'Résistance au changement', meaning: 'Réaction naturelle d’opposition ou de frein face à une transformation perçue comme menaçante ou mal expliquée.' }
    ],
    workedExamples: [
      {
        title: 'La culture de la « Teranga » dans une chaîne hôtelière à Saly',
        statement: 'Un hôtel forme chaque recrue à l’accueil chaleureux, organise une réunion quotidienne de 10 min et célèbre publiquement l’employé du mois. Identifiez les éléments culturels.',
        steps: [
          'Valeur centrale : l’hospitalité (« Teranga ») et le sens du service.',
          'Rites : briefing quotidien de 10 min et célébration mensuelle.',
          'Effet : cohésion d’équipe forte et expérience client reconnaissable.'
        ],
        result: 'Culture forte orientée client combinant valeurs et rituels réguliers'
      },
      {
        title: 'Quel style de leadership adopter face à une urgence vs un projet créatif ?',
        statement: 'Situation A : panne informatique majeure bloquant la caisse d’un supermarché. Situation B : refonte du site e-commerce d’une marque locale.',
        steps: [
          'Situation A (urgence critique) : style directif/autoritaire momentané pour agir vite et éviter la confusion.',
          'Situation B (créativité/innovation) : style participatif ou consultatif pour capter toutes les bonnes idées.'
        ],
        result: 'A → directif ; B → participatif/consultatif (leadership situationnel)'
      },
      {
        title: 'Conduire le passage au logiciel SYSCOHADA numérique',
        statement: 'Un chef comptable de PME annonce brusquement le passage du cahier papier au logiciel comptable « lundi prochain » sans formation. Prévisible ?',
        steps: [
          'Erreur : zéro explication du sens, zéro formation, zéro accompagnement.',
          'Conséquence : stress, erreurs de saisie et rejet du logiciel.',
          'Plan réussi : associer 2 comptables pilotes, former tout le monde 2 semaines, maintenir un double suivi 1 mois.'
        ],
        result: 'Formation + communication + implication réduisent fortement la résistance'
      }
    ],
    commonMistakes: [
      { mistake: 'Réduire la culture d’entreprise au logo ou au slogan affiché au mur.', why: 'Si les comportements réels contredisent le slogan, la vraie culture est celle pratiquée au quotidien.', tip: 'Regarde comment les décisions sont prises et comment les erreurs sont traitées.' },
      { mistake: 'Penser qu’un seul style de leadership est bon dans toutes les situations.', why: 'Le meilleur style dépend de l’urgence et de la maturité de l’équipe.', tip: 'Retiens la flexibilité du leadership situationnel.' },
      { mistake: 'Forcer un changement sans former les salariés concernés.', why: 'La plupart des « résistances » sont en réalité de la peur de ne pas savoir faire.', tip: 'Former avant de sanctionner.' }
    ],
    tdExercise: {
      title: 'Diagnostic culturel et conduite du changement dans une PME familiale',
      scenario: 'L’entreprise « Dakar Distribution » (45 salariés) a été fondée il y a 25 ans par un dirigeant paternaliste qui décide tout seul. Ses enfants reprennent la direction et souhaitent moderniser l’entreprise avec des réunions hebdomadaires, des objectifs chiffrés et un CRM client.',
      data: [{ label: 'Ancienneté', value: '25 ans' }, { label: 'Style historique', value: 'Paternaliste centralisé' }],
      questions: [
        'Quelles forces culturelles les héritiers doivent-ils préserver ?',
        'Quels risques de résistance au changement risquent d’apparaître ?',
        'Proposer un plan d’accompagnement en 4 étapes pour réussir la transition sans casser la cohésion.'
      ],
      correction: [
        '1. La loyauté des anciens salariés, la proximité humaine et la confiance mutuelle construites depuis 25 ans.',
        '2. Peur de perdre son autonomie/statut, méfiance envers les nouveaux outils numériques (CRM), sentiment que les anciens sont jugés inefficaces.',
        '3. (1) Expliquer la vision (croissance + pérennité des emplois) ; (2) Consulter les chefs d’équipe anciens dès le départ ; (3) Former progressivement par petits groupes ; (4) Célébrer les premiers gains de temps concrets.'
      ]
    },
    example: {
      title: 'Synthèse — Leviers de la culture',
      context: 'L’iceberg culturel d’une organisation.',
      data: [{ label: 'Visible', value: 'Logos, locaux, tenues' }, { label: 'Invisible', value: 'Valeurs, normes, respect' }],
      calculation: ['Culture forte = Cohésion + Identité (attention à la rigidité)'],
      conclusion: 'Le management consiste autant à animer la culture qu’à suivre les chiffres.'
    },
    takeaways: [
      'La culture organisationnelle rassemble valeurs, rites, symboles et histoire partagés.',
      'Elle comprend une face visible (logo, locaux) et une face invisible (normes tacites).',
      'Ses atouts : cohésion, identité, repères ; son risque : rigidité face au changement.',
      'Les 4 styles de Likert : autoritaire, paternaliste, consultatif, participatif.',
      'Le style de leadership efficace s’adapte au contexte et à l’autonomie de l’équipe.',
      'La résistance au changement est souvent liée à la peur de l’inconnu ou du manque de maîtrise.',
      'Clés du changement : vision claire, dialogue, formation, valorisation des premiers succès.',
      'Une culture cohérente aligne ce que la direction dit et ce qu’elle fait réellement.'
    ],
    quizQuestions: [
      { id: 'mgt5-q1', subjectId: 'management', question: 'Laquelle fait partie de la face VISIBLE de la culture d’entreprise ?', options: ['Les croyances implicites', 'Le logo et les uniformes', 'La peur de l’échec', 'Les non-dits'], correctIndex: 1, explanation: 'Un symbole matériel se voit directement.' },
      { id: 'mgt5-q2', subjectId: 'management', question: 'Le briefing matinal hebdomadaire est un :', options: ['Mythe', 'Rite / rituel', 'Statut juridique', 'Bilan comptable'], correctIndex: 1, explanation: 'Pratique collective répétitive.' },
      { id: 'mgt5-q3', subjectId: 'management', question: 'Un manager qui demande l’avis de son équipe avant de trancher seul est :', options: ['Autoritaire', 'Consultatif', 'Absent', 'Paternaliste strict'], correctIndex: 1, explanation: 'Il écoute avant de prendre la décision finale.' },
      { id: 'mgt5-q4', subjectId: 'management', question: 'Le style paternaliste se caractérise par :', options: ['Délégation totale', 'Autorité bienveillante et décisions centralisées', 'Absence de chef', 'Vote obligatoire'], correctIndex: 1, explanation: 'Protection + contrôle central.' },
      { id: 'mgt5-q5', subjectId: 'management', question: 'Une culture d’entreprise trop rigide risque surtout de :', options: ['Augmenter l’innovation', 'Freiner le changement et l’adaptation', 'Réduire les coûts à zéro', 'Supprimer la concurrence'], correctIndex: 1, explanation: 'Le « on a toujours fait comme ça ».' },
      { id: 'mgt5-q6', subjectId: 'management', question: 'Quelle est la meilleure façon de réduire la résistance à un nouveau logiciel ?', options: ['Sanctionner immédiatement', 'Cacher le projet jusqu’au dernier jour', 'Expliquer le sens, écouter et former les équipes', 'Supprimer tous les salaires'], correctIndex: 2, explanation: 'Accompagnement + transparence.' },
      { id: 'mgt5-q7', subjectId: 'management', question: 'Qui a classé les 4 styles de direction (autoritaire, paternaliste, consultatif, participatif) ?', options: ['David Ricardo', 'Rensis Likert', 'Karl Marx', 'Adam Smith'], correctIndex: 1, explanation: 'Typologie classique des styles de Likert.' },
      { id: 'mgt5-q8', subjectId: 'management', question: 'En situation d’urgence vitale ou de crise immédiate, quel style est souvent le plus efficace ?', options: ['Directif / autoritaire momentané', 'Laisser-faire total', 'Vote en assemblée sur 3 mois', 'Consultatif lent'], correctIndex: 0, explanation: 'La rapidité d’action prime en crise.' },
      { id: 'mgt5-q9', subjectId: 'management', question: 'L’histoire du fondateur ayant créé la PME avec peu de moyens constitue un :', options: ['Impôt', 'Mythe fondateur', 'Ratio financier', 'Contrat OHADA'], correctIndex: 1, explanation: 'Renforce la fierté et les valeurs partagées.' },
      { id: 'mgt5-q10', subjectId: 'management', question: 'Le leadership participatif repose avant tout sur :', options: ['La méfiance', 'La confiance et la délégation responsabilisante', 'La menace', 'Le secret'], correctIndex: 1, explanation: 'Implique activement les collaborateurs.' }
    ]
  }
];
