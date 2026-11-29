// Données du modèle Ukraine (models/ukraine.js). Montants en millions d'euros (M€) sauf mention.
// Chaque valeur porte sa source dans SOURCES_UKRAINE, avec la page du document.
// Les chiffres officiels français et ceux du Kiel Institute ne se mélangent jamais :
// KIEL sert à la comparaison entre pays, jamais à un coût ou à un total français.

export const SOURCES_UKRAINE = {
  rapDefense: {
    titre: "Rapport annuel de performances 2024, mission Défense, annexe au projet de loi de règlement : programme 146, action 13, p. 17 ; fonds de concours consommés sur l'action, p. 654 ; contribution à la FEP, p. 147 ; fonds de concours reçus, p. 416",
    url: "https://www2.assemblee-nationale.fr/static/17/Annexes-DL/PJL-1285/Defense.pdf",
  },
  rap2023Defense: {
    titre: "Rapport annuel de performances 2023, mission Défense : programme 146, action 13, réalisation 2022 et 2023 ; action financée par les crédits de la loi de finances rectificative du 1er décembre 2022, sans fonds de concours, p. 619 et 620",
    url: "https://www2.assemblee-nationale.fr/static/16/pdf/RAP2023_BG_Defense_DA.pdf",
  },
  rap2025Defense: {
    titre: "Rapport annuel de performances 2025, mission Défense, annexe au projet de loi relative aux résultats de la gestion 2025 : programme 146, action 13, p. 16 ; fonds de concours consommés sur l'action, p. 659",
    url: "https://www.budget.gouv.fr/documentation/file-download/32482",
  },
  senat513: {
    titre: "Sénat, rapport d'information n° 513 (2025-2026) sur le soutien militaire à l'Ukraine, 8 avril 2026, p. 62 à 64",
    url: "https://www.senat.fr/rap/r25-513/r25-5131.pdf",
  },
  rpe2026: {
    titre: "Ministère des Armées, Rapport au Parlement 2026 sur les exportations d'armement, p. 34",
    url: "https://www.vie-publique.fr/files/rapport/pdf/304339_0.pdf",
  },
  rpe2025: {
    titre: "Ministère des Armées, Rapport au Parlement 2025 sur les exportations d'armement, p. 11",
    url: "https://www.vie-publique.fr/files/rapport/pdf/300296.pdf",
  },
  elysee2024: {
    titre: "Élysée, Accord de coopération en matière de sécurité entre la France et l'Ukraine, 16 février 2024, partie IV, point 7",
    url: "https://www.elysee.fr/emmanuel-macron/2024/02/16/accord-de-cooperation-en-matiere-de-securite-entre-la-france-et-lukraine",
  },
  tresor2022a: {
    titre: "DG Trésor, Signature d'un prêt budgétaire de 300 millions d'euros de la France à l'Ukraine, 31 mars 2022",
    url: "https://www.tresor.economie.gouv.fr/Articles/2022/03/31/signature-d-un-pret-budgetaire-de-300-millions-d-euros-de-la-france-a-l-ukraine",
  },
  tresor2022b: {
    titre: "DG Trésor, Signature d'un nouveau prêt budgétaire de 100 millions d'euros de la France à l'Ukraine, 29 novembre 2022",
    url: "https://www.tresor.economie.gouv.fr/Articles/2022/11/29/signature-d-un-nouveau-pret-budgetaire-de-100-millions-d-euros-de-la-france-a-l-ukraine",
  },
  meaeHumanitaire: {
    titre: "Ministère de l'Europe et des Affaires étrangères, Aide humanitaire à l'Ukraine, mise à jour du 6 octobre 2026 (montants au 1er juillet 2026)",
    url: "https://www.diplomatie.gouv.fr/fr/le-ministere-en-action/promouvoir-une-europe-souveraine/dossiers-europeens/guerre-en-ukraine-l-action-diplomatique-de-la-france/aide-humanitaire-a-l-ukraine",
  },
  senat736: {
    titre: "Sénat, rapport n° 736 (2025-2026), mission Immigration, asile et intégration, coût de la protection temporaire, p. 5 et p. 9",
    url: "https://www.senat.fr/rap/l25-736-216/l25-736-2161.pdf",
  },
  jauneUE2025: {
    titre: "PLF 2025, annexe Relations financières avec l'Union européenne : taux de contribution, p. 60 ; Facilité européenne pour la paix, p. 119 ; Facilité pour l'Ukraine et prêts ERA, p. 121",
    url: "https://www2.assemblee-nationale.fr/static/17/Annexes-DL/PLF2025-Jaunes/13-Jaune%20relations_financieres_UE.pdf",
  },
  reglementUF: {
    titre: "Règlement (UE) 2024/792 établissant la facilité pour l'Ukraine, article 6",
    url: "https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=OJ:L_202400792",
  },
  senat156: {
    titre: "Sénat, rapport général n° 156 (2026-2027), Affaires européennes, 19 novembre 2026, p. 58",
    url: "https://www.senat.fr/rap/l26-156-22/l26-156-221.pdf",
  },
  kiel31: {
    titre: "Kiel Institute, Ukraine Support Tracker, version 31 du 8 octobre 2026 (aides du 24 janvier 2022 au 31 août 2026), feuille « Country Summary (€) »",
    url: "https://www.kielinstitut.de/fileadmin/Dateiverwaltung/IfW-Publications/fis-import/bc5059ba-ef38-4f08-988a-746a03905a6c-Ukraine_Support_Tracker__Release_31.xlsx",
  },
};

// Début de l'invasion à grande échelle : point de départ des cumuls officiels.
export const DEBUT = { date: "24 février 2022", annee: 2022 };

// Protection temporaire, mission Immigration, crédits de paiement exécutés, M€.
// Le rapport écrit « 718 M€ sur 2022-2025 » : c'est la somme de 2023 à 2025 seulement.
export const REFUGIES = { source: "senat736", parAn: { 2022: 482, 2023: 322, 2024: 231, 2025: 165 } };

// Coût pour l'État, par année depuis l'invasion, M€ exécutés. Trois postes complets chaque année.
// Le coût national retire du fonds de soutien ce que financent l'Union et des pays tiers (fonds de concours) ;
// la contribution à la FEP est déjà nette des remboursements dans la série du Sénat.
export const COUT_ETAT = {
  armees: {
    libelle: "Coûts directs du ministère des Armées : recomplètements, acheminement, maintien en condition, formation, contribution nette à la FEP",
    parAn: { 2022: 114, 2023: 397, 2024: 547, 2025: 588 },
    source: "senat513",
  },
  fondsSoutienBrut: {
    libelle: "Fonds de soutien à l'Ukraine (programme 146, action 13), crédits de paiement exécutés",
    parAn: { 2022: 0, 2023: 201.058662, 2024: 352.530822, 2025: 372.275376 },
    sources: ["rap2023Defense", "rapDefense", "rap2025Defense"],
  },
  fondsSoutienExterne: {
    libelle: "Part du fonds financée par l'Union (revenus des avoirs russes immobilisés) et des pays tiers, fonds de concours consommés",
    parAn: { 2022: 0, 2023: 0, 2024: 170.423107, 2025: 347.336795 },
    sources: ["rap2023Defense", "rapDefense", "rap2025Defense"],
  },
  refugies: {
    libelle: "Accueil des bénéficiaires de la protection temporaire (mission Immigration, asile et intégration)",
    parAn: REFUGIES.parAn,
    source: REFUGIES.source,
  },
};

// Contribution brute à la FEP pour l'Ukraine, citée à côté de la série nette du Sénat.
export const FEP_BRUT = { annee: 2024, m: 175.1, source: "rapDefense" };

// Aide militaire selon le ministère des Armées, valeur brute (cessions au coût de remplacement à neuf).
// Deux éditions du même rapport : la fourchette publiée (principe 5).
export const MILITAIRE = {
  editions: [
    { md: 5.9, fepJusqua: 2.3, fepInclus: false, au: "31 décembre 2024", source: "rpe2025" },
    { md: 6.5, fepJusqua: 2.1, fepInclus: true, au: "31 décembre 2025", source: "rpe2026" },
  ],
  cessions: { md: 3.2, au: "février 2026", source: "senat513" },
  annoncesElysee: [
    { annee: 2022, md: 1.7 },
    { annee: 2023, md: 2.1 },
    { annee: 2024, md: 3, plafond: true },
  ],
  annoncesSource: "elysee2024",
  // Clé française de financement de la FEP : « environ 18 % ».
  cleFep: { part: 0.18, source: "rpe2026" },
};

export const HUMANITAIRE = {
  source: "meaeHumanitaire",
  au: "1er juillet 2026",
  canaux: [
    { libelle: "Organisations internationales", m: 265.6 },
    { libelle: "ONG", m: 142 },
    { libelle: "Dons en nature", m: 64 },
  ],
};

// Recettes du fonds de soutien en 2024, hors loi de finances (fonds de concours), M€ : revenus des avoirs russes immobilisés versés par l'Union.
export const AVOIRS_2024 = { annee: 2024, m: 304, source: "rapDefense" };

export const PRETS = [
  { m: 300, date: "mars 2022", source: "tresor2022a" },
  { m: 100, date: "novembre 2022", source: "tresor2022b" },
];

// Canal européen, Md€.
export const UE = {
  fep: { mesures: 11.1, fondsAssistance: 5, source: "jauneUE2025" },
  facilite: { total: 50, dons: 17, prets: 33, periode: "2024-2027", source: "reglementUF" },
  // Part de la France dans le financement du budget de l'Union : « proche de 17,5 % ».
  cleBudgetUE: { part: 0.175, source: "jauneUE2025" },
  era: { pretUE: 18.1, source: "senat156" },
  pretSoutien: { md: 90, periode: "2026-2027", source: "senat156" },
};

// Kiel Institute, version 31, feuille « Data Transparency Index », ligne France, colonne H (note totale sur 5).
export const KIEL_PERIODE = { debut: "24 janvier 2022", fin: "31 août 2026", anneePib: 2021 };

export const KIEL_TRANSPARENCE_FRANCE = { note: 2.359112, sur: 5 };

// Kiel Institute, version 31, feuille « Country Summary (€) », lignes 10 à 51 hors « EU (Commission and Council) » et « Total ».
// Colonnes : C membre de l'UE, E financier, F humanitaire, G militaire, H total bilatéral (allocations, Md€),
// N PIB 2021 (Md€), P total bilatéral en % du PIB 2021, AI bilatéral et part de l'aide de l'UE en % du PIB 2021.
export const KIEL = [
  { pays: "Australia", nom: "Australie", ue: 0, financier: 0.0, humanitaire: 0.160899, militaire: 0.911715, total: 1.072613, pib2021: 1312.771155, pctPib: 0.081706, pctPibAvecUE: 0.081706 },
  { pays: "Austria", nom: "Autriche", ue: 1, financier: 0.119706, humanitaire: 0.137374, militaire: 0.003256, total: 0.260335, pib2021: 406.14867, pctPib: 0.064099, pctPibAvecUE: 0.772777 },
  { pays: "Belgium", nom: "Belgique", ue: 1, financier: 0.04856, humanitaire: 0.4122, militaire: 2.836241, total: 3.297002, pib2021: 502.3116, pctPib: 0.656366, pctPibAvecUE: 1.421232 },
  { pays: "Bulgaria", nom: "Bulgarie", ue: 1, financier: 6e-05, humanitaire: 0.001972, militaire: 0.25352, total: 0.255552, pib2021: 71.06912, pctPib: 0.359582, pctPibAvecUE: 1.01824 },
  { pays: "Canada", nom: "Canada", ue: 0, financier: 8.424166, humanitaire: 0.610378, militaire: 5.816306, total: 14.850851, pib2021: 1681.126715, pctPib: 0.883387, pctPibAvecUE: 0.883387 },
  { pays: "Croatia", nom: "Croatie", ue: 1, financier: 0.001, humanitaire: 0.09789, militaire: 0.275826, total: 0.374716, pib2021: 58.301119, pctPib: 0.642725, pctPibAvecUE: 1.345547 },
  { pays: "Cyprus", nom: "Chypre", ue: 1, financier: 0.001, humanitaire: 0.003, militaire: 0.0, total: 0.004, pib2021: 24.018685, pctPib: 0.016654, pctPibAvecUE: 0.751939 },
  { pays: "Czechia", nom: "Tchéquie", ue: 1, financier: 0.0, humanitaire: 0.060125, militaire: 0.578018, total: 0.638143, pib2021: 238.241552, pctPib: 0.267856, pctPibAvecUE: 0.866234 },
  { pays: "Denmark", nom: "Danemark", ue: 1, financier: 0.215127, humanitaire: 0.99011, militaire: 10.538366, total: 11.743604, pib2021: 336.763083, pctPib: 3.4872, pctPibAvecUE: 4.171624 },
  { pays: "Estonia", nom: "Estonie", ue: 1, financier: 0.01, humanitaire: 0.065744, militaire: 0.888225, total: 0.963969, pib2021: 31.444913, pctPib: 3.06558, pctPibAvecUE: 3.77035 },
  { pays: "Finland", nom: "Finlande", ue: 1, financier: 0.1594, humanitaire: 0.307387, militaire: 3.3368, total: 3.803587, pib2021: 251.367, pctPib: 1.513161, pctPibAvecUE: 2.258279 },
  { pays: "France", nom: "France", ue: 1, financier: 0.7994, humanitaire: 0.87563, militaire: 6.231603, total: 7.906632, pib2021: 2500.87, pctPib: 0.316155, pctPibAvecUE: 1.086102 },
  { pays: "Germany", nom: "Allemagne", ue: 1, financier: 1.6625, humanitaire: 4.174616, militaire: 25.00374, total: 30.840856, pib2021: 3601.75, pctPib: 0.856274, pctPibAvecUE: 1.48657 },
  { pays: "Greece", nom: "Grèce", ue: 1, financier: 0.0, humanitaire: 0.0, militaire: 0.168546, total: 0.168546, pib2021: 181.674606, pctPib: 0.092773, pctPibAvecUE: 0.834989 },
  { pays: "Hungary", nom: "Hongrie", ue: 1, financier: 0.0, humanitaire: 0.05409, militaire: 0.0, total: 0.05409, pib2021: 153.751437, pctPib: 0.03518, pctPibAvecUE: 0.635818 },
  { pays: "Iceland", nom: "Islande", ue: 0, financier: 0.012927, humanitaire: 0.03124, militaire: 0.056948, total: 0.101115, pib2021: 21.646695, pctPib: 0.467114, pctPibAvecUE: 0.467114 },
  { pays: "Ireland", nom: "Irlande", ue: 1, financier: 0.047, humanitaire: 0.282072, militaire: 0.308862, total: 0.637934, pib2021: 426.283436, pctPib: 0.14965, pctPibAvecUE: 0.594346 },
  { pays: "Italy", nom: "Italie", ue: 1, financier: 0.475, humanitaire: 0.830982, militaire: 3.0, total: 4.305982, pib2021: 1782.0504, pctPib: 0.241631, pctPibAvecUE: 1.008702 },
  { pays: "Japan", nom: "Japon", ue: 0, financier: 12.637771, humanitaire: 1.707553, militaire: 0.075676, total: 14.421, pib2021: 4177.483205, pctPib: 0.345208, pctPibAvecUE: 0.345208 },
  { pays: "Latvia", nom: "Lettonie", ue: 1, financier: 0.04725, humanitaire: 0.029078, militaire: 0.652211, total: 0.728539, pib2021: 33.695902, pctPib: 2.162099, pctPibAvecUE: 2.838451 },
  { pays: "Lithuania", nom: "Lituanie", ue: 1, financier: 0.0515, humanitaire: 0.231234, militaire: 1.208947, total: 1.491681, pib2021: 56.179075, pctPib: 2.655226, pctPibAvecUE: 3.293318 },
  { pays: "Luxembourg", nom: "Luxembourg", ue: 1, financier: 0.0013, humanitaire: 0.136297, militaire: 0.238686, total: 0.376284, pib2021: 72.295028, pctPib: 0.520484, pctPibAvecUE: 0.949023 },
  { pays: "Malta", nom: "Malte", ue: 1, financier: 0.0, humanitaire: 0.00217, militaire: 0.0, total: 0.00217, pib2021: 14.681198, pctPib: 0.014781, pctPibAvecUE: 0.653164 },
  { pays: "Netherlands", nom: "Pays-Bas", ue: 1, financier: 0.715875, humanitaire: 1.125849, militaire: 9.357387, total: 11.199111, pib2021: 856.356, pctPib: 1.307764, pctPibAvecUE: 1.86477 },
  { pays: "New Zealand", nom: "Nouvelle-Zélande", ue: 0, financier: 0.004863, humanitaire: 0.041749, militaire: 0.035862, total: 0.082474, pib2021: 211.276884, pctPib: 0.039036, pctPibAvecUE: 0.039036 },
  { pays: "Norway", nom: "Norvège", ue: 0, financier: 2.042955, humanitaire: 2.026062, militaire: 7.460653, total: 11.52967, pib2021: 407.676013, pctPib: 2.828145, pctPibAvecUE: 2.828145 },
  { pays: "Poland", nom: "Pologne", ue: 1, financier: 0.927999, humanitaire: 0.5063, militaire: 4.45181, total: 5.886109, pib2021: 574.466624, pctPib: 1.024622, pctPibAvecUE: 1.719113 },
  { pays: "Portugal", nom: "Portugal", ue: 1, financier: 0.000105, humanitaire: 0.003107, militaire: 0.382136, total: 0.385349, pib2021: 214.470702, pctPib: 0.179674, pctPibAvecUE: 0.930998 },
  { pays: "South Korea", nom: "Corée du Sud", ue: 0, financier: 0.200887, humanitaire: 0.342924, militaire: 0.014506, total: 0.558317, pib2021: 1531.152575, pctPib: 0.036464, pctPibAvecUE: 0.036464 },
  { pays: "Romania", nom: "Roumanie", ue: 1, financier: 0.0, humanitaire: 0.123011, militaire: 0.41433, total: 0.537341, pib2021: 240.19437, pctPib: 0.223711, pctPibAvecUE: 0.905363 },
  { pays: "Slovakia", nom: "Slovaquie", ue: 1, financier: 0.03592, humanitaire: 0.020094, militaire: 0.696464, total: 0.752478, pib2021: 98.522981, pctPib: 0.763759, pctPibAvecUE: 1.388077 },
  { pays: "Slovenia", nom: "Slovénie", ue: 1, financier: 0.0, humanitaire: 0.026109, militaire: 0.159411, total: 0.18552, pib2021: 52.208068, pctPib: 0.355348, pctPibAvecUE: 1.06189 },
  { pays: "Spain", nom: "Espagne", ue: 1, financier: 0.7907, humanitaire: 0.315312, militaire: 1.507142, total: 2.613155, pib2021: 1206.842, pctPib: 0.216528, pctPibAvecUE: 0.966705 },
  { pays: "Sweden", nom: "Suède", ue: 1, financier: 1.004395, humanitaire: 1.049924, militaire: 9.274735, total: 11.329054, pib2021: 537.450018, pctPib: 2.107927, pctPibAvecUE: 2.728769 },
  { pays: "Switzerland", nom: "Suisse", ue: 0, financier: 0.225294, humanitaire: 1.221706, militaire: 0.0, total: 1.446999, pib2021: 676.936559, pctPib: 0.213757, pctPibAvecUE: 0.213757 },
  { pays: "Turkiye", nom: "Turquie", ue: 0, financier: 0.0, humanitaire: 0.004542, militaire: 0.066243, total: 0.070785, pib2021: 692.489447, pctPib: 0.010222, pctPibAvecUE: 0.010222 },
  { pays: "United Kingdom", nom: "Royaume-Uni", ue: 0, financier: 5.154123, humanitaire: 1.464486, militaire: 16.183828, total: 22.802437, pib2021: 2647.561545, pctPib: 0.861262, pctPibAvecUE: 0.861262 },
  { pays: "United States", nom: "États-Unis", ue: 0, financier: 47.297182, humanitaire: 3.466581, militaire: 64.616886, total: 115.380649, pib2021: 19712.763961, pctPib: 0.585309, pctPibAvecUE: 0.585309 },
  { pays: "China", nom: "Chine", ue: 0, financier: 0.0, humanitaire: 0.002345, militaire: 0.0, total: 0.002345, pib2021: 14994.046025, pctPib: 1.6e-05, pctPibAvecUE: 1.6e-05 },
  { pays: "Taiwan", nom: "Taïwan", ue: 0, financier: 0.004, humanitaire: 0.05301, militaire: 0.0, total: 0.05701, pib2021: 655.257958, pctPib: 0.0087, pctPibAvecUE: 0.0087 },
  { pays: "India", nom: "Inde", ue: 0, financier: 0.0, humanitaire: 0.002711, militaire: 0.0, total: 0.002711, pib2021: 2685.538861, pctPib: 0.000101, pctPibAvecUE: 0.000101 },
];
