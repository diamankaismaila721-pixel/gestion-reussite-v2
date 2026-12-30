import { CourseChapter } from '../../types';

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
  // BANQUES ET CRÉDIT (4 chapitres)
  // =========================================================================
  {
    id: 'banq-ch1',
    subjectId: 'banques',
    order: 1,
    title: 'Le rôle des banques',
    readTimeMinutes: 4,
    objectives: [
      'Identifier les 3 fonctions clés d’une banque commerciale',
      'Comprendre le principe de l’intermédiation financière',
      'Connaître les principaux moyens de paiement professionnels'
    ],
    sections: [
      {
        heading: 'Collecter l’épargne et financer l’économie',
        paragraphs: [
          'Les banques (ex. CBAO, SGBS, BOA, Ecobank au Sénégal) jouent le rôle d’intermédiaire : elles reçoivent les dépôts des clients qui ont un excédent d’argent et prêtent une partie de ces ressources aux ménages et PME qui ont besoin de financement.'
        ]
      },
      {
        heading: 'Gérer les moyens de paiement',
        paragraphs: [
          'Les banques assurent la sécurité et la rapidité des échanges grâce aux virements, cartes bancaires, chèques, effets de commerce et interconnexions mobile money.'
        ]
      }
    ],
    definitions: [
      { term: 'Intermédiation bancaire', meaning: 'Activité consistant à mettre en relation indirectement des épargnants (prêteurs) et des emprunteurs via le bilan de la banque.' },
      { term: 'Marge d’intérêt', meaning: 'Différence entre les intérêts perçus sur les crédits accordés et les intérêts versés sur les dépôts.' }
    ],
    example: {
      title: 'Transformation de l’épargne en crédit PME',
      context: 'Une banque rémunère un dépôt à terme à 4 % par an et prête cette somme à une boulangerie de Dakar à 9 % par an.',
      data: [
        { label: 'Dépôt client', value: '5 000 000 FCFA à 4 %' },
        { label: 'Prêt boulangerie', value: '5 000 000 FCFA à 9 %' }
      ],
      calculation: [
        'Intérêts reçus = 450 000 FCFA | Intérêts versés = 200 000 FCFA',
        'Marge brute d’intérêt = 250 000 FCFA'
      ],
      conclusion: 'Cette marge couvre les frais de fonctionnement de la banque et le risque d’impayé.'
    },
    takeaways: [
      '3 rôles : collecter les dépôts, accorder des crédits, gérer les paiements.',
      'La banque transforme des dépôts courts en crédits parfois longs.',
      'Elle se rémunère via la marge d’intérêt et les commissions de service.',
      'Un compte professionnel sépare les flux de l’entreprise et du dirigeant.',
      'Les virements et paiements électroniques réduisent les risques liés aux espèces.'
    ],
    quizQuestions: [
      { id: 'c-banq1-1', subjectId: 'banques', question: 'Comment s’appelle la différence entre les intérêts reçus sur les prêts et ceux versés aux épargnants ?', options: ['La TVA', 'La marge d’intérêt', 'Le stock moyen', 'L’amortissement'], correctIndex: 1, explanation: 'La marge d’intérêt est la principale source de revenus d’une banque classique.' },
      { id: 'c-banq1-2', subjectId: 'banques', question: 'Quelle activité ne relève PAS d’une banque commerciale ?', options: ['Ouvrir des comptes courants', 'Accorder des crédits', 'Voter les lois au Parlement', 'Traiter des virements'], correctIndex: 2, explanation: 'Les lois sont votées par le Parlement, pas par les banques.' },
      { id: 'c-banq1-3', subjectId: 'banques', question: 'Pourquoi conseille-t-on à une boutique d’ouvrir un compte bancaire dédié ?', options: ['Pour séparer clairement finances pro et perso', 'Pour éviter toute comptabilité', 'Pour ne plus payer d’impôts', 'C’est plus joli'], correctIndex: 0, explanation: 'La séparation facilite le suivi de trésorerie et les vérifications comptables.' },
      { id: 'c-banq1-4', subjectId: 'banques', question: 'Quel moyen de paiement offre une preuve écrite et sécurisée entre entreprises ?', options: ['Le virement bancaire', 'Un billet non signé', 'Une promesse orale', 'Un SMS'], correctIndex: 0, explanation: 'Le virement laisse une trace comptable vérifiable sur les relevés.' },
      { id: 'c-banq1-5', subjectId: 'banques', question: 'Quel risque principal supporte une banque lorsqu’elle prête de l’argent ?', options: ['Le risque de non-remboursement (défaut)', 'Le risque de pluie', 'Le risque d’absence de clients', 'Aucun risque'], correctIndex: 0, explanation: 'C’est le risque de crédit : si l’emprunteur fait faillite, la banque peut perdre la somme.' }
    ]
  },
  {
    id: 'banq-ch2',
    subjectId: 'banques',
    order: 2,
    title: 'Les types de crédit',
    readTimeMinutes: 5,
    objectives: [
      'Distinguer crédits à court terme (trésorerie) et crédits à moyen/long terme (investissement)',
      'Choisir le financement adapté à un besoin précis d’entreprise',
      'Comprendre le principe du crédit-bail (leasing)'
    ],
    sections: [
      {
        heading: 'Crédits de trésorerie (court terme)',
        paragraphs: [
          'Ils financent des besoins temporaires liés au cycle d’exploitation (décalage entre paiement fournisseur et encaissement client) : facilité de caisse (quelques jours), découvert autorisé (plusieurs semaines), et escompte commercial.'
        ]
      },
      {
        heading: 'Crédits d’investissement (moyen et long terme)',
        paragraphs: [
          'Ils financent des immobilisations durables : achat d’un local (long terme : 7 à 20 ans), machines ou véhicules (moyen terme : 2 à 7 ans). Le crédit-bail (leasing) permet aussi de louer un équipement avec option d’achat en fin de contrat.'
        ]
      }
    ],
    definitions: [
      { term: 'Facilité de caisse', meaning: 'Autorisation de compte débiteur très brève (quelques jours par mois) pour lisser un décalage ponctuel.' },
      { term: 'Découvert bancaire', meaning: 'Crédit à court terme permettant un solde négatif sur une durée plus longue que la facilité de caisse.' },
      { term: 'Crédit-bail (Leasing)', meaning: 'Location d’un bien d’équipement avec la possibilité de l’acheter à sa valeur résiduelle en fin de contrat.' }
    ],
    example: {
      title: 'Choisir le bon financement pour un restaurant à Thiès',
      context: 'Le gérant doit régler deux besoins différents cette semaine.',
      data: [
        { label: 'Besoin A : payer les salaires 4 jours avant un virement client', value: 'Facilité de caisse (court terme)' },
        { label: 'Besoin B : acheter un four industriel (8 000 000 FCFA)', value: 'Prêt moyen terme ou crédit-bail (5 ans)' }
      ],
      conclusion: 'Règle d’or financière : un besoin durable se finance avec une ressource durable ; un décalage court avec du court terme.'
    },
    takeaways: [
      'Jamais financer un achat immobilier avec un découvert bancaire.',
      'Facilité de caisse = quelques jours ; découvert = quelques semaines/mois.',
      'Crédit moyen terme (2–7 ans) pour matériel et véhicules.',
      'Crédit long terme (> 7 ans) pour bâtiments et terrains.',
      'Le crédit-bail préserve la trésorerie initiale.'
    ],
    quizQuestions: [
      { id: 'c-banq2-1', subjectId: 'banques', question: 'Quel crédit choisir pour acheter un camion de livraison utilisable 5 ans ?', options: ['Un crédit à moyen terme ou crédit-bail', 'Une facilité de caisse de 3 jours', 'Un découvert de 24h', 'Aucun crédit n’existe'], correctIndex: 0, explanation: 'Un bien durable sur 5 ans doit être financé par une ressource de durée cohérente.' },
      { id: 'c-banq2-2', subjectId: 'banques', question: 'Quelle différence distingue le découvert de la facilité de caisse ?', options: ['Le découvert dure plus longtemps', 'La facilité de caisse dure 20 ans', 'Il n’y a jamais d’intérêts sur un découvert', 'Le découvert sert à acheter des terrains'], correctIndex: 0, explanation: 'La facilité de caisse couvre un décalage de quelques jours seulement.' },
      { id: 'c-banq2-3', subjectId: 'banques', question: 'Dans un contrat de crédit-bail (leasing), que peut faire l’entreprise en fin de contrat ?', options: ['Racheter le bien grâce à l’option d’achat', 'Le vendre avant de l’avoir loué', 'Refuser toute règle', 'Ne rien décider'], correctIndex: 0, explanation: 'Le crédit-bail combine location et option d’achat finale.' },
      { id: 'c-banq2-4', subjectId: 'banques', question: 'Pourquoi les banques demandent-elles des garanties (hypothèque, caution) ?', options: ['Pour se couvrir en cas de non-remboursement', 'Pour ralentir le client', 'Pour augmenter la TVA', 'Pour supprimer les intérêts'], correctIndex: 0, explanation: 'La garantie réduit la perte potentielle si l’emprunteur fait défaut.' },
      { id: 'c-banq2-5', subjectId: 'banques', question: 'Un décalage de 5 jours avant l’encaissement d’une facture client se finance idéalement par :', options: ['Une facilité de caisse', 'Un emprunt sur 15 ans', 'Une vente du local', 'Une émission d’actions'], correctIndex: 0, explanation: 'C’est l’usage typique d’une facilité de caisse.' }
    ]
  },
  {
    id: 'banq-ch3',
    subjectId: 'banques',
    order: 3,
    title: 'Escompte et agios',
    readTimeMinutes: 5,
    objectives: [
      'Comprendre le mécanisme de l’escompte d’un effet de commerce',
      'Calculer l’escompte, les agios et la valeur nette',
      'Distinguer lettre de change et billet à ordre'
    ],
    sections: [
      {
        heading: 'Céder un effet avant l’échéance',
        paragraphs: [
          'Quand un client paie par traite (lettre de change) à 60 ou 90 jours, le fournisseur doit attendre. S’il a besoin de liquidités immédiatement, il peut négocier (escompter) l’effet auprès de sa banque.'
        ]
      },
      {
        heading: 'Ce que la banque retient : les agios',
        paragraphs: [
          'La banque avance le montant mais retient des frais appelés agios : l’escompte (intérêt calculé sur le nombre de jours restants), des commissions de service HT, et la taxe/TVA applicable aux commissions.'
        ]
      }
    ],
    definitions: [
      { term: 'Valeur nominale (V)', meaning: 'Montant exact inscrit sur la lettre de change que le client paiera à l’échéance.' },
      { term: 'Escompte commercial', meaning: 'Intérêt retenu par la banque pour rémunérer l’avance de fonds entre le jour de remise et l’échéance.' },
      { term: 'Valeur nette', meaning: 'Somme réellement versée sur le compte de l’entreprise : Valeur nominale − Agios TTC.' }
    ],
    formulas: [
      { label: 'Escompte (année commerciale 360 j)', expression: 'E = (V × t × n) ÷ 36 000' },
      { label: 'Agios TTC', expression: 'Agios = Escompte + Commissions HT + Taxes sur commissions' },
      { label: 'Valeur nette', expression: 'VN = Valeur nominale − Agios TTC' }
    ],
    example: {
      title: 'Escompte d’une traite à la banque (Dakar)',
      context: 'Une PME détient une traite de 3 600 000 FCFA échéant dans 60 jours. Elle la remet à l’escompte au taux annuel de 9 % avec une commission de 5 000 FCFA HT (taxe 17 % sur prestations bancaires : 850 FCFA).',
      data: [
        { label: 'Valeur nominale (V)', value: '3 600 000 FCFA' },
        { label: 'Taux d’escompte (t)', value: '9 %' },
        { label: 'Durée restante (n)', value: '60 jours' }
      ],
      calculation: [
        'Escompte = (3 600 000 × 9 × 60) ÷ 36 000 = 54 000 FCFA',
        'Agios totaux = 54 000 + 5 000 + 850 = 59 850 FCFA',
        'Valeur nette = 3 600 000 − 59 850 = 3 540 150 FCFA'
      ],
      conclusion: 'La PME dispose tout de suite de 3 540 150 FCFA au lieu d’attendre deux mois.'
    },
    takeaways: [
      'L’escompte transforme une créance à terme en trésorerie immédiate.',
      'Escompte = (V × t × n) ÷ 36 000.',
      'Les agios regroupent l’escompte, les commissions et les taxes sur commissions.',
      'Valeur nette = Valeur nominale − Agios.',
      'La lettre de change est émise par le fournisseur ; le billet à ordre par le client.'
    ],
    quizQuestions: [
      { id: 'c-banq3-1', subjectId: 'banques', question: 'Une traite de 1 800 000 FCFA est escomptée 30 jours à 6 %. Quel est l’escompte ?', options: ['9 000 FCFA', '18 000 FCFA', '30 000 FCFA', '6 000 FCFA'], correctIndex: 0, explanation: '(1 800 000 × 6 × 30) ÷ 36 000 = 9 000 FCFA.' },
      { id: 'c-banq3-2', subjectId: 'banques', question: 'Quelle formule donne la valeur nette versée par la banque ?', options: ['V + Agios', 'V − Agios', 'V × Agios', 'Agios ÷ V'], correctIndex: 1, explanation: 'La banque déduit ses agios de la valeur nominale de l’effet.' },
      { id: 'c-banq3-3', subjectId: 'banques', question: 'Si V = 2 000 000 FCFA et agios = 45 000 FCFA, quelle est la valeur nette ?', options: ['2 045 000 FCFA', '1 955 000 FCFA', '1 900 000 FCFA', '1 550 000 FCFA'], correctIndex: 1, explanation: '2 000 000 − 45 000 = 1 955 000 FCFA.' },
      { id: 'c-banq3-4', subjectId: 'banques', question: 'Qui émet une lettre de change (traite) ?', options: ['Le fournisseur (créancier)', 'La banque centrale', 'L’inspection du travail', 'Le client seul'], correctIndex: 0, explanation: 'Le créancier tire la lettre de change sur son débiteur.' },
      { id: 'c-banq3-5', subjectId: 'banques', question: 'Plus le nombre de jours avant l’échéance est grand, plus l’escompte est :', options: ['Élevé', 'Faible', 'Nul', 'Négatif'], correctIndex: 0, explanation: 'L’escompte est proportionnel à la durée d’avance de trésorerie.' }
    ]
  },
  {
    id: 'banq-ch4',
    subjectId: 'banques',
    order: 4,
    title: 'L’emprunt et le tableau d’amortissement',
    readTimeMinutes: 5,
    objectives: [
      'Comprendre la composition d’une annuité (intérêt + amortissement)',
      'Lire et compléter les lignes d’un tableau d’amortissement constant',
      'Calculer le capital restant dû après une période'
    ],
    sections: [
      {
        heading: 'Anatomie d’une échéance de prêt',
        paragraphs: [
          'À chaque échéance (mensuelle ou annuelle), l’entreprise paie une annuité composée de deux parts : les intérêts (rémunération de la banque calculée sur le capital restant dû) et l’amortissement (remboursement d’une fraction du capital emprunté).'
        ]
      },
      {
        heading: 'Amortissement constant vs annuité constante',
        paragraphs: [
          'Dans un prêt à amortissement constant, la part de capital remboursée est identique chaque année (C0 ÷ n) : les intérêts et donc les annuités diminuent progressivement. Dans un prêt à annuités constantes, la somme payée est fixe chaque période.'
        ]
      }
    ],
    definitions: [
      { term: 'Capital restant dû', meaning: 'Partie du prêt qu’il reste encore à rembourser à la banque au début d’une période donnée.' },
      { term: 'Amortissement du capital', meaning: 'Part de l’annuité qui réduit effectivement la dette (distinct de l’amortissement comptable d’un bien).' }
    ],
    formulas: [
      { label: 'Relation de l’annuité', expression: 'Annuité = Amortissement + Intérêts' },
      { label: 'Intérêts de la période', expression: 'Intérêts = Capital restant dû × Taux' },
      { label: 'Amortissement constant', expression: 'A = Capital emprunté ÷ Nombre de périodes' }
    ],
    example: {
      title: 'Prêt de 4 000 000 FCFA sur 4 ans (amortissement constant)',
      context: 'Une imprimerie à Dakar emprunte 4 000 000 FCFA à 8 % l’an, remboursable en 4 amortissements constants.',
      data: [
        { label: 'Amortissement annuel (constant)', value: '4 000 000 ÷ 4 = 1 000 000 FCFA' },
        { label: 'Année 1 — Intérêt (8 % de 4 M)', value: '320 000 FCFA → Annuité : 1 320 000 FCFA' },
        { label: 'Année 2 — Intérêt (8 % de 3 M)', value: '240 000 FCFA → Annuité : 1 240 000 FCFA' }
      ],
      calculation: [
        'Capital restant dû fin Année 1 = 4 000 000 − 1 000 000 = 3 000 000 FCFA',
        'Capital restant dû fin Année 2 = 3 000 000 − 1 000 000 = 2 000 000 FCFA'
      ],
      conclusion: 'Chaque année, la dette baisse d’un million et les intérêts baissent de 80 000 FCFA.'
    },
    takeaways: [
      'Annuité = Intérêts + Amortissement du capital.',
      'Les intérêts sont toujours calculés sur le capital restant dû en début de période.',
      'En amortissement constant, l’amortissement = C0 ÷ n.',
      'Le capital restant dû diminue uniquement du montant de l’amortissement (pas des intérêts).',
      'En fin de dernière échéance, le capital restant dû vaut exactement 0.'
    ],
    quizQuestions: [
      { id: 'c-banq4-1', subjectId: 'banques', question: 'Une annuité vaut 1 200 000 FCFA dont 200 000 FCFA d’intérêts. Quel est l’amortissement du capital ?', options: ['1 400 000 FCFA', '1 000 000 FCFA', '200 000 FCFA', '600 000 FCFA'], correctIndex: 1, explanation: 'Amortissement = Annuité − Intérêts = 1 000 000 FCFA.' },
      { id: 'c-banq4-2', subjectId: 'banques', question: 'Sur quelle base calcule-t-on les intérêts de la 2e année d’un emprunt ?', options: ['Le capital restant dû en début d’année 2', 'La somme des annuités', 'La TVA', 'Le capital déjà remboursé'], correctIndex: 0, explanation: 'On ne paie des intérêts que sur l’argent qu’on doit encore.' },
      { id: 'c-banq4-3', subjectId: 'banques', question: 'Dans un prêt de 5 000 000 FCFA sur 5 ans à amortissement constant, que vaut chaque amortissement ?', options: ['500 000 FCFA', '1 000 000 FCFA', '5 000 000 FCFA', '250 000 FCFA'], correctIndex: 1, explanation: '5 000 000 ÷ 5 = 1 000 000 FCFA par an.' },
      { id: 'c-banq4-4', subjectId: 'banques', question: 'À la fin de la dernière année de remboursement, le capital restant dû vaut :', options: ['0', 'La moitié du prêt', 'Les intérêts totaux', 'Le montant initial'], correctIndex: 0, explanation: 'Tout le capital emprunté a été amorti.' },
      { id: 'c-banq4-5', subjectId: 'banques', question: 'En amortissement constant, comment évoluent les intérêts d’année en année ?', options: ['Ils diminuent', 'Ils augmentent', 'Ils restent figés', 'Ils doublent'], correctIndex: 0, explanation: 'Le capital restant dû diminue à chaque période, donc les intérêts aussi.' }
    ]
  }
];
