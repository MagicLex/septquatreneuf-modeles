// Immigration et asile en chiffres. Chaque objet porte sa source (clé de SOURCES, data/programmes.js).
// Une série vient d'un seul document ; le chiffre divergent d'un autre document est dans `ecart`.

import { CEPII_T4 } from "./immigration-economie.js";

// Insee, population immigrée et étrangère, milliers et % de la population.
// Métropole jusqu'en 1982, France hors Mayotte de 1990 à 2013, avec Mayotte depuis 2014.
// 2024 et 2025 provisoires ; rupture de série en 2024 (nouveau protocole de recensement).
export const STOCK = {
  source: "inseeImmigres",
  rupture: 2024,
  // [année, immigrés, part immigrés, étrangers, part étrangers]
  serie: [
    [1921, 1429.1, 3.7, 1532.0, 3.9],
    [1926, 2288.2, 5.7, 2409.3, 6.0],
    [1931, 2729.3, 6.6, 2714.7, 6.6],
    [1936, 2326.1, 5.6, 2198.2, 5.3],
    [1946, 1985.9, 5.0, 1743.6, 4.4],
    [1954, 2293, 5.4, 1765, 4.1],
    [1962, 2861.3, 6.2, 2150.6, 4.6],
    [1968, 3238, 6.5, 2621, 5.3],
    [1975, 3887, 7.4, 3442, 6.5],
    [1982, 4037, 7.4, 3714, 6.8],
    [1990, 4222, 7.3, 3645, 6.3],
    [1999, 4374, 7.3, 3322, 5.5],
    [2006, 5136.3, 8.1, 3648.2, 5.8],
    [2010, 5514.2, 8.5, 3817.6, 5.9],
    [2014, 6027.5, 9.1, 4289, 6.5],
    [2016, 6291.4, 9.4, 4541.5, 6.8],
    [2018, 6578.9, 9.8, 4849.9, 7.2],
    [2020, 6847.1, 10.2, 5149.2, 7.6],
    [2022, 7029.1, 10.3, 5331, 7.8],
    [2023, 7309, 10.7, 5635, 8.2],
    [2024, 7749, 11.3, 6045.9, 8.8],
    [2025, 7970, 11.6, 6297.4, 9.1],
  ].map(([annee, immigres, partImmigres, etrangers, partEtrangers]) => ({ annee, immigres, partImmigres, etrangers, partEtrangers })),
};

// DGEF, premiers titres de séjour délivrés à des ressortissants de pays tiers (p. 41). 2025 provisoire.
// Des titres, pas des personnes. 2021 « Divers » compte environ 99 000 titres liés au Brexit.
export const TITRES = {
  source: "dgefRapport2025",
  annees: [2021, 2022, 2023, 2024, 2025],
  motifs: [
    { nom: "Études", n: [90101, 103917, 110688, 110914, 117970] },
    { nom: "Humanitaire", n: [41968, 41458, 48068, 56115, 92610] },
    { nom: "Famille", n: [93581, 97038, 92719, 91030, 91100] },
    { nom: "Travail", n: [38031, 55247, 58762, 58603, 51190] },
    { nom: "Divers", n: [119045, 32432, 29782, 28925, 31360] },
  ],
  total: [382726, 330092, 340019, 345587, 384230],
};

// DGEF, éloignements, France métropolitaine (p. 65).
export const ELOIGNEMENTS = {
  source: "dgefRapport2025",
  annees: [2021, 2022, 2023, 2024, 2025],
  forces: [9782, 11171, 11469, 12633, 15253],
  total: [12759, 14947, 16522, 21011, 24275],
  ecart: { annee: 2024, forces: 21601, source: "rapImmigration", page: 24 },
};

// Insee, acquisitions de la nationalité française, ensemble des procédures. 2021 à 2024 égaux aux chiffres DGEF.
export const NATIONALITE = { source: "inseeNationalite", annees: [2021, 2022, 2023, 2024, 2025], n: [128560, 114483, 97288, 103661, 98139] };

// OFPRA, annexe 1 du rapport d'activité ; CNDA, rapport d'activité. Mineurs compris.
export const ASILE = {
  annees: [2024, 2025],
  premieres: { n: [130029, 111343], source: ["ofpra2024", "ofpra2025"] },
  demandes: { n: [153715, 145270], source: ["ofpra2024", "ofpra2025"] },
  decisionsOfpra: { n: [141911, 156509], source: ["ofpra2024", "ofpra2025"] },
  admissionsOfpra: { n: [54430, 63593], source: ["ofpra2024", "ofpra2025"] },
  tauxOfpra: { pct: [38.8, 41.2], source: ["ofpra2024", "ofpra2025"] },
  recoursCnda: { n: [56497, 60065], source: "cnda2025" },
  decisionsCnda: { n: [61593, 53086], source: "cnda2025" },
  tauxCnda: { pct: [21.3, 23.3], source: "cnda2025" },
  // Protections accordées par la CNDA en 2025 : 12 391 selon la Cour, 15 190 selon l'annexe de l'OFPRA.
  protectionsCnda2025: { cnda: 12391, ofpra: 15190 },
};

// Eurostat, demandeurs d'asile 2025 (migr_asyappctza) et population au 1er janvier 2025 (demo_pjan).
// [code, pays, demandeurs, premières demandes, population]
export const ASILE_UE = {
  annee: 2025,
  source: ["eurostatAsile", "eurostatPop"],
  pays: [
    ["EL", "Grèce", 61630, 55380, 10372335],
    ["CY", "Chypre", 4610, 2835, 982966],
    ["ES", "Espagne", 143715, 141055, 49128297],
    ["BE", "Belgique", 34405, 27540, 11883495],
    ["LU", "Luxembourg", 1840, 1770, 681973],
    ["IE", "Irlande", 13160, 12975, 5440278],
    ["IT", "Italie", 135485, 128655, 58943464],
    ["FR", "France", 151665, 116475, 68882600],
    ["DE", "Allemagne", 168450, 113235, 83577140],
    ["SI", "Slovénie", 4170, 3965, 2130850],
    ["AT", "Autriche", 16670, 12505, 9197213],
    ["NL", "Pays-Bas", 25860, 24115, 18044027],
    ["SE", "Suède", 10620, 5100, 10587710],
    ["MT", "Malte", 545, 405, 574250],
    ["LV", "Lettonie", 1475, 1290, 1860565],
    ["EE", "Estonie", 1015, 1005, 1369995],
    ["BG", "Bulgarie", 3895, 3800, 6437360],
    ["FI", "Finlande", 2535, 1970, 5635971],
    ["PL", "Pologne", 13230, 11155, 36497495],
    ["DK", "Danemark", 1950, 1865, 5992734],
    ["HR", "Croatie", 1180, 845, 3874350],
    ["PT", "Portugal", 1765, 1755, 11387222],
    ["LT", "Lituanie", 380, 330, 2890664],
    ["CZ", "Tchéquie", 1195, 935, 10909500],
    ["RO", "Roumanie", 1190, 1145, 19043151],
    ["SK", "Slovaquie", 165, 130, 5419451],
    ["HU", "Hongrie", 115, 110, 9539502],
  ].map(([code, nom, demandeurs, premieres, population]) => ({ code, nom, demandeurs, premieres, population })),
  ue27: { demandeurs: 802910, premieres: 672350, population: 451284558 },
};

// Dépense 2024, crédits de paiement exécutés, euros. Mission IAI (RAP 2024, p. 14, 38 à 47) et AME (RAP Santé, p. 14).
// Le total mission + AME est le cœur du poste transversal « Immigration et asile » de data/themes.js.
export const DEPENSE = {
  annee: 2024,
  mission: { p303: 1835599036, p104: 355125699, total: 2190724735, source: "rapImmigration" },
  postes: [
    { nom: "Hébergement des demandeurs d'asile", detail: "CADA, HUDA, CAES, CPH", euros: 1081866010, source: "rapImmigration" },
    { nom: "Allocation pour demandeur d'asile (ADA)", detail: "dont 131 M€ pour les déplacés d'Ukraine", euros: 368074148, source: "rapImmigration" },
    { nom: "OFPRA", detail: "subvention et fonctionnement", euros: 101734972, source: "rapImmigration" },
    { nom: "Lutte contre l'immigration irrégulière", detail: "rétention, éloignements", euros: 166465687, source: "rapImmigration" },
    { nom: "Accueil et intégration des primo-arrivants", detail: "programme 104", euros: 355125699, source: "rapImmigration" },
    { nom: "Aide médicale de l'État (AME)", detail: "programme 183, action 02", euros: 1159180000, source: "rapSante" },
  ],
  ukraine: 230.6e6,
  ameBeneficiaires: { n: 465744, date: "30 septembre 2024", source: "rapSante" },
};

// Même découpage en 2025 (RAP 2025 IAI, p. 17, 43, 45 et 47 ; RAP 2025 Santé, p. 79).
export const DEPENSE_2025 = {
  annee: 2025,
  mission: { p303: 1712080311, p104: 346063275, total: 2058143586, source: "rapImmigration2025" },
  postes: [
    { nom: "Hébergement des demandeurs d'asile", detail: "CADA, HUDA, CAES, CPH", euros: 984996932, source: "rapImmigration2025" },
    { nom: "Allocation pour demandeur d'asile (ADA)", detail: "dont 102 M€ pour les déplacés d'Ukraine", euros: 314975229, source: "rapImmigration2025" },
    { nom: "OFPRA", detail: "subvention et investissement", euros: 100803328, source: "rapImmigration2025" },
    { nom: "Lutte contre l'immigration irrégulière", detail: "rétention, éloignements", euros: 196202926, source: "rapImmigration2025" },
    { nom: "Accueil et intégration des primo-arrivants", detail: "programme 104", euros: 346063275, source: "rapImmigration2025" },
    { nom: "Aide médicale de l'État (AME)", detail: "programme 183, action 02", euros: 1208740000, source: "rapSante2025" },
  ],
  ameBeneficiaires: { n: 458681, date: "30 septembre 2025", source: "rapSante2025" },
};

// Mission IAI et AME, crédits de paiement exécutés, euros, chaque année depuis 2021.
// Un seul périmètre : en 2024, les centres provisoires d'hébergement passent du programme 104 au 303, dans la mission (RAP 2024 IAI).
// 2021 : M€ à deux décimales, rapport du Sénat sur la loi de règlement (le RAP 2021 n'est publié que sur budget.gouv.fr).
export const DEPENSE_PAR_AN = {
  2021: { mission: 1806.44e6, ame: 994.3e6, sources: ["senat792IAI", "senat792Sante"] },
  2022: { mission: 2215102383, ame: 1014339828, sources: ["rapImmigration2023", "rapSante2023"] },
  2023: { mission: 2268229761, ame: 1145986104, sources: ["rapImmigration2023", "rapSante2023"] },
  2024: { mission: 2190724735, ame: 1159180000, sources: ["rapImmigration", "rapSante"] },
  2025: { mission: 2058143586, ame: 1208740000, sources: ["rapImmigration2025", "rapSante2025"] },
};

// Insee, Enquête Emploi 2025, 15 à 64 ans, logements ordinaires, France hors Mayotte.
export const EMPLOI = {
  annee: 2025,
  source: "inseeEmploiImmigres",
  ages: [15, 64],
  immigres: { emploi: 61.9, chomage: 12.4, inactivite: 29.3 },
  sansAscendance: { emploi: 71.9, chomage: 6.5, inactivite: 23.1 },
};

// OCDE, Perspectives des migrations internationales 2021, chap. 4, tableau 4.1 : contribution budgétaire nette
// des personnes nées à l'étranger, France, % du PIB, moyenne 2006-2018.
// A : postes individuels seuls ; B : plus les biens publics congestibles par tête ; C2 : plus les biens publics purs (défense, dette).
export const OCDE = { source: "ocdeIMO2021", periode: "2006-2018", A: 1.02, B: 0.25, C2: -0.85 };

// Études françaises : contribution nette des immigrés, plus basse et plus haute des sept années du CEPII (1979 à 2011),
// en % du PIB. La synthèse du CAE l'écrit « ± 0,5 % du PIB » ; aucune année n'atteint +0,5.
export const ETUDES_FR = {
  source: [CEPII_T4.source],
  periode: `${CEPII_T4.annees[0]}-${CEPII_T4.annees.at(-1)}`,
  bas: Math.min(...CEPII_T4.immigres.pib),
  haut: Math.max(...CEPII_T4.immigres.pib),
};

// PIB 2024 aux prix courants, Md€ : base des conversions vers 2027 (models/residuels.js, models/servicespublics.js).
export const PIB_2024 = { annee: 2024, md: 2935.2362, source: "eurostatPib" };

// PIB de la dernière année publiée, Md€, pour passer des % du PIB aux Md€ (ordre de grandeur).
export const PIB = { annee: 2025, md: 2991.0559, source: "eurostatPib" };

// Institut Montaigne, détail des économies du RN sur l'immigration, Md€ par an. Une lecture, jamais une entrée.
// droitCommun : prestations versées à tous les résidents, que la mesure retire aux étrangers.
export const MONTAIGNE_RN = {
  source: "montaigneRN",
  mesures: [
    { nom: "Prestations familiales réservées aux Français", md: 3.8, bas: 2.6, haut: 3.9, droitCommun: true },
    { nom: "RSA et prestations de solidarité après 5 ans de travail", md: 2.6, bas: 0.6, haut: 3, droitCommun: true },
    { nom: "Réforme de la politique de l'asile", md: 1.2, bas: null, haut: null, droitCommun: false },
    { nom: "AME remplacée par une aide d'urgence vitale", md: 0.7, bas: null, haut: 1.1, droitCommun: false },
  ],
};

// Abrogation des lois asile et immigration de 2018 et 2024 (programme NFP p. 24), ce qui change contre la loi en vigueur.
// Article 19 de la loi de 2024 (prestations après 5 ans de résidence ou 30 mois d'activité) : censuré, jamais en vigueur
// (ccDecision2023863, §§ 94 à 96 et article 1er). La loi de 2018 a porté la rétention de 45 à 90 jours ; l'abrogation la ramène à 45.
// Rétention 2024 (dgefRapport2025, p. 66) : personnes placées et durée moyenne, métropole et outre-mer.
// Coût direct des CRA en 2024, 265 M€ dont environ 200 M€ de personnel ; mission IAI : fonctionnement 41,2, sanitaire 11,5,
// juridique et social 7,3, investissement 5 M€ (senatCRA2025, p. 64 et 65).
export const ABROGATION = {
  article19: { md: 0, source: "ccDecision2023863" },
  retention: {
    source: ["dgefRapport2025", "senatCRA2025"],
    annee: 2024,
    dureeLoi: 90,
    dureeAbrogation: 45,
    metropole: { placees: 16224, dureeMoyenne: 34.5 },
    outreMer: { placees: 13897, dureeMoyenne: 5.9 },
    coutDirectM: 265,
    coutVariableM: 41.2 + 11.5 + 7.3,
    tauxOccupationMetropole: 0.923,
  },
  // Dispositions sans série officielle de coût marginal : non chiffrées, listées sur la page.
  nonChiffrees: [
    "délais d'instruction et de recours de l'asile (loi de 2018)",
    "juge unique à la CNDA et chambres territoriales (loi de 2024)",
    "pôles territoriaux France Asile (loi de 2024)",
    "autorisation de travail des demandeurs d'asile (lois de 2018 et 2024)",
    "titres de séjour « métiers en tension » (loi de 2024)",
  ],
};
