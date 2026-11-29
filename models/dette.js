// Modèle Dette : trajectoire du ratio de dette publique, solde primaire stabilisant, incertitude par VAR.
//
// Identité (Rapport dette PLF 2027, encadré 2 ; Baret, Bec, Cochard, BdF WP 1019, équation 2) :
//   d(t) = d(t−1) · (1 + r(t)) / (1 + g(t)) − pb(t) + fc(t)
//   pb*(t) = d(t−1) · (r(t) − g(t)) / (1 + g(t))
// d dette en points de PIB, r taux apparent, g croissance du PIB en valeur, pb solde primaire, fc flux de créances.
//
// Incertitude (WP 1019, parties 4 et 5) : VAR(4) avec constante sur (Δ taux 3 mois, écart 10 ans − 3 mois,
// croissance trimestrielle du PIB en valeur, solde primaire / PIB), estimé par MCO ; 10 000 trajectoires par
// bootstrap des résidus ; trimestres annualisés ; tirages centrés sur la trajectoire de référence.
// Les trimestres de 2020 restent dans l'échantillon, sans indicatrice, comme dans WP 1019 (note 22).
//
// Taux : un choc sur les taux de marché passe au taux apparent au rythme où la dette est renouvelée.
//   Δr(t) = (1 − φ(t)) Δr(t−1) + φ(t) Δi(t),  φ(t) = 1/durée de vie moyenne + emprunt net de l'année / dette
//   Δr̄(t) = h Δr(t) + (1 − h) Δr(t−1)  (le choc arrive en cours d'année)
// Δi = 0,42 Δ(3 mois) + 0,58 Δ(10 ans), poids historiques des émissions de l'État (WP 1019, partie 5.2).

import { rng, quantile } from "./montecarlo.js";
import { SERIES, PLF2027, COUR, ETAT, WP1019, OBSERVE } from "../data/dette.js";
import { INSTRUMENTS, HORIZONS } from "../data/multiplicateurs.js";

export const HYPOTHESES = {
  tirages: WP1019.tirages,
  graine: 749,
  retards: WP1019.retards,
  debut: WP1019.echantillon.debut,
  depart: 2026,
  horizon: 2036,
};

export const ratioSuivant = (d, r, g, pb, fc = 0) => (d * (1 + r / 100)) / (1 + g / 100) - pb + fc;
export const soldePrimaireStabilisant = (dPrec, r, g) => (dPrec * (r - g)) / (100 + g);
export const soldeStabilisant = (dPrec, g) => (-dPrec * g) / (100 + g);

// ---------- Données trimestrielles du VAR ----------

const serie = (k) => Object.fromEntries(SERIES.series[k].obs);
const trimestreSuivant = (p) => { const [a, q] = p.split("T").map(Number); return q === 4 ? `${a + 1}T1` : `${a}T${q + 1}`; };
const trimestrePrecedent = (p) => { const [a, q] = p.split("T").map(Number); return q === 1 ? `${a - 1}T4` : `${a}T${q - 1}`; };

export const DERNIER = (() => {
  const ks = Object.keys(SERIES.series);
  return ks.map((k) => SERIES.series[k].obs.at(-1)[0]).sort()[0];
})();

// Niveaux trimestriels : taux en fraction annuelle, croissance trimestrielle, solde primaire / PIB du trimestre.
export function niveaux(debut = HYPOTHESES.debut, fin = DERNIER) {
  const s = serie("solde"), i = serie("interetsVerses"), y = serie("pib"), t3 = serie("taux3m"), t10 = serie("taux10");
  const out = [];
  for (let p = debut; ; p = trimestreSuivant(p)) {
    const q = trimestrePrecedent(p);
    if ([s[p], i[p], y[p], y[q], t3[p], t10[p]].some((v) => v === undefined)) throw new Error(`série incomplète au trimestre ${p}`);
    out.push({ p, t3: t3[p] / 100, t10: t10[p] / 100, g: y[p] / y[q] - 1, pb: (s[p] + i[p]) / y[p], y: y[p] });
    if (p === fin) return out;
  }
}

// Variables du VAR : (Δ taux 3 mois, écart 10 ans − 3 mois, g, pb). La première observation sert à la différence.
const versVar = (n) => n.slice(1).map((x, k) => [x.t3 - n[k].t3, x.t10 - x.t3, x.g, x.pb]);

// ---------- MCO équation par équation ----------

function resoudre(A, b) {
  const n = A.length, M = A.map((l, i) => [...l, ...b[i]]), m = b[0].length;
  for (let c = 0; c < n; c++) {
    let piv = c;
    for (let l = c + 1; l < n; l++) if (Math.abs(M[l][c]) > Math.abs(M[piv][c])) piv = l;
    [M[c], M[piv]] = [M[piv], M[c]];
    for (let l = 0; l < n; l++) {
      if (l === c) continue;
      const f = M[l][c] / M[c][c];
      for (let k = c; k < n + m; k++) M[l][k] -= f * M[c][k];
    }
  }
  return M.map((l, i) => l.slice(n).map((x) => x / M[i][i]));
}

const regresseurs = (Y, t, p) => [1, ...Array.from({ length: p }, (_, j) => Y[t - 1 - j]).flat()];

export function estimer(Y, p = HYPOTHESES.retards) {
  const n = Y[0].length, lignes = [], cibles = [];
  for (let t = p; t < Y.length; t++) { lignes.push(regresseurs(Y, t, p)); cibles.push(Y[t]); }
  const k = lignes[0].length;
  const XtX = Array.from({ length: k }, (_, a) => Array.from({ length: k }, (_, b) => lignes.reduce((s, x) => s + x[a] * x[b], 0)));
  const XtY = Array.from({ length: k }, (_, a) => Array.from({ length: n }, (_, j) => lignes.reduce((s, x, t) => s + x[a] * cibles[t][j], 0)));
  const B = resoudre(XtX, XtY);
  const ajuste = lignes.map((x) => Array.from({ length: n }, (_, j) => x.reduce((s, v, a) => s + v * B[a][j], 0)));
  const residus = cibles.map((y, t) => y.map((v, j) => v - ajuste[t][j]));
  const r2 = Array.from({ length: n }, (_, j) => {
    const m = cibles.reduce((s, y) => s + y[j], 0) / cibles.length;
    const tot = cibles.reduce((s, y) => s + (y[j] - m) ** 2, 0);
    return 1 - residus.reduce((s, e) => s + e[j] ** 2, 0) / tot;
  });
  return { B, residus, r2, observations: cibles.length, p };
}

// ---------- Trajectoires simulées, annualisées ----------

const annee = (p) => Number(p.slice(0, 4));

// Bootstrap des résidus : S trajectoires trimestrielles de T+1 à la fin de anneeFin, annualisées.
// Taux bornés comme dans WP 1019 : 3 mois au-dessus de −1 %, 10 ans strictement positif.
export function simulerVar({ debut = HYPOTHESES.debut, fin = DERNIER, anneeFin, tirages = HYPOTHESES.tirages, graine = HYPOTHESES.graine } = {}) {
  const n = niveaux(debut, fin), Y = versVar(n), est = estimer(Y);
  const alea = rng(graine), { B, residus, p } = est;
  const quarts = [];
  for (let q = trimestreSuivant(fin); annee(q) <= anneeFin; q = trimestreSuivant(q)) quarts.push(q);
  const premiere = annee(quarts[0]) + (quarts[0].endsWith("T1") ? 0 : 1);
  const annees = Array.from({ length: anneeFin - premiere + 1 }, (_, k) => premiere + k);
  const histo = n.filter((x) => annee(x.p) === premiere - 1);
  const plancher3 = WP1019.plancher.taux3m / 100, eps = 1e-6;
  const sortie = annees.map(() => ({ g: new Float64Array(tirages), t3: new Float64Array(tirages), t10: new Float64Array(tirages), pb: new Float64Array(tirages) }));
  // Boucle chaude (tirages × trimestres) : coefficients à plat, sommes dans le même ordre que regresseurs().
  if (B.length !== 1 + 4 * p) throw new Error("VAR : nombre de coefficients inattendu");
  const Bf = Float64Array.from(B.flat()), iAn = quarts.map((q) => annee(q) - premiere);
  const yHisto = histo.reduce((acc, x) => acc + x.y, 0), na = annees.length;
  const sY = new Float64Array(na), s3 = new Float64Array(na), s10 = new Float64Array(na), sPb = new Float64Array(na), nq = new Uint8Array(na);
  for (let s = 0; s < tirages; s++) {
    const etat = Y.slice(-p).map((v) => Float64Array.from(v));
    let t3 = n.at(-1).t3, y = n.at(-1).y, yAvant = 0;
    sY.fill(0); s3.fill(0); s10.fill(0); sPb.fill(0); nq.fill(0);
    for (let q = 0; q < quarts.length; q++) {
      const e = residus[Math.floor(alea() * residus.length)], v = new Float64Array(4);
      for (let j = 0; j < 4; j++) {
        let acc = Bf[j];
        for (let l = 0; l < p; l++) { const x = etat[p - 1 - l]; for (let i = 0; i < 4; i++) acc += x[i] * Bf[(1 + 4 * l + i) * 4 + j]; }
        v[j] = acc + e[j];
      }
      const t3N = Math.max(t3 + v[0], plancher3);
      v[0] = t3N - t3;
      if (t3N + v[1] <= 0) v[1] = eps - t3N;
      t3 = t3N; y *= 1 + v[2];
      etat.push(v); etat.shift();
      const k = iAn[q];
      if (k < 0) { yAvant += y; continue; }
      sY[k] += y; s3[k] += t3; s10[k] += t3 + v[1]; sPb[k] += v[3] * y; nq[k]++;
    }
    let yPrec = yHisto + yAvant;
    for (let k = 0; k < na; k++) {
      sortie[k].g[s] = (sY[k] / yPrec - 1) * 100;
      sortie[k].t3[s] = (s3[k] / nq[k]) * 100;
      sortie[k].t10[s] = (s10[k] / nq[k]) * 100;
      sortie[k].pb[s] = (sPb[k] / sY[k]) * 100;
      yPrec = sY[k];
    }
  }
  return { estimation: est, annees, tirages: sortie, fin };
}

const trier = (a) => Float64Array.from(a).sort();
const mediane = (a) => quantile(trier(a), 0.5);
export const centiles = (a, qs = [0.1, 0.5, 0.9]) => { const t = trier(a); return qs.map((q) => quantile(t, q)); };

// ---------- Reproduction de WP 1019 (graphique 4 : éventail historique, non centré) ----------

// Ratio de dette des tirages, taux implicite = moyenne pondérée des taux 3 mois et 10 ans (WP 1019, partie 5.2).
export function eventailHistorique({ fin, anneeFin, dDepart, tirages = HYPOTHESES.tirages, graine = HYPOTHESES.graine }) {
  const sim = simulerVar({ debut: WP1019.echantillon.debut, fin, anneeFin, tirages, graine });
  const w = WP1019.poids, d = new Float64Array(tirages).fill(dDepart);
  for (const t of sim.tirages) for (let s = 0; s < tirages; s++) {
    const i = w.taux3m * t.t3[s] + w.taux10 * t.t10[s];
    d[s] = ratioSuivant(d[s], i, t.g[s], t.pb[s]);
  }
  const [p10, , p90] = centiles(d);
  return { estimation: sim.estimation, largeur: p90 - p10, probHausse: d.filter((x) => x > dDepart).length / tirages, sim };
}

// ---------- Choc de taux : règle de passage calée sur l'AFT ----------

export const THETA = 1 / ETAT.dureeVie.ans;

// Hausse de la charge (Md€) les années 1 à n d'un choc pérenne de +1 point, dette de départ D0 et emprunt net B par an.
export function chargeChoc({ D0, B, h, n = 5, choc = 1 }) {
  let D = D0, dr = 0;
  const out = [];
  for (let k = 1; k <= n; k++) {
    const phi = THETA + B / (D + B);
    const drN = (1 - phi) * dr + phi * choc;
    out.push(((h * drN + (1 - h) * dr) / 100) * D);
    dr = drN; D += B;
  }
  return out;
}

// Calage : θ et l'emprunt net de l'État B viennent des données (AFT, PLF 2027). Seul le moment h est calé,
// sur la 1re année du choc de l'AFT ; la 2e et la 5e année servent de contrôle.
export const CALAGE = (() => {
  const D0 = ETAT.detteNegociable.md, B = ETAT.deficit2027.md, cible = ETAT.chocTaux.md[0];
  let best;
  for (let k = 0; k <= 1000; k++) {
    const h = k / 1000, c = chargeChoc({ D0, B, h, n: 5 });
    if (!best || Math.abs(c[0] - cible) < Math.abs(best.charges[0] - cible)) best = { B, h, charges: c };
  }
  return best;
})();

// ---------- Trajectoire de référence ----------

const dernierPlf = PLF2027.annees.at(-1);
export const ANNEES = Array.from({ length: HYPOTHESES.horizon - HYPOTHESES.depart + 1 }, (_, k) => HYPOTHESES.depart + k);

const surPlf = (tab, a) => tab[PLF2027.annees.indexOf(Math.min(a, dernierPlf))];
// Taux de marché retenus par le PLF : niveau de fin d'année, stable ensuite (p. 44).
const tauxMarche = (a) => ({ t3: PLF2027.taux3m[Math.min(a, 2027)], t10: PLF2027.taux10[Math.min(a, 2027)] });
export const tauxNeuf = (a) => { const t = tauxMarche(a); return WP1019.poids.taux3m * t.t3 + WP1019.poids.taux10 * t.t10; };

// Taux apparent implicite du PLF : charge(t) = r(t) · d(t−1) / (1 + g(t)), d'où r(t) = charge(t) · (1 + g(t)) / d(t−1).
export const tauxApparentPlf = (a) => {
  const j = PLF2027.annees.indexOf(a);
  return (PLF2027.charge[j] * (100 + PLF2027.croissance[j])) / PLF2027.dette[j - 1];
};

// Solde primaire du PLF : solde effectif + charge d'intérêts.
export const soldePrimairePlf = (a) => surPlf(PLF2027.solde, a) + surPlf(PLF2027.charge, a);

// ---------- Scénarios ----------

// Mésange : part du choc ex ante qui reste sur le solde primaire et écart de PIB, à h années, interpolés entre 1, 2, 3, 5 et 10 ans.
const interp = (tab, h) => {
  if (h <= 0) return 0;
  if (h >= HORIZONS.at(-1)) return tab.at(-1);
  let j = HORIZONS.findIndex((x) => x >= h);
  if (HORIZONS[j] === h) return tab[j];
  if (j === 0) return tab[0] * h;
  const [a, b] = [HORIZONS[j - 1], HORIZONS[j]];
  return tab[j - 1] + ((tab[j] - tab[j - 1]) * (h - a)) / (b - a);
};

// Prélèvements de Mésange qui ont une variante propre (data/multiplicateurs.js) : moyenne simple.
export const PRELEVEMENTS = ["cotisationsEmployeurs", "cotisationsSalaries", "tva", "csg", "impotRevenu", "taxeCarbone"];
export const VOIES = {
  depense: { label: "Baisse de la dépense publique", instruments: ["depensePublique"] },
  prelevements: { label: "Hausse des prélèvements", instruments: PRELEVEMENTS },
};
// voie : une clé de VOIES, ou un instrument seul de Mésange (pour l'étendue des six prélèvements).
const instrumentsDe = (voie) => VOIES[voie]?.instruments ?? [voie];
const reponse = (voie, champ, h) => instrumentsDe(voie).reduce((s, k) => s + interp(INSTRUMENTS[k][champ], h), 0) / instrumentsDe(voie).length;

// Un scénario donne, par année, le solde primaire et la croissance de référence.
// a : trajectoire du PLF 2027, solde primaire tenu à son niveau de 2030 ensuite.
// b : solde primaire tenu à son niveau de 2026.
// c : effort ex ante X permanent dès 2027, par la dépense ou par les prélèvements, avec la réponse de Mésange
//     sur le solde et sur le PIB ; X tel que le ratio de 2036 égale celui de 2026.
export function reference(scenario, X = 0) {
  const pb0 = soldePrimairePlf(HYPOTHESES.depart);
  return ANNEES.map((a) => {
    const g = surPlf(PLF2027.croissance, a), fc = a <= dernierPlf ? surPlf(PLF2027.fluxCreances, a) : 0;
    if (scenario === "plf" || a === HYPOTHESES.depart) return { a, pb: soldePrimairePlf(a), g, fc };
    if (scenario === "constant") return { a, pb: pb0, g, fc };
    if (!INSTRUMENTS[scenario] && !VOIES[scenario]) throw new Error(`scénario inconnu : ${scenario}`);
    const h = a - HYPOTHESES.depart, voie = scenario;
    const ecart = (k) => reponse(voie, "pib", k) * X; // points de PIB en moins, la relance de 1 point étant +pib
    const gC = ((1 + g / 100) * (1 - ecart(h) / 100)) / (1 - ecart(h - 1) / 100) * 100 - 100;
    return { a, pb: pb0 + reponse(voie, "solde", h) * X, g: gC, fc, X };
  });
}

// Trajectoire d'un scénario, avec chocs optionnels par année (Δ g, Δ taux neuf, Δ pb), en points.
// φ = 1/durée de vie + déficit de l'année / dette : part de la dette émise au taux de l'année.
function trajectoire(ref, chocs) {
  let d = OBSERVE.dette.pctPib, dr = 0, rBase;
  const out = [];
  ref.forEach((x, k) => {
    const c = chocs?.[k] ?? { g: 0, i: 0, pb: 0 };
    const phiDe = (r, pb, g) => THETA + Math.max(0, (r * d) / (100 + g) - pb) / d;
    rBase = x.a <= dernierPlf ? tauxApparentPlf(x.a) : rBase + phiDe(rBase, x.pb, x.g) * (tauxNeuf(x.a) - rBase);
    const g = x.g + c.g, pb = x.pb + c.pb, phi = phiDe(rBase, pb, g);
    const drN = (1 - phi) * dr + phi * c.i;
    const r = rBase + CALAGE.h * drN + (1 - CALAGE.h) * dr;
    const dN = ratioSuivant(d, r, g, pb, x.fc);
    out.push({ a: x.a, d: dN, r, rBase, g, pb, charge: (r * d) / (100 + g), pbEtoile: soldePrimaireStabilisant(d, r, g) });
    d = dN; dr = drN;
  });
  return out;
}

export const deterministe = (scenario, X = 0) => trajectoire(reference(scenario, X));

// Effort ex ante qui ramène le ratio de 2036 à son niveau de 2026, par dichotomie entre 0 et MAX_EFFORT points de PIB.
// null si aucun effort dans cet intervalle n'y parvient (le retour sur le solde est trop faible face à la perte de PIB).
export const MAX_EFFORT = 50;
export function effortStabilisant(voie) {
  const cible = deterministe("plf")[0].d, fin = (x) => deterministe(voie, x).at(-1).d;
  if (fin(MAX_EFFORT) > cible) return null;
  let bas = 0, haut = MAX_EFFORT;
  for (let k = 0; k < 60; k++) {
    const m = (bas + haut) / 2;
    (fin(m) > cible ? (bas = m) : (haut = m));
  }
  return (bas + haut) / 2;
}

// Moyenne à poids égaux des prélèvements : choix de 749. Effort de chacun des six, pour en montrer l'étendue.
export const effortParPrelevement = () => PRELEVEMENTS.map((k) => ({ instrument: k, label: INSTRUMENTS[k].label, X: effortStabilisant(k) }));

export const SCENARIOS = {
  plf: { label: "Trajectoire du gouvernement (PLF 2027)" },
  constant: { label: "Solde primaire tenu à son niveau de 2026" },
  depense: { label: `Effort stabilisant par la dépense (Mésange : ${INSTRUMENTS.depensePublique.label.toLowerCase()})` },
  prelevements: { label: `Effort stabilisant par les prélèvements (Mésange : moyenne de ${PRELEVEMENTS.length} prélèvements)` },
};

// ---------- Simulation centrée sur la référence ----------

let cacheSim;
const simPublie = () => (cacheSim ??= simulerVar({ anneeFin: HYPOTHESES.horizon }));

// Mêmes tirages pour chaque scénario (nombres aléatoires communs) : les écarts ne viennent que du scénario.
export function simuler(scenario) {
  const sim = simPublie();
  const X = scenario === "depense" || scenario === "prelevements" ? effortStabilisant(scenario) : 0;
  const ref = reference(scenario, X);
  const w = WP1019.poids;
  const med = sim.tirages.map((t) => ({ g: mediane(t.g), t3: mediane(t.t3), t10: mediane(t.t10), pb: mediane(t.pb) }));
  const k0 = sim.annees.indexOf(HYPOTHESES.depart + 1);
  const S = HYPOTHESES.tirages;
  const d = ANNEES.map(() => new Float64Array(S)), charge = ANNEES.map(() => new Float64Array(S)), pbE = ANNEES.map(() => new Float64Array(S));
  for (let s = 0; s < S; s++) {
    const chocs = ANNEES.map((a, k) => {
      if (a === HYPOTHESES.depart) return { g: 0, i: 0, pb: 0 };
      const j = k0 + k - 1, t = sim.tirages[j], m = med[j];
      return { g: t.g[s] - m.g, i: w.taux3m * (t.t3[s] - m.t3) + w.taux10 * (t.t10[s] - m.t10), pb: t.pb[s] - m.pb };
    });
    trajectoire(ref, chocs).forEach((x, k) => { d[k][s] = x.d; charge[k][s] = x.charge; pbE[k][s] = x.pbEtoile; });
  }
  const iRef = ANNEES.indexOf(HYPOTHESES.depart), i5 = ANNEES.indexOf(HYPOTHESES.depart + 5);
  return {
    scenario, X, reference: trajectoire(ref),
    annees: ANNEES.map((a, k) => ({ a, dette: centiles(d[k]), charge: centiles(charge[k]), pbEtoile: centiles(pbE[k]) })),
    probHausse5ans: d[i5].filter((x, s) => x > d[iRef][s]).length / S,
    centDette: Array.from({ length: 100 }, (_, q) => quantile(trier(d.at(-1)), (q + 0.5) / 100)),
  };
}

// ---------- Contrôles de reproduction ----------

export function reproductions() {
  const P = PLF2027;
  const tresor = P.annees.slice(1).map((a, k) => ({ a, publie: P.soldeStabilisant[k + 1], calcule: soldeStabilisant(P.dette[k], P.croissance[k + 1]) }));
  const cour = COUR.annees.slice(1).map((a, k) => ({
    a, publie: COUR.deficitPrimaireStabilisant[k + 1],
    calcule: -soldePrimaireStabilisant(COUR.dette[k], COUR.tauxApparent[k + 1], COUR.croissance[k + 1]),
  }));
  const aft = ETAT.chocTaux.annees.map((n, k) => ({ annee: n, publie: ETAT.chocTaux.md[k], calcule: CALAGE.charges[n - 1], cale: n === 1 }));
  const wp = WP1019.resultats.map((x) => {
    const dDepart = COUR.dette[COUR.annees.indexOf(Number(x.fin.slice(0, 4)))];
    const e = eventailHistorique({ fin: x.fin, anneeFin: x.annee, dDepart });
    return { ...x, calcule: { largeur: e.largeur, probHausse: e.probHausse, r2: e.estimation.r2, observations: e.estimation.observations } };
  });
  return { tresor, cour, aft, wp };
}
