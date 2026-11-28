import { readFileSync } from "node:fs";

const lire = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url)));
const FISCALITE = lire("./fiscalite.json").mesures;
const MONTAIGNE = lire("./fiscalite-entrees.json").montaigne;

// Programmes des législatives 2024. Montants en milliards d'euros par an, à horizon 2027.
// modele : poste chiffré par un modèle de 749 au lieu de Montaigne (models/<modele>.js).
// fiscalite : clé de la mesure dans data/fiscalite.json, pour modele « fiscalite ».
// mdMontaigne : chiffre Montaigne du poste remplacé, pour la comparaison (principe 9).
// Les autres postes portent le chiffre de l'Institut Montaigne.
// residuel: reste Montaigne, moins le chiffre Montaigne de chaque poste sorti en ligne propre.
// phare: le financement que le programme met en avant.
// soldeMontaigne: manque total de la synthèse Montaigne, en comparaison (principe 9).
// cat : instrument Mésange du poste (data/multiplicateurs.js).
// modele : poste chiffré par un modèle de 749 au lieu de Montaigne (models/<modele>.js) ; mdMontaigne : le chiffre Montaigne remplacé.

import { haussePoint, classes } from "../models/fonctionpublique.js";
import { MONTAIGNE as MONTAIGNE_FP } from "./fonctionpublique.js";

const dixiemes = (x) => Math.round(x * 10) / 10;

export const SOURCES = {
  ...lire("./fiscalite-entrees.json").sources,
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
  mesange2017: {
    titre: "Insee et DG Trésor, Le modèle macroéconométrique Mésange : réestimation et nouveautés, document de travail G2017/04, mai 2017, partie 4.1",
    url: "https://www.insee.fr/fr/statistiques/2848300",
  },
  mesangeIC2024: {
    titre: "Insee, Construction d'intervalles de confiance et relecture du passé avec le modèle Mésange, document de travail 2024-07, avril 2024, tableau 2",
    url: "https://www.insee.fr/fr/statistiques/8181884",
  },
  cnavTaux2026: {
    titre: "Cnav, circulaire 2026-23, Plafond de la sécurité sociale, taux et assiettes de cotisations, 6 août 2026",
    url: "https://legislation.lassuranceretraite.fr/Documents/Circulaires/Pdf/circulaire_cnav_2026_23_06082026.pdf",
  },
  cotisationsSalariales: {
    titre: "Service-public.fr, Cotisations salariales, salarié du secteur privé (F2302), vérifié le 1er janvier 2026",
    url: "https://entreprendre.service-public.gouv.fr/vosdroits/F2302",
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
    soldeMontaigne: 71,
    source: "montaigneRN",
    depenses: [
      { poste: "Abrogation de la réforme des retraites", md: 34.7, cat: "depensePublique" },
      { poste: "TVA à 5,5 % sur l'énergie", md: FISCALITE.tvaEnergie.central, modele: "fiscalite", fiscalite: "tvaEnergie", mdMontaigne: MONTAIGNE.tvaEnergie.md, cat: "tva" },
      { poste: "TVA supprimée sur les produits essentiels (si forte inflation)", md: 6.7, cat: "tva" },
      { poste: "Autres mesures", md: 32.3, cat: "depensePublique", residuel: true },
    ],
    financements: [
      { poste: "Restrictions liées à l'immigration", md: 8, cat: "depensePublique", phare: true },
      // La synthèse Montaigne écrit 1,6 Md€ dans son texte et 2 Md€ dans son tableau.
      { poste: "Privatisation de l'audiovisuel public", md: 1.6, mdTableauMontaigne: 2, cat: "depensePublique" },
      { poste: "Autres économies", md: 4.4, cat: "depensePublique" },
    ],
  },
  NFP: {
    nom: "Nouveau Front populaire",
    court: "NFP",
    soldeMontaigne: 179,
    source: "montaigneNFP",
    depenses: [
      { poste: "Retraite à 60 ans et minimum contributif", md: 58, cat: "depensePublique" },
      { poste: "Smic à 1 600 € net", md: 19, cat: "depensePublique" },
      { poste: "Indexation des pensions sur les salaires", md: 13.4, cat: "depensePublique" },
      { poste: "Gratuité intégrale à l'école", md: 13, cat: "depensePublique" },
      { poste: "Garantie d'autonomie des jeunes", md: 12.3, cat: "depensePublique" },
      { poste: "Indexation des salaires sur l'inflation", md: 10.5, cat: "depensePublique" },
      { poste: "Blocage des prix des produits essentiels", md: 9, cat: "depensePublique" },
      { poste: "AAH au niveau du Smic", md: FISCALITE.aahSmicNfp.central, modele: "fiscalite", fiscalite: "aahSmicNfp", mdMontaigne: MONTAIGNE.aahSmicNfp.md, cat: "depensePublique" },
      { poste: "Culture à 1 % du PIB, sport à 1 % du budget", md: 20.2, cat: "depensePublique" },
      { poste: "Point d'indice des fonctionnaires +10 %", md: dixiemes(haussePoint(10)), modele: "fonctionpublique", mdMontaigne: MONTAIGNE_FP.pointNFP.md, cat: "depensePublique" },
      { poste: "Classes sous 19 élèves en moyenne (enseignants)", md: dixiemes(classes().md), modele: "fonctionpublique", mdMontaigne: MONTAIGNE_FP.classesNFP.md, cat: "depensePublique" },
      { poste: "500 000 places en crèche", md: 5.7, cat: "depensePublique" },
      { poste: "Suppression de la hausse de taxe sur l'énergie", md: 8.8, cat: "taxeCarbone" },
      { poste: "Autres mesures", md: 29, cat: "depensePublique", residuel: true },
    ],
    financements: [
      { poste: "Taxe sur les superprofits", md: 15, cat: "impotSocietes", phare: true },
      { poste: "Impôt sur les successions élevées", md: 9, cat: "impotRevenu" },
      { poste: "Cotisations vieillesse +0,25 pt par an", md: 6.3, cat: "cotisationsVieillesse" },
      { poste: "Cotisations sur dividendes et participation", md: 6.3, cat: "csg" },
      { poste: "Impôt sur le revenu à 14 tranches", md: 4.7, cat: "impotRevenu" },
      { poste: "ISF avec volet climatique", md: 3.5, cat: "impotRevenu" },
      { poste: "Fin de la flat tax", md: FISCALITE.finFlatTax.central, modele: "fiscalite", fiscalite: "finFlatTax", mdMontaigne: MONTAIGNE.finFlatTax.md, cat: "impotRevenu" },
      // Sans paramètre dans le programme : chiffre Institut Montaigne, affiché comme tel (docs/PHILOSOPHY.md).
      { poste: "Rétablissement de l'exit tax", md: MONTAIGNE.exitTax.md, cat: "impotRevenu", chiffreMontaigne: true },
      { poste: "Taxe sur les transactions financières", md: 3, cat: "impotRevenu" },
      { poste: "Surcotisation des hauts salaires", md: 2.5, cat: "cotisationsSalaries" },
      { poste: "Taxe kilométrique sur produits importés", md: 1, cat: "tva" },
    ],
  },
};

// Totaux : somme des postes (principe 1).
for (const p of Object.values(PROGRAMMES)) {
  const somme = (postes) => postes.reduce((t, x) => t + x.md, 0);
  p.depensesMd = somme(p.depenses);
  p.financementsMd = somme(p.financements);
}
