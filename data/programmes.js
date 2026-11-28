// Programmes des législatives 2024, chiffrés par l'Institut Montaigne.
// Montants en milliards d'euros par an, à horizon 2027.
// residuel: total Montaigne moins les postes listés.
// phare: le financement que le programme met en avant.
// Chaque poste porte une catégorie de multiplicateur (voir data/multiplicateurs.js).

export const SOURCES = {
  montaigneRN: {
    titre: "Institut Montaigne, Législatives 2024, synthèse Rassemblement national",
    url: "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/synthese",
  },
  montaigneNFP: {
    titre: "Institut Montaigne, Législatives 2024, synthèse Nouveau Front populaire",
    url: "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/synthese",
  },
  montaigneCP: {
    titre: "Institut Montaigne, communiqué du 5 juillet 2024, chiffrage global des programmes",
    url: "https://institutmontaigne.org/communiques-de-presse/legislatives-2024-chiffrage-global-des-programmes",
  },
  inseePop: {
    titre: "Insee, population au 1er janvier 2026 (provisoire) : 69 082 milliers",
    url: "https://www.insee.fr/fr/statistiques/5225246",
  },
  inseeDep: {
    titre: "Insee Première n° 2093, février 2026 : dépenses publiques par fonction en 2024",
    url: "https://www.insee.fr/fr/statistiques/8735252",
  },
  inseeAPU: {
    titre: "Insee, dépenses et recettes publiques en % du PIB, 2024 : 57,0 % et 51,2 %",
    url: "https://www.insee.fr/fr/statistiques/2381414",
  },
  cbo: {
    titre: "CBO, Estimated Impact of the American Recovery and Reinvestment Act, février 2015, tableau 3",
    url: "https://www.cbo.gov/sites/default/files/114th-congress-2015-2016/reports/49958-ARRA.pdf",
  },
};

export const FRANCE = {
  population: 69_082_000,
  depensesPubliquesMd: 1672,
  depensesPctPib: 57.0,
  recettesPctPib: 51.2,
  // Dépenses publiques 2024 par fonction (nomenclature COFOG), Md€, Insee Première n° 2093.
  fonctions: [
    { nom: "Protection sociale", detail: "retraites, famille, chômage, pauvreté", md: 693 },
    { nom: "Santé", detail: "hôpital, soins, médicaments", md: 261 },
    { nom: "Services généraux", detail: "fonctionnement de l'État, intérêts de la dette", md: 181 },
    { nom: "Affaires économiques", detail: "aides aux entreprises, transports, énergie", md: 166 },
    { nom: "Enseignement", detail: "écoles, universités", md: 149 },
    { nom: "Défense", detail: "armées", md: 54 },
    { nom: "Ordre et sécurité", detail: "police, justice, prisons", md: 52 },
    { nom: "Loisirs et culture", detail: "culture, sport, cultes", md: 43 },
    { nom: "Logement", detail: "logement et équipements collectifs", md: 42 },
    { nom: "Environnement", detail: "déchets, eau, pollution", md: 30 },
  ],
};

export const PROGRAMMES = {
  RN: {
    nom: "Rassemblement national",
    court: "RN",
    source: "montaigneRN",
    depensesMd: 85,
    financementsMd: 14,
    depenses: [
      { poste: "Abrogation de la réforme des retraites", md: 34.7, cat: "transferts" },
      { poste: "TVA à 5,5 % sur l'énergie", md: 11.3, cat: "baisseImpotsMenages" },
      { poste: "TVA supprimée sur les produits essentiels (si forte inflation)", md: 6.7, cat: "baisseImpotsMenages" },
      { poste: "Autres mesures", md: 32.3, cat: "panache", residuel: true },
    ],
    financements: [
      { poste: "Restrictions liées à l'immigration", md: 8, cat: "transferts", phare: true },
      { poste: "Privatisation de l'audiovisuel public", md: 1.6, cat: "achatsPublics" },
      { poste: "Autres économies", md: 4.4, cat: "achatsPublics" },
    ],
  },
  NFP: {
    nom: "Nouveau Front populaire",
    court: "NFP",
    source: "montaigneNFP",
    depensesMd: 233,
    financementsMd: 54,
    depenses: [
      { poste: "Retraite à 60 ans et minimum contributif", md: 58, cat: "transferts" },
      { poste: "Smic à 1 600 € net", md: 19, cat: "transferts" },
      { poste: "Indexation des pensions sur les salaires", md: 13.4, cat: "transferts" },
      { poste: "Gratuité intégrale à l'école", md: 13, cat: "transferts" },
      { poste: "Garantie d'autonomie des jeunes", md: 12.3, cat: "transferts" },
      { poste: "Indexation des salaires sur l'inflation", md: 10.5, cat: "transferts" },
      { poste: "Blocage des prix des produits essentiels", md: 9, cat: "transferts" },
      { poste: "AAH au niveau du Smic", md: 7.3, cat: "transferts" },
      { poste: "Culture à 1 % du PIB, sport à 1 % du budget", md: 20.2, cat: "achatsPublics" },
      { poste: "Point d'indice des fonctionnaires +10 %", md: 20, cat: "achatsPublics" },
      { poste: "Recrutement d'enseignants", md: 6.8, cat: "achatsPublics" },
      { poste: "500 000 places en crèche", md: 5.7, cat: "achatsPublics" },
      { poste: "Suppression de la hausse de taxe sur l'énergie", md: 8.8, cat: "baisseImpotsMenages" },
      { poste: "Autres mesures", md: 29, cat: "panache", residuel: true },
    ],
    financements: [
      { poste: "Taxe sur les superprofits", md: 15, cat: "entreprises", phare: true },
      { poste: "Impôt sur les successions élevées", md: 9, cat: "hautsRevenus" },
      { poste: "Cotisations vieillesse +0,25 pt par an", md: 6.3, cat: "baisseImpotsMenages" },
      { poste: "Cotisations sur dividendes et participation", md: 6.3, cat: "entreprises" },
      { poste: "Impôt sur le revenu à 14 tranches", md: 4.7, cat: "hautsRevenus" },
      { poste: "ISF avec volet climatique", md: 3.5, cat: "hautsRevenus" },
      { poste: "Fin de la flat tax, exit tax", md: 3.2, cat: "hautsRevenus" },
      { poste: "Taxe sur les transactions financières", md: 3, cat: "hautsRevenus" },
      { poste: "Surcotisation des hauts salaires", md: 2.5, cat: "hautsRevenus" },
      { poste: "Taxe kilométrique sur produits importés", md: 1, cat: "baisseImpotsMenages" },
    ],
  },
};
