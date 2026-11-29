// Modèle 6 : rémunération publique en 2027. Point d'indice, enseignants, soignants.
// Le coût du point vient de la fiche d'impact des décrets de 2022 et 2023, porté en 2027 :
// c_v(2027) = c_v(2023) × g_v × q_v × r_v, par versant v (État, territoriale, hospitalière).

import {
  FICHE_2023, CROISSANCE_D1, D1_2025, TITRE2, CNRACL, CAS_CIVILS, ASSIETTE_CNRACL,
  POINT, POINTS_2024, TRAITEMENT_MOYEN_2024, EFFECTIFS, ENSEIGNANTS, CLASSES, MOYENNE_UE, INDEXATION,
  SALAIRES_CATEGORIE, POIDS_CATEGORIE, REP, INFIRMIERS, PARTIS_2027,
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

// Part des catégories B et C dans la masse des salaires bruts des fonctionnaires, par versant : somme sur B et C de
// poids × salaire moyen, sur la même somme sur A, B et C (dgafpRA2026, figures 2, 7 et 10). État : bas sur les
// fonctionnaires (figure 7), haut sur tous statuts (figure 2), central au milieu ; T et H : figure 2 aux trois points.
export function partBC(hyp = "central") {
  const part = (poids, s) => (poids.B * s.B + poids.C * s.C) / (poids.A * s.A + poids.B * s.B + poids.C * s.C);
  const E = { bas: part(POIDS_CATEGORIE.E, SALAIRES_CATEGORIE.E), haut: part(POIDS_CATEGORIE.Etous, SALAIRES_CATEGORIE.E) };
  E.central = (E.bas + E.haut) / 2;
  return { E: E[hyp], T: part(POIDS_CATEGORIE.T, SALAIRES_CATEGORIE.T), H: part(POIDS_CATEGORIE.H, SALAIRES_CATEGORIE.H) };
}

// Hausse de x % pour les catégories B et C seules, Md€ en 2027 : part B et C de chaque versant × coût du point du versant.
export function haussePointBC(pct, hyp = "central") {
  const c = pointIndice2027(hyp), p = partBC(hyp);
  return pct * ["E", "T", "H"].reduce((s, v) => s + p[v] * c[v], 0);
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

// Élèves en REP et REP+ par niveau : le total publié réparti au prorata des élèves de chaque niveau.
export function elevesRep() {
  const total = REP.elevesRepPlus + REP.elevesRep;
  const ecole = CLASSES.preelementaire.eleves + CLASSES.elementaire.eleves;
  return Object.fromEntries(["preelementaire", "elementaire"].map((niv) => [niv, (total * CLASSES[niv].eleves) / ecole]));
}

// Premier degré avec une cible propre aux écoles en REP et REP+ : les élèves hors REP à la cible du niveau, ceux de REP
// à la cible REP, contre les classes d'aujourd'hui (élèves du niveau sur la moyenne publiée du niveau).
function classesAjouteesRep(niveau, cible, cibleRep) {
  const n = CLASSES[niveau], rep = elevesRep()[niveau];
  return Math.max(0, (n.eleves - rep) / cible + rep / cibleRep - n.eleves / n.parClasse);
}

// cibles : élèves par classe par niveau, et rep pour les écoles en REP et REP+ ; par défaut la lecture NFP `hyp`.
export function classes(hyp = "central", cibles = LECTURES[hyp]) {
  const l = cibles;
  const postes = {};
  for (const niv of ["preelementaire", "elementaire"]) if (l[niv]) postes[niv] = l.rep ? classesAjouteesRep(niv, l[niv], l.rep) : classesAjoutees(niv, l[niv]);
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

// hausse : la hausse de rémunération du même programme sur laquelle l'indexation s'applique (1,10 pour un point à +10 %).
export function indexation(hyp = "central", premiere, hausse = 1.1) {
  const F = facteurIndexation(hyp, premiere);
  const m = hyp === "haut" ? masseTotaleSurIndiciaire() : 1;
  return haussePoint(100 * (F - 1), hyp) * m * hausse * partSousPlafond(hyp);
}

// Coût d'un infirmier scolaire recruté, euros par an : coût chargé hors CAS de la catégorie 1117 du programme 230
// (bas : entrée ; haut : global ; central : milieu), plus la contribution au CAS Pensions sur le traitement indiciaire de
// l'échelon 1 du grade « Infirmiers ». Le CAS est une borne basse au haut : l'agent moyen est au-dessus de l'échelon 1.
export function coutInfirmier(hyp = "central") {
  const hcas = { bas: INFIRMIERS.coutEntreeHCAS, haut: INFIRMIERS.coutGlobalHCAS };
  hcas.central = (hcas.bas + hcas.haut) / 2;
  return hcas[hyp] + CAS_CIVILS[2027] * INFIRMIERS.indiceMajoreEntree * POINT.juillet2023 * 12;
}

// Hausse nette mensuelle en euros, en % de la rémunération brute moyenne des enseignants des programmes 140 et 141 :
// net porté en brut par le rapport brut sur net des fonctionnaires de l'État (dgafpRA2026, figure 10).
export function pctEnseignants(netMensuel) {
  const e = ["premier", "second"];
  const remuneration = e.reduce((s, d) => s + ENSEIGNANTS[d].etpt * ENSEIGNANTS[d].remuneration, 0) / e.reduce((s, d) => s + ENSEIGNANTS[d].etpt, 0);
  return (100 * 12 * netMensuel * (EFFECTIFS.E.brut / EFFECTIFS.E.net)) / remuneration;
}

// Partis d'aujourd'hui (data/partis.js), 2027, contre la loi en vigueur. Clé « <parti>:<texte>:<mesure> » ; bas, central,
// haut en Md€ ; md : central ; null pour une mesure hors modèle (raison donnée). part2027 : la part de l'effet
// complet comptée en 2027 (règle de calendrier de data/fonctionpublique.js, PARTIS_2027).
export function lignesPartis() {
  const P = PARTIS_2027;
  const ligne = (parti, texte, mesure, f, part2027 = 1, extra = {}) => {
    const r = Object.fromEntries(HYPOTHESES.map((h) => [h, f(h) * part2027]));
    return { cle: `${parti}:${texte}:${mesure}`, parti, texte, mesure, ...r, md: r.central, part2027, montaigne: P.montaigne, ...extra };
  };
  const hors = (parti, texte, mesure, raison) => ({ cle: `${parti}:${texte}:${mesure}`, parti, texte, mesure, md: null, raison, montaigne: P.montaigne });
  const premiere = INDEXATION.premiereHausse2027;
  const E = P.Ecologistes;
  return [
    ligne("LFI", P.LFI.point.texte, "Point d'indice +10 %", (h) => haussePoint(P.LFI.point.pct, h)),
    ligne("LFI", P.LFI.indexation.texte, "Indexation des traitements sur l'inflation", (h) => indexation(h, premiere, 1 + P.LFI.point.pct / 100)),
    ligne("LFI", P.LFI.classes.texte, "Classes sous 19 élèves", (h) => classes(h).md),
    hors("PS", P.PS.pointCB.texte, "Point d'indice ciblé sur les catégories C et B", "le texte ne donne pas le taux de la hausse, et aucun autre texte du parti ne le donne"),
    ligne("PS", P.PS.classes.texte, "Classes de 19 élèves au plus", () => classes("central", { elementaire: P.PS.classes.cible, college: P.PS.classes.cible }).md),
    ligne("Écologistes", E.indexation.texte, "Indexation du point d'indice sur l'inflation", (h) => {
      // La hausse du même programme porte sur B et C : 1 + 10 % × leur part dans le coût du point des trois versants.
      const c = pointIndice2027(h);
      return indexation(h, premiere, 1 + (E.pointCB.pct / 100) * (haussePointBC(1, h) / c.total));
    }),
    ligne("Écologistes", E.pointCB.texte, "Rémunération des catégories C et B +10 %", (h) => haussePointBC(E.pointCB.pct, h)),
    hors("Écologistes", E.pointCB.texte, "Rémunération des catégories A qui ont perdu en pouvoir d'achat", "« et des catégories A qui ont perdu en pouvoir d'achat ces 20 dernières années » : le texte ne délimite pas ces agents"),
    ligne("Écologistes", E.enseignants.texte, "Salaires des enseignants +15 % en cinq ans", () => E.enseignants.pct * unPourCentEnseignants(), 1 / E.enseignants.ans),
    ligne("Écologistes", E.classes.texte, "Classes de 19 élèves, 12 en REP et REP+", () => classes("central", { preelementaire: E.classes.cible, elementaire: E.classes.cible, rep: E.classes.cibleRep }).md, 1 / E.classes.ans),
    ligne("Écologistes", E.infirmiers.texte, "7 500 infirmiers scolaires", (h) => (E.infirmiers.postes * coutInfirmier(h)) / 1e9, 1, { proxy: "coût moyen de la catégorie du PAP, approché" }),
    ligne("Renaissance", P.Renaissance.enseignants.texte, "Enseignants +200 € nets par mois", () => pctEnseignants(P.Renaissance.enseignants.netMensuel) * unPourCentEnseignants(), (12 - P.Renaissance.enseignants.moisDebut + 1) / 12),
    hors("Renaissance", P.Renaissance.enseignants.texte, "Enseignants en milieu de carrière jusqu'à +500 € nets", "« une revalorisation qui atteindra 500 euros nets par mois pour les enseignants en milieu de carrière » : aucun texte du parti ne délimite le milieu de carrière (échelons ou ancienneté), base de la hausse. Recherche du 29 novembre 2026 : les 195 pages de attalpresident.fr, les 161 propositions de loi et les amendements du groupe EPR de la 17e législature ; seules touches, II-AC391 et II-CF2675 (PLF 2027), qui portent sur une autre mesure (avancement plus rapide aux échelons 5 à 8, taux de promotion à la hors classe)"),
    ligne("Renaissance", P.Renaissance.classes.texte, "Moins de 20 élèves par classe en primaire", (h) => {
      // « primaire » : élémentaire seul (bas) ou préélémentaire et élémentaire (haut) ; 20 est la borne de « moins de vingt ».
      const c = P.Renaissance.classes.cible;
      const r = { bas: classes("central", { elementaire: c }).md, haut: classes("central", { preelementaire: c, elementaire: c }).md };
      return h === "central" ? (r.bas + r.haut) / 2 : r[h];
    }, 1 / P.Renaissance.classes.ans),
    ligne("Horizons", P.Horizons.enseignants.texte, "Salaires des enseignants +20 % sur le quinquennat", () => P.Horizons.enseignants.pct * unPourCentEnseignants(), 1 / P.Horizons.enseignants.ans),
    hors("Horizons", P.Horizons.classes.texte, "Classes réduites en maternelle et primaire", "le texte ne donne pas le nombre d'élèves visé, et aucun autre texte du parti ne le donne"),
    ligne("Horizons", P.Horizons.soignants.texte, "10 000 infirmiers en pratique avancée", () => dixMilleSoignants() * (P.Horizons.soignants.postes / 10000), 1 / P.Horizons.soignants.ans),
  ];
}
