// L'attention des journaux télévisés au crime, face au crime enregistré (data/saillance.js, produit par
// saillance/saillance.py). Plan de Lowry, Nio et Leitner (Journal of Communication, 2003), refait sur
// des données françaises ouvertes.
//
//   attention a_t  part des sujets des JT du soir classés « Faits divers » par l'INA (variante :
//                  « Faits divers » et « Justice »), année t
//   base b_t       homicides, autres coups et blessures volontaires, ou total des crimes et délits
//                  enregistrés (SSMSI, état 4001, France entière)
//
// Les niveaux sont montrés en indices, base 2000 = 100, sans relation estimée : deux séries qui
// suivent chacune une tendance sur 21 ans donnent une corrélation des niveaux sans portée (Granger et
// Newbold, Journal of Econometrics, 1974). L'élasticité est estimée sur les variations annuelles :
//   Δlog a_t = α + ε · Δlog b_t
// Intervalle à 80 % par bootstrap par blocs mobiles (blocs de 3 variations consécutives), 10 000
// tirages, graine 749. Un intervalle qui contient 0 : aucune co-variation mesurée.

import { SAILLANCE } from "../data/saillance.js";
import { rng, quantile } from "./montecarlo.js";

export const HYPOTHESES = { debut: 2000, bloc: 3, tirages: 10_000, graine: 749 };
export const ATTENTION = {
  faitsDivers: (v) => v.faitsDivers / v.total,
  faitsDiversJustice: (v) => (v.faitsDivers + v.justice) / v.total,
};
// Les homicides d'abord : la police et la gendarmerie en ont « quasi-systématiquement connaissance »
// (SSMSI, bilan 2022, fiche 1, p.1). Les deux autres dépendent davantage du dépôt de plainte.
export const BASES = ["homicides", "coupsBlessures", "total"];

export const annees = () =>
  Object.keys(SAILLANCE.ina).map(Number).filter((a) => a >= HYPOTHESES.debut && SAILLANCE.etat4001[a]);

export function series(def = "faitsDivers") {
  const ans = annees();
  return {
    annees: ans,
    attention: ans.map((a) => ATTENTION[def](SAILLANCE.ina[a])),
    ...Object.fromEntries(BASES.map((b) => [b, ans.map((a) => SAILLANCE.etat4001[a][b])])),
  };
}

export const indice = (xs) => xs.map((x) => (100 * x) / xs[0]);

// Écart le plus large entre l'indice d'attention et l'indice d'une base, avec son année.
export function ecartMax(base = "homicides", def = "faitsDivers") {
  const s = series(def);
  const ia = indice(s.attention), ib = indice(s[base]);
  let i = 0;
  ia.forEach((_, k) => { if (ia[k] / ib[k] > ia[i] / ib[i]) i = k; });
  return { annee: s.annees[i], attention: ia[i], base: ib[i], rapport: ia[i] / ib[i] };
}

const pente = (x, y) => {
  const mx = x.reduce((s, v) => s + v, 0) / x.length, my = y.reduce((s, v) => s + v, 0) / y.length;
  let sxy = 0, sxx = 0;
  for (let k = 0; k < x.length; k++) { sxy += (x[k] - mx) * (y[k] - my); sxx += (x[k] - mx) ** 2; }
  return sxy / sxx;
};
const dlog = (xs) => xs.slice(1).map((v, k) => Math.log(v / xs[k]));

export function elasticite(base = "homicides", def = "faitsDivers", h = HYPOTHESES) {
  const s = series(def);
  const x = dlog(s[base]), y = dlog(s.attention), n = x.length;
  const alea = rng(h.graine);
  const tirages = [];
  while (tirages.length < h.tirages) {
    const idx = [];
    while (idx.length < n) {
      const d = Math.floor(alea() * (n - h.bloc + 1));
      for (let k = 0; k < h.bloc && idx.length < n; k++) idx.push(d + k);
    }
    const xs = idx.map((k) => x[k]);
    if (new Set(xs).size > 1) tirages.push(pente(xs, idx.map((k) => y[k])));
  }
  const tri = Float64Array.from(tirages).sort();
  const p10 = quantile(tri, 0.1), p90 = quantile(tri, 0.9);
  return { variations: n, elasticite: pente(x, y), p10, p90, coVariation: p10 > 0 || p90 < 0 };
}

// Sens de l'écart sur la période, pour chaque base : l'attention monte-t-elle plus ou moins que la base ?
export function sens(base, def = "faitsDivers") {
  const s = series(def), n = s.annees.length - 1;
  const ra = s.attention[n] / s.attention[0], rb = s[base][n] / s[base][0];
  return { attention: ra, base: rb, ecart: ra > rb ? "plus" : "moins" };
}

// Taux pour 1 000 habitants, 2016 à 2025 (base régionale), au-delà de la fin de la série INA.
export function recent() {
  return Object.entries(SAILLANCE.base).map(([a, v]) => ({
    annee: Number(a),
    homicides: (1000 * v.homicides.nombre) / v.homicides.population,
    violences: (1000 * v.violences.nombre) / v.violences.population,
  }));
}

export function verdict() {
  const defs = Object.keys(ATTENTION);
  return {
    periode: [annees()[0], annees().at(-1)],
    ecartMax: ecartMax(),
    bases: Object.fromEntries(BASES.map((b) => {
      const e = defs.map((d) => elasticite(b, d));
      return [b, {
        sens: sens(b),
        elasticite: Object.fromEntries(defs.map((d, k) => [d, e[k]])),
        fourchette: [Math.min(...e.map((v) => v.p10)), Math.max(...e.map((v) => v.p90))],
      }];
    })),
  };
}
