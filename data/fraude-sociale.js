// Données du modèle Fraude sociale (models/fraude-sociale.js). Chiffres officiels seulement : Cour des comptes,
// caisses (Cnaf, Cnam, Cnav), HCFiPS. Chaque valeur porte sa source (clé de SOURCES_FRAUDE_SOCIALE) et sa page.
// Une étiquette par chiffre, jamais additionnés d'une étiquette à l'autre :
//   E fraude estimée (échantillons aléatoires extrapolés), D fraude détectée (préjudice constaté),
//   R montants recouvrés, X erreurs sans intention (indus, incidence financière des erreurs).
// Aucune valeur par nationalité : aucune source officielle n'en publie (voir NATIONALITE).

export const SOURCES_FRAUDE_SOCIALE = {
  hcfips2026: {
    titre: "HCFiPS, Note annuelle de suivi et d'évaluation des fraudes sociales, janvier 2026 : total évalué, p. 10 ; répartition, p. 11 ; indemnités journalières, p. 12 ; détections, p. 16 ; recouvrement, tableau n° 2, p. 17 ; taux par prestation, annexe 3, p. 41 ; travail dissimulé, annexe 4, tableau n° 2, p. 45",
    url: "https://www.strategie-plan.gouv.fr/files/files/Publications/2026/2026-01-13%20-%20HCFiPS%20-%20note%20annuelle%20fraude%20sociale/Note%20annuelle%20de%20suivi%20et%20d%27%C3%A9valuation%20des%20fraudes%20sociales%20VF.pdf",
  },
  hcfips2024: {
    titre: "HCFiPS, Lutte contre la fraude sociale : état des lieux et enjeux, juillet 2024 : « un minorant », p. 77 ; tableau n° 1, montants des fraudes évaluées, p. 79",
    url: "https://www.vie-publique.fr/files/rapport/pdf/295536.pdf",
  },
  cour2025: {
    titre: "Cour des comptes, Certification des comptes du régime général de sécurité sociale, exercice 2025, mai 2026 : cotisations, p. 18 ; maladie, p. 38 et p. 43, note 61 ; famille, p. 64 et p. 68 ; vieillesse, p. 80 et p. 81, notes 108 et 109, et p. 86, note 117",
    url: "https://www.vie-publique.fr/files/rapport/pdf/303312.pdf",
  },
  cour2024: {
    titre: "Cour des comptes, Certification des comptes du régime général de sécurité sociale, exercice 2024, mai 2025 : maladie, p. 39 ; famille, p. 66, notes 95 à 97",
    url: "https://www.vie-publique.fr/files/rapport/pdf/298875.pdf",
  },
  cour2023: {
    titre: "Cour des comptes, Certification des comptes du régime général de sécurité sociale, exercice 2023, mai 2024 : maladie, p. 43 ; famille, p. 69 et p. 73 ; vieillesse, p. 87",
    url: "https://vie-publique.fr/files/rapport/pdf/294208.pdf",
  },
  cour2022: {
    titre: "Cour des comptes, Certification des comptes du régime général de sécurité sociale, exercice 2022, mai 2023 : maladie, p. 64",
    url: "https://www.vie-publique.fr/files/rapport/pdf/289461.pdf",
  },
  cour2020: {
    titre: "Cour des comptes, La lutte contre les fraudes aux prestations sociales, septembre 2020 : ciblage de la Cnaf, p. 49 ; Cnaf, p. 65 ; Pôle emploi, p. 67 ; immatriculations, p. 99",
    url: "https://www.ccomptes.fr/system/files/2020-09/20200908-rapport-Lutte-contre-fraudes-prestations-sociales_0.pdf",
  },
  cour2025retraites: {
    titre: "Cour des comptes, Sécurité sociale 2025, chapitre VIII, La fraude aux retraites versées à l'étranger, mai 2025, p. 272, note 372, et p. 273",
    url: "https://www.ccomptes.fr/sites/default/files/2025-05/20250526-RALFSS-2025-Fraude-retraites-versees-a-l-etranger.pdf",
  },
  cnaf2026: {
    titre: "Cnaf, Bilan 2025 de la prévention et de la lutte contre la fraude par les Caf, dossier de presse, 15 avril 2026, p. 6",
    url: "https://caf.fr/sites/default/files/medias/cnaf/Nous_connaitre/Presse/2026/260415%20DP%20Lutte%20contre%20la%20fraude.pdf",
  },
  cnam2026: {
    titre: "Assurance Maladie, Bilan 2025 de la lutte contre les fraudes, dossier de presse, 16 avril 2026, p. 5",
    url: "https://www.assurance-maladie.ameli.fr/sites/default/files/2026-04-16%20DP%20LCF.pdf",
  },
  cnam2025: {
    titre: "Assurance Maladie, Lutte contre les fraudes : en 2024, des résultats records, dossier de presse, 20 mars 2025, p. 5",
    url: "https://www.assurance-maladie.ameli.fr/sites/default/files/2025-03-20%20DP%20LCF.pdf",
  },
  cnav2025: {
    titre: "Assurance retraite (Cnav), Lutte contre la fraude, point presse du 25 novembre 2025, p. 4",
    url: "https://www.lassuranceretraite.fr/portail-info/files/live/sites/pub/files/Presse/Communiqu%c3%a9s/Fiche%20Point%20Presse%20fraude",
  },
  ddd2026: {
    titre: "Défenseur des droits, La lutte contre la fraude aux prestations sociales à l'ère de son industrialisation, avril 2026, p. 35",
    url: "https://www.defenseurdesdroits.fr/sites/default/files/2026-04/ddd_rapport_fraude-prestations-sociales-2026_20260427.pdf",
  },
  an3300: {
    titre: "Assemblée nationale, rapport n° 3300 de la commission d'enquête relative à la lutte contre les fraudes aux prestations sociales, 8 septembre 2020, tome 1",
    url: "https://www.assemblee-nationale.fr/15/pdf/rap-enq/r3300-t1.pdf",
  },
  qe20890: {
    titre: "Assemblée nationale, question écrite n° 20890 (15e législature), réponse du ministère des Solidarités et de la Santé",
    url: "https://questions.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE20890.pdf",
  },
  kleven2011: {
    titre: "Kleven, Knudsen, Kreiner, Pedersen, Saez, Unwilling or Unable to Cheat? Evidence from a Tax Audit Experiment in Denmark, Econometrica 79(3), 2011",
    url: "https://doi.org/10.3982/ECTA9113",
  },
  slemrod2019: {
    titre: "Slemrod, Tax Compliance and Enforcement, Journal of Economic Literature 57(4), 2019",
    url: "https://doi.org/10.1257/jel.20181437",
  },
  slemrodWeber2012: {
    titre: "Slemrod et Weber, Evidence of the invisible, International Tax and Public Finance 19(1), 2012",
    url: "https://doi.org/10.1007/s10797-011-9181-0",
  },
  altermark2020: {
    titre: "Altermark et Nilsson, State Measurements of Benefit Fraud, Scandinavian Journal of Disability Research 22(1), 2020",
    url: "https://doi.org/10.16993/sjdr.610",
  },
  dubois2020: {
    titre: "Dubois et Lieutaud, La « fraude sociale » en questions, Revue française de science politique 70(3), 2020",
    url: "https://doi.org/10.3917/rfsp.703.0341",
  },
  dwp: {
    titre: "Department for Work and Pensions, Fraud and error in the benefit system, background information and methodology (annuel)",
    url: "https://www.gov.uk/government/statistics/fraud-and-error-in-the-benefit-system-financial-year-ending-fye-2026-estimates/background-information-and-methodology-note-fraud-and-error-in-the-benefit-system-financial-year-ending-fye-2026-estimates",
  },
};

// Total évalué par le HCFiPS, milieu des fourchettes des organismes, cotisations et prestations comprises.
// Parts publiées p. 11 : « plus de 52 % » pour les cotisations, 36 % pour les bénéficiaires de prestations, 12 % pour les professionnels de santé.
export const TOTAL = {
  label: "E", md: 14, mdPrecedent: 13, publie: "janvier 2026", source: "hcfips2026", page: 10,
  parts: { cotisations: 0.52, beneficiaires: 0.36, professionnels: 0.12, page: 11 },
};

// HCFiPS 2024, tableau n° 1, p. 79 : milieu des fourchettes, Md€. « TOTAL hors CCA 12,98 ».
export const TABLEAU_HCFIPS_2024 = {
  label: "E", source: "hcfips2024", page: 79, total: 12.98,
  lignes: [
    { organisme: "Cnaf", md: 3.87 },
    { organisme: "Cnam", md: 1.71 },
    { organisme: "Cnav", md: 0.04 },
    { organisme: "France Travail", md: 0.11 },
    { organisme: "Urssaf, travail dissimulé (Unédic et Agirc-Arrco compris)", md: 6.91 },
    { organisme: "CCMSA, travail dissimulé", md: 0.34 },
  ],
};

// Fraude estimée par branche, dernier chiffre publié. bas et haut : bornes publiées ; central : valeur centrale publiée, sinon null.
// groupe : prestations (fraude aux allocations, assurés et professionnels) ou cotisations (employeurs).
export const BRANCHES = [
  {
    cle: "famille", nom: "Famille (Caf)", groupe: "prestations", label: "E", bas: 3.8, haut: 4.7, central: null,
    taux: { bas: 4.6, haut: 5.7 }, annee: 2023, publie: "mai 2025", source: "cour2024", page: 66,
    base: { md: 81.8, libelle: "charges de prestations légales de la branche famille en 2023, tous financeurs compris", source: "cour2023", page: 69 },
    confirme: { source: "cour2025", page: 64, texte: "pas d'enquête en 2025 au titre de 2024 : la dernière estimation reste celle de 2023" },
  },
  {
    cle: "maladie", nom: "Maladie (Assurance Maladie)", groupe: "prestations", label: "E", bas: 1.8, haut: 2.4, central: null,
    annee: 2025, anneeLibelle: "par an, exercice 2025", publie: "mai 2026", source: "cour2025", page: 38,
    couverture: { part: 0.44, source: "cour2024", page: 39 },
  },
  {
    cle: "chomage", nom: "Chômage (France Travail)", groupe: "prestations", label: "E", bas: null, haut: null, central: 0.184,
    taux: { central: 0.8 }, annee: 2012, publie: "septembre 2020", source: "cour2020", page: 67,
    base: { md: 22, libelle: "allocations d'aide au retour à l'emploi versées en 2012", source: "cour2020", page: 67 },
  },
  {
    cle: "vieillesse", nom: "Vieillesse (Cnav)", groupe: "prestations", label: "E", bas: null, haut: null, central: 0.076,
    taux: { central: 0.054 }, annee: 2023, publie: "novembre 2025", source: "cnav2025", page: 4,
    base: { md: 141.9, libelle: "charges de prestations légales vieillesse des comptes liquidés dans l'Outil retraite, 2023", source: "cour2023", page: 87 },
    confirme: { source: "cour2025", page: 81, texte: "« dont 76 M€ pour la fraude »" },
  },
  {
    cle: "cotisations", nom: "Cotisations des employeurs (Urssaf)", groupe: "cotisations", label: "E", bas: null, haut: null, central: 5.3,
    annee: 2025, champ: "employeurs du secteur privé", publie: "mai 2026", source: "cour2025", page: 18,
  },
];

// Même champ, autre construction (HCFiPS 2026, annexe 4 rédigée par l'Urssaf, tableau n° 2, p. 45) : citée dans le texte, jamais dans le graphique des branches.
export const URSSAF_HCFIPS = { label: "E", bas: 4.9, haut: 6.3, taux: { bas: 1.5, haut: 1.9 }, annee: 2024, source: "hcfips2026", page: 45 };

// Fraude estimée par la Caf, par année des données (l'enquête porte sur l'année précédente). M€ et % des prestations.
// Cour 2024, note 95, date l'estimation 2022 par l'année de l'enquête (« en 2023 ») : la série date par l'année des données.
export const CNAF_ESTIMEE = [
  { annee: 2018, label: "E", bas: 1.99, haut: 2.64, central: 2.32, taux: { bas: 2.7, haut: 3.6, central: 3.2 }, base: 72.7, source: "cour2020", page: 65 },
  { annee: 2020, label: "E", bas: 2.46, haut: 3.16, central: 2.81, taux: { bas: 3.1, haut: 4.0, central: 3.6 }, source: "cour2024", page: 66, note: 96 },
  { annee: 2022, label: "E", bas: 3.47, haut: 4.33, central: 3.9, taux: { bas: 4.4, haut: 5.5, central: 4.9 }, source: "cour2024", page: 66, note: 95 },
  { annee: 2023, label: "E", bas: 3.8, haut: 4.7, central: null, taux: { bas: 4.6, haut: 5.7 }, source: "cour2024", page: 66 },
];

// Fraude détectée (préjudice constaté), M€. Le préjudice évité (paiements bloqués avant versement) est à part, jamais ajouté.
export const DETECTEE = {
  famille: {
    nom: "Famille (Caf)", label: "D", source: "cnaf2026", page: 6,
    parAn: { 2022: 351.420654, 2023: 374.1, 2024: 449.244499, 2025: 508.775524 },
    // Le dossier de presse imprime 759 183 278 € pour 2023 : c'est l'impact des contrôles sur pièces de sa p. 5.
    imprime2023: 759.183278, correction2023: { source: "cour2024", page: 66, note: 97 },
    variations: { 2024: 0.2, 2025: 0.13 }, depuis2022: 0.45,
  },
  maladie: {
    nom: "Maladie, préjudice subi", label: "D", source: "cour2025", page: 38,
    parAn: { 2023: 297, 2024: 365, 2025: 437 },
    sources: { 2023: ["cour2023", 43], 2024: ["cnam2025", 5], 2025: ["cour2025", 38] },
    // Détecté et stoppé (subi + évité) et évité seul, tels que publiés. 2024 subi = 628 − 263, la Cour (exercice 2024, p. 39) les inverse.
    total: { 2022: 316, 2023: 467, 2024: 628, 2025: 723 },
    evite: { 2024: 263, 2025: 286 },
    variation2025: 0.2,
  },
  vieillesse: {
    nom: "Vieillesse, fraude constatée", label: "D", source: "cour2025", page: 81,
    parAn: { 2024: 17.3, 2025: 20 }, variation2025: 0.156,
    evite: { 2024: 75.5, 2025: 100.8 },
  },
};

// Tous organismes (HCFiPS 2026, p. 16), Md€, préjudices subis et constatés, évités exclus.
export const DETECTEE_TOTAL = { label: "D", source: "hcfips2026", page: 16, parAn: { 2022: 1.3, 2023: 1.65, 2024: 2.06 } };

// Recouvrement des indus frauduleux ou fautifs, M€ (HCFiPS 2026, tableau n° 2, p. 17). null : non communiqué.
export const RECOUVRE = {
  label: "R", source: "hcfips2026", page: 17, annees: [2021, 2023, 2024],
  lignes: [
    { nom: "Famille", m: [309, 296, 314] },
    { nom: "Maladie", m: [153, 200, 212] },
    { nom: "Travail dissimulé, Urssaf", m: [54, 80, 120] },
    { nom: "Retraite", m: [26, 26, 26] },
    { nom: "Travail dissimulé, MSA", m: [null, 9, 9] },
  ],
  total: [542, 611, 681],
};

// Erreurs sans intention, Md€ ou % : incidence financière des erreurs, hors fraude.
export const ERREURS = [
  { nom: "Famille (Caf)", label: "X", taux: { bas: 10.5, haut: 12.9 }, md: { bas: 8.9, haut: 11 }, annee: 2025, champ: "erreurs sur les données entrantes, à neuf mois, hors DRM", source: "cour2025", page: 68 },
  { nom: "Maladie (Assurance Maladie)", label: "X", taux: { bas: 2.1, haut: 4.3 }, md: { bas: 2.3, haut: 4.7 }, annee: 2025, champ: "prestations en nature, après contrôle interne", source: "cour2025", page: 43, note: 61 },
  { nom: "Vieillesse (Cnav)", label: "X", taux: { bas: 0.9, haut: 1.2 }, md: null, annee: 2025, champ: "pensions attribuées en 2025", source: "cour2025", page: 86, note: 117 },
];

// Cour exercice 2025, p. 68, note 94 : « entre 7,4 et 9,6 % ... soit respectivement 2,3 Md€ et 4,7 Md€ ».
// Ces euros sont ceux de la note 61 (maladie), pas ceux de l'indicateur famille à 24 mois : non utilisés.
export const NOTE_94_NON_UTILISEE = { taux: { bas: 7.4, haut: 9.6 }, md: { bas: 2.3, haut: 4.7 }, mdCentralTexte: { bas: 6.2, haut: 8 }, source: "cour2025", page: 68, note: 94 };

// Taux de préjudice financier estimés par prestation, profession ou cotisation (HCFiPS 2026, annexe 3, p. 41), en %.
// Deux lignes du tableau ne sont pas de la fraude au sens strict selon le HCFiPS (micro-entrepreneurs, erreurs et fraudes ;
// contrôle comptable d'assiette, erreurs pour l'essentiel) : elles ne sont pas reprises. La complémentaire santé solidaire
// est comptée dans la fraude par le HCFiPS mais regroupe erreurs et fraude (fraude stricte : 1,22 %).
export const TAUX = {
  label: "E", source: "hcfips2026", page: 41,
  lignes: [
    { nom: "RSA", groupe: "allocations", bas: 13.2, haut: 17.8 },
    { nom: "Prime d'activité", groupe: "allocations", bas: 9, haut: 11.8 },
    { nom: "Complémentaire santé solidaire", groupe: "allocations", bas: 7.7, haut: 9, detail: "erreurs et fraude mêlées, fraude stricte 1,22 %" },
    { nom: "Aides au logement", groupe: "allocations", bas: 4, haut: 5.9 },
    { nom: "Pensions d'invalidité", groupe: "allocations", bas: 2.3, haut: 2.5 },
    { nom: "Indemnités journalières", groupe: "allocations", central: 1.8 },
    { nom: "Prestations d'entretien", groupe: "allocations", bas: 1.2, haut: 2.2 },
    { nom: "Rentes AT-MP", groupe: "allocations", bas: 1.4, haut: 1.6 },
    { nom: "AAH", groupe: "allocations", central: 1.5 },
    { nom: "PAJE", groupe: "allocations", central: 0.3 },
    { nom: "Masseurs-kinésithérapeutes", groupe: "professionnels", bas: 6.5, haut: 8.4 },
    { nom: "Infirmiers libéraux", groupe: "professionnels", bas: 5.4, haut: 6.3 },
    { nom: "Transporteurs", groupe: "professionnels", bas: 3.9, haut: 4.9 },
    { nom: "Médecins spécialistes", groupe: "professionnels", bas: 2.6, haut: 4 },
    { nom: "Dentistes", groupe: "professionnels", bas: 2.4, haut: 4 },
    { nom: "Médecins généralistes", groupe: "professionnels", bas: 3.1, haut: 3.5 },
    { nom: "Fournisseurs de dispositifs médicaux", groupe: "professionnels", bas: 1.7, haut: 2.1 },
    { nom: "Hospitalisation à domicile", groupe: "professionnels", bas: 0.7, haut: 1 },
    { nom: "Pharmaciens", groupe: "professionnels", bas: 0.5, haut: 0.8 },
    { nom: "Services à domicile", groupe: "professionnels", central: 0.4 },
    { nom: "Laboratoires", groupe: "professionnels", bas: 0.3, haut: 0.4 },
    { nom: "Ehpad", groupe: "professionnels", central: 0.1 },
    { nom: "Travailleurs indépendants", groupe: "cotisations", bas: 1.1, haut: 2.2 },
    { nom: "Travail dissimulé, entreprises privées", groupe: "cotisations", bas: 1.5, haut: 1.9 },
  ],
  exclues: ["Micro-entrepreneurs (erreurs et fraudes)", "Contrôle comptable d'assiette (erreurs pour l'essentiel)"],
};

// Chiffres par pays de naissance ou de résidence : ce ne sont pas des chiffres par nationalité.
export const AUTRES_CRITERES = {
  immatriculations: { critere: "personnes nées à l'étranger immatriculées par le Sandia", label: "E", m: 117, mHaut: 138.6, annee: 2019, sources: [["cour2020", 99], ["qe20890", 1]] },
  pensionsResidentsHorsFrance: { critere: "pensions versées à des retraités résidant à l'étranger", label: "E", pays: "Algérie", bas: 40, haut: 80, source: "cour2025retraites", page: 273 },
};

// Nationalité : la question posée, ce que disent les sources, et les sources vérifiées avec leur date.
// Aucun nombre par nationalité ici : la note 372 de la Cour n'est décrite que par son échantillon.
export const NATIONALITE = {
  question: "la part des étrangers et celle des Français dans la fraude sociale",
  variable: [
    { date: "25 mars 2010", texte: "La Cnil a autorisé en 2010 la Cnaf à prendre en compte la nationalité de l'allocataire dans son modèle de ciblage des contrôles, en trois catégories : française, Union européenne, hors Union européenne.", source: "cour2020", page: 49 },
    { texte: "Les algorithmes de ciblage des caisses incluent des variables protégées par le droit de la non-discrimination, dont la nationalité.", source: "ddd2026", page: 35 },
  ],
  verifiees: [
    { source: "cour2022", date: "mai 2023" },
    { source: "cour2023", date: "mai 2024" },
    { source: "cour2024", date: "mai 2025" },
    { source: "cour2025", date: "mai 2026" },
    { source: "cour2020", date: "septembre 2020" },
    { source: "cour2025retraites", date: "mai 2025", echantillon: { pensions: 2000, cas: 16, annee: 2022, organisme: "Cnav", page: 272, note: 372, citation: "En 2022, à partir d’un échantillon aléatoire de 2 000 pensions, la Cnav a évalué le préjudice annuel des fraudes ou fautes à 0,2 Md€ pour l’ensemble des pensions de retraite. Seize cas de fraude avaient été décelés sur les 2 000 pensions contrôlées, dont quatre concernaient des étrangers (une fraude à l’existence et trois pensions soumises à condition de résidence en France versées à l’étranger)." } },
    { source: "cnaf2026", date: "15 avril 2026" },
    { source: "cnam2025", date: "20 mars 2025" },
    { source: "cnam2026", date: "16 avril 2026" },
    { source: "cnav2025", date: "25 novembre 2025" },
    { source: "hcfips2024", date: "juillet 2024" },
    { source: "hcfips2026", date: "janvier 2026" },
    { source: "an3300", date: "8 septembre 2020" },
    { source: "ddd2026", date: "avril 2026" },
  ],
  recherche: "29 novembre 2026",
};

// Taille des échantillons aléatoires contrôlés, telle que publiée.
export const ECHANTILLONS = {
  famille: { dossiers: 6000, environ: true, source: "cour2024", page: 66 },
  vieillesse: { dossiers: 5000, annee: 2023, source: "cour2025", page: 80 },
  ij: { dossiers: 7000, environ: true, source: "hcfips2026", page: 12 },
};

// Recherche de travaux à comité de lecture estimant la fraude aux prestations en France (Crossref, mots-clés).
export const LITTERATURE = { date: "29 novembre 2026", trouve: 0 };
