// Modèle 6 : rémunération publique en 2027. Point d'indice, enseignants, soignants.
// Le coût du point vient de la fiche d'impact des décrets de 2022 et 2023, porté en 2027 :
// c_v(2027) = c_v(2023) × g_v × q_v × r_v, par versant v (État, territoriale, hospitalière).

import {
  FICHE_2023, CROISSANCE_D1, D1_2025, TITRE2, CNRACL, CAS_CIVILS, ASSIETTE_CNRACL,
  POINT, POINTS_2024, TRAITEMENT_MOYEN_2024, EFFECTIFS, ENSEIGNANTS, CLASSES, MOYENNE_UE,
} from "../data/fonctionpublique.js";

const VERSANTS = ["E", "T", "H"];
export const HYPOTHESES = ["bas", "central", "haut"];

// Coût de +1 % du point en 2023, Md€.
export function cout2023() {
  return Object.fromEntries(VERSANTS.map((v) => [v, FICHE_2023[v] / FICHE_2023.hausse]));
}

// g : croissance des rémunérations 2023 à 2025 (Insee D.1, taux employeurs compris).
export function croissance2023a2025() {
  return Object.fromEntries(VERSANTS.map((v) => [v, (1 + CROISSANCE_D1[2024][v]) * (1 + CROISSANCE_D1[2025][v])]));
}

// Assiette CNRACL (traitements des fonctionnaires territoriaux et hospitaliers), Md€, tirée du rendement d'une hausse de taux.
export const assietteCNRACL = () => ASSIETTE_CNRACL.rendementMd / ASSIETTE_CNRACL.points;

// Part de la croissance 2023 à 2025 due à des mesures ponctuelles, absentes de 2025 à 2027 (point gelé) :
// le point de juillet 2023 en année pleine, les 5 points de janvier 2024, la hausse CNRACL de 2023 à 2025.
// Elles portent sur l'assiette CNRACL seule ; les contractuels indicés et les autres cotisations sont omis.
export function mesuresPonctuelles() {
  const moyen2023 = (POINT.juillet2022 + POINT.juillet2023) / 2;
  const hausseTraitement = (POINT.juillet2023 / moyen2023) * (1 + (POINTS_2024 * POINT.juillet2023) / TRAITEMENT_MOYEN_2024) - 1;
  const part = assietteCNRACL() / (D1_2025.T + D1_2025.H);
  return 1 + part * (hausseTraitement * (1 + CNRACL[2025]) + (CNRACL[2025] - CNRACL[2023]));
}

// q : volume et glissement 2025 à 2027, point gelé. État : titre 2 du PLF 2027, taux CAS compris.
// Territoriale et hospitalière : pas de prévision officielle ; bas = stable, central = tendance 2023 à 2025
// nette des mesures ponctuelles, haut = tendance brute.
export function volume2025a2027(hyp = "central") {
  const g = croissance2023a2025();
  const titre2 = (a) => TITRE2[a].horsCAS + TITRE2[a].cas;
  const q = { E: titre2(2027) / titre2(2025) };
  for (const v of ["T", "H"]) q[v] = { bas: 1, central: g[v] / mesuresPonctuelles(), haut: g[v] }[hyp];
  return q;
}

// Coût de +1 % du point en 2027, Md€, par versant et au total.
export function pointIndice2027(hyp = "central") {
  const c = cout2023();
  const g = croissance2023a2025();
  const q = volume2025a2027(hyp);
  const avant = Object.fromEntries(VERSANTS.map((v) => [v, c[v] * g[v] * q[v]]));
  // r : la hausse CNRACL 2025 à 2027 sur l'assiette CNRACL, rapportée au coût territorial et hospitalier.
  const r = 1 + (0.01 * assietteCNRACL() * (CNRACL[2027] - CNRACL[2025])) / (avant.T + avant.H);
  const res = { E: avant.E, T: avant.T * r, H: avant.H * r, r };
  res.total = res.E + res.T + res.H;
  return res;
}

// Hausse du point de x %, Md€ par an en 2027. Linéaire : chaque point de pourcentage porte sur la même base.
export function haussePoint(pct, hyp = "central") {
  return pct * pointIndice2027(hyp).total;
}

// Borne basse du coût de +1 % sans cotisations employeur : traitements CNRACL plus contractuels payés
// au traitement moyen des fonctionnaires de leur versant. La fiche dépasse cette borne, donc elle inclut les cotisations.
export function borneBrutTH() {
  const contractuels = ["T", "H"].reduce((s, v) => s + (EFFECTIFS[v].contractuels * 1000 * EFFECTIFS[v].traitement * 12) / 1e9, 0);
  return 0.01 * (assietteCNRACL() + contractuels);
}

// Coût d'un enseignant en 2027, euros : coût chargé hors CAS plus CAS Pensions sur le traitement indiciaire.
export function coutEnseignant(degre) {
  const e = ENSEIGNANTS[degre];
  return e.coutHorsCAS + CAS_CIVILS[2027] * e.remuneration * (1 - ENSEIGNANTS.partPrimes);
}

// Premier degré : un enseignant par classe ajoutée.
function classesAjoutees(niveau, cible) {
  const n = CLASSES[niveau];
  return Math.max(0, n.eleves / cible - n.eleves / n.parClasse);
}

// Second degré : heures d'enseignement ajoutées à heures constantes par division, au service de 18 h.
function enseignantsSecond(niveau, cible) {
  const n = CLASSES[niveau];
  const heures = n.heuresParEleve * n.eleves;
  return Math.max(0, (heures * (n.eleves / n.divisions / cible - 1)) / ENSEIGNANTS.service);
}

// NFP, « faire mieux que la moyenne européenne de 19 élèves » : trois lectures.
// bas : élémentaire à 19, collège à 21 (moyennes UE de chaque niveau) ;
// central : élémentaire et collège à 19 ;
// haut : préélémentaire, élémentaire, collège et lycée général et technologique à 19.
export const LECTURES = {
  bas: { elementaire: MOYENNE_UE.primaire, college: MOYENNE_UE.college },
  central: { elementaire: 19, college: 19 },
  haut: { preelementaire: 19, elementaire: 19, college: 19, lyceeGT: 19 },
};

export function classes(hyp = "central") {
  const l = LECTURES[hyp];
  const postes = {};
  for (const niv of ["preelementaire", "elementaire"]) if (l[niv]) postes[niv] = classesAjoutees(niv, l[niv]);
  for (const niv of ["college", "lyceeGT"]) if (l[niv]) postes[niv] = enseignantsSecond(niv, l[niv]);
  const cout = (niv) => postes[niv] * coutEnseignant(niv.startsWith("pre") || niv === "elementaire" ? "premier" : "second");
  const md = Object.keys(postes).reduce((s, niv) => s + cout(niv), 0) / 1e9;
  const total = Object.values(postes).reduce((s, x) => s + x, 0);
  return { postes, total, md };
}

// +1 % sur la rémunération de tous les enseignants des programmes 140 et 141, Md€.
export function unPourCentEnseignants() {
  return (0.01 * ["premier", "second"].reduce((s, d) => s + ENSEIGNANTS[d].etpt * coutEnseignant(d), 0)) / 1e9;
}

// 10 000 postes de fonctionnaires hospitaliers, Md€ : salaire brut moyen plus contribution CNRACL 2027.
// Borne basse : les autres cotisations employeur ne sont pas comptées.
export function dixMilleSoignants() {
  const h = EFFECTIFS.H;
  return ((h.brut + CNRACL[2027] * h.traitement) * 12 * 10000) / 1e9;
}
