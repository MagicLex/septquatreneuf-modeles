// Modèle 6 : rémunération publique en 2027. Point d'indice, enseignants, soignants.
// Le coût du point vient de la fiche d'impact des décrets de 2022 et 2023, porté en 2027 :
// c_v(2027) = c_v(2023) × g_v × q_v × r_v, par versant v (État, territoriale, hospitalière).

import {
  FICHE_2023, CROISSANCE_D1, D1_2025, TITRE2, CNRACL, CAS_CIVILS, ASSIETTE_CNRACL,
  POINT, POINTS_2024, TRAITEMENT_MOYEN_2024, EFFECTIFS, ENSEIGNANTS, CLASSES, MOYENNE_UE, INDEXATION,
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

// Indexation des salaires sur l'inflation (NFP). PPL n° 1774 : la rémunération monte au 1er mars et au 1er septembre
// de la hausse de la moyenne des six derniers indices connus. Le point d'indice est gelé en loi en vigueur.
//   coût = haussePoint(100 · (F − 1)) · m · 1,10 · s
// F : niveau moyen 2027 de la rémunération indexée ; 1,10 : la hausse du point de 10 % du même programme ;
// s : part de la masse sous deux fois le salaire médian ; m : 1, ou la masse totale sur la masse indiciaire (haut).

const moisSuivant = (k, n = 1) => {
  const [a, m] = k.split("-").map(Number);
  const t = a * 12 + m - 1 + n;
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}`;
};

// IPC mensuel publié, puis prolongé au rythme annuel du RESF.
export function ipc(k) {
  const I = INDEXATION.ipc;
  if (I[k] !== undefined) return I[k];
  const dernier = Object.keys(I).sort().at(-1);
  let v = I[dernier];
  for (let m = moisSuivant(dernier); m <= k; m = moisSuivant(m)) v *= (1 + INDEXATION.prevision[Number(m.slice(0, 4))]) ** (1 / 12);
  return v;
}

// Moyenne des six derniers indices connus au 1er du mois `k` (publiés jusqu'au mois k − 2).
export const moyenneConnue = (k) => [2, 3, 4, 5, 6, 7].reduce((s, n) => s + ipc(moisSuivant(k, -n)), 0) / 6;

// F : rémunération moyenne de 2027 relative à celle d'avant la première hausse.
// premiere : mois de la première hausse ; par défaut celui de la ligne NFP 2024 (INDEXATION.premiereHausse).
export function facteurIndexation(hyp = "central", premiere) {
  if (hyp === "central") return (facteurIndexation("bas", premiere) + facteurIndexation("haut", premiere)) / 2;
  premiere ??= INDEXATION.premiereHausse[hyp];
  const hausses = [];
  for (let m = premiere; m <= "2027-12"; m = moisSuivant(m)) if (INDEXATION.moisHausse.includes(Number(m.slice(5)))) hausses.push(m);
  const niveau = (mois) => {
    const faites = hausses.filter((h) => h <= mois);
    return faites.length ? moyenneConnue(faites.at(-1)) / moyenneConnue(moisSuivant(premiere, -6)) : 1;
  };
  let s = 0;
  for (let m = "2027-01"; m <= "2027-12"; m = moisSuivant(m)) s += niveau(m);
  return s / 12;
}

// s : part de la masse salariale publique sous deux fois le salaire médian. Queue de Pareto au-dessus du 9e décile,
// calée sur le seuil du dernier centile (alpha bas) ou sur la moyenne du dernier décile (alpha haut).
export function partSousPlafond(hyp = "central") {
  const { d9, moyenneD10, p99, moyenne } = INDEXATION.fp2024;
  const x = 2 * INDEXATION.medianNet2024;
  const alpha = { bas: Math.log(10) / Math.log(p99 / d9), haut: 1 / (1 - d9 / moyenneD10) };
  const s = (a) => 1 - (0.1 * (x / d9) ** -a * ((a * x) / (a - 1))) / moyenne;
  if (hyp === "central") return (s(alpha.bas) + s(alpha.haut)) / 2;
  return s(alpha[hyp]);
}

// m (haut) : masse totale (titre 2 de l'État, D.1 territoriale et hospitalière) sur la masse indiciaire de la fiche.
export function masseTotaleSurIndiciaire() {
  const c = cout2023();
  const g = croissance2023a2025();
  const indiciaire = c.E * g.E + c.T * g.T + c.H * g.H;
  return (0.01 * (TITRE2[2025].horsCAS + TITRE2[2025].cas + D1_2025.T + D1_2025.H)) / indiciaire;
}

// Secteur privé : écart moyen entre l'IPC et le SMPT, quand le plancher de la PPL dépasse la hausse des salaires.
export function ecartPrive() {
  const p = INDEXATION.prevision, w = INDEXATION.smpt;
  return { 2026: Math.max(0, p[2026] - w[2026]), 2027: Math.max(0, p[2027] - w[2027]) };
}

export function indexation(hyp = "central", premiere) {
  const F = facteurIndexation(hyp, premiere);
  const m = hyp === "haut" ? masseTotaleSurIndiciaire() : 1;
  return haussePoint(100 * (F - 1), hyp) * m * 1.1 * partSousPlafond(hyp);
}
