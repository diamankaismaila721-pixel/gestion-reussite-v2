import { CourseChapter } from '../../types';
import { BANQUES_CHAPTERS } from './banques';

export const ECONOMY_LAW_CHAPTERS: CourseChapter[] = [
  // =========================================================================
  // DROIT DE L'ENTREPRISE (4 chapitres)
  // =========================================================================
  {
    id: 'droit-ch1',
    subjectId: 'droit',
    order: 1,
    title: 'Introduction au droit',
    readTimeMinutes: 4,
    objectives: [
      'Comprendre les caractéristiques de la règle de droit',
      'Identifier les principales sources du droit des affaires',
      'Distinguer droit public et droit privé (dont droit commercial)'
    ],
    sections: [
      {
        heading: 'À quoi sert la règle de droit ?',
        paragraphs: [
          'Le droit organise la vie en société et sécurise les échanges économiques. Une règle de droit est générale (applicable à tous dans une même situation), impersonnelle, obligatoire et sanctionnée par la puissance publique.'
        ]
      },
      {
        heading: 'Les sources du droit des affaires',
        paragraphs: [
          'On retrouve la Constitution, les traités et actes uniformes (comme les Actes Uniformes OHADA en Afrique de l’Ouest), la loi votée par le Parlement, les règlements (décrets, arrêtés), la jurisprudence (décisions des tribunaux) et les usages commerciaux.'
        ]
      }
    ],
    definitions: [
      { term: 'Droit objectif', meaning: 'Ensemble des règles juridiques générales régissant la vie en société.' },
      { term: 'OHADA', meaning: 'Organisation pour l’Harmonisation en Afrique du Droit des Affaires (17 pays membres dont le Sénégal).' },
      { term: 'Jurisprudence', meaning: 'Ensemble des décisions rendues par les juges qui servent à interpréter ou compléter la loi.' }
    ],
    example: {
      title: 'Litige commercial résolu grâce aux règles écrites',
      context: 'Une boutique à Colobane commande 50 cartons de savons à un fournisseur de Rufisque avec livraison écrite sous 48h. Le fournisseur ne livre qu’après 3 semaines.',
      data: [
        { label: 'Domaine concerné', value: 'Droit privé / Droit commercial' },
        { label: 'Texte de référence', value: 'Acte uniforme OHADA & contrat' }
      ],
      conclusion: 'Sans règles juridiques opposables devant le tribunal de commerce, aucun commerçant ne pourrait faire confiance à un contrat.'
    },
    takeaways: [
      'La règle de droit est générale, obligatoire et sanctionnée par l’État.',
      'Le droit commercial fait partie du droit privé.',
      'Au Sénégal, le droit des affaires est harmonisé par l’OHADA.',
      'La jurisprudence rassemble les décisions des tribunaux.',
      'Un contrat légalement formé a force de loi entre les parties.'
    ],
    quizQuestions: [
      { id: 'c-droit1-1', subjectId: 'droit', question: 'Quelle caractéristique distingue une règle de droit d’une simple règle de politesse ?', options: ['Elle est écrite en bleu', 'Elle est sanctionnée par l’autorité publique', 'Elle ne s’applique qu’aux banques', 'Elle est facultative'], correctIndex: 1, explanation: 'Contrairement à la politesse, la violation d’une règle de droit entraîne une sanction étatique.' },
      { id: 'c-droit1-2', subjectId: 'droit', question: 'À quelle grande branche appartient le droit commercial ?', options: ['Droit privé', 'Droit constitutionnel', 'Droit fiscal international seul', 'Droit pénal militaire'], correctIndex: 0, explanation: 'Le droit commercial régit les relations entre particuliers et entreprises (droit privé).' },
      { id: 'c-droit1-3', subjectId: 'droit', question: 'Que désigne la « jurisprudence » ?', options: ['Le vote des députés', 'L’ensemble des décisions des tribunaux', 'Un registre d’impôts', 'Une assurance incendie'], correctIndex: 1, explanation: 'La jurisprudence éclaire l’application concrète des lois à travers les jugements.' },
      { id: 'c-droit1-4', subjectId: 'droit', question: 'Quel cadre juridique harmonise le droit des sociétés au Sénégal ?', options: ['L’OHADA', 'La FIFA', 'L’OMS', 'L’UNESCO'], correctIndex: 0, explanation: 'L’OHADA unifie les règles commerciales et comptables dans 17 États africains.' },
      { id: 'c-droit1-5', subjectId: 'droit', question: 'Une règle de droit s’applique-t-elle uniquement à une personne nommée ?', options: ['Oui toujours', 'Non, elle est générale et impersonnelle', 'Seulement le lundi', 'Seulement aux sociétés cotées'], correctIndex: 1, explanation: 'Elle vise une catégorie entière de personnes dans la même situation.' }
    ]
  },
  {
    id: 'droit-ch2',
    subjectId: 'droit',
    order: 2,
    title: 'Les formes juridiques d’entreprise',
    readTimeMinutes: 5,
    objectives: [
      'Comparer EI, SARL, SAS et SA selon le nombre d’associés et le risque',
      'Comprendre la notion de responsabilité limitée aux apports',
      'Connaître l’importance de l’immatriculation (RCCM / RCS)'
    ],
    sections: [
      {
        heading: 'Entreprise individuelle (EI)',
        paragraphs: [
          'Créée par une seule personne physique, sans capital minimum ni rédaction de statuts complexes. Elle convient aux commerçants, artisans et freelances qui démarrent vite avec des coûts faibles.'
        ]
      },
      {
        heading: 'Les sociétés à responsabilité limitée : SARL et SAS',
        paragraphs: [
          'La SARL est idéale pour les PME familiales : les associés ne risquent que leurs apports. La SAS (Société par Actions Simplifiée) offre une très grande liberté d’organisation dans les statuts, appréciée des startups et investisseurs.'
        ]
      },
      {
        heading: 'La Société Anonyme (SA)',
        paragraphs: [
          'Réservée aux grandes entreprises nécessitant d’importants capitaux (ex. banques, télécoms, industries). Son capital social minimum est de 10 000 000 FCFA en zone OHADA (37 000 € en France).'
        ]
      }
    ],
    definitions: [
      { term: 'Personnalité morale', meaning: 'Existence juridique propre d’une société distincte de celle de ses associés, acquise dès son immatriculation.' },
      { term: 'Responsabilité limitée', meaning: 'Protection des associés : en cas de faillite sans faute, leurs pertes se limitent au montant de leurs apports.' },
      { term: 'RCCM', meaning: 'Registre du Commerce et du Crédit Mobilier (équivalent du RCS en France), où toute entreprise commerciale s’immatricule.' }
    ],
    example: {
      title: 'Choix de statut d’une startup de livraison à Dakar',
      context: 'Trois amis ingénieurs veulent créer « DakarExpress », lever des fonds auprès d’investisseurs et protéger leurs biens personnels.',
      data: [
        { label: 'Nombre de fondateurs', value: '3 associés' },
        { label: 'Besoin de souplesse', value: 'Élevé (entrée d’investisseurs)' },
        { label: 'Statut adapté', value: 'SAS (ou SARL si gestion classique)' }
      ],
      conclusion: 'L’entreprise individuelle est impossible à trois. La SAS leur permet d’accueillir facilement des investisseurs tout en limitant leur risque.'
    },
    takeaways: [
      'EI = 1 seule personne, formalités très simples.',
      'SARL = encadrée par la loi, idéale pour PME, responsabilité limitée.',
      'SAS = grande liberté statutaire, prisée des startups.',
      'SA = grands projets et banques, capital minimum élevé.',
      'L’immatriculation (RCCM / RCS) donne naissance à la personnalité morale.'
    ],
    quizQuestions: [
      { id: 'c-droit2-1', subjectId: 'droit', question: 'Trois associés créent une SARL avec 1 000 000 FCFA chacun. En cas de faillite sans faute, combien risque chaque associé ?', options: ['1 000 000 FCFA maximum', 'Tous ses biens personnels', 'Rien du tout', '10 000 000 FCFA'], correctIndex: 0, explanation: 'En SARL, la responsabilité est limitée au montant des apports.' },
      { id: 'c-droit2-2', subjectId: 'droit', question: 'Quelle forme est réservée à un seul dirigeant sans créer de société ?', options: ['Entreprise individuelle (EI)', 'SA', 'SARL pluripersonnelle', 'GIE'], correctIndex: 0, explanation: 'L’EI permet d’entreprendre seul sans personnalité morale distincte.' },
      { id: 'c-droit2-3', subjectId: 'droit', question: 'Quelle forme offre la plus grande liberté pour organiser le pouvoir entre associés ?', options: ['La SAS', 'L’EI', 'L’association sportive', 'Le syndicat'], correctIndex: 0, explanation: 'Les statuts de la SAS laissent une large liberté d’organisation aux associés.' },
      { id: 'c-droit2-4', subjectId: 'droit', question: 'À quel registre doit s’immatriculer une société commerciale au Sénégal ?', options: ['Le RCCM', 'Le registre des étudiants', 'La liste électorale', 'Le carnet de santé'], correctIndex: 0, explanation: 'L’immatriculation au RCCM confère la personnalité morale.' },
      { id: 'c-droit2-5', subjectId: 'droit', question: 'Quelle société convient le mieux à une grande banque nationale ?', options: ['Une SA (Société Anonyme)', 'Une micro-entreprise', 'Une EI', 'Un club de lecture'], correctIndex: 0, explanation: 'La SA est adaptée aux grandes entreprises collectant d’importants capitaux.' }
    ]
  },
  {
    id: 'droit-ch3',
    subjectId: 'droit',
    order: 3,
    title: 'Les contrats',
    readTimeMinutes: 5,
    objectives: [
      'Connaître les conditions de validité d’un contrat',
      'Identifier les trois vices du consentement (erreur, dol, violence)',
      'Comprendre les conséquences de l’inexécution d’un contrat'
    ],
    sections: [
      {
        heading: 'Les 3 conditions de validité',
        paragraphs: [
          'Pour qu’un contrat (vente, bail commercial, travail) soit valable, il faut : un consentement libre et éclairé des deux parties, la capacité juridique de contracter (majeur non protégé), et un objet/contenu licite et déterminé.'
        ]
      },
      {
        heading: 'Les vices du consentement',
        paragraphs: [
          'Si une partie s’est trompée sur une qualité essentielle (erreur), a été volontairement trompée par un mensonge (dol), ou forcée sous la menace (violence), elle peut demander l’annulation du contrat devant le juge.'
        ]
      }
    ],
    definitions: [
      { term: 'Contrat synallagmatique', meaning: 'Contrat qui crée des obligations réciproques pour les deux parties (ex. le vendeur livre, l’acheteur paie).' },
      { term: 'Dol', meaning: 'Manœuvre frauduleuse (mensonge, dissimulation volontaire) visant à tromper l’autre partie pour la faire signer.' },
      { term: 'Force majeure', meaning: 'Événement imprévisible, irrésistible et extérieur qui dispense une partie d’exécuter son obligation.' }
    ],
    example: {
      title: 'Achat d’un véhicule utilitaire d’occasion à Thiès',
      context: 'Un vendeur trafique le compteur kilométrique pour afficher 40 000 km au lieu de 190 000 km et vendre le véhicule 4 500 000 FCFA à une PME.',
      data: [
        { label: 'Prix payé', value: '4 500 000 FCFA' },
        { label: 'Anomalie', value: 'Compteur volontairement falsifié' },
        { label: 'Qualification juridique', value: 'Dol (vice du consentement)' }
      ],
      conclusion: 'La PME peut demander la nullité de la vente, le remboursement des 4 500 000 FCFA et des dommages-intérêts.'
    },
    takeaways: [
      'Un contrat valable exige : consentement, capacité et contenu licite.',
      'Les 3 vices du consentement : erreur, dol et violence.',
      'Le contrat oblige les parties comme la loi.',
      'L’inexécution fautive entraîne résolution, exécution forcée ou dommages-intérêts.',
      'La force majeure exonère de responsabilité.'
    ],
    quizQuestions: [
      { id: 'c-droit3-1', subjectId: 'droit', question: 'Un vendeur cache volontairement un grave défaut moteur pour conclure la vente. C’est :', options: ['Un dol', 'Une force majeure', 'Un bonus commercial', 'Un amortissement'], correctIndex: 0, explanation: 'La dissimulation volontaire pour tromper l’acheteur constitue un dol.' },
      { id: 'c-droit3-2', subjectId: 'droit', question: 'Laquelle n’est PAS une condition de validité d’un contrat ?', options: ['Consentement libre et éclairé', 'Capacité juridique', 'Contenu licite', 'Être imprimé sur papier vert'], correctIndex: 3, explanation: 'La couleur du papier n’a aucune valeur juridique ; seul le fond compte.' },
      { id: 'c-droit3-3', subjectId: 'droit', question: 'Un contrat de vente où le vendeur livre et le client paie est appelé :', options: ['Synallagmatique', 'Unilatéral', 'Gratuit', 'Fictif'], correctIndex: 0, explanation: 'Chaque partie a une obligation envers l’autre.' },
      { id: 'c-droit3-4', subjectId: 'droit', question: 'Quelle condition définit un cas de force majeure ?', options: ['Imprévisible, irrésistible et extérieur', 'Un simple oubli du livreur', 'Une hausse normale de prix', 'Un retard de réveil'], correctIndex: 0, explanation: 'La force majeure doit échapper totalement au contrôle de la partie.' },
      { id: 'c-droit3-5', subjectId: 'droit', question: 'Que peut demander un acheteur victime d’un dol ?', options: ['La nullité du contrat et remboursement', 'Rien, il doit accepter', 'Payer le double', 'Fournir un second chèque'], correctIndex: 0, explanation: 'Un vice du consentement ouvre droit à la nullité relative du contrat.' }
    ]
  },
  {
    id: 'droit-ch4',
    subjectId: 'droit',
    order: 4,
    title: 'La responsabilité de l’entreprise',
    readTimeMinutes: 4,
    objectives: [
      'Distinguer responsabilité civile contractuelle et délictuelle',
      'Connaître les 3 conditions pour obtenir réparation (faute, dommage, lien causal)',
      'Différencier responsabilité civile et responsabilité pénale'
    ],
    sections: [
      {
        heading: 'Responsabilité civile : réparer un dommage',
        paragraphs: [
          'Elle oblige l’auteur d’un dommage à le réparer (souvent par une indemnisation financière). Elle est contractuelle lorsqu’elle résulte d’un contrat mal exécuté, et délictuelle lorsqu’il n’existe aucun contrat entre l’auteur et la victime.'
        ]
      },
      {
        heading: 'Responsabilité pénale : sanctionner une infraction',
        paragraphs: [
          'Lorsque l’entreprise commet une infraction grave (fraude alimentaire, travail dissimulé, faux en écriture), la responsabilité pénale s’ajoute : amende versée à l’État, peine de prison pour le dirigeant ou fermeture.'
        ]
      }
    ],
    definitions: [
      { term: 'Lien de causalité', meaning: 'Preuve que c’est bien le fait reproché qui a directement provoqué le dommage subi.' },
      { term: 'Dommages-intérêts', meaning: 'Somme d’argent versée à la victime pour compenser le préjudice matériel, corporel ou moral.' }
    ],
    example: {
      title: 'Livraison défectueuse d’un traiteur à Dakar',
      context: 'Un traiteur ne respecte pas la chaîne du froid pour un mariage, entraînant une intoxication de plusieurs invités et l’annulation du paiement.',
      data: [
        { label: 'Preuve de faute', value: 'Rupture de la chaîne du froid' },
        { label: 'Dommages', value: 'Frais médicaux + préjudice moral' },
        { label: 'Assurance utile', value: 'RC Professionnelle (RCP)' }
      ],
      conclusion: 'Une assurance responsabilité civile professionnelle est indispensable pour éviter qu’un seul sinistre ne mette la PME en faillite.'
    },
    takeaways: [
      'Civile = réparer le dommage subi par une victime.',
      'Pénale = punir une infraction à la loi (amende, prison).',
      '3 preuves requises : fait générateur/faute, dommage et lien de causalité.',
      'Contractuelle = lié à un contrat ; délictuelle = hors contrat.',
      'Souscrire une assurance RC Professionnelle protège la trésorerie.'
    ],
    quizQuestions: [
      { id: 'c-droit4-1', subjectId: 'droit', question: 'Quel est l’objectif principal de la responsabilité civile ?', options: ['Réparer le dommage causé à la victime', 'Mettre tout le monde en prison', 'Collecter la TVA', 'Augmenter le capital social'], correctIndex: 0, explanation: 'La responsabilité civile vise à indemniser ou remettre en état la victime.' },
      { id: 'c-droit4-2', subjectId: 'droit', question: 'Un camion de livraison abîme par erreur la voiture garée d’un inconnu. De quelle responsabilité s’agit-il ?', options: ['Délictuelle', 'Contractuelle', 'Fiscale', 'Comptable'], correctIndex: 0, explanation: 'Aucun contrat ne relie l’entreprise à cet inconnu : c’est la responsabilité délictuelle.' },
      { id: 'c-droit4-3', subjectId: 'droit', question: 'Quel élément n’est PAS requis pour engager la responsabilité civile ?', options: ['Un dommage certain', 'Un fait générateur', 'Un lien de causalité', 'Un contrat de mariage'], correctIndex: 3, explanation: 'Il faut la triade : faute/fait générateur, dommage et lien de causalité.' },
      { id: 'c-droit4-4', subjectId: 'droit', question: 'Une fraude fiscale grave engage en plus quelle responsabilité ?', options: ['La responsabilité pénale', 'La responsabilité sportive', 'Aucune', 'La responsabilité scolaire'], correctIndex: 0, explanation: 'Toute infraction à l’ordre public expose à des sanctions pénales.' },
      { id: 'c-droit4-5', subjectId: 'droit', question: 'Comment une PME se protège-t-elle financièrement contre les accidents causés aux clients ?', options: ['Avec une assurance RC Professionnelle', 'En refusant les factures', 'En fermant la caisse', 'En changeant de logo'], correctIndex: 0, explanation: 'L’assurance RC prend en charge les indemnisations couvertes par le contrat.' }
    ]
  },

  // =========================================================================
  // BANQUES ET CRÉDIT (4 modules complets issus du cours DUT1)
  // =========================================================================
  ...BANQUES_CHAPTERS
];
