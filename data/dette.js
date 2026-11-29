// Données du modèle Dette (models/dette.js). Ratios en points de PIB, taux en % par an, montants en Md€.
// Chaque valeur porte sa source dans SOURCES_DETTE, avec le tableau ou la page.
// Les séries trimestrielles du VAR sont dans data/dette-series.js (scripts/series-dette.js).

export { SERIES } from "./dette-series.js";

export const SOURCES_DETTE = {
  inseeApu2025: {
    titre: "Insee Première n° 2106, Le compte des administrations publiques en 2025, mai 2026, tableau 5",
    url: "https://www.insee.fr/fr/statistiques/fichier/version-html/8997691/ip2106.pdf",
  },
  inseeDetteT2: {
    titre: "Insee, Informations rapides n° 239, Dette trimestrielle de Maastricht des administrations publiques, deuxième trimestre 2026, 29 septembre 2026",
    url: "https://www.insee.fr/fr/statistiques/fichier/version-html/9053525/IR239_Dette-2T26.pdf",
  },
  inseePib2025: {
    titre: "Insee Première n° 2105, Les comptes de la Nation en 2025, mai 2026, tableau 1",
    url: "https://www.insee.fr/fr/statistiques/fichier/version-html/8996855/IP2105.pdf",
  },
  rapportDette2027: {
    titre: "DG Trésor, Rapport sur la dette des administrations publiques, annexe au PLF 2027, 6 octobre 2026 : tableaux 1 et 2 p. 5, encadré 2 p. 7-8, hypothèses de taux p. 44, choc de taux p. 46, clause des 90 % p. 48",
    url: "https://www.tresor.economie.gouv.fr/Articles/a03a2517-7707-459d-adbc-c721d82d51c7/files/c386b8c2-b030-4a25-8912-79a7d259aa0e",
  },
  cour2026: {
    titre: "Cour des comptes, La situation et les perspectives des finances publiques, juin 2026 : tableau 8 p. 46 et tableau 18 p. 81 (copie publiée par vie-publique.fr)",
    url: "https://www.vie-publique.fr/files/rapport/pdf/303867.pdf",
  },
  plf2027: {
    titre: "Projet de loi de finances pour 2027, n° 3210, Assemblée nationale, article d'équilibre : tableau de financement de l'État, déficit à financer 2027",
    url: "https://www.assemblee-nationale.fr/dyn/17/textes/l17b3210_projet-loi.pdf",
  },
  aftBulletin438: {
    titre: "Agence France Trésor, Bulletin mensuel n° 438, novembre 2026, p. 3 : dette négociable de l'État au 31 octobre 2026, durée de vie moyenne",
    url: "https://www.aft.gouv.fr/files/medias-aft/7_Publications/7.2_BM/438_Bulletin_mensuel_novembre_2026.pdf",
  },
  hcfp2026: {
    titre: "Haut Conseil des finances publiques, avis n° HCFP-2026-5 relatif aux projets de lois de finances et de financement de la sécurité sociale pour 2027, points 113 à 116",
    url: "http://www.hcfp.fr/sites/default/files/2026-10/Avis%20HCFP%202026-5%20-%20PLF-PLFSS%202027.pdf",
  },
  bdfWp1019: {
    titre: "Baret, Bec, Cochard, Quantifying Uncertainty in France's Debt Trajectory: A VAR-Based Analysis, Banque de France, document de travail n° 1019, novembre 2025 : partie 4.3, partie 5, tableau 5, tableau A1",
    url: "https://hal.science/hal-05574826/document",
  },
  ceDsm2025: {
    titre: "Commission européenne, Debt Sustainability Monitor 2025, Institutional Paper 332, février 2026, fiche France p. 165-166",
    url: "https://economy-finance.ec.europa.eu/document/download/39b3b61d-42c1-46d7-8088-0aad82e8731e_en?filename=ip332_en.pdf",
  },
  tfue126: {
    titre: "Traité sur le fonctionnement de l'Union européenne, article 126, et protocole n° 12 sur la procédure concernant les déficits excessifs, article 1er",
    url: "https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:12016E126",
  },
  montaigneBbz: {
    titre: "Institut Montaigne, note d'éclairage NCL2511-02, Budget base zéro : décider sous la contrainte, novembre 2025, résumé p. 4",
    url: "https://institutmontaigne.org/ressources/pdfs/publications/resume-budget-base-zero-decider-sous-la-contrainte.pdf",
  },
};

// Dernières valeurs annuelles observées (Insee).
export const OBSERVE = {
  annee: 2025,
  dette: { md: 3460.5, pctPib: 115.7, source: "inseeApu2025" },
  dette2024: { md: 3306.1, pctPib: 112.6, source: "inseeApu2025" },
  deficit: { md: 152.5, pctPib: 5.1, source: "inseeApu2025" },
  pib: { md: 2991.1, source: "inseePib2025" },
  trimestre: { periode: "fin du deuxième trimestre 2026", md: 3595.5, pctPib: 119.0, source: "inseeDetteT2" },
};

// Trajectoire du gouvernement, PLF 2027 : Rapport dette, tableaux 1 et 2.
// solde stabilisant (hors flux de créances) = −g/(1+g) × dette de l'année précédente (encadré 2, formule a).
export const PLF2027 = {
  source: "rapportDette2027",
  annees: [2024, 2025, 2026, 2027, 2028, 2029, 2030],
  dette: [112.6, 115.7, 119.3, 121.7, 122.4, 121.9, 120.9],
  croissance: [3.6, 1.9, 2.0, 2.7, 2.8, 2.8, 2.9],
  soldeStabilisant: [-3.8, -2.1, -2.3, -3.2, -3.3, -3.3, -3.4],
  solde: [-5.8, -5.1, -5.4, -5.0, -3.9, -2.8, -2.4],
  fluxCreances: [1.2, 0.1, 0.5, 0.5, 0.1, 0.0, 0.0],
  charge: [2.0, 2.2, 2.6, 2.9, 3.2, 3.5, 3.7],
  // Hypothèses de taux, p. 44 : taux à 3 mois 3,0 % fin 2026 puis stable ; 10 ans 4,2 % fin 2026, 4,3 % fin 2027 puis stable.
  taux3m: { 2026: 3.0, 2027: 3.0 },
  taux10: { 2026: 4.2, 2027: 4.3 },
};

// Cour des comptes, juin 2026 : tableau 8 (2020 à 2025) et tableau 18 (2026, prévision).
// Déficit primaire stabilisant = −(r − g)/(1 + g) × dette de l'année précédente.
export const COUR = {
  source: "cour2026",
  annees: [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026],
  dette: [98.2, 114.9, 112.8, 111.4, 109.5, 112.6, 115.7, 118.5],
  croissance: [null, -4.7, 8.2, 5.8, 6.8, 3.6, 1.9, 2.2],
  tauxApparent: [null, 1.2, 1.3, 1.8, 1.8, 1.9, 2.0, 2.2],
  deficitPrimaireStabilisant: [null, -6.1, 7.3, 4.3, 5.2, 1.7, -0.1, 0.0],
  deficitPrimaireEffectif: [null, 7.7, 5.2, 2.8, 3.5, 3.7, 2.9, 2.5],
};

// Dette de l'État et choc de taux.
export const ETAT = {
  // Dette négociable de l'État au 31 octobre 2026 et sa durée de vie moyenne, 8 ans et 139 jours.
  detteNegociable: { md: 2921, au: "31 octobre 2026", source: "aftBulletin438" },
  dureeVie: { ans: 8 + 139 / 365, source: "aftBulletin438" },
  // Déficit de l'État à financer en 2027 : emprunt net de l'année.
  deficit2027: { md: 156.4, source: "plf2027" },
  // Choc pérenne de +1 point sur toute la courbe : hausse de la charge de l'État la 1re, la 2e et la 5e année.
  chocTaux: { points: 1, annees: [1, 2, 5], md: [3.4, 8.1, 19.2], source: "rapportDette2027" },
  // Inflation ±0,1 point : charge d'indexation ±0,3 Md€.
  chocInflation: { points: 0.1, md: 0.3, source: "rapportDette2027" },
  // Titres indexés dans la dette négociable de l'État au 31 octobre 2026.
  indexee: { md: 321, source: "aftBulletin438" },
};

// HCFP, avis 2026-5 : jugements sur les hypothèses du PLF 2027 (cités, jamais des entrées).
export const HCFP = {
  source: "hcfp2026",
  taux: "trop optimiste",
  taux10Le24Septembre: 4.7,
  dateTaux10: "24 septembre 2026",
  croissance2027: "optimiste",
};

// Banque de France, document de travail 1019 : spécification et résultats publiés, cible de la reproduction.
export const WP1019 = {
  source: "bdfWp1019",
  echantillon: { debut: "1990T1", fin: "2023T4" },
  retards: 4,
  tirages: 10_000,
  // Poids historiques des émissions courtes et longues de l'État dans le taux implicite (partie 5.2).
  poids: { taux3m: 0.42, taux10: 0.58 },
  // Bornes des tirages de taux (partie 5.2) : 3 mois au-dessus de −1 %, 10 ans strictement positif.
  plancher: { taux3m: -1, taux10: 0 },
  // Tableau 5 : écart entre les centiles 90 et 10 du ratio de dette, en points de PIB, et probabilité que
  // le ratio de la dernière année dépasse sa dernière valeur observée.
  resultats: [
    { fin: "2023T4", annee: 2028, largeur: 25.2, probHausse: 0.886 },
    { fin: "2022T4", annee: 2027, largeur: 24.8, probHausse: 0.809 },
  ],
  // Tableau A1 : statistiques par équation (dtx3m, spread, g, solde primaire), 131 observations.
  tableA1: { observations: 131, r2: [0.389, 0.837, 0.188, 0.751] },
};

// Comparaison seule : Commission européenne, DSM 2025, fiche France.
export const COMMISSION = {
  source: "ceDsm2025",
  probHausse2030: 0.95,
  annees: { depart: 2025, fin: 2030 },
  largeur5ans: 18,
};

// Seuils cités dans le débat, chacun avec sa source, aucun pris comme verdict.
export const SEUILS = [
  { nom: "Dette de 60 % du PIB", valeur: 60, unite: "% du PIB", texte: "valeur de référence du traité pour la dette publique", source: "tfue126" },
  { nom: "Déficit de 3 % du PIB", valeur: 3, unite: "% du PIB", texte: "valeur de référence du traité pour le déficit public", source: "tfue126" },
  { nom: "Dette au-dessus de 90 % du PIB", valeur: 90, unite: "% du PIB", texte: "clause de sauvegarde du cadre budgétaire européen de 2024 : baisse d'au moins 1 point de PIB par an en moyenne", source: "rapportDette2027" },
];

// Institut Montaigne : comparaison seule (principe 9).
export const MONTAIGNE = {
  source: "montaigneBbz",
  economies2029: 140,
  objectif: "équilibre primaire et dette stable en 2029",
};
