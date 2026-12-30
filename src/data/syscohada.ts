import {
  AccountingPrinciple,
  SyscohadaAccount,
  SyscohadaClassInfo
} from '../types';

export const SYSCOHADA_CLASSES: SyscohadaClassInfo[] = [
  { num: 1, title: 'Comptes de ressources durables', shortTitle: 'Ressources durables', description: 'Capitaux propres, réserves, résultat, subventions, provisions financières et emprunts.' },
  { num: 2, title: 'Comptes d’actif immobilisé', shortTitle: 'Actif immobilisé', description: 'Immobilisations incorporelles, corporelles, financières et leurs amortissements/dépréciations.' },
  { num: 3, title: 'Comptes de stocks', shortTitle: 'Stocks', description: 'Marchandises, matières premières, produits fabriqués, emballages stockés et dépréciations.' },
  { num: 4, title: 'Comptes de tiers', shortTitle: 'Tiers', description: 'Fournisseurs, clients, personnel, organismes sociaux, État (TVA, impôts) et associés.' },
  { num: 5, title: 'Comptes de trésorerie', shortTitle: 'Trésorerie', description: 'Titres de placement, valeurs à encaisser, banques, chèques postaux, monnaie électronique et caisse.' },
  { num: 6, title: 'Comptes de charges des activités ordinaires', shortTitle: 'Charges AO', description: 'Achats, transports, services extérieurs, impôts, charges de personnel, frais financiers et dotations.' },
  { num: 7, title: 'Comptes de produits des activités ordinaires', shortTitle: 'Produits AO', description: 'Ventes, production stockée/immobilisée, subventions d’exploitation, produits financiers et reprises.' },
  { num: 8, title: 'Comptes des autres charges et autres produits', shortTitle: 'HAO', description: 'Opérations hors activités ordinaires (cessions d’immobilisations, charges/produits HAO, impôt sur le résultat).' },
  { num: 9, title: 'Engagements hors bilan et comptabilité analytique', shortTitle: 'Hors bilan / Analytique', description: 'Cautions, avals, garanties données ou reçues et suivi analytique des coûts.' }
];

export const SYSCOHADA_ACCOUNTS: SyscohadaAccount[] = [
  // ---- CLASSE 1 : RESSOURCES DURABLES ----
  { code: '101', label: 'Capital social', classNum: 1, normalBalance: 'Créditeur', important: true, keywords: 'capital apport associe creation societe', exampleEntry: 'Débit 521 Banque / Crédit 101 Capital social (apport initial des associés).' },
  { code: '103', label: 'Capital personnel', classNum: 1, normalBalance: 'Créditeur', important: true, keywords: 'exploitant individuel apport commercant', exampleEntry: 'Débit 521 Banque / Crédit 103 Capital personnel.' },
  { code: '104', label: 'Compte de l’exploitant', classNum: 1, normalBalance: 'Variable', keywords: 'retrait apport temporaire exploitant' },
  { code: '105', label: 'Primes liées au capital social', classNum: 1, normalBalance: 'Créditeur', keywords: 'prime emission fusion' },
  { code: '111', label: 'Réserve légale', classNum: 1, normalBalance: 'Créditeur', important: true, keywords: 'benefice affectation reserve 10%' },
  { code: '112', label: 'Réserves statutaires ou contractuelles', classNum: 1, normalBalance: 'Créditeur', keywords: 'reserve statuts' },
  { code: '118', label: 'Autres réserves', classNum: 1, normalBalance: 'Créditeur', keywords: 'facultative reserve libre' },
  { code: '121', label: 'Report à nouveau créditeur', classNum: 1, normalBalance: 'Créditeur', keywords: 'benefice reporte' },
  { code: '129', label: 'Report à nouveau débiteur', classNum: 1, normalBalance: 'Débiteur', keywords: 'perte reportee deficit' },
  { code: '130', label: 'Résultat en instance d’affectation', classNum: 1, normalBalance: 'Variable', keywords: 'affectation ag ordinaire' },
  { code: '131', label: 'Résultat net : bénéfice', classNum: 1, normalBalance: 'Créditeur', important: true, keywords: 'benefice cloture resultat profit', exampleEntry: 'Soldes créditeurs produits − soldes débiteurs charges > 0 → Crédit 131 Résultat net (bénéfice).' },
  { code: '139', label: 'Résultat net : perte', classNum: 1, normalBalance: 'Débiteur', important: true, keywords: 'perte deficit resultat cloture', exampleEntry: 'Si charges > produits → Débit 139 Résultat net (perte).' },
  { code: '141', label: 'Subventions d’équipement', classNum: 1, normalBalance: 'Créditeur', keywords: 'aide investissement etat' },
  { code: '151', label: 'Amortissements dérogatoires', classNum: 1, normalBalance: 'Créditeur', keywords: 'fiscal provision reglementee' },
  { code: '162', label: 'Emprunts et dettes auprès des établissements de crédit', classNum: 1, normalBalance: 'Créditeur', important: true, keywords: 'pret banque emprunt credit dette', exampleEntry: 'Débit 521 Banque / Crédit 162 Emprunts bancaires (déblocage d’un prêt).' },
  { code: '165', label: 'Dépôts et cautionnements reçus', classNum: 1, normalBalance: 'Créditeur', keywords: 'caution garantie recue' },
  { code: '173', label: 'Dettes de location-acquisition / crédit-bail mobilier', classNum: 1, normalBalance: 'Créditeur', keywords: 'leasing credit bail syscohada revise' },
  { code: '191', label: 'Provisions pour litiges', classNum: 1, normalBalance: 'Créditeur', important: true, keywords: 'proces risque provision', exampleEntry: 'Débit 6911 Dotations aux provisions / Crédit 191 Provisions pour litiges.' },
  { code: '194', label: 'Provisions pour pertes de change', classNum: 1, normalBalance: 'Créditeur', keywords: 'devise risque change' },
  { code: '196', label: 'Provisions pour pensions et obligations similaires', classNum: 1, normalBalance: 'Créditeur', keywords: 'indemnite depart retraite' },
  { code: '197', label: 'Provisions pour charges à répartir sur plusieurs exercices', classNum: 1, normalBalance: 'Créditeur', keywords: 'grosse reparation entretien' },

  // ---- CLASSE 2 : ACTIF IMMOBILISÉ ----
  { code: '211', label: 'Frais de développement', classNum: 2, normalBalance: 'Débiteur', keywords: 'recherche developpement incorporel' },
  { code: '213', label: 'Logiciels et sites internet', classNum: 2, normalBalance: 'Débiteur', important: true, keywords: 'application web incorporel saas', exampleEntry: 'Débit 213 Logiciels + 4451 TVA / Crédit 481 Fournisseurs d’investissements.' },
  { code: '215', label: 'Fonds commercial', classNum: 2, normalBalance: 'Débiteur', keywords: 'clientele fonds commerce achalandage' },
  { code: '222', label: 'Terrains nus', classNum: 2, normalBalance: 'Débiteur', important: true, keywords: 'terrain sol foncier non amortissable' },
  { code: '231', label: 'Bâtiments industriels, agricoles, administratifs et commerciaux', classNum: 2, normalBalance: 'Débiteur', important: true, keywords: 'immeuble local boutique construction', exampleEntry: 'Débit 231 Bâtiments / Crédit 481 Fournisseurs d’investissements.' },
  { code: '241', label: 'Matériel et outillage industriel et commercial', classNum: 2, normalBalance: 'Débiteur', important: true, keywords: 'machine outil equipement four', exampleEntry: 'Débit 241 Matériel et outillage + 4451 TVA / Crédit 481 Fournisseurs d’investissements.' },
  { code: '244', label: 'Matériel et mobilier', classNum: 2, normalBalance: 'Débiteur', important: true, keywords: 'bureau chaise meuble informatique ordinateur', exampleEntry: 'Débit 244 Matériel et mobilier / Crédit 521 Banque.' },
  { code: '245', label: 'Matériel de transport', classNum: 2, normalBalance: 'Débiteur', important: true, keywords: 'camion voiture vehicule scooter livraison', exampleEntry: 'Débit 245 Matériel de transport / Crédit 481 Fournisseurs d’investissements.' },
  { code: '261', label: 'Titres de participation', classNum: 2, normalBalance: 'Débiteur', keywords: 'filiale action long terme' },
  { code: '275', label: 'Dépôts et cautionnements versés', classNum: 2, normalBalance: 'Débiteur', keywords: 'caution loyer versée garantie senelec' },
  { code: '2813', label: 'Amortissements des logiciels et sites internet', classNum: 2, normalBalance: 'Créditeur', keywords: 'amortissement incorporel logiciel' },
  { code: '2831', label: 'Amortissements des bâtiments industriels et commerciaux', classNum: 2, normalBalance: 'Créditeur', keywords: 'amortissement immeuble local' },
  { code: '2841', label: 'Amortissements du matériel et outillage', classNum: 2, normalBalance: 'Créditeur', important: true, keywords: 'amortissement machine four', exampleEntry: 'Débit 6813 Dotations amort. corporelles / Crédit 2841.' },
  { code: '2844', label: 'Amortissements du matériel et mobilier', classNum: 2, normalBalance: 'Créditeur', important: true, keywords: 'amortissement ordinateur bureau mobilier' },
  { code: '2845', label: 'Amortissements du matériel de transport', classNum: 2, normalBalance: 'Créditeur', important: true, keywords: 'amortissement camion vehicule', exampleEntry: 'Débit 6813 / Crédit 2845 (constatation annuelle de l’usure du véhicule).' },
  { code: '291', label: 'Dépréciations des immobilisations incorporelles', classNum: 2, normalBalance: 'Créditeur', keywords: 'perte valeur logiciel' },
  { code: '292', label: 'Dépréciations des terrains', classNum: 2, normalBalance: 'Créditeur', keywords: 'perte valeur terrain' },
  { code: '294', label: 'Dépréciations du matériel', classNum: 2, normalBalance: 'Créditeur', keywords: 'depreciation machine' },

  // ---- CLASSE 3 : STOCKS ----
  { code: '311', label: 'Marchandises', classNum: 3, normalBalance: 'Débiteur', important: true, keywords: 'stock boutique magasin revente', exampleEntry: 'Clôture : Débit 6031 Variation de stocks / Crédit 311 (annulation SI), puis inverse pour SF.' },
  { code: '321', label: 'Matières premières', classNum: 3, normalBalance: 'Débiteur', important: true, keywords: 'stock farine tissu bois fabrication' },
  { code: '331', label: 'Matières consommables', classNum: 3, normalBalance: 'Débiteur', keywords: 'carburant huile produit entretien stock' },
  { code: '335', label: 'Emballages stockés', classNum: 3, normalBalance: 'Débiteur', important: true, keywords: 'palette carton bouteille casier emballage', exampleEntry: 'Débit 335 Emballages / Crédit 6033 Variations de stocks d’autres approvisionnements.' },
  { code: '361', label: 'Produits finis', classNum: 3, normalBalance: 'Débiteur', important: true, keywords: 'stock production usine' },
  { code: '381', label: 'Marchandises en cours de route', classNum: 3, normalBalance: 'Débiteur', keywords: 'transit port import' },
  { code: '391', label: 'Dépréciations des stocks de marchandises', classNum: 3, normalBalance: 'Créditeur', important: true, keywords: 'perte stock obsolet abime', exampleEntry: 'Débit 6593 Charges pour dépréciations des stocks / Crédit 391 Dépréciations.' },
  { code: '392', label: 'Dépréciations des stocks de matières premières', classNum: 3, normalBalance: 'Créditeur', keywords: 'perte valeur matiere' },

  // ---- CLASSE 4 : TIERS ----
  { code: '401', label: 'Fournisseurs, dettes en compte', classNum: 4, normalBalance: 'Créditeur', important: true, keywords: 'fournisseur achat credit dette', exampleEntry: 'Débit 601 Achats + 4452 TVA / Crédit 401 Fournisseurs.' },
  { code: '402', label: 'Fournisseurs, effets à payer', classNum: 4, normalBalance: 'Créditeur', keywords: 'traite lettre change billet ordre' },
  { code: '408', label: 'Fournisseurs, factures non parvenues (FNP)', classNum: 4, normalBalance: 'Créditeur', important: true, keywords: 'fnp regularisation charge a payer', exampleEntry: 'Débit 601 ou 605 + TVA / Crédit 408 Fournisseurs, FNP.' },
  { code: '4091', label: 'Fournisseurs, avances et acomptes versés', classNum: 4, normalBalance: 'Débiteur', keywords: 'acompte avance fournisseur commande' },
  { code: '4094', label: 'Fournisseurs, créances pour emballages à rendre', classNum: 4, normalBalance: 'Débiteur', important: true, keywords: 'consignation emballage rendu fournisseur', exampleEntry: 'Débit 4094 / Crédit 401 lors de la consignation payée au fournisseur.' },
  { code: '411', label: 'Clients', classNum: 4, normalBalance: 'Débiteur', important: true, keywords: 'client vente credit creance', exampleEntry: 'Débit 411 Clients / Crédit 701 Ventes + 4431 TVA facturée.' },
  { code: '412', label: 'Clients, effets à recevoir', classNum: 4, normalBalance: 'Débiteur', keywords: 'traite effet commerce client' },
  { code: '416', label: 'Créances clients litigieuses ou douteuses', classNum: 4, normalBalance: 'Débiteur', important: true, keywords: 'douteux impaye litigieux client', exampleEntry: 'Débit 416 Clients douteux / Crédit 411 Clients (reclassement).' },
  { code: '418', label: 'Clients, produits à recevoir (FAE)', classNum: 4, normalBalance: 'Débiteur', important: true, keywords: 'fae facture a etablir regularisation', exampleEntry: 'Débit 418 Clients, produits à recevoir / Crédit 701 Ventes + 4431 TVA.' },
  { code: '4191', label: 'Clients, avances et acomptes reçus', classNum: 4, normalBalance: 'Créditeur', keywords: 'acompte avance client commande' },
  { code: '4194', label: 'Clients, dettes pour emballages consignés', classNum: 4, normalBalance: 'Créditeur', important: true, keywords: 'consignation emballage client casier', exampleEntry: 'Débit 411 Clients / Crédit 4194 lors de la consignation facturée au client.' },
  { code: '421', label: 'Personnel, avances et acomptes', classNum: 4, normalBalance: 'Débiteur', important: true, keywords: 'acompte salaire avance employe quinzaine', exampleEntry: 'Débit 421 Personnel, avances / Crédit 571 Caisse ou 521 Banque.' },
  { code: '422', label: 'Personnel, rémunérations dues', classNum: 4, normalBalance: 'Créditeur', important: true, keywords: 'salaire paie employe personnel net', exampleEntry: 'Débit 661 Rémunérations directes / Crédit 422 Personnel, rémunérations dues.' },
  { code: '428', label: 'Personnel, charges à payer (congés payés)', classNum: 4, normalBalance: 'Créditeur', keywords: 'conge paye prime regularisation' },
  { code: '431', label: 'Sécurité sociale (CSS / IPRES)', classNum: 4, normalBalance: 'Créditeur', important: true, keywords: 'cotisation sociale ipres css retraite', exampleEntry: 'Débit 664 Charges sociales / Crédit 431 Sécurité sociale.' },
  { code: '432', label: 'Caisses de retraite complémentaire', classNum: 4, normalBalance: 'Créditeur', keywords: 'retraite cadre ipres' },
  { code: '438', label: 'Organismes sociaux, charges à payer', classNum: 4, normalBalance: 'Créditeur', keywords: 'cotisation conge regularisation' },
  { code: '441', label: 'État, impôt sur les bénéfices', classNum: 4, normalBalance: 'Créditeur', important: true, keywords: 'is impot societe benefice etat' },
  { code: '442', label: 'État, autres impôts et taxes', classNum: 4, normalBalance: 'Créditeur', keywords: 'patente contribution fonciere' },
  { code: '4431', label: 'État, TVA facturée sur ventes', classNum: 4, normalBalance: 'Créditeur', important: true, keywords: 'tva collectee vente facturée etat', exampleEntry: 'Débit 411 Clients / Crédit 701 Ventes + 4431 TVA facturée (18 %).' },
  { code: '4432', label: 'État, TVA facturée sur prestations de services', classNum: 4, normalBalance: 'Créditeur', keywords: 'tva service prestation' },
  { code: '4441', label: 'État, TVA due', classNum: 4, normalBalance: 'Créditeur', important: true, keywords: 'tva a payer decaisser liquidation' },
  { code: '4449', label: 'État, crédit de TVA à reporter', classNum: 4, normalBalance: 'Débiteur', keywords: 'credit tva report' },
  { code: '4451', label: 'État, TVA récupérable sur immobilisations', classNum: 4, normalBalance: 'Débiteur', important: true, keywords: 'tva machine vehicule immo' },
  { code: '4452', label: 'État, TVA récupérable sur achats', classNum: 4, normalBalance: 'Débiteur', important: true, keywords: 'tva deductible achat recuperable', exampleEntry: 'Débit 601 Achats + 4452 TVA récupérable / Crédit 401 Fournisseurs.' },
  { code: '4454', label: 'État, TVA récupérable sur services extérieurs', classNum: 4, normalBalance: 'Débiteur', keywords: 'tva loyer pub telephone service' },
  { code: '4472', label: 'Impôts sur salaires (retenues à la source)', classNum: 4, normalBalance: 'Créditeur', important: true, keywords: 'trimf ir salarial retenue' },
  { code: '448', label: 'État, charges à payer et produits à recevoir', classNum: 4, normalBalance: 'Variable', keywords: 'regularisation impots' },
  { code: '461', label: 'Associés, opérations sur le capital', classNum: 4, normalBalance: 'Variable', keywords: 'associe liberation capital apport' },
  { code: '471', label: 'Débiteurs et créditeurs divers', classNum: 4, normalBalance: 'Variable', keywords: 'divers attente tiers' },
  { code: '476', label: 'Charges constatées d’avance (CCA)', classNum: 4, normalBalance: 'Débiteur', important: true, keywords: 'cca regularisation assurance loyer avance', exampleEntry: 'Débit 476 CCA / Crédit 625 Primes d’assurance (part de l’année N+1).' },
  { code: '477', label: 'Produits constatés d’avance (PCA)', classNum: 4, normalBalance: 'Créditeur', important: true, keywords: 'pca regularisation produit avance', exampleEntry: 'Débit 706 Services vendus / Crédit 477 PCA (part de l’année N+1).' },
  { code: '481', label: 'Fournisseurs d’investissements', classNum: 4, normalBalance: 'Créditeur', important: true, keywords: 'achat machine credit fournisseur immobilisation' },
  { code: '485', label: 'Créances sur cessions d’immobilisations', classNum: 4, normalBalance: 'Débiteur', keywords: 'vente vehicule machine credit' },
  { code: '491', label: 'Dépréciations des comptes clients', classNum: 4, normalBalance: 'Créditeur', important: true, keywords: 'depreciation client douteux provision', exampleEntry: 'Débit 6594 Charges pour dépréciations des créances / Crédit 491.' },

  // ---- CLASSE 5 : TRÉSORERIE ----
  { code: '501', label: 'Titres du Trésor et bons de caisse à court terme', classNum: 5, normalBalance: 'Débiteur', keywords: 'placement titre' },
  { code: '513', label: 'Chèques à encaisser', classNum: 5, normalBalance: 'Débiteur', important: true, keywords: 'cheque remis encaissement coffre', exampleEntry: 'Débit 513 Chèques à encaisser / Crédit 411 Clients.' },
  { code: '514', label: 'Chèques à l’encaissement', classNum: 5, normalBalance: 'Débiteur', keywords: 'cheque remis banque' },
  { code: '515', label: 'Cartes de crédit à encaisser', classNum: 5, normalBalance: 'Débiteur', keywords: 'tpe carte bancaire' },
  { code: '521', label: 'Banques locales', classNum: 5, normalBalance: 'Débiteur', important: true, keywords: 'banque compte virement cheque cbao sgbs boa ecobank', exampleEntry: 'Débit 521 Banques locales / Crédit 411 Clients (règlement par virement).' },
  { code: '531', label: 'Chèques postaux', classNum: 5, normalBalance: 'Débiteur', keywords: 'ccp poste' },
  { code: '551', label: 'Monnaie électronique – cartes carburant et autres', classNum: 5, normalBalance: 'Débiteur', important: true, keywords: 'wave orange money mobile money carte free money', exampleEntry: 'Débit 551 Monnaie électronique / Crédit 701 Ventes (paiement Wave).' },
  { code: '552', label: 'Monnaie électronique – téléphone portable', classNum: 5, normalBalance: 'Débiteur', keywords: 'orange money wave wallet mobile' },
  { code: '561', label: 'Crédits de trésorerie', classNum: 5, normalBalance: 'Créditeur', keywords: 'decouvert bancaire facilite caisse' },
  { code: '565', label: 'Escompte de crédits ordinaires', classNum: 5, normalBalance: 'Créditeur', keywords: 'escompte traite banque' },
  { code: '571', label: 'Caisse siège social (espèces)', classNum: 5, normalBalance: 'Débiteur', important: true, keywords: 'caisse especes liquide cash', exampleEntry: 'Débit 571 Caisse / Crédit 701 Ventes de marchandises (vente au comptant).' },
  { code: '585', label: 'Virements de fonds', classNum: 5, normalBalance: 'Variable', important: true, keywords: 'transfert caisse banque interne', exampleEntry: 'Débit 585 / Crédit 571 puis Débit 521 / Crédit 585 (dépôt d’espèces en banque).' },
  { code: '591', label: 'Dépréciations des titres de placement', classNum: 5, normalBalance: 'Créditeur', keywords: 'perte valeur titre court terme' },

  // ---- CLASSE 6 : CHARGES DES ACTIVITÉS ORDINAIRES ----
  { code: '601', label: 'Achats de marchandises', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'achat marchandise boutique revente', exampleEntry: 'Débit 601 Achats de marchandises + 4452 TVA / Crédit 401 Fournisseurs.' },
  { code: '602', label: 'Achats de matières premières et fournitures liées', classNum: 6, normalBalance: 'Débiteur', keywords: 'achat matiere premiere production' },
  { code: '6031', label: 'Variations des stocks de marchandises', classNum: 6, normalBalance: 'Variable', important: true, keywords: 'variation stock si sf inventaire' },
  { code: '6032', label: 'Variations des stocks de matières premières', classNum: 6, normalBalance: 'Variable', keywords: 'variation stock matiere' },
  { code: '6033', label: 'Variations des stocks d’autres approvisionnements (emballages)', classNum: 6, normalBalance: 'Variable', keywords: 'variation stock emballage' },
  { code: '604', label: 'Achats stockés de matières et fournitures consommables', classNum: 6, normalBalance: 'Débiteur', keywords: 'fourniture atelier consommable' },
  { code: '605', label: 'Autres achats (eau, électricité, fournitures bureau)', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'electricite senelec eau sde bureau' },
  { code: '608', label: 'Achats d’emballages', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'achat emballage carton sachet bouteille' },
  { code: '611', label: 'Transports sur achats', classNum: 6, normalBalance: 'Débiteur', keywords: 'transport livraison fret' },
  { code: '612', label: 'Transports sur ventes', classNum: 6, normalBalance: 'Débiteur', keywords: 'livraison client transport' },
  { code: '618', label: 'Autres frais de transport', classNum: 6, normalBalance: 'Débiteur', keywords: 'deplacement mission transport' },
  { code: '622', label: 'Locations et charges locatives', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'loyer boutique local bail' },
  { code: '623', label: 'Redevances de location-acquisition', classNum: 6, normalBalance: 'Débiteur', keywords: 'loyer credit bail' },
  { code: '624', label: 'Entretien, réparations et maintenance', classNum: 6, normalBalance: 'Débiteur', keywords: 'reparation maintenance' },
  { code: '625', label: 'Primes d’assurance', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'assurance incendie vehicule rc' },
  { code: '626', label: 'Études, recherches et documentation', classNum: 6, normalBalance: 'Débiteur', keywords: 'etude conseil doc' },
  { code: '627', label: 'Publicité, publications, relations publiques', classNum: 6, normalBalance: 'Débiteur', keywords: 'pub marketing affichage promo' },
  { code: '628', label: 'Frais de télécommunications', classNum: 6, normalBalance: 'Débiteur', keywords: 'telephone internet orange sonatel' },
  { code: '631', label: 'Frais bancaires', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'agios commission banque frais tenue compte', exampleEntry: 'Débit 631 Frais bancaires / Crédit 521 Banques locales.' },
  { code: '632', label: 'Rémunérations d’intermédiaires et de conseils', classNum: 6, normalBalance: 'Débiteur', keywords: 'honoraires avocat expert comptable' },
  { code: '638', label: 'Autres charges externes', classNum: 6, normalBalance: 'Débiteur', keywords: 'divers service exterieur' },
  { code: '641', label: 'Impôts et taxes directs', classNum: 6, normalBalance: 'Débiteur', keywords: 'patente taxe locale' },
  { code: '646', label: 'Droits d’enregistrement', classNum: 6, normalBalance: 'Débiteur', keywords: 'timbre enregistrement acte' },
  { code: '651', label: 'Pertes sur créances clients', classNum: 6, normalBalance: 'Débiteur', keywords: 'creance irrecouvrable impaye definitif' },
  { code: '6593', label: 'Charges pour dépréciations sur stocks', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'depreciation stock perte', exampleEntry: 'Débit 6593 / Crédit 391 Dépréciations des stocks.' },
  { code: '6594', label: 'Charges pour dépréciations sur créances', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'depreciation client douteux charge', exampleEntry: 'Débit 6594 / Crédit 491 Dépréciations des comptes clients.' },
  { code: '661', label: 'Rémunérations directes versées au personnel national', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'salaire brut personnel paie', exampleEntry: 'Débit 661 Rémunérations / Crédit 422 Net à payer + 431 Cotisations + 4472 Impôts.' },
  { code: '662', label: 'Rémunérations directes versées au personnel non national', classNum: 6, normalBalance: 'Débiteur', keywords: 'salaire expatrie' },
  { code: '663', label: 'Indemnités forfaitaires versées au personnel', classNum: 6, normalBalance: 'Débiteur', keywords: 'prime transport logement panier' },
  { code: '664', label: 'Charges sociales', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'cotisation patronale ipres css' },
  { code: '671', label: 'Intérêts des emprunts', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'interet pret finance emprunt' },
  { code: '672', label: 'Intérêts dans loyers de location-acquisition', classNum: 6, normalBalance: 'Débiteur', keywords: 'interet credit bail' },
  { code: '673', label: 'Escomptes accordés', classNum: 6, normalBalance: 'Débiteur', keywords: 'escompte financier client' },
  { code: '675', label: 'Escomptes des effets de commerce', classNum: 6, normalBalance: 'Débiteur', keywords: 'escompte traite agios' },
  { code: '676', label: 'Pertes de change', classNum: 6, normalBalance: 'Débiteur', keywords: 'devise change perte' },
  { code: '6812', label: 'Dotations aux amortissements des immobilisations incorporelles', classNum: 6, normalBalance: 'Débiteur', keywords: 'amortissement logiciel' },
  { code: '6813', label: 'Dotations aux amortissements des immobilisations corporelles', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'amortissement dotation charge usure vehicule machine', exampleEntry: 'Débit 6813 Dotations amort. corporelles / Crédit 2845 Amort. matériel de transport.' },
  { code: '6911', label: 'Dotations aux provisions pour risques et charges', classNum: 6, normalBalance: 'Débiteur', important: true, keywords: 'provision risque litige' },
  { code: '6913', label: 'Dotations aux dépréciations des immobilisations incorporelles', classNum: 6, normalBalance: 'Débiteur', keywords: 'depreciation immo' },
  { code: '697', label: 'Dotations aux provisions et dépréciations financières', classNum: 6, normalBalance: 'Débiteur', keywords: 'depreciation titre financier' },

  // ---- CLASSE 7 : PRODUITS DES ACTIVITÉS ORDINAIRES ----
  { code: '701', label: 'Ventes de marchandises', classNum: 7, normalBalance: 'Créditeur', important: true, keywords: 'vente chiffre affaires boutique produit', exampleEntry: 'Débit 411 Clients / Crédit 701 Ventes + 4431 TVA facturée.' },
  { code: '702', label: 'Ventes de produits finis', classNum: 7, normalBalance: 'Créditeur', important: true, keywords: 'vente usine production' },
  { code: '706', label: 'Services vendus', classNum: 7, normalBalance: 'Créditeur', important: true, keywords: 'prestation service conseil' },
  { code: '707', label: 'Produits accessoires (ports facturés, emballages vendus)', classNum: 7, normalBalance: 'Créditeur', keywords: 'port facture location accessoire' },
  { code: '7074', label: 'Bonis sur reprises et cessions d’emballages', classNum: 7, normalBalance: 'Créditeur', important: true, keywords: 'boni emballage consigne rendu', exampleEntry: 'Débit 4194 / Crédit 7074 Bonis sur reprises d’emballages (prix reprise < prix consignation).' },
  { code: '711', label: 'Subventions d’exploitation sur produits à l’exportation', classNum: 7, normalBalance: 'Créditeur', keywords: 'aide exploitation etat' },
  { code: '736', label: 'Variations des stocks de produits finis', classNum: 7, normalBalance: 'Variable', keywords: 'production stockee' },
  { code: '754', label: 'Produits des cessions courantes d’immobilisations', classNum: 7, normalBalance: 'Créditeur', keywords: 'cession courante' },
  { code: '7593', label: 'Reprises de charges pour dépréciations sur stocks', classNum: 7, normalBalance: 'Créditeur', keywords: 'reprise depreciation stock' },
  { code: '7594', label: 'Reprises de charges pour dépréciations sur créances', classNum: 7, normalBalance: 'Créditeur', important: true, keywords: 'reprise client douteux', exampleEntry: 'Débit 491 / Crédit 7594 Reprise sur dépréciation client.' },
  { code: '771', label: 'Intérêts de prêts et créances diverses', classNum: 7, normalBalance: 'Créditeur', keywords: 'produit financier placement interet' },
  { code: '773', label: 'Escomptes obtenus', classNum: 7, normalBalance: 'Créditeur', keywords: 'escompte fournisseur reduction financiere' },
  { code: '776', label: 'Gains de change', classNum: 7, normalBalance: 'Créditeur', keywords: 'devise gain change' },
  { code: '781', label: 'Transferts de charges d’exploitation', classNum: 7, normalBalance: 'Créditeur', keywords: 'transfert charge assurance avantage' },
  { code: '7911', label: 'Reprises de provisions pour risques et charges', classNum: 7, normalBalance: 'Créditeur', important: true, keywords: 'reprise provision litige' },
  { code: '7913', label: 'Reprises de dépréciations des immobilisations', classNum: 7, normalBalance: 'Créditeur', keywords: 'reprise immo' },

  // ---- CLASSE 8 : AUTRES CHARGES ET PRODUITS (HAO) ----
  { code: '812', label: 'Valeurs comptables des cessions d’immobilisations corporelles', classNum: 8, normalBalance: 'Débiteur', important: true, keywords: 'vnc cession vente machine hao' },
  { code: '822', label: 'Produits des cessions d’immobilisations corporelles', classNum: 8, normalBalance: 'Créditeur', important: true, keywords: 'prix vente immobilisation cession hao' },
  { code: '831', label: 'Charges hors activités ordinaires', classNum: 8, normalBalance: 'Débiteur', keywords: 'exceptionnel amende sinistre hao' },
  { code: '841', label: 'Produits hors activités ordinaires', classNum: 8, normalBalance: 'Créditeur', keywords: 'exceptionnel don hao' },
  { code: '851', label: 'Dotations aux provisions réglementées', classNum: 8, normalBalance: 'Débiteur', keywords: 'hao provision reglementee' },
  { code: '861', label: 'Reprises de provisions réglementées', classNum: 8, normalBalance: 'Créditeur', keywords: 'reprise hao' },
  { code: '871', label: 'Participation légale aux bénéfices', classNum: 8, normalBalance: 'Débiteur', keywords: 'participation salarie benefice' },
  { code: '891', label: 'Impôts sur les bénéfices de l’exercice', classNum: 8, normalBalance: 'Débiteur', important: true, keywords: 'is impot resultat societe' },
  { code: '895', label: 'Impôt minimum forfaitaire (IMF)', classNum: 8, normalBalance: 'Débiteur', keywords: 'imf impot minimum senegal' },

  // ---- CLASSE 9 : HORS BILAN & COMPTABILITÉ ANALYTIQUE ----
  { code: '901', label: 'Engagements de financement obtenus', classNum: 9, normalBalance: 'Débiteur', keywords: 'caution engagement banque hors bilan' },
  { code: '902', label: 'Engagements de garantie obtenus', classNum: 9, normalBalance: 'Débiteur', keywords: 'garantie aval recu' },
  { code: '905', label: 'Engagements de financement accordés', classNum: 9, normalBalance: 'Débiteur', keywords: 'garantie donnee caution' },
  { code: '911', label: 'Contrepartie des engagements obtenus', classNum: 9, normalBalance: 'Créditeur', keywords: 'contrepartie hors bilan' },
  { code: '915', label: 'Contrepartie des engagements accordés', classNum: 9, normalBalance: 'Créditeur', keywords: 'contrepartie engagement' },
  { code: '921', label: 'Comptes réfléchis (comptabilité analytique)', classNum: 9, normalBalance: 'Variable', keywords: 'analytique cout revient section' },
  { code: '931', label: 'Sections d’analyse (analytique)', classNum: 9, normalBalance: 'Variable', keywords: 'centre analyse atelier distribution' },
  { code: '941', label: 'Inventaire permanent des stocks (analytique)', classNum: 9, normalBalance: 'Débiteur', keywords: 'cout analytique stock' }
];

export const ACCOUNTING_PRINCIPLES: AccountingPrinciple[] = [
  {
    name: 'Partie double',
    summary: 'Chaque opération économique touche au moins deux comptes : un ou plusieurs comptes débités (emplois) et un ou plusieurs comptes crédités (ressources) pour un montant strictement identique.',
    example: 'Une boutique vend pour 100 000 FCFA en espèces : Débit 571 Caisse (100 000) = Crédit 701 Ventes (100 000).'
  },
  {
    name: 'Prudence',
    summary: 'Les pertes ou risques probables doivent être enregistrés dès qu’ils sont connus (provisions, dépréciations), alors que les gains ne sont comptabilisés que lorsqu’ils sont certains.',
    example: 'Si un client risque de ne pas payer sa facture de 500 000 FCFA, on constate une dépréciation (6594 / 491) sans attendre la faillite définitive.'
  },
  {
    name: 'Continuité d’exploitation',
    summary: 'Les comptes sont établis en supposant que l’entreprise va poursuivre normalement son activité dans un avenir prévisible (sans arrêt ni liquidation prochaine).',
    example: 'Une machine achetée 4 000 000 FCFA est amortie sur 5 ans au lieu d’être immédiatement vendue au prix de casse.'
  },
  {
    name: 'Permanence des méthodes',
    summary: 'L’entreprise doit appliquer les mêmes règles et méthodes d’évaluation d’une année sur l’autre afin que les bilans et résultats soient comparables dans le temps.',
    example: 'Si une PME choisit la méthode CMUP pour valoriser ses stocks en 2025, elle garde CMUP en 2026 (sauf changement exceptionnel justifié).'
  },
  {
    name: 'Coût historique',
    summary: 'Les biens entrés dans le patrimoine sont enregistrés à leur coût réel d’achat ou de production à la date d’entrée, sans réévaluer librement au prix du marché.',
    example: 'Un terrain acheté 15 000 000 FCFA à Diamniadio reste inscrit pour 15 000 000 FCFA au bilan même s’il vaut plus cher deux ans après.'
  },
  {
    name: 'Indépendance (spécialisation) des exercices',
    summary: 'Chaque exercice comptable ne doit inclure que les charges et produits qui le concernent réellement, quelle que soit la date de paiement ou d’encaissement.',
    example: 'Une assurance annuelle payée le 1er octobre N couvre 3 mois en N et 9 mois en N+1 : les 9 mois sont reportés en Charges constatées d’avance (476).'
  }
];

export const FINANCIAL_STATEMENTS_DATA = {
  bilan: {
    title: 'Le Bilan (patrimoine au 31/12)',
    note: 'Photographie de l’Actif (ce que l’entreprise possède) et du Passif (comment c’est financé). Total Actif = Total Passif.',
    leftTitle: 'ACTIF (Emplois)',
    leftRows: [
      { label: 'Actif immobilisé (21–27, net d’amort.)', value: '12 000 000 FCFA' },
      { label: 'Actif circulant — Stocks (31–38)', value: '4 500 000 FCFA' },
      { label: 'Actif circulant — Clients (411)', value: '2 500 000 FCFA' },
      { label: 'Trésorerie-Actif (521 + 571)', value: '3 000 000 FCFA' }
    ],
    leftTotal: '22 000 000 FCFA',
    rightTitle: 'PASSIF (Ressources)',
    rightRows: [
      { label: 'Capital social (101)', value: '10 000 000 FCFA' },
      { label: 'Réserves et résultat net (11, 131)', value: '3 500 000 FCFA' },
      { label: 'Dettes financières (162)', value: '5 000 000 FCFA' },
      { label: 'Passif circulant — Fournisseurs/État (401, 44)', value: '3 500 000 FCFA' }
    ],
    rightTotal: '22 000 000 FCFA'
  },
  resultat: {
    title: 'Le Compte de Résultat (flux de l’exercice)',
    note: 'Regroupe les produits (classes 7 et 8 paires) et les charges (classes 6 et 8 impaires) pour mesurer le bénéfice ou la perte.',
    rows: [
      { label: 'Ventes de marchandises (701)', value: '+ 25 000 000 FCFA', highlight: false },
      { label: 'Achats et variations de stocks (601, 6031)', value: '− 16 000 000 FCFA', highlight: false },
      { label: 'Marge commerciale', value: '9 000 000 FCFA', highlight: true },
      { label: 'Services extérieurs, loyers, pub (61–63)', value: '− 2 800 000 FCFA', highlight: false },
      { label: 'Charges de personnel (66)', value: '− 2 700 000 FCFA', highlight: false },
      { label: 'Dotations aux amortissements (681)', value: '− 1 000 000 FCFA', highlight: false },
      { label: 'Impôt sur le résultat (891)', value: '− 750 000 FCFA', highlight: false },
      { label: 'Résultat net de l’exercice (131)', value: '+ 1 750 000 FCFA (Bénéfice)', highlight: true }
    ]
  },
  tft: {
    title: 'Le Tableau des Flux de Trésorerie (TFT)',
    note: 'Explique comment la trésorerie a varié entre le 1er janvier et le 31 décembre selon 3 grandes familles de flux.',
    rows: [
      { label: 'Flux de trésorerie des activités opérationnelles (encaissements clients − paiements)', value: '+ 2 900 000 FCFA' },
      { label: 'Flux liés aux activités d’investissement (achat véhicule/machine)', value: '− 2 000 000 FCFA' },
      { label: 'Flux liés au financement (emprunt reçu − remboursements)', value: '+ 600 000 FCFA' },
      { label: 'Variation nette de trésorerie', value: '+ 1 500 000 FCFA' }
    ]
  },
  notes: {
    title: 'Les Notes Annexes (36 notes dans le SYSCOHADA révisé)',
    note: 'Documents explicatifs indispensables qui complètent les chiffres du bilan, du compte de résultat et du TFT.',
    items: [
      'Règles et méthodes comptables appliquées (amortissements, valorisation des stocks).',
      'Détail des immobilisations, amortissements cumulés et dépréciations de l’exercice.',
      'Échéancier des créances clients et des dettes fournisseurs/emprunts.',
      'Engagements hors bilan (cautions bancaires, crédit-bail en cours).',
      'Événements marquants survenus après la clôture et informations sociales.'
    ]
  }
};
