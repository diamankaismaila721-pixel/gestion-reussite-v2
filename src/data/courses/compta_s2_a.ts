import { CourseChapter } from '../../types';

export const COMPTA_S2_A: CourseChapter[] = [
  {
    id: 'cg-s2-6',
    subjectId: 'comptabilite',
    order: 6,
    semester: 2,
    title: 'Le rapprochement bancaire',
    readTimeMinutes: 17,
    introduction:
      'En fin de mois, vous ouvrez votre compte comptable 521 Banques locales et vous comparez son solde au relevé envoyé par votre banque (CBAO, SGBS, BOA, Ecobank…). Presque toujours, les deux chiffres sont différents ! Est-ce un vol ou une erreur de calcul ? Pas forcément : il s’agit le plus souvent de décalages normaux dans le temps. L’état de rapprochement bancaire est l’outil indispensable pour réconcilier les deux documents, vérifier la fiabilité de la trésorerie et passer les écritures manquantes.',
    objectives: [
      'Identifier toutes les causes d’écart entre le compte 521 et le relevé bancaire',
      'Expliquer la réciprocité des comptes (débit 521 = crédit relevé)',
      'Construire un état de rapprochement bancaire à deux colonnes équilibrées',
      'Passer uniquement les écritures de régularisation concernant le compte 521'
    ],
    sections: [
      {
        heading: 'I. Principe de réciprocité et causes d’écarts',
        paragraphs: [
          'L’entreprise et sa banque enregistrent exactement les mêmes opérations, mais chacune les regarde de son propre point de vue. Pour l’entreprise, l’argent déposé en banque est une créance (un actif, compte 521) : il augmente au Débit et diminue au Crédit.',
          'Pour la banque, ce même argent est une dette envers son client (elle doit le rembourser sur demande) : il augmente au Crédit du relevé et diminue au Débit du relevé. On dit que les deux comptes sont réciproques : leurs soldes doivent normalement être égaux et de sens inverses.'
        ],
        subsections: [
          {
            title: '1. Décalages enregistrés chez l’entreprise mais pas encore à la banque',
            paragraphs: [
              'Chèques émis aux fournisseurs (chèques en circulation) : dès que la PME signe un chèque, elle crédite 521. Mais le fournisseur peut attendre 5 ou 15 jours avant de le déposer à sa banque.',
              'Dépôts d’espèces ou remises de chèques en transit : enregistrés en fin de mois dans 521, mais pas encore crédités sur le relevé officiel en raison des délais bancaires.'
            ]
          },
          {
            title: '2. Opérations connues sur le relevé mais absentes du compte 521',
            paragraphs: [
              'Frais bancaires, commissions, agios et intérêts débiteurs prélevés automatiquement par la banque (631 / 671).',
              'Virements reçus directement de clients sur le compte bancaire sans avis préalable (411).',
              'Domiciliations automatiques (factures Senelec, Sonatel, remboursement d’échéance d’emprunt 162) ou intérêts créditeurs de placement (771).',
              'Impayés (chèque client rejeté faute de provision) : la banque annule le crédit initial et prélève des frais.'
            ]
          },
          {
            title: '3. Erreurs matérielles éventuelles',
            paragraphs: [
              'Il arrive aussi qu’un chèque soit saisi 185 000 FCFA au lieu de 158 000 FCFA dans la comptabilité, ou que la banque impute par erreur un chèque d’une autre société. Le pointage (lettrage) ligne à ligne permet de détecter instantanément ces anomalies.'
            ]
          }
        ]
      },
      {
        heading: 'II. Méthode de construction de l’état de rapprochement',
        paragraphs: [
          'L’état de rapprochement est un tableau extra-comptable (brouillon officiel archivé avec les relevés) construit en quatre étapes simples.'
        ],
        subsections: [
          {
            title: '1. Les 4 étapes infaillibles',
            paragraphs: [
              'Étape 1 : vérifier l’égalité des soldes initiaux (ou partir du rapprochement du mois précédent).',
              'Étape 2 : pointer (cocher) toutes les sommes identiques qui figurent à la fois dans le compte 521 (au Débit) et sur le relevé (au Crédit), puis inversement (Crédit 521 et Débit relevé).',
              'Étape 3 : inscrire uniquement les montants NON pointés dans le tableau de rapprochement : ce qui est oublié dans 521 va du côté « Compte 521 tenu par l’entreprise » ; ce qui est en attente à la banque va du côté « Relevé bancaire ».',
              'Étape 4 : calculer le solde rapproché de chaque côté. Les deux soldes finaux DOIVENT être strictement égaux et de sens opposés (ex. 521 débiteur = Relevé créditeur).'
            ]
          }
        ]
      },
      {
        heading: 'III. Les écritures de régularisation après rapprochement',
        paragraphs: [
          'Attention à une règle d’or absolue en comptabilité : l’entreprise ne tient que sa propre comptabilité, jamais celle de la banque !',
          'Par conséquent, on passe des écritures au livre-journal UNIQUEMENT pour les éléments inscrits dans la partie « Compte 521 tenu par l’entreprise » (frais, agios, virements reçus, prélèvements, chèques impayés, corrections d’erreurs internes). On ne passe AUCUNE écriture pour les éléments du côté relevé bancaire (chèques fournisseurs non encaissés, dépôts en transit).'
        ],
        subsections: [
          {
            title: '1. Vérification finale du compte 521',
            paragraphs: [
              'Une fois les écritures de régularisation reportées dans le grand-livre, le nouveau solde réel du compte 521 doit exactement correspondre au solde rapproché trouvé dans l’état de rapprochement. C’est la trésorerie véritablement disponible.'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'État de rapprochement bancaire',
        meaning: 'Tableau mensuel de contrôle qui réconcilie le solde du compte 521 de l’entreprise et le solde du relevé envoyé par la banque.'
      },
      {
        term: 'Réciprocité des comptes',
        meaning: 'Relation en miroir entre 521 et le relevé bancaire : un mouvement au Débit de 521 correspond à un mouvement au Crédit du relevé (et inversement).'
      },
      {
        term: 'Chèque en circulation',
        meaning: 'Chèque déjà remis à un fournisseur et crédité dans 521, mais pas encore présenté à l’encaissement sur le relevé bancaire.'
      },
      {
        term: 'Pointage (lettrage)',
        meaning: 'Opération consistant à cocher face à face les montants identiques présents sur les deux documents afin d’isoler uniquement les écarts.'
      },
      {
        term: 'Agios bancaires',
        meaning: 'Ensemble des frais, commissions (631) et intérêts débiteurs (671/674) prélevés par la banque lors d’un découvert ou d’une opération.'
      }
    ],
    formulas: [
      {
        label: 'Solde rapproché côté Compte 521 (entreprise)',
        expression: 'SR(521) = Solde avant 521 + Encaissements oubliés − Décaissements oubliés',
        note: 'Exemples d’ajouts : virement client reçu, intérêts créditeurs. Exemples de retraits : frais 631, chèque impayé, domiciliation Senelec.',
        symbols: [
          { symbol: 'SR(521)', meaning: 'Solde rapproché réel du compte 521 après régularisation' }
        ]
      },
      {
        label: 'Solde rapproché côté Relevé bancaire',
        expression: 'SR(Relevé) = Solde relevé + Dépôts en transit − Chèques non encaissés',
        note: 'Pour un solde créditeur normal sur le relevé. Si le relevé est débiteur (découvert), inverser les signes.',
        symbols: [
          { symbol: 'SR(Relevé)', meaning: 'Solde corrigé du relevé bancaire' }
        ]
      },
      {
        label: 'Condition de validation',
        expression: 'SR(521) débiteur = SR(Relevé) créditeur',
        note: 'Tout écart restant indique une erreur de pointage, de signe ou de calcul.',
        symbols: [
          { symbol: 'Égalité', meaning: 'Preuve que tous les décalages entre l’entreprise et la banque sont identifiés' }
        ]
      }
    ],
    syscohadaAccounts: [
      '162 Emprunts et dettes auprès des établissements de crédit',
      '401 Fournisseurs, dettes en compte',
      '411 Clients',
      '521 Banques locales',
      '631 Frais bancaires',
      '671 Intérêts des emprunts',
      '771 Intérêts de prêts et créances diverses / placements'
    ],
    journalEntries: [
      {
        title: 'Écriture 1 : Frais et commissions découverts sur le relevé bancaire',
        description: 'Frais de tenue de compte et commissions prélevés d’office : 18 500 FCFA.',
        rows: [
          { date: '31/03', account: '631', label: 'Frais bancaires', debit: '18 500' },
          { date: '31/03', account: '521', label: 'Banques locales', credit: '18 500' }
        ]
      },
      {
        title: 'Écriture 2 : Virement direct d’un client non encore enregistré',
        description: 'Le client « Diouf Distribution » a viré 320 000 FCFA sans prévenir le service comptable.',
        rows: [
          { date: '31/03', account: '521', label: 'Banques locales', debit: '320 000' },
          { date: '31/03', account: '411', label: 'Clients', credit: '320 000' }
        ]
      },
      {
        title: 'Écriture 3 : Prélèvement mensuel d’un emprunt (capital + intérêts)',
        description: 'Échéance CBAO prélevée automatiquement : 200 000 FCFA en principal (162) + 35 000 FCFA d’intérêts (671).',
        rows: [
          { date: '31/03', account: '162', label: 'Emprunts bancaires (amortissement capital)', debit: '200 000' },
          { date: '31/03', account: '671', label: 'Intérêts des emprunts', debit: '35 000' },
          { date: '31/03', account: '521', label: 'Banques locales', credit: '235 000' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Exemple 1 : Rapprochement bancaire fin mars (PME à Plateau, Dakar)',
        statement:
          'Solde 521 débiteur = 1 200 000 FCFA. Solde relevé créditeur = 1 651 500 FCFA. Éléments non pointés : chèque fournisseur non encore encaissé (150 000), virement client non enregistré (320 000), frais bancaires (18 500). Établir les soldes rapprochés.',
        steps: [
          'Côté Compte 521 : 1 200 000 + 320 000 (virement client) − 18 500 (frais) = 1 501 500 FCFA (débiteur).',
          'Côté Relevé bancaire : 1 651 500 − 150 000 (chèque fournisseur en attente) = 1 501 500 FCFA (créditeur).'
        ],
        result: 'Accord parfait à 1 501 500 FCFA. Écritures uniquement pour 320 000 (virement) et 18 500 (frais).'
      },
      {
        title: 'Exemple 2 : Dépôt d’espèces en transit et chèque impayé',
        statement:
          'Au 30 juin, le 521 affiche 850 000 (D) et le relevé 620 000 (C). Écarts : dépôt espèces du 30/06 non crédité sur relevé (200 000), chèque client revenu impayé (90 000) avec frais de rejet (10 000), chèque fournisseur non encaissé (70 000). Vérifier.',
        steps: [
          'Côté 521 : 850 000 − 90 000 (impayé) − 10 000 (frais rejet) = 750 000 FCFA (débiteur).',
          'Côté Relevé : 620 000 + 200 000 (dépôt en transit) − 70 000 (chèque non encaissé) = 750 000 FCFA (créditeur).'
        ],
        result: 'Les deux soldes concordent à 750 000 FCFA ! (Impayé : D 411 90 000, D 631 10 000 / C 521 100 000 — ou refacturation des frais au client).'
      },
      {
        title: 'Exemple 3 : Erreur de saisie comptable détectée par rapprochement',
        statement:
          'Un chèque de règlement fournisseur d’un montant réel de 275 000 FCFA (débité correctement sur le relevé) a été saisi par erreur pour 257 000 FCFA au crédit du compte 521. Quelle correction passer ?',
        steps: [
          'Écart = 275 000 − 257 000 = 18 000 FCFA (erreur classique de transposition : multiple de 9 !).',
          'Le compte 521 n’a pas été assez crédité de 18 000 FCFA (et 401 pas assez débité).'
        ],
        result: 'Écriture corrective : Débit 401 Fournisseurs 18 000 / Crédit 521 Banques locales 18 000.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Passer des écritures comptables pour les chèques fournisseurs non encore encaissés',
        why: 'On croit qu’il faut « tout enregistrer » ce qui figure dans le tableau de rapprochement.',
        tip: 'Ces chèques sont DÉJÀ dans le compte 521 ! Passer une écriture les compterait en double.'
      },
      {
        mistake: 'Inverser le sens des opérations sur le relevé bancaire',
        why: 'On applique le réflexe Débit = entrée, alors que sur le relevé bancaire Crédit = entrée.',
        tip: 'Rappelez-vous : sur votre relevé personnel, votre salaire apparaît au Crédit, vos achats au Débit.'
      },
      {
        mistake: 'Oublier d’enregistrer la partie intérêts (671) lors d’un prélèvement d’emprunt',
        why: 'On passe tout le montant prélevé dans 162.',
        tip: 'Le remboursement du capital va en 162 (dette réduite) et les intérêts vont en 671 (charge financière).'
      }
    ],
    tdExercise: {
      title: 'TD 6 : État de rapprochement de la PME « Dakar Imprim » (30 avril N)',
      scenario:
        'Au 30 avril N, avant rapprochement, le compte 521 Banques locales présente un solde débiteur de 2 150 000 FCFA. Le relevé bancaire SGBS affiche un solde créditeur de 2 412 000 FCFA. Après pointage, les opérations non concordantes sont :',
      data: [
        { label: 'Chèque n° 412 remis au fournisseur « Papier Plus » (non encaissé)', value: '380 000 FCFA' },
        { label: 'Chèque n° 415 remis à l’imprimeur partenaire (non encaissé)', value: '140 000 FCFA' },
        { label: 'Remise d’espèces du 30/04 (non encore portée sur le relevé)', value: '250 000 FCFA' },
        { label: 'Virement direct du client « Cabinet Ba » (absent du 521)', value: '160 000 FCFA' },
        { label: 'Domiciliation facture Sonatel (absente du 521)', value: '85 000 FCFA' },
        { label: 'Frais de tenue de compte et commissions (absents du 521)', value: '23 000 FCFA' },
        { label: 'Chèque client « Studio K » revenu impayé (absent du 521)', value: '60 000 FCFA' }
      ],
      questions: [
        '1. Construire l’état de rapprochement bancaire au 30 avril N (côté 521 et côté Relevé).',
        '2. Vérifier l’égalité exacte des deux soldes rapprochés.',
        '3. Passer au livre-journal toutes les écritures de régularisation nécessaires au 30 avril N.',
        '4. Justifier pourquoi les chèques n° 412 et 415 ne donnent lieu à aucune écriture.'
      ],
      correction: [
        '1. Côté Compte 521 (entreprise) : Solde initial (D) = 2 150 000 ; (+) Virement client Ba = +160 000 ; (−) Domiciliation Sonatel = −85 000 ; (−) Frais bancaires = −23 000 ; (−) Chèque impayé Studio K = −60 000. Solde rapproché 521 = 2 142 000 FCFA (débiteur).',
        '2. Côté Relevé bancaire : Solde initial (C) = 2 412 000 ; (+) Remise d’espèces du 30/04 = +250 000 ; (−) Chèque n° 412 = −380 000 ; (−) Chèque n° 415 = −140 000. Solde rapproché Relevé = 2 412 000 + 250 000 − 520 000 = 2 142 000 FCFA (créditeur). Accord parfait à 2 142 000 FCFA !',
        '3. Écritures de régularisation au 30/04 : (a) Virement client : D 521 160 000 / C 411 160 000 ; (b) Sonatel : D 628 Frais de télécommunications 85 000 / C 521 85 000 ; (c) Frais bancaires : D 631 23 000 / C 521 23 000 ; (d) Impayé : D 411 60 000 / C 521 60 000.',
        '4. Les chèques n° 412 et 415 ont déjà été crédités dans le compte 521 lors de leur émission : c’est la banque qui ne les a pas encore enregistrés. On ne les repasse donc jamais en comptabilité.'
      ]
    },
    example: {
      title: 'Rapprochement bancaire fin mars (PME à Plateau, Dakar)',
      context:
        'Compte 521 débiteur = 1 200 000 FCFA ; relevé créditeur = 1 651 500 FCFA. Écarts : chèque non encaissé (150 000), virement client (320 000) et frais (18 500).',
      conclusion: 'Les deux soldes rapprochés concordent exactement à 1 501 500 FCFA.'
    },
    takeaways: [
      'Le compte 521 (entreprise) et le relevé bancaire sont réciproques : Débit 521 ↔ Crédit relevé.',
      'Un chèque fournisseur non encaissé se soustrait du côté du relevé bancaire.',
      'Un dépôt d’espèces en transit s’ajoute du côté du relevé bancaire.',
      'On ne passe d’écritures comptables QUE pour les opérations absentes du compte 521 (frais 631, virements reçus 411, impayés, domiciliations).',
      'Les deux soldes rapprochés doivent être rigoureusement égaux et de sens inverses.',
      'Un rapprochement mensuel détecte rapidement les oublis, erreurs de saisie et anomalies de trésorerie.'
    ],
    quizQuestions: [
      { id: 'c-cgs6-1', subjectId: 'comptabilite', question: 'Un chèque envoyé à un fournisseur n’apparaît pas encore sur le relevé bancaire. Où l’inscrit-on ?', options: ['Du côté du relevé bancaire (en déduction)', 'Au débit de 631', 'Au crédit de 401', 'Dans le compte 571'], correctIndex: 0, explanation: 'Le chèque est déjà enregistré dans 521 ; seul le solde du relevé doit être corrigé.' },
      { id: 'c-cgs6-2', subjectId: 'comptabilite', question: 'Quelles opérations donnent lieu à une écriture au journal après rapprochement ?', options: ['Uniquement celles non enregistrées dans le compte 521', 'Celles du relevé bancaire', 'Aucune écriture', 'Toutes les opérations en double'], correctIndex: 0, explanation: 'L’entreprise ne met à jour que son propre compte 521, jamais le relevé tenu par la banque.' },
      { id: 'c-cgs6-3', subjectId: 'comptabilite', question: 'Sur un relevé bancaire, un virement reçu d’un client est inscrit dans la colonne :', options: ['Débit', 'Crédit', 'Actif', 'Hors bilan'], correctIndex: 1, explanation: 'Le relevé est réciproque : une entrée d’argent augmente la dette de la banque envers vous (Crédit).' },
      { id: 'c-cgs6-4', subjectId: 'comptabilite', question: 'Des frais de tenue de compte de 15 000 FCFA figurent sur le relevé mais pas dans 521. Quelle écriture passer ?', options: ['Débit 631 / Crédit 521', 'Débit 521 / Crédit 631', 'Débit 411 / Crédit 521', 'Débit 631 / Crédit 571'], correctIndex: 0, explanation: 'Les frais bancaires créent une charge (Débit 631) et réduisent la banque (Crédit 521).' },
      { id: 'c-cgs6-5', subjectId: 'comptabilite', question: 'Si le solde rapproché 521 est différent du solde rapproché relevé :', options: ['Il reste une erreur ou un oubli à identifier', 'C’est normal', 'On divise la différence par deux', 'On passe la différence en capital'], correctIndex: 0, explanation: 'L’égalité des deux soldes rapprochés est indispensable pour valider le rapprochement.' },
      { id: 'c-cgs6-6', subjectId: 'comptabilite', question: 'Un dépôt d’espèces effectué le dernier jour du mois n’est pas encore sur le relevé. Que faire ?', options: ['L’ajouter côté relevé bancaire', 'Le déduire du 521', 'L’annuler en caisse', 'Passer une charge exceptionnelle'], correctIndex: 0, explanation: 'Le dépôt est déjà comptabilisé dans 521 ; c’est un décalage de prise en compte par la banque.' },
      { id: 'c-cgs6-7', subjectId: 'comptabilite', question: 'Un chèque client de 100 000 FCFA revient impayé. Quelle écriture passer dans l’entreprise ?', options: ['Débit 411 / Crédit 521', 'Débit 521 / Crédit 411', 'Débit 601 / Crédit 521', 'Débit 401 / Crédit 521'], correctIndex: 0, explanation: 'La créance client renaît (Débit 411) et la banque diminue (Crédit 521).' },
      { id: 'c-cgs6-8', subjectId: 'comptabilite', question: 'Dans un prélèvement d’emprunt de 250 000 FCFA (dont 40 000 FCFA d’intérêts), on débite :', options: ['162 pour 210 000 et 671 pour 40 000', '162 pour 250 000 uniquement', '631 pour 250 000', '671 pour 210 000 et 162 pour 40 000'], correctIndex: 0, explanation: 'Le capital remboursé diminue la dette 162 (210 000) et les intérêts vont en 671 (40 000).' },
      { id: 'c-cgs6-9', subjectId: 'comptabilite', question: 'Un écart de 18 000 FCFA entre 275 000 et 257 000 est typique d’une :', options: ['Inversion de deux chiffres voisins (multiple de 9)', 'Taxe TVA', 'Charge patronale', 'Dépréciation de stock'], correctIndex: 0, explanation: 'Tout écart divisible par 9 suggère fortement une inversion de chiffres lors de la saisie.' },
      { id: 'c-cgs6-10', subjectId: 'comptabilite', question: 'Quelle est la fréquence idéale de réalisation du rapprochement bancaire ?', options: ['Chaque mois', 'Une fois tous les 5 ans', 'Uniquement en cas de faillite', 'À la création de la société seulement'], correctIndex: 0, explanation: 'Un contrôle mensuel garantit la fiabilité permanente de la trésorerie.' }
    ]
  },
  {
    id: 'cg-s2-7',
    subjectId: 'comptabilite',
    order: 7,
    semester: 2,
    title: 'Les frais de personnel',
    readTimeMinutes: 19,
    introduction:
      'Pour la plupart des PME sénégalaises (agences, cliniques, écoles privées, sociétés de transport, commerces structurés), les salaires et cotisations sociales représentent l’un des postes de charges les plus importants. Mais attention : ce que le salarié reçoit sur son compte bancaire (le net à payer) n’est PAS égal à ce qu’il coûte réellement à l’employeur ! Ce chapitre explique comment passer du salaire brut au net à payer, intégrer les retenues sénégalaises (IPRES, CSS, IR/TRIMF) et les charges patronales, et enregistrer la paie en SYSCOHADA révisé.',
    objectives: [
      'Décomposer le bulletin de paie : salaire de base, heures supplémentaires, primes, brut, retenues et net à payer',
      'Distinguer les retenues salariales (à la charge du salarié) des charges patronales (à la charge de l’employeur)',
      'Maîtriser les comptes SYSCOHADA révisé : 661, 663, 664, 421, 422, 431 et 4472',
      'Enregistrer les acomptes, le livre de paie, les charges patronales et le règlement des dettes sociales et fiscales'
    ],
    sections: [
      {
        heading: 'I. Structure de la rémunération et du bulletin de paie',
        paragraphs: [
          'La paie obéit à une double logique : sociale (protection retraite, accidents du travail, prestations familiales via l’IPRES et la CSS au Sénégal) et fiscale (impôt sur le revenu et TRIMF retenus à la source pour le compte de l’État).'
        ],
        subsections: [
          {
            title: '1. Du salaire de base au salaire brut',
            paragraphs: [
              'Salaire brut = Salaire de base + Heures supplémentaires majorées + Primes imposables (ancienneté, rendement, responsabilité) + Indemnités imposables.',
              'Certaines indemnités forfaitaires (comme l’indemnité de transport au Sénégal dans les limites légales) sont enregistrées à part en 663 Indemnités forfaitaires versées au personnel.'
            ]
          },
          {
            title: '2. Les retenues salariales et les acomptes (net à payer)',
            paragraphs: [
              'Le salarié ne touche pas son brut : l’employeur joue le rôle de collecteur légal et retient à la source : (1) la part salariale des cotisations sociales (IPRES régime général 5,6 % jusqu’au plafond, éventuellement régime cadre 2,4 %) enregistrée au crédit de 431 Sécurité sociale ; (2) les impôts sur salaires (Impôt sur le Revenu IR + TRIMF) enregistrés au crédit de 4472 Impôts sur salaires.',
              'S’il a déjà perçu une avance ou un acompte en milieu de mois (débité dans 421 Personnel, avances et acomptes), celui-ci est déduit à son tour (crédité dans 421).',
              'Salaire net à payer (422) = Salaire brut − Retenues salariales (431 + 4472) − Acomptes (421) − Oppositions/saisies éventuelles.'
            ]
          }
        ]
      },
      {
        heading: 'II. Les charges patronales et le coût total salarial',
        paragraphs: [
          'En plus du salaire brut, l’entreprise supporte elle-même des cotisations patronales obligatoires versées à l’IPRES (part patronale 8,4 % régime général, 3,6 % cadres) et à la Caisse de Sécurité Sociale — CSS (prestations familiales 7 %, accidents du travail 1 % à 5 % selon le secteur), ainsi que la Contribution Forfaitaire à la Charge de l’Employeur (CFCE, impôt fiscal à 3 % au Sénégal).',
          'En comptabilité : les cotisations sociales patronales s’enregistrent au débit de 664 Charges sociales (contre Crédit 431 Sécurité sociale). La CFCE et autres impôts sur salaires à la charge de l’employeur vont en 6413 Taxes sur appointements et salaires (contre Crédit 442/447).',
          'Coût total pour l’employeur = Salaire brut (661) + Indemnités (663) + Charges sociales patronales (664) + Taxes patronales (6413).'
        ]
      },
      {
        heading: 'III. Chronologie complète des écritures de paie',
        paragraphs: [
          'Chaque mois, le traitement comptable de la paie suit un ordre précis en quatre temps.'
        ],
        subsections: [
          {
            title: '1. En cours de mois : versement d’acomptes',
            paragraphs: [
              'Débit 421 Personnel, avances et acomptes / Crédit 521 (ou 571/551). C’est une créance temporaire de l’entreprise sur le salarié, pas encore une charge.'
            ]
          },
          {
            title: '2. En fin de mois : constatation du livre de paie et des charges patronales',
            paragraphs: [
              'Livre de paie : Débit 661 Rémunérations directes (et 663 si indemnités forfaitaires) / Crédit 431 Sécurité sociale (part salariale), Crédit 4472 Impôts sur salaires (IR/TRIMF), Crédit 421 (solde des acomptes) et Crédit 422 Personnel, rémunérations dues (net à payer).',
              'Charges patronales : Débit 664 Charges sociales / Crédit 431 Sécurité sociale (part patronale).'
            ]
          },
          {
            title: '3. Paiement des salaires nets et reversement aux organismes',
            paragraphs: [
              'Virement des salaires nets (souvent entre le 28 et le 5 du mois suivant) : Débit 422 / Crédit 521 (ou 571/551).',
              'Reversement IPRES/CSS (parts salariale + patronale réunies) : Débit 431 / Crédit 521.',
              'Reversement IR/TRIMF au Trésor/DGID : Débit 4472 / Crédit 521.'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: '661 Rémunérations directes',
        meaning: 'Compte de charge enregistrant le salaire brut (base, heures sup, primes) du personnel national.'
      },
      {
        term: '664 Charges sociales',
        meaning: 'Compte de charge enregistrant exclusivement les cotisations sociales PATRONALES (IPRES, CSS).'
      },
      {
        term: '422 Personnel, rémunérations dues',
        meaning: 'Compte de passif indiquant le salaire net exact restant dû aux employés avant leur virement.'
      },
      {
        term: '431 Sécurité sociale',
        meaning: 'Dette sociale envers l’IPRES et la CSS regroupant la part retenue au salarié ET la part patronale.'
      },
      {
        term: '4472 Impôts sur salaires',
        meaning: 'Dette fiscale envers l’État correspondant aux retenues effectuées à la source sur les salariés (IR, TRIMF).'
      }
    ],
    formulas: [
      {
        label: 'Salaire net à payer',
        expression: 'Net = Brut − (Part salariale 431 + Impôts retenus 4472 + Acomptes 421)',
        note: 'Correspond exactement au montant crédité au compte 422.',
        symbols: [
          { symbol: 'Brut', meaning: 'Salaire de base + heures supplémentaires + primes imposables' },
          { symbol: '431', meaning: 'Retenue salariale sociale (ex. IPRES 5,6 %)' },
          { symbol: '4472', meaning: 'Retenue fiscale salariale (IR + TRIMF)' }
        ]
      },
      {
        label: 'Coût salarial total (employeur)',
        expression: 'Coût total = Brut (661) + Indemnités (663) + Charges patronales (664)',
        note: 'Ajouter éventuellement les taxes patronales sur salaires comme la CFCE (3 % au Sénégal).',
        symbols: [
          { symbol: '664', meaning: 'Charges sociales patronales (IPRES patronal, CSS)' }
        ]
      },
      {
        label: 'Total dû aux caisses sociales (431)',
        expression: 'Dette 431 = Part salariale + Part patronale',
        note: 'Les deux parts sont reversées ensemble par l’employeur à l’IPRES et à la CSS.',
        symbols: [
          { symbol: '431', meaning: 'Solde créditeur total à régler à la caisse sociale' }
        ]
      }
    ],
    syscohadaAccounts: [
      '421 Personnel, avances et acomptes',
      '422 Personnel, rémunérations dues',
      '431 Sécurité sociale',
      '4472 Impôts sur salaires',
      '521 Banques locales',
      '6413 Taxes sur appointements et salaires (ex. CFCE)',
      '661 Rémunérations directes versées au personnel national',
      '663 Indemnités forfaitaires versées au personnel',
      '664 Charges sociales'
    ],
    journalEntries: [
      {
        title: 'Écriture 1 : Constatation des salaires bruts et retenues (1 000 000 brut)',
        description: 'Part salariale sociale 56 000, IR/TRIMF 84 000, acompte versé 100 000 → Net à payer 760 000 FCFA.',
        rows: [
          { date: '30/04', account: '661', label: 'Rémunérations directes', debit: '1 000 000' },
          { date: '30/04', account: '431', label: 'Sécurité sociale (part salariale)', credit: '56 000' },
          { date: '30/04', account: '4472', label: 'Impôts sur salaires retenus', credit: '84 000' },
          { date: '30/04', account: '421', label: 'Avances et acomptes (régularisation)', credit: '100 000' },
          { date: '30/04', account: '422', label: 'Personnel, rémunérations dues (net)', credit: '760 000' }
        ]
      },
      {
        title: 'Écriture 2 : Constatation des charges patronales (IPRES + CSS)',
        description: 'Part patronale évaluée à 174 000 FCFA pour ce mois.',
        rows: [
          { date: '30/04', account: '664', label: 'Charges sociales (part patronale)', debit: '174 000' },
          { date: '30/04', account: '431', label: 'Sécurité sociale (part patronale)', credit: '174 000' }
        ]
      },
      {
        title: 'Écriture 3 : Paiement des salaires nets et reversement des cotisations sociales',
        description: 'Virement bancaire de 760 000 aux salariés, puis 230 000 (56 000 + 174 000) à IPRES/CSS.',
        rows: [
          { date: '02/05', account: '422', label: 'Personnel, rémunérations dues', debit: '760 000' },
          { date: '02/05', account: '521', label: 'Banques locales', credit: '760 000' },
          { date: '10/05', account: '431', label: 'Sécurité sociale (solde total)', debit: '230 000' },
          { date: '10/05', account: '521', label: 'Banques locales', credit: '230 000' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Exemple 1 : Paie mensuelle d’une agence de communication à Dakar',
        statement:
          'Une salariée perçoit un salaire de base de 350 000 FCFA et une prime de rendement de 50 000 FCFA. Retenues salariales : IPRES 5,6 % (22 400 FCFA) et IR/TRIMF 32 600 FCFA. Charges patronales : 68 000 FCFA. Calculer le net à payer et le coût employeur.',
        steps: [
          'Salaire brut (661) = 350 000 + 50 000 = 400 000 FCFA.',
          'Total retenues salariales = 22 400 + 32 600 = 55 000 FCFA.',
          'Salaire net à payer (422) = 400 000 − 55 000 = 345 000 FCFA.',
          'Coût total employeur = Brut (400 000) + Charges patronales (68 000) = 468 000 FCFA.'
        ],
        result: 'La salariée touche 345 000 FCFA ; l’agence supporte une charge totale de 468 000 FCFA.'
      },
      {
        title: 'Exemple 2 : Régularisation d’un acompte versé le 15 du mois',
        statement:
          'Un chauffeur de « Teranga Logistique » reçoit un acompte de 60 000 FCFA en espèces le 15 mai. Son brut mensuel est de 220 000 FCFA, retenues sociales 12 320 FCFA, impôts 7 680 FCFA. Quel montant reste à lui virer en fin de mois ?',
        steps: [
          'Le 15 mai : D 421 (60 000) / C 571 (60 000).',
          'Salaire net avant acompte = 220 000 − 12 320 − 7 680 = 200 000 FCFA.',
          'Net à payer final (422) après déduction de l’acompte = 200 000 − 60 000 = 140 000 FCFA.'
        ],
        result: 'Solde du compte 421 = 0 ; virement final de 140 000 FCFA.'
      },
      {
        title: 'Exemple 3 : Calcul du montant total dû à la sécurité sociale (431)',
        statement:
          'Sur la paie d’une clinique à Fann (masse salariale brute 2 000 000 FCFA), les retenues salariales IPRES s’élèvent à 112 000 FCFA et les cotisations patronales IPRES + CSS à 340 000 FCFA. Quel chèque établir pour 431 ?',
        steps: [
          'Crédit 431 (part salariale) = 112 000 FCFA.',
          'Crédit 431 (part patronale) = 340 000 FCFA.',
          'Montant total dû = 112 000 + 340 000 = 452 000 FCFA.'
        ],
        result: 'À l’échéance, la clinique débite 431 et crédite 521 de 452 000 FCFA.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Enregistrer les retenues salariales dans le compte 664 Charges sociales',
        why: 'On voit « cotisations sociales » et on pense automatiquement à 664.',
        tip: 'Les retenues salariales sont déjà incluses dans le salaire brut (661) ! Seules les charges PATRONALES vont en 664.'
      },
      {
        mistake: 'Utiliser le compte 421 pour le salaire net à payer (confusion avec le PCG français)',
        why: 'En PCG français, 421 = Rémunérations dues ; mais en SYSCOHADA révisé, les numéros sont différents !',
        tip: 'En SYSCOHADA révisé : 421 = Avances et acomptes ; 422 = Rémunérations dues (net à payer).'
      },
      {
        mistake: 'Passer un acompte versé en charge 661 dès le 15 du mois',
        why: 'Cela doublerait la charge salariale quand on enregistrera le brut total en fin de mois.',
        tip: 'En cours de mois, un acompte va dans le compte de tiers 421 (créance), soldé lors de la paie du 30.'
      }
    ],
    tdExercise: {
      title: 'TD 7 : Livre de paie de « Boutique Dakar Mode » (Mai N)',
      scenario:
        'Pour le mois de mai N, le gérant vous transmet les données récapitulatives de ses 4 employés :',
      data: [
        { label: 'Salaires de base cumulés', value: '1 200 000 FCFA' },
        { label: 'Primes d’ancienneté et heures sup', value: '300 000 FCFA' },
        { label: 'Acomptes versés le 15 mai en espèces', value: '150 000 FCFA' },
        { label: 'Cotisations salariales IPRES', value: '84 000 FCFA' },
        { label: 'Impôts retenus à la source (IR + TRIMF)', value: '116 000 FCFA' },
        { label: 'Charges sociales patronales (IPRES + CSS)', value: '240 000 FCFA' },
        { label: 'Taxe patronale CFCE (3 % du brut)', value: '45 000 FCFA' }
      ],
      questions: [
        '1. Calculer le salaire brut total, le net à payer (422) et le coût salarial total pour l’entreprise.',
        '2. Passer l’écriture de l’acompte du 15 mai.',
        '3. Passer les écritures de fin de mois : livre de paie, charges patronales et CFCE.',
        '4. Passer les écritures de règlement des salaires nets et du total dû à la Sécurité sociale (431).'
      ],
      correction: [
        '1. Brut = 1 200 000 + 300 000 = 1 500 000 FCFA. Net à payer = 1 500 000 − 84 000 − 116 000 − 150 000 = 1 150 000 FCFA. Coût salarial total = 1 500 000 + 240 000 + 45 000 = 1 785 000 FCFA.',
        '2. (15/05) Débit 421 Avances et acomptes 150 000 / Crédit 571 Caisse 150 000.',
        '3. (31/05) Livre de paie : D 661 1 500 000 / C 431 84 000, C 4472 116 000, C 421 150 000, C 422 1 150 000. Charges patronales : D 664 240 000 / C 431 240 000. CFCE : D 6413 45 000 / C 442/447 État, impôts et taxes 45 000.',
        '4. Règlement net : D 422 1 150 000 / C 521 1 150 000. Reversement IPRES/CSS : D 431 (84 000 + 240 000 = 324 000) / C 521 324 000.'
      ]
    },
    example: {
      title: 'Paie mensuelle d’une petite agence de communication à Dakar',
      context:
        'Brut = 1 000 000 FCFA ; retenues salariales 56 000 (431) + 84 000 (4472) + acompte 100 000 (421) → net à payer = 760 000 FCFA (422) ; charges patronales = 174 000 FCFA (664).',
      conclusion: 'Coût réel pour l’employeur = 1 000 000 + 174 000 = 1 174 000 FCFA.'
    },
    takeaways: [
      'Salaire net (422) = Brut (661) − Retenues salariales (431 + 4472) − Acomptes (421).',
      'En SYSCOHADA révisé : 421 = Avances/acomptes ; 422 = Rémunérations dues (net à payer).',
      'Les retenues salariales sociales ne vont PAS en 664 : elles sont déjà dans le brut (661).',
      '664 Charges sociales enregistre uniquement les cotisations patronales (IPRES, CSS).',
      'Le compte 431 cumule part salariale ET part patronale à reverser aux organismes sociaux.',
      'Coût total employeur = Brut (661) + Indemnités (663) + Charges patronales (664) + CFCE (6413).'
    ],
    quizQuestions: [
      { id: 'c-cgs7-1', subjectId: 'comptabilite', question: 'En SYSCOHADA révisé, quel compte enregistre le salaire net à payer au personnel ?', options: ['421', '422 Personnel, rémunérations dues', '661', '431'], correctIndex: 1, explanation: 'En SYSCOHADA révisé, 422 = Rémunérations dues (421 est réservé aux avances et acomptes).' },
      { id: 'c-cgs7-2', subjectId: 'comptabilite', question: 'Quel compte enregistre les salaires bruts du personnel national ?', options: ['641', '661 Rémunérations directes', '664', '422'], correctIndex: 1, explanation: '661 enregistre le brut salarial (base, primes, heures supplémentaires).' },
      { id: 'c-cgs7-3', subjectId: 'comptabilite', question: 'Que contient le compte 664 Charges sociales ?', options: ['Uniquement les cotisations sociales patronales', 'Les retenues salariales', 'Le salaire net', 'Les impôts sur le revenu des salariés'], correctIndex: 0, explanation: 'Les retenues salariales font partie du brut (661) ; 664 ne reçoit que la part patronale.' },
      { id: 'c-cgs7-4', subjectId: 'comptabilite', question: 'Salaire brut = 500 000, retenues sociales = 28 000, impôts = 32 000, acompte = 50 000. Net à payer =', options: ['390 000 FCFA', '440 000 FCFA', '450 000 FCFA', '500 000 FCFA'], correctIndex: 0, explanation: '500 000 − (28 000 + 32 000 + 50 000) = 390 000 FCFA.' },
      { id: 'c-cgs7-5', subjectId: 'comptabilite', question: 'Quel compte regroupe les parts salariale et patronale dues à l’IPRES et la CSS ?', options: ['431 Sécurité sociale', '4472 Impôts sur salaires', '422 Personnel', '664 Charges sociales'], correctIndex: 0, explanation: '431 est le compte de dette sociale envers les organismes de prévoyance sociale.' },
      { id: 'c-cgs7-6', subjectId: 'comptabilite', question: 'Quelle est la formule du coût total d’un salarié pour l’employeur (hors CFCE) ?', options: ['Salaire net + Retenues', 'Salaire brut + Charges patronales', 'Salaire brut − Retenues', 'Net à payer seulement'], correctIndex: 1, explanation: 'Le coût supporté par l’entreprise = 661 (brut) + 664 (charges patronales).' },
      { id: 'c-cgs7-7', subjectId: 'comptabilite', question: 'Dans quel compte enregistre-t-on un acompte sur salaire versé le 15 du mois ?', options: ['Débit 421 Personnel, avances et acomptes', 'Débit 661', 'Débit 664', 'Crédit 422'], correctIndex: 0, explanation: 'Un acompte est une créance temporaire (421) déduite lors du calcul final en fin de mois.' },
      { id: 'c-cgs7-8', subjectId: 'comptabilite', question: 'Les impôts retenus à la source sur les salaires (IR/TRIMF) vont au crédit du compte :', options: ['4472 Impôts sur salaires', '4431 TVA facturée', '431 Sécurité sociale', '401 Fournisseurs'], correctIndex: 0, explanation: '4472 enregistre la dette fiscale retenue par l’employeur sur les bulletins de paie.' },
      { id: 'c-cgs7-9', subjectId: 'comptabilite', question: 'Lors du virement effectif des salaires nets par la banque, on passe :', options: ['Débit 422 / Crédit 521', 'Débit 661 / Crédit 521', 'Débit 521 / Crédit 422', 'Débit 431 / Crédit 521'], correctIndex: 0, explanation: 'Le paiement éteint la dette salariale (Débit 422) par sortie bancaire (Crédit 521).' },
      { id: 'c-cgs7-10', subjectId: 'comptabilite', question: 'Brut = 800 000, charges patronales = 140 000, retenues salariales = 100 000. Coût total =', options: ['700 000 FCFA', '800 000 FCFA', '940 000 FCFA', '1 040 000 FCFA'], correctIndex: 2, explanation: 'Les retenues sont déjà incluses dans les 800 000 de brut : coût = 800 000 + 140 000 = 940 000 FCFA.' }
    ]
  },
  {
    id: 'cg-s2-8',
    subjectId: 'comptabilite',
    order: 8,
    semester: 2,
    title: 'Les amortissements pour dépréciation',
    readTimeMinutes: 20,
    introduction:
      'Quand « Dakar Colis » achète un camion de livraison à 12 000 000 FCFA, elle ne l’enregistre pas en charge de l’année : c’est une immobilisation (245) qui servira pendant 4 ou 5 ans. Mais chaque année, le camion vieillit, roule, s’use et perd de sa valeur. L’amortissement comptable permet de répartir son coût d’achat sur toute sa durée d’utilisation et de préparer financièrement son renouvellement.',
    objectives: [
      'Expliquer le rôle économique, comptable et fiscal de l’amortissement',
      'Calculer une dotation linéaire annuelle et avec prorata temporis (en jours sur base 360)',
      'Construire un plan d’amortissement complet (Annuité, Cumul, VNC)',
      'Enregistrer les dotations (6813 / 28xx) et la cession d’une immobilisation (812 / 822)'
    ],
    sections: [
      {
        heading: 'I. Principe et vocabulaire de l’amortissement',
        paragraphs: [
          'En SYSCOHADA révisé, l’amortissement est la répartition systématique du montant amortissable d’un actif immobilisé sur sa durée d’utilité (consommation des avantages économiques attendus du bien).',
          'Attention : seules les immobilisations qui se déprécient de manière irréversible avec le temps ou l’usage sont amortissables (bâtiments, machines, ordinateurs, véhicules, logiciels). Les terrains nus (22x) et les titres financiers (26x/27x) ne s’amortissent généralement pas.'
        ],
        subsections: [
          {
            title: '1. Les termes essentiels',
            paragraphs: [
              'Valeur d’origine (VO) : coût d’acquisition HT (prix d’achat net commercial + frais de transport/installation/douane liés à la mise en service).',
              'Valeur résiduelle (VR) : valeur estimée à la revente en fin de durée d’utilité (souvent 0 en TD d’initiation). Base amortissable = VO − VR.',
              'Durée d’utilité (n) : nombre d’années prévu d’utilisation (ex. 3 ans pour l’informatique, 4 à 5 ans pour un véhicule, 10 ans pour du mobilier, 20 ans pour un bâtiment).',
              'Taux d’amortissement linéaire (t) : t = 100 / n (en %). Ex. pour 4 ans → 25 % ; pour 5 ans → 20 % ; pour 10 ans → 10 %.',
              'Valeur Nette Comptable (VNC) : valeur résiduelle du bien inscrite à l’actif du bilan à une date donnée = VO − Amortissements cumulés.'
            ]
          }
        ]
      },
      {
        heading: 'II. Le système d’amortissement linéaire (constant)',
        paragraphs: [
          'C’est la méthode de référence en DUT1. Elle répartit la base amortissable de façon égale sur chaque exercice complet d’utilisation.'
        ],
        subsections: [
          {
            title: '1. Règle du prorata temporis (acquisition en cours d’année)',
            paragraphs: [
              'En amortissement linéaire, le calcul démarre à la DATE DE MISE EN SERVICE (et non la date de commande ou de facture). Si le bien est mis en service en cours d’année, la première annuité est calculée au prorata du nombre de jours restant jusqu’au 31 décembre (année commerciale de 360 jours : chaque mois compte 30 jours).',
              'Exemple : mise en service le 1er avril N → 9 mois complets = 270 jours → 1re annuité = VO × t × (270/360). La dernière année (N+n) complète automatiquement le solde restant : 90 jours = 90/360, afin que le total des amortissements atteigne exactement la base amortissable (VNC finale = 0).'
            ]
          },
          {
            title: '2. Comptabilisation annuelle (au 31 décembre)',
            paragraphs: [
              'L’amortissement est une charge calculée (non décaissée : elle ne fait sortir aucun franc de la caisse ou de la banque !).',
              'En SYSCOHADA révisé, on débite : 6813 Dotations aux amortissements des immobilisations corporelles (ou 6812 pour les incorporelles : logiciels).',
              'On crédite le compte d’amortissement correspondant en insérant un « 8 » en deuxième position du numéro d’immobilisation : 245 Matériel de transport → 2845 Amortissements du matériel de transport ; 244 Matériel et mobilier → 2844 ; 241 Matériel et outillage → 2841 ; 231 Bâtiments → 2831 ; 213 Logiciels → 2813.'
            ]
          }
        ]
      },
      {
        heading: 'III. Sortie et cession d’une immobilisation amortissable',
        paragraphs: [
          'Lorsque l’entreprise revend un véhicule ou un ordinateur d’occasion avant ou après la fin de son amortissement, il faut passer trois écritures rigoureuses (hors activité ordinaire, classe 8) :'
        ],
        subsections: [
          {
            title: '1. Les 3 écritures de cession',
            paragraphs: [
              '(1) Dotation complémentaire du 1er janvier jusqu’à la date de cession : Débit 6813 / Crédit 284x (pour les jours utilisés durant l’année de vente).',
              '(2) Constatation du prix de vente (cession) : Débit 485 Créances sur cessions d’immobilisations (ou 521 si encaissé) / Crédit 822 Produits des cessions d’immobilisations corporelles (HT) et Crédit 4431 TVA facturée si applicable.',
              '(3) Sortie du bien du patrimoine (annulation de la VO et des amortissements cumulés jusqu’au jour de cession) : Débit 284x (cumul total des amortissements), Débit 812 Valeurs comptables des cessions d’immobilisations corporelles (pour la VNC restante) / Crédit 24x (pour la VO d’origine).',
              'La plus-value ou moins-value de cession est simplement : Prix de cession HT (822) − VNC (812).'
            ]
          }
        ]
      }
    ],
    definitions: [
      {
        term: 'Amortissement',
        meaning: 'Répartition systématique du coût d’un actif immobilisé sur sa durée d’utilité estimée. Charge calculée qui réduit la valeur comptable du bien au bilan.'
      },
      {
        term: 'Valeur Nette Comptable (VNC)',
        meaning: 'Différence entre la Valeur d’origine (VO) et la somme des amortissements cumulés (∑A). Elle figure dans la colonne « Net » de l’Actif immobilisé.'
      },
      {
        term: 'Prorata temporis',
        meaning: 'Calcul de la 1re et de la dernière annuité proportionnellement au temps réel d’utilisation dans l’année (en jours sur base 360).'
      },
      {
        term: 'Compte 28xx',
        meaning: 'Compte soustractif d’actif obtenu en plaçant le chiffre 8 en 2e position du compte d’immobilisation (ex. 245 → 2845).'
      },
      {
        term: 'Plus-value / Moins-value de cession',
        meaning: 'Résultat HAO dégagé lors de la revente d’une immobilisation : 822 (Prix de cession HT) − 812 (VNC à la date de cession).'
      }
    ],
    formulas: [
      {
        label: 'Taux et annuité linéaire complète',
        expression: 't = 100 / n  |  A = Base amortissable × t',
        note: 'Base amortissable = VO − Valeur résiduelle (souvent VO seule si VR = 0).',
        symbols: [
          { symbol: 'n', meaning: 'Durée d’utilité en années' },
          { symbol: 't', meaning: 'Taux linéaire annuel' },
          { symbol: 'A', meaning: 'Annuité (dotation) pour un exercice plein de 12 mois' }
        ]
      },
      {
        label: 'Première annuité au prorata temporis',
        expression: 'A₁ = Base × t × (j / 360)',
        note: 'Décompte à partir de la date de mise en service (mois de 30 jours).',
        symbols: [
          { symbol: 'j', meaning: 'Nombre de jours de mise en service jusqu’au 31 décembre' }
        ]
      },
      {
        label: 'Valeur Nette Comptable (VNC)',
        expression: 'VNC = VO − Σ Amortissements cumulés',
        note: 'À la fin du plan d’amortissement, VNC = Valeur résiduelle (0 si VR = 0).',
        symbols: [
          { symbol: 'VO', meaning: 'Valeur d’origine hors taxe' },
          { symbol: 'Σ A', meaning: 'Cumul des dotations comptabilisées depuis la mise en service' }
        ]
      },
      {
        label: 'Résultat sur cession d’immobilisation',
        expression: 'Plus/Moins-value = Prix de cession HT (822) − VNC (812)',
        note: 'Positif = plus-value ; négatif = moins-value.',
        symbols: [
          { symbol: '822', meaning: 'Produits des cessions d’immobilisations corporelles' },
          { symbol: '812', meaning: 'Valeurs comptables des cessions d’immobilisations corporelles' }
        ]
      }
    ],
    syscohadaAccounts: [
      '213 Logiciels et sites internet',
      '231 Bâtiments',
      '241 Matériel et outillage industriel',
      '244 Matériel et mobilier',
      '245 Matériel de transport',
      '2813 Amortissements des logiciels',
      '2831 Amortissements des bâtiments',
      '2844 Amortissements du matériel et mobilier',
      '2845 Amortissements du matériel de transport',
      '485 Créances sur cessions d’immobilisations',
      '6812 Dotations aux amortissements des immobilisations incorporelles',
      '6813 Dotations aux amortissements des immobilisations corporelles',
      '812 Valeurs comptables des cessions d’immobilisations corporelles',
      '822 Produits des cessions d’immobilisations corporelles'
    ],
    journalEntries: [
      {
        title: 'Écriture 1 : Dotation annuelle sur véhicule de livraison (VO 4 000 000, 4 ans)',
        description: 'Taux = 25 %. Dotation pleine = 1 000 000 FCFA.',
        rows: [
          { date: '31/12/N', account: '6813', label: 'Dotations aux amortissements immo. corporelles', debit: '1 000 000' },
          { date: '31/12/N', account: '2845', label: 'Amortissements du matériel de transport', credit: '1 000 000' }
        ]
      },
      {
        title: 'Écriture 2 : Dotation annuelle sur mobilier informatique (VO 600 000, 3 ans)',
        description: 'Taux = 33,33 %. Annuité = 200 000 FCFA.',
        rows: [
          { date: '31/12/N', account: '6813', label: 'Dotations aux amortissements immo. corporelles', debit: '200 000' },
          { date: '31/12/N', account: '2844', label: 'Amortissements du matériel et mobilier', credit: '200 000' }
        ]
      },
      {
        title: 'Écriture 3 : Cession d’un véhicule (VO 4 000 000, cumul 3 000 000, vendu 1 400 000 HT)',
        description: 'VNC = 1 000 000 → Plus-value de +400 000 FCFA. (Cession présentée hors TVA pour lisibilité.)',
        rows: [
          { date: '31/12/N+2', account: '485', label: 'Créances sur cessions d’immobilisations', debit: '1 400 000' },
          { date: '31/12/N+2', account: '822', label: 'Produits des cessions d’immo. corporelles', credit: '1 400 000' },
          { date: '31/12/N+2', account: '2845', label: 'Amortissements du matériel de transport', debit: '3 000 000' },
          { date: '31/12/N+2', account: '812', label: 'Valeurs comptables des cessions (VNC)', debit: '1 000 000' },
          { date: '31/12/N+2', account: '245', label: 'Matériel de transport (sortie VO)', credit: '4 000 000' }
        ]
      }
    ],
    workedExamples: [
      {
        title: 'Exemple 1 : Flotte de livraison « Dakar Colis » (année complète)',
        statement:
          'Acquisition et mise en service le 01/01/N d’une camionnette à 8 000 000 FCFA HT, durée d’utilité 5 ans, valeur résiduelle nulle. Calculer le taux, l’annuité et la VNC fin N+2.',
        steps: [
          'Taux linéaire t = 100 / 5 = 20 % par an.',
          'Annuité constante = 8 000 000 × 0,20 = 1 600 000 FCFA.',
          'Cumul après 3 exercices (N, N+1, N+2) = 1 600 000 × 3 = 4 800 000 FCFA.',
          'VNC fin N+2 = 8 000 000 − 4 800 000 = 3 200 000 FCFA.'
        ],
        result: 'Chaque 31/12, dotation de 1 600 000 FCFA ; valeur nette au bilan fin N+2 = 3 200 000 FCFA.'
      },
      {
        title: 'Exemple 2 : Prorata temporis sur une machine acquise en cours d’année',
        statement:
          'Une imprimerie achète un copieur industriel pour 3 600 000 FCFA HT, mis en service le 1er octobre N (durée 4 ans). Calculer la dotation N, les dotations N+1 à N+3 et le complément N+4.',
        steps: [
          'Taux = 100 / 4 = 25 %. Annuité pleine = 3 600 000 × 0,25 = 900 000 FCFA.',
          'Année N (oct, nov, déc = 90 jours) : A₁ = 900 000 × 90/360 = 225 000 FCFA.',
          'Années N+1, N+2, N+3 (3 années complètes) : 900 000 FCFA chacune (total 2 700 000).',
          'Année N+4 (jan à sept = 270 jours) : A₅ = 900 000 × 270/360 = 675 000 FCFA.',
          'Vérification : 225 000 + 2 700 000 + 675 000 = 3 600 000 FCFA (VNC finale = 0).'
        ],
        result: 'Dotation N = 225 000 FCFA ; complément final N+4 = 675 000 FCFA.'
      },
      {
        title: 'Exemple 3 : Calcul d’une plus-value ou moins-value de cession',
        statement:
          'Un ordinateur acquis 900 000 FCFA HT et amorti à hauteur de 600 000 FCFA est revendu 250 000 FCFA HT. Est-ce une plus-value ou une moins-value ?',
        steps: [
          'VNC (812) = VO − Cumul amortissements = 900 000 − 600 000 = 300 000 FCFA.',
          'Résultat de cession = Prix de vente (822) − VNC (812) = 250 000 − 300 000 = −50 000 FCFA.'
        ],
        result: 'L’entreprise réalise une moins-value de 50 000 FCFA.'
      }
    ],
    commonMistakes: [
      {
        mistake: 'Utiliser les comptes du PCG français (6811 / 28182) au lieu du SYSCOHADA révisé',
        why: 'C’est l’erreur n° 1 sur les copies en partiel.',
        tip: 'En SYSCOHADA révisé : 6813 (corporel) / 6812 (incorporel) et 2845 (transport), 2844 (mobilier), 2841 (matériel), 2831 (bâtiments).'
      },
      {
        mistake: 'Démarrer le prorata à la date de commande ou de facture plutôt qu’à la mise en service',
        why: 'Inattention sur l’énoncé.',
        tip: 'En linéaire, seule la DATE DE MISE EN SERVICE déclenche le calcul de l’amortissement.'
      },
      {
        mistake: 'Croire que la dotation aux amortissements fait sortir de l’argent de la banque (521)',
        why: 'Confusion entre charge comptable et décaissement.',
        tip: 'On ne crédite JAMAIS 521 ou 571 lors d’un amortissement : on crédite le compte d’actif soustractif 28xx.'
      }
    ],
    tdExercise: {
      title: 'TD 8 : Plan d’amortissement et cession d’un minibus (« Transport Casamance »)',
      scenario:
        'Le 1er juillet N, la société « Transport Casamance » met en service un minibus acheté 12 000 000 FCFA HT (durée d’utilité : 4 ans, amortissement linéaire, valeur résiduelle = 0). Le 30 juin N+2, le véhicule est revendu 7 000 000 FCFA HT à crédit (hors TVA pour simplification).',
      data: [
        { label: 'Valeur d’origine (VO)', value: '12 000 000 FCFA' },
        { label: 'Date de mise en service', value: '01/07/N' },
        { label: 'Durée d’utilité', value: '4 ans (taux = 25 %)' },
        { label: 'Date et prix de cession HT', value: '30/06/N+2 — 7 000 000 FCFA' }
      ],
      questions: [
        '1. Dresser le plan d’amortissement théorique sur toute la durée (N à N+4) avec Annuité, Cumul et VNC.',
        '2. Passer la dotation au 31/12/N puis au 31/12/N+1.',
        '3. Calculer la dotation complémentaire de N+2 (1er janvier au 30 juin), le cumul total et la VNC à la cession.',
        '4. Passer les 3 écritures de cession du 30/06/N+2 et déterminer la plus-value ou moins-value.'
      ],
      correction: [
        '1. Plan théorique (annuité pleine = 12 000 000 × 25 % = 3 000 000) : N (180 j) : A = 1 500 000, Cumul = 1 500 000, VNC = 10 500 000 ; N+1 : A = 3 000 000, Cumul = 4 500 000, VNC = 7 500 000 ; N+2 : A = 3 000 000, Cumul = 7 500 000, VNC = 4 500 000 ; N+3 : A = 3 000 000, Cumul = 10 500 000, VNC = 1 500 000 ; N+4 (180 j) : A = 1 500 000, Cumul = 12 000 000, VNC = 0.',
        '2. (31/12/N) D 6813 1 500 000 / C 2845 1 500 000. (31/12/N+1) D 6813 3 000 000 / C 2845 3 000 000.',
        '3. Dotation complémentaire N+2 (6 mois = 180 j) : 3 000 000 × 180/360 = 1 500 000 FCFA. Cumul total au 30/06/N+2 = 1 500 000 + 3 000 000 + 1 500 000 = 6 000 000 FCFA. VNC à la cession = 12 000 000 − 6 000 000 = 6 000 000 FCFA.',
        '4. Cession au 30/06/N+2 : (a) Complémentaire : D 6813 1 500 000 / C 2845 1 500 000 ; (b) Prix de vente : D 485 7 000 000 / C 822 7 000 000 ; (c) Sortie du bien : D 2845 6 000 000, D 812 6 000 000 / C 245 12 000 000. Plus-value = 822 (7 000 000) − 812 (6 000 000) = +1 000 000 FCFA.'
      ]
    },
    example: {
      title: 'Amortissement de la flotte de livraison « Dakar Colis »',
      context:
        'Un véhicule de 4 000 000 FCFA amorti sur 4 ans (25 %) subit une dotation annuelle de 1 000 000 FCFA (D 6813 / C 2845).',
      conclusion: 'L’amortissement est une charge calculée qui ne provoque aucune sortie de trésorerie.'
    },
    takeaways: [
      'En SYSCOHADA révisé, on débite 6813 (corporel) ou 6812 (incorporel) et on crédite 28xx (ex. 2845, 2844, 2831).',
      'Taux linéaire = 100 / durée d’utilité (en années).',
      'En linéaire, le prorata temporis démarre à la DATE DE MISE EN SERVICE (base 360 jours).',
      'VNC = Valeur d’origine (VO) − Cumul des amortissements.',
      'L’amortissement est une charge non décaissée (ne touche ni 521 ni 571).',
      'Lors d’une cession : passer la dotation complémentaire, constater la vente (485/822), puis sortir le bien (28xx + 812 / 24x).',
      'Plus-value ou moins-value = 822 (Prix de cession HT) − 812 (VNC).'
    ],
    quizQuestions: [
      { id: 'c-cgs8-1', subjectId: 'comptabilite', question: 'Quel est le taux d’amortissement linéaire pour un matériel d’une durée d’utilité de 5 ans ?', options: ['10 %', '20 %', '25 %', '50 %'], correctIndex: 1, explanation: 'Taux linéaire = 100 / n = 100 / 5 = 20 %.' },
      { id: 'c-cgs8-2', subjectId: 'comptabilite', question: 'Quel compte débite-t-on pour amortir un véhicule de livraison (245) en SYSCOHADA révisé ?', options: ['6811', '6813 Dotations aux amortissements immo. corporelles', '2845', '812'], correctIndex: 1, explanation: '6813 enregistre les dotations aux amortissements des immobilisations corporelles.' },
      { id: 'c-cgs8-3', subjectId: 'comptabilite', question: 'Quel compte crédite-t-on face à 6813 pour un véhicule (compte 245) ?', options: ['2845', '28182', '245', '521'], correctIndex: 0, explanation: 'On insère un 8 en 2e position du compte 245 → 2845 Amortissements du matériel de transport.' },
      { id: 'c-cgs8-4', subjectId: 'comptabilite', question: 'À quelle date commence le calcul de l’amortissement linéaire ?', options: ['À la date de commande', 'À la date de mise en service', 'À la fin de l’exercice', 'Au paiement du fournisseur'], correctIndex: 1, explanation: 'C’est l’utilisation effective (mise en service) qui déclenche la dépréciation du bien.' },
      { id: 'c-cgs8-5', subjectId: 'comptabilite', question: 'VO = 4 000 000 FCFA, cumul amortissements = 2 500 000 FCFA. Que vaut la VNC ?', options: ['1 500 000 FCFA', '6 500 000 FCFA', '2 500 000 FCFA', '4 000 000 FCFA'], correctIndex: 0, explanation: 'VNC = VO − Cumul = 4 000 000 − 2 500 000 = 1 500 000 FCFA.' },
      { id: 'c-cgs8-6', subjectId: 'comptabilite', question: 'Une machine achetée 3 600 000 FCFA (4 ans) est mise en service le 01/09/N (4 mois = 120 j). Dotation N =', options: ['900 000 FCFA', '300 000 FCFA', '600 000 FCFA', '450 000 FCFA'], correctIndex: 1, explanation: 'Annuité pleine = 900 000 ; 900 000 × 120/360 = 300 000 FCFA.' },
      { id: 'c-cgs8-7', subjectId: 'comptabilite', question: 'Quel compte enregistre le prix de vente HT lors de la cession d’un camion ?', options: ['701 Ventes de marchandises', '822 Produits des cessions d’immo. corporelles', '812', '2845'], correctIndex: 1, explanation: 'La cession d’immobilisation relève des opérations HAO : compte 822.' },
      { id: 'c-cgs8-8', subjectId: 'comptabilite', question: 'Quelle est la formule de la plus-value ou moins-value de cession ?', options: ['Prix de cession HT (822) − VNC (812)', 'VO − Prix de cession', '812 − 2845', '822 + 812'], correctIndex: 0, explanation: 'On compare le prix obtenu (822) à la valeur comptable restante (812).' },
      { id: 'c-cgs8-9', subjectId: 'comptabilite', question: 'Un amortissement provoque-t-il une sortie d’argent du compte bancaire (521) ?', options: ['Oui, chaque 31 décembre', 'Non, c’est une charge calculée non décaissée', 'Seulement la première année', 'Oui, vers l’État'], correctIndex: 1, explanation: 'Aucune écriture ne touche 521 ou 571 lors de la dotation aux amortissements.' },
      { id: 'c-cgs8-10', subjectId: 'comptabilite', question: 'Parmi ces biens, lequel n’est normalement PAS amortissable ?', options: ['Un véhicule de livraison (245)', 'Un terrain nu (222)', 'Un ordinateur (244)', 'Un logiciel (213)'], correctIndex: 1, explanation: 'Un terrain nu ne s’use pas de manière irréversible avec le temps.' }
    ]
  }
];
