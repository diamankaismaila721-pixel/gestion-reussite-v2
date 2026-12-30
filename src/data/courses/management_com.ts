import { CourseChapter } from '../../types';

export const MANAGEMENT_COM_CHAPTERS: CourseChapter[] = [
  // =========================================================================
  // COMMUNICATION ET ANGLAIS (4 chapitres)
  // =========================================================================
  {
    id: 'com-ch1',
    subjectId: 'communication',
    order: 1,
    title: 'Communication écrite professionnelle',
    readTimeMinutes: 4,
    objectives: [
      'Structurer un email, une note de service ou un compte rendu clair',
      'Adapter le ton au destinataire (client, supérieur, collègue)',
      'Éviter les erreurs qui nuisent à l’image de l’entreprise'
    ],
    sections: [
      {
        heading: 'La règle du message efficace',
        paragraphs: [
          'Un écrit professionnel doit être clair, concis, courtois et complet (qui ? quoi ? quand ? pourquoi ?). Utilisez un objet précis, des phrases courtes et des paragraphes aérés.'
        ]
      },
      {
        heading: 'Principaux supports internes et externes',
        paragraphs: [
          'En interne : la note de service (informe ou donne une consigne), le compte rendu (résume les décisions d’une réunion). En externe : la lettre commerciale, le devis et la relance client.'
        ]
      }
    ],
    definitions: [
      { term: 'Note de service', meaning: 'Document interne bref diffusant une information officielle ou une consigne de la direction.' },
      { term: 'Compte rendu', meaning: 'Trace écrite structurée des points discutés et des décisions prises lors d’une réunion.' }
    ],
    example: {
      title: 'Relance courtoise d’une facture impayée (PME à Dakar)',
      context: 'Un client fidèle a 10 jours de retard sur une facture de 350 000 FCFA.',
      data: [
        { label: 'Objet clair', value: 'Rappel facture n°2025-114 (échéance dépassée)' },
        { label: 'Ton', value: 'Courtois, factuel et ferme' },
        { label: 'Action demandée', value: 'Règlement sous 5 jours ou appel pour échéancier' }
      ],
      conclusion: 'Un message professionnel préserve la relation commerciale tout en défendant la trésorerie.'
    },
    takeaways: [
      'Toujours écrire un objet explicite dès l’envoi.',
      'Une idée par paragraphe, phrases courtes et sans abréviations familières.',
      'Vérifier pièces jointes, dates, chiffres et orthographe avant envoi.',
      'Adapter le registre de langue au destinataire.',
      'Terminer par une action attendue et une formule de politesse sobre.'
    ],
    quizQuestions: [
      { id: 'c-com1-1', subjectId: 'communication', question: 'Quel document résume officiellement les décisions prises en réunion ?', options: ['Le compte rendu', 'La publicité', 'Le devis', 'La facture d’avoir'], correctIndex: 0, explanation: 'Le compte rendu garde la mémoire des échanges et des actions à suivre.' },
      { id: 'c-com1-2', subjectId: 'communication', question: 'Quel est le meilleur objet pour un email professionnel ?', options: ['Urgent stp', 'Demande de devis — 50 chaises bureau (livraison mai)', 'Bonjour', 'Question'], correctIndex: 1, explanation: 'Un objet précis indique immédiatement le sujet au lecteur.' },
      { id: 'c-com1-3', subjectId: 'communication', question: 'Quelle qualité est prioritaire dans une note de service ?', options: ['Clarté et concision', 'Longues phrases poétiques', 'Langage familier', 'Absence de date'], correctIndex: 0, explanation: 'Les consignes doivent être comprises vite et sans ambiguïté.' },
      { id: 'c-com1-4', subjectId: 'communication', question: 'Avant de cliquer sur « Envoyer », que faut-il vérifier en priorité ?', options: ['Pièces jointes, destinataires et fautes', 'La météo du lendemain', 'La marque du clavier', 'Rien'], correctIndex: 0, explanation: 'Un oubli de pièce jointe ou une erreur de montant nuit à la crédibilité.' },
      { id: 'c-com1-5', subjectId: 'communication', question: 'Face à un retard de paiement d’un bon client, quel ton adopter ?', options: ['Agressif', 'Courtois, factuel et précis', 'Ironique', 'Silencieux à jamais'], correctIndex: 1, explanation: 'On rappelle le fait poliment tout en demandant une date de règlement.' }
    ]
  },
  {
    id: 'com-ch2',
    subjectId: 'communication',
    order: 2,
    title: 'Communication orale et présentation',
    readTimeMinutes: 4,
    objectives: [
      'Structurer une présentation orale en 3 temps (accroche, développement, conclusion)',
      'Utiliser efficacement le langage non verbal (regard, posture, voix)',
      'Pratiquer l’écoute active et la reformulation'
    ],
    sections: [
      {
        heading: 'Réussir un exposé ou un pitch client',
        paragraphs: [
          'Une bonne présentation commence par une accroche claire annonçant le sujet et l’intérêt pour le public. Le corps développe 2 à 3 idées fortes illustrées par des exemples. La conclusion synthétise et propose une suite concrète.'
        ]
      },
      {
        heading: 'La force du non-verbal et du feedback',
        paragraphs: [
          'La posture droite, le regard balayant l’auditoire, les pauses et un débit maîtrisé renforcent la crédibilité. En entretien, l’écoute active (ne pas couper la parole, reformuler) évite les malentendus.'
        ]
      }
    ],
    definitions: [
      { term: 'Écoute active', meaning: 'Attitude consistant à écouter attentivement, poser des questions ouvertes et reformuler pour confirmer sa compréhension.' },
      { term: 'Communication non verbale', meaning: 'Ensemble des signaux corporels : regard, gestes, posture, expressions du visage et ton de voix.' }
    ],
    example: {
      title: 'Soutenance de projet DUT1 devant un jury',
      context: 'Un groupe dispose de 7 minutes pour présenter l’étude marketing d’un nouveau jus local.',
      data: [
        { label: 'Introduction (1 min)', value: 'Problème, produit et plan' },
        { label: 'Développement (5 min)', value: 'Marché, prix en FCFA et plan promo' },
        { label: 'Conclusion (1 min)', value: 'Chiffres clés et ouverture' }
      ],
      conclusion: 'Des diapositives épurées (peu de texte) permettent au jury d’écouter les orateurs au lieu de lire.'
    },
    takeaways: [
      'Toujours annoncer un plan simple au début.',
      'Limiter le texte sur les slides : l’oral explique, le visuel appuie.',
      'Regarder son public et faire des pauses courtes entre deux idées.',
      'La reformulation vérifie que le message est bien passé (feedback).',
      'S’entraîner à voix haute avec un chronomètre réduit le stress.'
    ],
    quizQuestions: [
      { id: 'c-com2-1', subjectId: 'communication', question: 'Quel élément fait partie de la communication non verbale ?', options: ['Le contact visuel et la posture', 'Le texte écrit sur Word', 'Le montant HT', 'La signature électronique'], correctIndex: 0, explanation: 'Le non-verbal passe par le corps, le regard et la gestuelle.' },
      { id: 'c-com2-2', subjectId: 'communication', question: 'Que consiste à faire l’écoute active ?', options: ['Reformuler les propos de l’interlocuteur pour confirmer', 'Couper la parole pour montrer qu’on sait', 'Regarder son téléphone', 'Parler très vite'], correctIndex: 0, explanation: 'Reformuler montre l’attention et élimine les malentendus.' },
      { id: 'c-com2-3', subjectId: 'communication', question: 'Pour être lisible lors d’une présentation, une diapositive doit contenir :', options: ['Des mots-clés courts et un visuel clair', 'Des paragraphes entiers en police 8', '20 tableaux collés ensemble', 'Rien d’autre que la date'], correctIndex: 0, explanation: 'Le public écoute l’orateur ; la slide est un repère visuel.' },
      { id: 'c-com2-4', subjectId: 'communication', question: 'Dans quel ordre structurer un exposé professionnel ?', options: ['Accroche/Plan → Idées clés → Conclusion', 'Conclusion → Détails → Salut', 'Uniquement des chiffres au hasard', 'Questions → Plan → Silence'], correctIndex: 0, explanation: 'La structure classique facilite la compréhension de l’auditoire.' },
      { id: 'c-com2-5', subjectId: 'communication', question: 'Pourquoi faire de courtes pauses en parlant ?', options: ['Laisser le temps au public d’assimiler les idées', 'Allonger artificiellement', 'Perdre sa concentration', 'Éviter le contact visuel'], correctIndex: 0, explanation: 'Les silences brefs donnent du poids aux points importants.' }
    ]
  },
  {
    id: 'com-ch3',
    subjectId: 'communication',
    order: 3,
    title: 'Business English : vocabulaire de l’entreprise',
    readTimeMinutes: 4,
    objectives: [
      'Mémoriser les termes anglais essentiels de la vente et de la finance',
      'Comprendre les faux amis fréquents en anglais des affaires',
      'Lire des expressions simples liées aux réunions et délais'
    ],
    sections: [
      {
        heading: 'Ventes, facturation et finance',
        paragraphs: [
          'En entreprise, certains mots reviennent chaque jour : Turnover / Revenue (chiffre d’affaires), Profit (bénéfice), Loss (perte), Invoice (facture), Quote / Quotation (devis), Discount (remise), VAT (TVA), Balance sheet (bilan).'
        ]
      },
      {
        heading: 'Organisation, équipe et délais',
        paragraphs: [
          'Supplier (fournisseur), Customer / Client (client), Staff (personnel), Meeting (réunion), Deadline (échéance), Delivery (livraison), Head office (siège social), Branch (succursale/agence).'
        ]
      }
    ],
    definitions: [
      { term: 'Invoice vs Receipt', meaning: 'Invoice = facture à payer. Receipt = reçu / ticket confirmant que le paiement a déjà été fait.' },
      { term: 'Gross vs Net', meaning: 'Gross = brut (avant déductions/taxes). Net = net (après déductions/taxes).' }
    ],
    example: {
      title: 'Lire une offre fournisseur anglophone (import à Dakar)',
      context: 'Un fournisseur de Londres écrit : "Our turnover grew by 12%. Please pay invoice #88 before the deadline."',
      data: [
        { label: 'Turnover', value: 'Chiffre d’affaires' },
        { label: 'Invoice #88', value: 'Facture n°88' },
        { label: 'Deadline', value: 'Date limite de paiement' }
      ],
      conclusion: 'Maîtriser ce lexique de base évite toute erreur coûteuse lors de commandes internationales.'
    },
    takeaways: [
      'Turnover = chiffre d’affaires (ne pas confondre avec le bénéfice : profit).',
      'Invoice = facture ; Quote = devis ; Receipt = reçu de paiement.',
      'Supplier = fournisseur ; Customer = client.',
      'Deadline = date limite ; Delivery = livraison.',
      'Discount = remise commerciale ; VAT = TVA.'
    ],
    quizQuestions: [
      { id: 'c-com3-1', subjectId: 'communication', question: 'Que signifie le mot anglais « Invoice » ?', options: ['Facture', 'Stock', 'Salaire', 'Banque'], correctIndex: 0, explanation: '« Invoice » désigne la facture commerciale envoyée au client.' },
      { id: 'c-com3-2', subjectId: 'communication', question: 'Comment dit-on « fournisseur » en anglais des affaires ?', options: ['Supplier', 'Customer', 'Deadline', 'Branch'], correctIndex: 0, explanation: 'Supplier = fournisseur ; Customer = client.' },
      { id: 'c-com3-3', subjectId: 'communication', question: 'Que traduit « Balance sheet » en comptabilité ?', options: ['Le bilan comptable', 'La fiche de paie', 'La réunion', 'La publicité'], correctIndex: 0, explanation: 'Balance sheet = bilan (Assets & Liabilities).' },
      { id: 'c-com3-4', subjectId: 'communication', question: 'Quelle différence entre « Gross » et « Net » ?', options: ['Gross = Brut, Net = Net', 'Gross = Petit, Net = Grand', 'Aucun lien', 'Gross = Client, Net = Banque'], correctIndex: 0, explanation: 'Ex. Net salary = salaire net, Gross amount = montant brut.' },
      { id: 'c-com3-5', subjectId: 'communication', question: 'Que signifie « We need to meet the deadline » ?', options: ['Nous devons respecter la date limite', 'Nous devons changer de bureau', 'Nous devons fermer le compte', 'Nous devons augmenter le prix'], correctIndex: 0, explanation: 'Meet the deadline = respecter l’échéance prévue.' }
    ]
  },
  {
    id: 'com-ch4',
    subjectId: 'communication',
    order: 4,
    title: 'Rédiger un email professionnel en anglais',
    readTimeMinutes: 4,
    objectives: [
      'Connaître la structure standard d’un email professionnel anglais',
      'Choisir la bonne salutation et formule de clôture selon le contexte',
      'Utiliser 4 phrases prêtes à l’emploi (demande, pièce jointe, remerciement)'
    ],
    sections: [
      {
        heading: 'Salutation d’ouverture et clôture assorties',
        paragraphs: [
          'Si vous ne connaissez pas le nom : « Dear Sir or Madam, » se termine par « Yours faithfully, ». Si vous connaissez le nom : « Dear Mr Diallo, / Dear Ms Smith, » se termine par « Yours sincerely, » (ou « Best regards, » dans un échange courant).'
        ]
      },
      {
        heading: 'Phrases clés incontournables',
        paragraphs: [
          'Pour introduire : « I am writing to inquire about... » (j’écris pour me renseigner sur...). Pour joindre un fichier : « Please find attached... ». Pour conclure : « I look forward to hearing from you. » (dans l’attente de votre réponse).'
        ]
      }
    ],
    definitions: [
      { term: 'Please find attached', meaning: '« Veuillez trouver ci-joint » — formule polie standard pour accompagner une pièce jointe (facture, devis, CV).' },
      { term: 'Look forward to + -ing', meaning: '« Avoir hâte de / Dans l’attente de ». Toujours suivi d’un verbe en -ING (hearing, meeting, receiving).' }
    ],
    example: {
      title: 'Email envoyé à un partenaire logistique',
      context: 'Subject: Delivery schedule — Order #405\n\nDear Ms Sow,\nPlease find attached the updated order form. Could you please confirm the delivery date?\nI look forward to hearing from you.\nBest regards,\nAïssatou Ndiaye',
      conclusion: 'Court, poli, direct : 4 phrases suffisent pour un email international irréprochable.'
    },
    takeaways: [
      'Dear Sir/Madam ↔ Yours faithfully.',
      'Dear Mr/Ms + Nom ↔ Yours sincerely / Best regards.',
      'Pièce jointe = « Please find attached... ».',
      'Toujours mettre un verbe en -ING après « look forward to ».',
      'Éviter les abréviations SMS (u, thx, asap trop brutal).'
    ],
    quizQuestions: [
      { id: 'c-com4-1', subjectId: 'communication', question: 'Vous écrivez « Dear Sir or Madam, ». Quelle clôture est grammaticalement correcte ?', options: ['Yours faithfully,', 'See ya,', 'Love,', 'Bye bye,'], correctIndex: 0, explanation: 'En anglais formel britannique, Dear Sir/Madam s’associe à Yours faithfully.' },
      { id: 'c-com4-2', subjectId: 'communication', question: 'Complétez : « I look forward to ______ from you. »', options: ['hear', 'hearing', 'heard', 'hears'], correctIndex: 1, explanation: 'Après « look forward to », le verbe prend toujours la forme -ing.' },
      { id: 'c-com4-3', subjectId: 'communication', question: 'Comment dit-on « Veuillez trouver ci-joint la facture » ?', options: ['Please find attached the invoice.', 'Look at the paper here.', 'I send bill now.', 'Invoice is inside the bag.'], correctIndex: 0, explanation: '« Please find attached... » est la formule standard professionnelle.' },
      { id: 'c-com4-4', subjectId: 'communication', question: 'Quelle abréviation utiliser pour une femme quand on ne précise pas si elle est mariée ?', options: ['Ms', 'Mr', 'Sir', 'Doc'], correctIndex: 0, explanation: '« Ms » est neutre et universel dans la correspondance pro moderne.' },
      { id: 'c-com4-5', subjectId: 'communication', question: 'Que signifie « Could you please confirm the delivery date? » ?', options: ['Pouvez-vous confirmer la date de livraison ?', 'Où est le bureau ?', 'Le prix est trop cher.', 'Nous annulons la commande.'], correctIndex: 0, explanation: '« Could you please confirm... » est une demande polie très utile en entreprise.' }
    ]
  },

  // =========================================================================
  // MARKETING (4 chapitres)
  // =========================================================================
  {
    id: 'mkt-ch1',
    subjectId: 'marketing',
    order: 1,
    title: 'Introduction au marketing',
    readTimeMinutes: 4,
    objectives: [
      'Comprendre le rôle du marketing : partir des besoins du client',
      'Maîtriser la démarche SCP (Segmenter, Cibler, Positionner)',
      'Calculer une part de marché simple'
    ],
    sections: [
      {
        heading: 'Vendre ce que le client veut vraiment',
        paragraphs: [
          'Le marketing ne se résume pas à faire de la publicité. Il commence avant même la fabrication : identifier un besoin client, créer l’offre adaptée, fixer le bon prix et la rendre accessible.'
        ]
      },
      {
        heading: 'La démarche stratégique SCP',
        paragraphs: [
          '1. Segmenter : découper le marché en groupes homogènes (étudiants, familles, professionnels).\n2. Cibler : choisir un ou plusieurs segments rentables.\n3. Positionner : définir l’image précise et différente que l’offre occupera dans l’esprit des clients.'
        ]
      }
    ],
    definitions: [
      { term: 'Part de marché (PDM)', meaning: 'Poids des ventes de l’entreprise par rapport aux ventes totales de tous les concurrents sur le marché.' },
      { term: 'Cible marketing', meaning: 'Groupe de clients prioritaires que l’entreprise choisit de séduire et fidéliser.' }
    ],
    formulas: [
      { label: 'Part de marché en valeur', expression: 'PDM = (CA entreprise ÷ CA total du marché) × 100' }
    ],
    example: {
      title: 'Marque de café touba en sachets à Dakar',
      context: 'Sur un marché local estimé à 100 000 000 FCFA par an, une PME réalise 18 000 000 FCFA de ventes.',
      data: [
        { label: 'CA de la PME', value: '18 000 000 FCFA' },
        { label: 'CA total du marché', value: '100 000 000 FCFA' }
      ],
      calculation: [
        'PDM = (18 000 000 ÷ 100 000 000) × 100 = 18 %'
      ],
      conclusion: 'Avec 18 % de part de marché, la marque peut viser les bureaux dakarois comme cible de croissance.'
    },
    takeaways: [
      'Le marketing part toujours des besoins du client.',
      'SCP : Segmenter, Cibler, Positionner.',
      'Le positionnement rend l’offre différente et mémorable.',
      'Part de marché = (CA entreprise ÷ CA marché) × 100.',
      'Fidéliser un client coûte généralement moins cher que d’en conquérir un nouveau.'
    ],
    quizQuestions: [
      { id: 'c-mkt1-1', subjectId: 'marketing', question: 'Que signifie le « S » dans la démarche marketing SCP ?', options: ['Segmenter', 'Solder', 'Stocker', 'Supprimer'], correctIndex: 0, explanation: 'SCP = Segmenter, Cibler, Positionner.' },
      { id: 'c-mkt1-2', subjectId: 'marketing', question: 'Une boutique vend 12 millions sur un marché de 60 millions. Quelle est sa part de marché ?', options: ['12 %', '20 %', '30 %', '50 %'], correctIndex: 1, explanation: '(12 ÷ 60) × 100 = 20 %.' },
      { id: 'c-mkt1-3', subjectId: 'marketing', question: 'Définir une image « bio, locale et abordable » correspond à :', options: ['Au positionnement', 'Au bilan comptable', 'À l’amortissement', 'Au crédit bancaire'], correctIndex: 0, explanation: 'Le positionnement précise la place occupée dans l’esprit du consommateur.' },
      { id: 'c-mkt1-4', subjectId: 'marketing', question: 'Le marketing se limite-t-il à la publicité ?', options: ['Non, il couvre l’étude des besoins, l’offre, le prix, la distribution et la comm.', 'Oui uniquement', 'Oui, c’est juste un logo', 'Non, il ne s’occupe que des impôts'], correctIndex: 0, explanation: 'La publicité n’est qu’un seul des leviers (Promotion).' },
      { id: 'c-mkt1-5', subjectId: 'marketing', question: 'Pourquoi segmenter un marché ?', options: ['Pour adapter l’offre aux attentes de chaque groupe de clients', 'Pour refuser de vendre', 'Pour compliquer le travail', 'Pour baisser la qualité'], correctIndex: 0, explanation: 'Tous les clients n’ont pas les mêmes besoins ni le même budget.' }
    ]
  },
  {
    id: 'mkt-ch2',
    subjectId: 'marketing',
    order: 2,
    title: 'Étude de marché et comportement du consommateur',
    readTimeMinutes: 4,
    objectives: [
      'Distinguer étude quantitative et étude qualitative',
      'Connaître les étapes du processus d’achat client',
      'Exploiter des données concrètes pour prendre une décision'
    ],
    sections: [
      {
        heading: 'Deux études complémentaires',
        paragraphs: [
          'L’étude quantitative utilise un questionnaire sur un large échantillon pour mesurer (combien de clients ? quel budget moyen ?). L’étude qualitative repose sur des entretiens approfondis ou groupes de discussion pour comprendre les motivations et freins (pourquoi achètent-ils ?).'
        ]
      },
      {
        heading: 'Les 5 étapes de la décision d’achat',
        paragraphs: [
          '1. Reconnaissance du besoin → 2. Recherche d’informations → 3. Évaluation des alternatives → 4. Décision d’achat → 5. Sentiment post-achat (satisfaction ou regret).'
        ]
      }
    ],
    definitions: [
      { term: 'Échantillon', meaning: 'Sous-groupe représentatif d’une population interrogé lors d’une enquête.' },
      { term: 'Étude qualitative', meaning: 'Méthode exploratoire (entretiens, observations) visant à comprendre les attentes profondes sans chercher de statistiques lourdes.' }
    ],
    example: {
      title: 'Ouverture d’une salle de sport à Sacré-Cœur (Dakar)',
      context: 'Le porteur de projet interroge d’abord 10 sportifs en entretien (freins/horaires), puis sonde 300 habitants via questionnaire.',
      data: [
        { label: 'Entretiens (qualitatif)', value: 'Principal frein = manque d’horaires tardifs' },
        { label: 'Sondage (quantitatif)', value: '62 % prêts à payer 15 000 FCFA/mois' }
      ],
      conclusion: 'L’entrepreneur décide d’ouvrir jusqu’à 22h et fixe un abonnement à 15 000 FCFA.'
    },
    takeaways: [
      'Quantitative = mesurer (« combien ? ») ; Qualitative = comprendre (« pourquoi ? »).',
      'Combiner les deux réduit le risque d’échec au lancement.',
      'Le parcours client va du besoin jusqu’à la satisfaction après achat.',
      'Le bouche-à-oreille dépend fortement du sentiment post-achat.',
      'Un échantillon doit refléter la cible visée pour être fiable.'
    ],
    quizQuestions: [
      { id: 'c-mkt2-1', subjectId: 'marketing', question: 'Sonder 500 clients avec un questionnaire à choix multiples est une étude :', options: ['Quantitative', 'Qualitative', 'Fiscale', 'Juridique'], correctIndex: 0, explanation: 'Un grand échantillon chiffré relève de l’étude quantitative.' },
      { id: 'c-mkt2-2', subjectId: 'marketing', question: 'Quel outil permet de comprendre en profondeur les freins d’un acheteur ?', options: ['Un entretien individuel (qualitatif)', 'Un calcul de TVA', 'Un inventaire de stock', 'Un virement bancaire'], correctIndex: 0, explanation: 'L’entretien explore les raisons profondes et émotions.' },
      { id: 'c-mkt2-3', subjectId: 'marketing', question: 'Quelle est la première étape du processus d’achat ?', options: ['La reconnaissance d’un besoin', 'Le paiement', 'Le retour produit', 'La publicité TV'], correctIndex: 0, explanation: 'Tout achat démarre par un besoin ressenti.' },
      { id: 'c-mkt2-4', subjectId: 'marketing', question: 'Pourquoi soigner l’expérience après l’achat (SAV) ?', options: ['Pour générer satisfaction, fidélité et bouche-à-oreille positif', 'Pour perdre le client', 'Pour augmenter les coûts inutiles', 'Aucun impact'], correctIndex: 0, explanation: 'Un client satisfait revient et recommande l’entreprise.' },
      { id: 'c-mkt2-5', subjectId: 'marketing', question: 'Qu’est-ce qu’un échantillon représentatif ?', options: ['Un groupe dont les caractéristiques reflètent celles de la population totale', 'Les 3 meilleurs amis du patron', 'Une facture', 'Un rayon vide'], correctIndex: 0, explanation: 'Sans représentativité, les résultats du sondage sont faussés.' }
    ]
  },
  {
    id: 'mkt-ch3',
    subjectId: 'marketing',
    order: 3,
    title: 'Les 4P : produit et prix',
    readTimeMinutes: 5,
    objectives: [
      'Comprendre les caractéristiques du produit et son cycle de vie',
      'Comparer les 3 stratégies de prix (écrémage, pénétration, alignement)',
      'Calculer un prix de vente à partir du coût et du taux de marge'
    ],
    sections: [
      {
        heading: 'La politique Produit',
        paragraphs: [
          'Un produit combine des attributs tangibles (qualité, packaging, format) et immatériels (marque, garantie, SAV). Il traverse 4 phases de vie : lancement, croissance, maturité et déclin.'
        ]
      },
      {
        heading: 'La politique Prix',
        paragraphs: [
          'Le prix détermine la rentabilité et l’image perçue. On distingue l’écrémage (prix élevé, image premium), la pénétration (prix bas pour gagner vite des clients) et l’alignement (prix proche des concurrents).'
        ]
      }
    ],
    definitions: [
      { term: 'Prix psychologique', meaning: 'Prix idéal jugé ni trop cher (frein d’achat) ni trop bas (doute sur la qualité) par le consommateur.' },
      { term: 'Taux de marge', meaning: 'Marge commerciale exprimée en pourcentage du coût d’achat HT.' }
    ],
    formulas: [
      { label: 'Marge commerciale', expression: 'Marge = Prix de vente HT − Coût d’achat HT' },
      { label: 'Taux de marge', expression: 'Taux de marge = (Marge ÷ Coût d’achat HT) × 100' },
      { label: 'Panier moyen', expression: 'Panier moyen = CA ÷ Nombre de clients/commandes' }
    ],
    example: {
      title: 'Fixer le prix d’une paire de chaussures à Sandaga',
      context: 'Un commerçant achète une paire 10 000 FCFA HT et la revend 14 000 FCFA HT.',
      data: [
        { label: 'Coût d’achat HT', value: '10 000 FCFA' },
        { label: 'Prix de vente HT', value: '14 000 FCFA' }
      ],
      calculation: [
        'Marge = 14 000 − 10 000 = 4 000 FCFA',
        'Taux de marge = (4 000 ÷ 10 000) × 100 = 40 %'
      ],
      conclusion: 'Le taux de marge est de 40 %. Il doit permettre de couvrir le loyer, les salaires et dégager un bénéfice.'
    },
    takeaways: [
      'Cycle de vie produit : lancement, croissance, maturité, déclin.',
      'Écrémage = prix élevé ; Pénétration = prix bas ; Alignement = prix du marché.',
      'Le prix doit être cohérent avec le positionnement et couvrir les coûts.',
      'Marge = Prix de vente HT − Coût d’achat HT.',
      'Un packaging pratique protège le produit et déclenche l’achat en rayon.'
    ],
    quizQuestions: [
      { id: 'c-mkt3-1', subjectId: 'marketing', question: 'Une marque vend un jus naturel très cher pour affirmer son image luxe. C’est une stratégie :', options: ['D’écrémage', 'De pénétration', 'De déstockage', 'De liquidation'], correctIndex: 0, explanation: 'L’écrémage vise une clientèle prête à payer un prix élevé.' },
      { id: 'c-mkt3-2', subjectId: 'marketing', question: 'Dans quelle phase du cycle de vie les ventes atteignent-elles un plafond avec forte concurrence ?', options: ['Maturité', 'Lancement', 'Conception', 'Inventaire'], correctIndex: 0, explanation: 'En maturité, le marché est équipé et très concurrentiel.' },
      { id: 'c-mkt3-3', subjectId: 'marketing', question: 'Un article acheté 5 000 FCFA HT est revendu 6 500 FCFA HT. Quel est le taux de marge ?', options: ['15 %', '23 %', '30 %', '65 %'], correctIndex: 2, explanation: '(1 500 ÷ 5 000) × 100 = 30 %.' },
      { id: 'c-mkt3-4', subjectId: 'marketing', question: 'Lancer un abonnement telecom à prix très bas pour attirer un maximum de clients est une stratégie de :', options: ['Pénétration', 'Écrémage', 'Rareté', 'Retrait'], correctIndex: 0, explanation: 'La pénétration sacrifie la marge unitaire pour gagner vite des parts de marché.' },
      { id: 'c-mkt3-5', subjectId: 'marketing', question: 'Que vérifie le « prix psychologique » ?', options: ['Le prix jugé acceptable entre qualité perçue et budget client', 'Le prix fixé par la banque', 'Le coût de transport seul', 'La TVA'], correctIndex: 0, explanation: 'En dessous le client doute de la qualité ; au-dessus il trouve trop cher.' }
    ]
  },
  {
    id: 'mkt-ch4',
    subjectId: 'marketing',
    order: 4,
    title: 'Les 4P : distribution et communication',
    readTimeMinutes: 4,
    objectives: [
      'Différencier canal direct, court et long de distribution',
      'Connaître les outils de communication média et hors-média',
      'Calculer un taux de transformation commercial'
    ],
    sections: [
      {
        heading: 'La politique Distribution (Place)',
        paragraphs: [
          'Elle rend le produit disponible au bon endroit et au bon moment. On distingue le canal direct (aucun intermédiaire : producteur → client), court (un détaillant : producteur → boutique → client) et long (grossiste + détaillant).'
        ]
      },
      {
        heading: 'La politique Communication (Promotion)',
        paragraphs: [
          'Elle fait connaître l’offre et donne envie d’acheter : médias classiques (TV, radio, affichage), digital (réseaux sociaux, WhatsApp Business, influenceurs), et hors-média (promotions, dégustations, parrainage, salons).'
        ]
      }
    ],
    definitions: [
      { term: 'Omnicanal', meaning: 'Stratégie combinant boutique physique, site web et réseaux sociaux de façon fluide pour le client.' },
      { term: 'Taux de transformation', meaning: 'Pourcentage de visiteurs ou prospects qui passent effectivement à l’achat.' }
    ],
    formulas: [
      { label: 'Taux de transformation', expression: 'Taux = (Nombre d’acheteurs ÷ Nombre de visiteurs) × 100' }
    ],
    example: {
      title: 'Campagne WhatsApp & boutique à Dakar Plateau',
      context: 'Une boutique de prêt-à-porter attire 250 visiteurs dans la semaine suite à une promo sur Instagram et réalise 25 ventes.',
      data: [
        { label: 'Visiteurs', value: '250' },
        { label: 'Achats validés', value: '25' }
      ],
      calculation: [
        'Taux de transformation = (25 ÷ 250) × 100 = 10 %'
      ],
      conclusion: '1 visiteur sur 10 achète : la boutique peut améliorer l’accueil et l’essayage pour monter à 15 %.'
    },
    takeaways: [
      'Canal direct = 0 intermédiaire ; court = 1 ; long = 2 ou plus.',
      'Le digital (réseaux sociaux, WhatsApp Business) est très efficace pour les PME.',
      'Média = TV/radio/affichage ; Hors-média = promos/salons/PLV.',
      'Les 4P doivent toujours rester cohérents entre eux.',
      'Taux de transformation = (Acheteurs ÷ Visiteurs) × 100.'
    ],
    quizQuestions: [
      { id: 'c-mkt4-1', subjectId: 'marketing', question: 'Un artisan vend ses sacs directement sur son stand et son compte Instagram. C’est un canal :', options: ['Direct', 'Long', 'Grossiste', 'Douanier'], correctIndex: 0, explanation: 'Il n’y a aucun intermédiaire entre le producteur et le consommateur.' },
      { id: 'c-mkt4-2', subjectId: 'marketing', question: 'Sur 100 personnes entrant dans une pharmacie, 30 achètent un produit. Quel est le taux de transformation ?', options: ['10 %', '30 %', '70 %', '3 %'], correctIndex: 1, explanation: '(30 ÷ 100) × 100 = 30 %.' },
      { id: 'c-mkt4-3', subjectId: 'marketing', question: 'Organiser une dégustation gratuite dans un supermarché est une action de communication :', options: ['Hors-média (promotion des ventes)', 'Comptable', 'Bancaire', 'Juridique'], correctIndex: 0, explanation: 'La dégustation ne passe pas par les médias de masse (TV/radio).' },
      { id: 'c-mkt4-4', subjectId: 'marketing', question: 'Vendre à la fois en boutique physique et sur un site e-commerce relié relève de :', options: ['L’omnicanal', 'La rupture de stock', 'L’écrémage pur', 'La comptabilité'], correctIndex: 0, explanation: 'L’omnicanal unifie l’expérience physique et digitale.' },
      { id: 'c-mkt4-5', subjectId: 'marketing', question: 'Un circuit comprenant producteur → grossiste → détaillant → client est un canal :', options: ['Long', 'Direct', 'Ultra-court', 'Unique'], correctIndex: 0, explanation: 'Au moins deux intermédiaires caractérisent un canal long.' }
    ]
  }
];
