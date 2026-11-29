// Effets économiques mesurés de l'immigration : résultats publiés, chacun avec sa table et sa page.
// Aucun chiffre n'est refait ici sauf mention : les études reposent sur des données individuelles ou un code non publics
// (étiquette « Cité, non reproduit », reproduction.js). Les séries ONU sont lues telles que publiées.

export const SOURCES_IMMIGRATION_ECONOMIE = {
  undesa2024: {
    titre: "Nations unies, DESA, Division de la population, International Migrant Stock 2024 : Destination (POP/DB/MIG/Stock/Rev.2024), tableau 3, 2024, CC BY 3.0 IGO",
    url: "https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2024_ims_stock_by_sex_and_destination.xlsx",
  },
  dalbis2018: {
    titre: "H. d'Albis, E. Boubtane, D. Coulibaly, Macroeconomic evidence suggests that asylum seekers are not a \"burden\" for Western European countries, Science Advances 4(6), eaaq0883, juin 2018, tableau 1",
    url: "https://doi.org/10.1126/sciadv.aaq0883",
  },
  chojnicki2013: {
    titre: "X. Chojnicki, The Fiscal Impact of Immigration in France: A Generational Accounting Approach, The World Economy 36(8), p. 1065 à 1090, août 2013",
    url: "https://doi.org/10.1111/twec.12057",
  },
  hunt1992: {
    titre: "J. Hunt, The Impact of the 1962 Repatriates from Algeria on the French Labor Market, ILR Review 45(3), p. 556 à 572, avril 1992, résumé publié",
    url: "https://doi.org/10.1177/001979399204500310",
  },
  edo2020: {
    titre: "A. Edo, The Impact of Immigration on Wage Dynamics: Evidence from the Algerian Independence War, Journal of the European Economic Association 18(6), p. 3210 à 3260, 2020, résumé publié",
    url: "https://doi.org/10.1093/jeea/jvz064",
  },
  ortegaVerdugo2014: {
    titre: "J. Ortega, G. Verdugo, The impact of immigration on the French labor market: Why so different?, Labour Economics 29, p. 14 à 27, 2014, tableaux 3 et 4 (manuscrit accepté)",
    url: "https://doi.org/10.1016/j.labeco.2014.05.002",
  },
  inaDesproges1982: {
    titre: "INA, Le Tribunal des flagrants délires, France Inter, 28 septembre 1982, réquisitoire de Pierre Desproges contre Jean-Marie Le Pen, vers 11 min",
    url: "https://www.youtube.com/watch?v=UKQGL9PEoIg",
  },
};

// ONU : migrants internationaux (nés dans un autre pays) en % de la population, au milieu de l'année.
// France : code M49 250, type de données « B R » (nés à l'étranger, réfugiés ajoutés). Même source et même définition pour les deux lignes.
export const MIGRANTS_MONDE = {
  source: "undesa2024",
  annees: [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2024],
  monde: [2.888921752966205, 2.833468154306147, 2.82849243066289, 2.926819419803011, 3.147661963479385, 3.347062339190508, 3.490351044816337, 3.72485707735603],
  france: [10.33514371356021, 10.2012395028248, 10.32442205990591, 11.09918612293783, 11.54606507369283, 12.28978172766867, 13.06529521148967, 13.80459793777564],
  // Tableau 1, effectifs : monde et France, 1990 et 2024.
  effectifs: { monde: [153916063, 304021813], france: [5890023, 9186757] },
};

// CEPII, Chojnicki, Ragot, Sokhna, document de travail 2018-04, tableau 4, p. 31 : contribution nette aux finances
// publiques (approche comptable), en % du PIB et en milliards d'euros 2005.
export const CEPII_T4 = {
  source: "cepii2018",
  annees: [1979, 1984, 1989, 1995, 2001, 2006, 2011],
  immigres: { pib: [-0.12, -0.18, 0.05, -0.21, -0.02, -0.08, -0.49], md2005: [-1.21, -2.01, 0.62, -2.9, -0.4, -1.38, -8.8] },
  natifs: { pib: [0.36, -1.03, 0.03, -2.29, 1.07, 0.09, -2.35], md2005: [3.61, -11.33, 0.33, -31.83, 17.25, 1.55, -42.55] },
  soldePrimaire: { pib: [0.24, -1.22, 0.07, -2.5, 1.04, 0.01, -2.84] },
};

// d'Albis, Boubtane, Coulibaly 2018, tableau 1 : réponse à un choc de 1 entrant pour 1 000 habitants, VAR en panel,
// 15 pays d'Europe de l'Ouest, 1985 à 2015. PIB, dépenses et impôts nets par tête en % ; chômage et solde public en points.
// sig : significatif au seuil de 10 %.
export const DALBIS2018 = {
  source: "dalbis2018",
  pays: 15,
  periode: "1985 à 2015",
  choc: 0.001, // un entrant pour 1 000 habitants

  annees: [0, 1, 2, 5, 10],
  migrants: {
    depenses: { v: [0.29, 0.49, 0.6, 0.33, -0.02], sig: [1, 1, 1, 1, 0] },
    impotsNets: { v: [0.85, 1.11, 0.95, 0.19, -0.09], sig: [1, 1, 1, 0, 0] },
    pib: { v: [0.17, 0.24, 0.32, 0.12, -0.05], sig: [1, 1, 1, 0, 0] },
    chomage: { v: [-0.12, -0.16, -0.14, -0.03, 0.01], sig: [1, 1, 1, 0, 0] },
    solde: { v: [0.11, 0.11, 0.05, -0.04, -0.02], sig: [1, 1, 0, 0, 0] },
  },
  asile: {
    depenses: { v: [0.28, 0.33, 0.34, 0.58, 0.24], sig: [0, 0, 0, 0, 0] },
    impotsNets: { v: [0.57, 0.63, 1.01, 1.31, 0.2], sig: [0, 0, 0, 1, 0] },
    pib: { v: [0.27, 0.45, 0.54, 0.59, 0.13], sig: [0, 0, 0, 1, 0] },
    chomage: { v: [-0.08, -0.15, -0.21, -0.21, -0.02], sig: [1, 1, 1, 1, 0] },
    solde: { v: [0.06, 0.07, 0.15, 0.15, -0.01], sig: [0, 0, 0, 0, 0] },
  },
};

// Salaires et emploi : chaque effet est lu dans la version publiée (résumé de la revue, ou manuscrit accepté pour
// Ortega et Verdugo), avec l'arrivée étudiée. Les élasticités des documents de travail d'Edo ne sont pas reprises.
export const TRAVAIL = [
  {
    source: "hunt1992", etude: "Hunt, 1992", flux: "Rapatriés d'Algérie de 1962", annee: 1962,
    part: 1.6, partAnnee: 1968, chomage: 0.3, chomageAnnee: 1968, salaire: -1.3, salaireAnnee: 1967,
    ou: "Départements, recensements de 1962 et 1968",
  },
  {
    source: "edo2020", etude: "Edo, 2020", flux: "Rapatriés d'Algérie de 1962",
    baisse: [1962, 1968], retour: 1976,
    ou: "Régions, salaires de 1962 à 1976",
  },
  {
    source: "ortegaVerdugo2014", etude: "Ortega et Verdugo, 2014", flux: "Immigrés recensés de 1968 à 1999", periode: [1968, 1999],
    salaire: { coef: 0.33, se: 0.107, pour10: 3.3 }, emploi: { coef: 0.306, se: 0.059 }, regionalIV: { coef: 0.044, se: 0.12 },
    ou: "Cellules d'éducation et d'expérience, France entière (tableau 3) ; régions, 1975 à 1990 (tableau 4)",
  },
];

// Exergue (docs/DESIGN.md, Epigraph). Paroles vérifiées sur l'archive INA : sous-titres de la chaîne et transcription
// Whisper de l'audio, mot pour mot (~/.septquatreneuf/evidence/immigration-eco/ina/CHECK.md). Ponctuation de 749.
export const EXERGUE = {
  source: "inaDesproges1982",
  texte: "Les chiffres sont accablants, il y a de plus en plus d'étrangers dans le monde.",
  auteur: "Luis Rego, cité par Pierre Desproges",
  contexte: "réquisitoire contre Jean-Marie Le Pen, Le Tribunal des flagrants délires, France Inter, 28 septembre 1982",
};
