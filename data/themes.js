// La dépense publique 2024 par thème politique.
// Les thèmes partitionnent la dépense COFOG niveau 2 : chaque groupe est dans un seul thème.
// Les chiffres du débat, les postes transversaux et les dépenses fiscales ont un autre périmètre :
// ils sont affichés à côté, jamais ajoutés. Montants en milliards d'euros.

import { COUT_ETAT, FEP_BRUT } from "./ukraine.js";

// Insee, Comptes de la Nation 2024, tableau 3.301, toutes administrations publiques (S13), 2024.
export const COFOG_2024 = {
  annee: 2024,
  total: 1671.794,
  fonctions: {
    "01": 181.103, "02": 54.199, "03": 52.113, "04": 166.073, "05": 30.285,
    "06": 42.129, "07": 261.156, "08": 43.068, "09": 148.64, "10": 693.029,
  },
  groupes: {
    "01.1": 42.818, "01.2": 4.881, "01.3": 53.78, "01.4": 19.881, "01.5": 0.006, "01.6": 0.867, "01.7": 58.87, "01.8": 0,
    "02.1": 47.702, "02.2": 0.229, "02.3": 2.007, "02.4": 1.682, "02.5": 2.58,
    "03.1": 28.896, "03.2": 7.937, "03.3": 8.295, "03.4": 5.12, "03.5": 0, "03.6": 1.865,
    "04.1": 45.257, "04.2": 6.199, "04.3": 15.461, "04.4": 1.625, "04.5": 60.689, "04.6": 1.621, "04.7": 11.183, "04.8": 21.429, "04.9": 2.609,
    "05.1": 15.862, "05.2": 5.2, "05.3": 4.269, "05.4": 1.678, "05.5": 1.76, "05.6": 1.516,
    "06.1": 8.415, "06.2": 27.23, "06.3": 2.848, "06.4": 1.819, "06.5": 0, "06.6": 1.817,
    "07.1": 43.715, "07.2": 91.789, "07.3": 109.338, "07.4": 7.958, "07.5": 6.708, "07.6": 1.648,
    "08.1": 15.569, "08.2": 18.963, "08.3": 7.56, "08.4": 0.744, "08.5": 0, "08.6": 0.232,
    "09.1": 42.176, "09.2": 63.779, "09.3": 1.156, "09.4": 12.308, "09.5": 8.622, "09.6": 20.023, "09.7": 0, "09.8": 0.575,
    "10.1": 83.899, "10.2": 391.954, "10.3": 40.608, "10.4": 66.711, "10.5": 48.521, "10.6": 21.147, "10.7": 36.461, "10.8": 0, "10.9": 3.728,
  },
  // Subventions (D.3) de toutes les administrations, toutes fonctions.
  subventions: 57.67,
};

export const THEMES = [
  {
    nom: "Retraites",
    groupes: ["10.2", "10.3"],
    comprend: "les pensions de tous les régimes obligatoires, de base et complémentaires, fonctionnaires et militaires compris, les pensions de réversion, le minimum vieillesse et les aides aux personnes âgées (APA)",
    exclut: "l'épargne retraite privée",
    debat: [
      { libelle: "Pensions de retraite versées par les régimes obligatoires, réversion comprise (DREES)", md: 395, source: "dreesRetraites2026" },
      { libelle: "Prestations vieillesse-survie de la protection sociale, publiques et privées (DREES)", md: 426.7, source: "dreesCps05" },
    ],
  },
  {
    nom: "Santé",
    groupes: ["07.1", "07.2", "07.3", "07.4", "07.5", "07.6"],
    comprend: "l'hôpital, les soins de ville, les médicaments et la santé publique, payés par toutes les administrations",
    exclut: "les indemnités journalières et l'invalidité (thème suivant)",
    debat: [{ libelle: "Objectif national de dépenses d'assurance maladie (Ondam), exécuté", md: 256.4, source: "plfss2026Ondam" }],
  },
  {
    nom: "Arrêts maladie, invalidité, handicap",
    groupes: ["10.1"],
    comprend: "les indemnités journalières, les pensions d'invalidité, l'AAH et les aides au handicap",
    exclut: "les soins (thème Santé)",
    debat: [],
  },
  {
    nom: "Enseignement",
    groupes: ["09.1", "09.2", "09.3", "09.4", "09.5", "09.6", "09.7", "09.8"],
    comprend: "l'école, le collège, le lycée, l'université et les services annexes (cantine, transport scolaire), de l'État et des collectivités",
    exclut: "la recherche fondamentale (thème Administration, recherche)",
    debat: [],
  },
  {
    nom: "Famille et pauvreté",
    groupes: ["10.4", "10.7"],
    comprend: "les prestations familiales, la garde d'enfants, le RSA, la prime d'activité et les autres minima sociaux",
    exclut: "les aides au logement (thème Logement), l'AAH (thème Arrêts maladie, invalidité, handicap)",
    debat: [
      { libelle: "Prestations du risque famille, publiques et privées (DREES)", md: 65.8, source: "dreesCps08" },
      { libelle: "Prestations du risque pauvreté et exclusion sociale, publiques et privées (DREES)", md: 34.0, source: "dreesCps11" },
    ],
  },
  {
    nom: "Chômage",
    groupes: ["10.5"],
    comprend: "les allocations chômage de l'Unédic et de l'État (ASS)",
    exclut: "le fonctionnement de France Travail et les aides à l'emploi (thème Économie, énergie, emploi)",
    debat: [
      { libelle: "Allocations versées par l'Unédic (ARE et autres allocations)", md: 35.912, source: "unedic2024" },
      { libelle: "Prestations du risque emploi, publiques et privées (DREES)", md: 51.1, source: "dreesCps09" },
    ],
  },
  {
    nom: "Intérêts de la dette",
    groupes: ["01.7"],
    comprend: "les intérêts payés par l'État, la Sécurité sociale et les collectivités, en droits constatés",
    exclut: "le remboursement du capital emprunté, qui n'est pas une dépense",
    debat: [
      { libelle: "Charge de la dette de l'État (programme 117), provision pour l'indexation comprise", md: 49.26756589, source: "rap117" },
    ],
  },
  {
    nom: "Défense",
    groupes: ["02.1", "02.2", "02.3", "02.4", "02.5"],
    comprend: "les armées, la défense civile, l'aide militaire à l'étranger et la recherche de défense",
    exclut: "les pensions des militaires retraités (thème Retraites)",
    debat: [
      { libelle: "Mission Défense de l'État, crédits de paiement, cotisations au CAS Pensions comprises", md: 58.428180093, source: "rapDefense" },
    ],
  },
  {
    nom: "Police, justice, prisons",
    groupes: ["03.1", "03.3", "03.4", "03.6"],
    comprend: "la police et la gendarmerie, polices municipales comprises, les tribunaux et les prisons",
    exclut: "les pompiers et la sécurité civile (thème Culture, sport, environnement, secours)",
    debat: [
      { libelle: "Missions Sécurités et Justice de l'État, crédits de paiement, cotisations au CAS Pensions comprises", md: 25.485801587 + 11.826772588, source: ["rapSecurites", "rapJustice"] },
    ],
  },
  {
    nom: "Logement",
    groupes: ["06.1", "06.2", "06.3", "06.4", "06.5", "06.6", "10.6"],
    comprend: "les aides au logement (APL), le logement social, l'aménagement, l'eau et l'éclairage publics",
    exclut: "les avantages fiscaux au logement (dépenses fiscales)",
    debat: [],
  },
  {
    nom: "Transports",
    groupes: ["04.5"],
    comprend: "les routes, le rail, les transports en commun et les aéroports",
    exclut: "",
    debat: [],
  },
  {
    nom: "Économie, énergie, emploi",
    groupes: ["04.1", "04.2", "04.3", "04.4", "04.6", "04.7", "04.8", "04.9"],
    comprend: "les aides à l'emploi et France Travail, l'agriculture, l'énergie, l'industrie, la recherche appliquée et les autres aides aux secteurs",
    exclut: "les transports (thème Transports) et les allègements de cotisations",
    debat: [],
  },
  {
    nom: "Administration, recherche, action extérieure",
    groupes: ["01.1", "01.2", "01.3", "01.4", "01.5", "01.6", "01.8"],
    comprend: "le fonctionnement des pouvoirs publics, des impôts et des services généraux, la diplomatie, l'aide au développement et la recherche fondamentale",
    exclut: "les intérêts de la dette (thème Intérêts de la dette)",
    debat: [],
  },
  {
    nom: "Culture, sport, environnement, secours",
    groupes: ["08.1", "08.2", "08.3", "08.4", "08.5", "08.6", "05.1", "05.2", "05.3", "05.4", "05.5", "05.6", "03.2", "03.5", "10.8", "10.9"],
    comprend: "la culture, le sport, l'audiovisuel public, les déchets et la pollution, les pompiers et la sécurité civile",
    exclut: "",
    debat: [],
  },
];

// Postes qui traversent le budget : déjà comptés dans le total, jamais ajoutés.
// Aucun n'a de groupe COFOG publié par l'Insee : la page dit « compté dans le total ».
export const TRANSVERSAUX = [
  {
    nom: "Ukraine",
    libelle: `Dépense exécutée de l'État pour l'Ukraine en ${COFOG_2024.annee}, hors accueil des réfugiés`,
    md: (COUT_ETAT.armees.parAn[COFOG_2024.annee] + COUT_ETAT.fondsSoutienBrut.parAn[COFOG_2024.annee]) / 1000,
    detail: "coûts directs du ministère des Armées (recomplètements, acheminement, formation, contribution à la Facilité européenne pour la paix) et fonds de soutien à l'Ukraine (programme 146, action 13), en dépense brute comme tout le total",
    note: `La part des Armées vient de la série du Sénat, qui compte la contribution à la FEP nette des remboursements : la source ne la sépare pas par année. Contribution brute à la FEP en ${FEP_BRUT.annee} : ${String(FEP_BRUT.m).replace(".", ",")} M€ (rapport annuel de performances ${FEP_BRUT.annee}). Le fonds de soutien est compté brut : ${String(Math.round(COUT_ETAT.fondsSoutienExterne.parAn[COFOG_2024.annee]))} M€ en ${COFOG_2024.annee} sont financés par l'Union et des pays tiers. L'accueil des réfugiés est dans le poste Immigration.`,
    source: ["senat513", "rapDefense"],
  },
  {
    nom: "Immigration et asile",
    libelle: "Mission Immigration, asile et intégration et aide médicale de l'État (AME)",
    md: 2.190724735 + 1.15918,
    large: { libelle: "Politique transversale de l'immigration et de l'intégration, tous ministères", md: 7.808324422, source: "dptImmigration" },
    detail: "hébergement et allocation des demandeurs d'asile, intégration, éloignement, AME",
    note: "Les prestations de droit commun versées aux étrangers résidents n'ont pas de chiffre officiel.",
    source: ["rapImmigration", "dptImmigration"],
  },
  {
    nom: "Contribution à l'Union européenne",
    libelle: "Prélèvement sur recettes au profit de l'Union européenne",
    md: 22.276,
    detail: "ressources TVA, revenu national brut et plastique",
    note: "Les droits de douane sont des recettes de l'Union, pas une dépense de la France.",
    source: "jauneUE2026",
  },
  {
    nom: "Énergie",
    libelle: "Service public de l'énergie (programme 345)",
    md: 5.70191,
    detail: "charges de service public de l'énergie : soutien aux énergies renouvelables, péréquation, dernières mesures du bouclier tarifaire",
    note: "",
    source: "nebEcologie2024",
  },
  {
    nom: "Aides aux entreprises",
    libelle: "Subventions versées par les administrations publiques",
    md: COFOG_2024.subventions,
    detail: "aides versées aux entreprises, toutes fonctions",
    note: "Le suivi de l'État par périmètres ajoute des dépenses fiscales et des allègements de cotisations, qui ne sont pas des dépenses.",
    perimetres: [
      { libelle: "Aides publiques aux entreprises, périmètre socle", md: 59.8 },
      { libelle: "Aides publiques aux entreprises, périmètre élargi", md: 166.1 },
    ],
    perimetresSource: "jauneAides2027",
    source: "inseeCofog",
  },
];

// À côté du budget : recettes non perçues, pas des dépenses.
export const DEPENSES_FISCALES = { md: 89.4, source: "voiesMoyens2026" };
