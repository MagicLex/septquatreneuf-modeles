// Le faux se propage-t-il autrement que le vrai ? Test de Juul et Ugander (PNAS, 2021) refait sur
// deux corpus publics (data/cascades.js, produit par cascades/cascades.py).
//
// Une cascade est l'arbre des partages (Twitter15/16) ou des réponses (PHEME) issus d'un message.
//   taille      n, nombre de nœuds
//   profondeur  plus grande distance à la racine
//   viralité    viralité structurelle, distance moyenne entre deux nœuds (Goel et al., 2016) :
//               ν = 2 · Σ_arêtes s·(n − s) / (n(n − 1)), s = taille du sous-arbre sous l'arête
//   délai       minutes pour atteindre k nœuds (k = 50 sur Twitter15/16, 10 sur PHEME)
//
// Brut : écart des médianes faux − vrai. Apparié : chaque cascade fausse est tirée avec une
// cascade vraie de même taille à 10 % près, puis on prend la médiane des écarts par paire.
// Intervalle à 80 % par bootstrap, 10 000 tirages, graine 749.

import { CASCADES } from "../data/cascades.js";
import { rng, quantile, centDissues } from "./montecarlo.js";

export const HYPOTHESES = { tolerance: 0.1, tirages: 10_000, graine: 749 };
export const DELAI = { twitter1516: "t50", pheme: "t10" };
export const MESURES = ["taille", "profondeur", "viralite", "delai"];

export function cascades(corpus) {
  const c = CASCADES.colonnes;
  return CASCADES.corpus[corpus].map((r) => {
    const o = Object.fromEntries(c.map((k, i) => [k, r[i]]));
    return { verite: o.verite, taille: o.taille, profondeur: o.profondeur, viralite: o.viralite, delai: o[DELAI[corpus]] };
  });
}

export function mediane(xs) {
  const t = Float64Array.from(xs).sort();
  const m = t.length >> 1;
  return t.length % 2 ? t[m] : (t[m - 1] + t[m]) / 2;
}

const valeurs = (lignes, verite, m) => lignes.filter((l) => l.verite === verite && l[m] !== null).map((l) => l[m]);

export function resume(corpus) {
  const l = cascades(corpus);
  const groupe = (v) => ({
    n: l.filter((x) => x.verite === v).length,
    ...Object.fromEntries(MESURES.map((m) => [m, mediane(valeurs(l, v, m))])),
    avecDelai: valeurs(l, v, "delai").length,
  });
  return { vrai: groupe("true"), faux: groupe("false") };
}

// Paires faux / vrai de même taille. Le tirage du partenaire est déterministe (graine).
export function apparie(corpus, h = HYPOTHESES) {
  const l = cascades(corpus);
  const vrais = l.filter((x) => x.verite === "true");
  const alea = rng(h.graine);
  const paires = [];
  for (const f of l.filter((x) => x.verite === "false")) {
    const c = vrais.filter((v) => Math.abs(v.taille - f.taille) <= h.tolerance * f.taille);
    if (c.length) paires.push([f, c[Math.floor(alea() * c.length)]]);
  }
  return paires;
}

// Médiane des écarts faux − vrai sur les paires, intervalle à 80 % par bootstrap des paires.
export function ecartApparie(corpus, m, h = HYPOTHESES) {
  const d = apparie(corpus, h).filter(([f, v]) => f[m] !== null && v[m] !== null).map(([f, v]) => f[m] - v[m]);
  const alea = rng(h.graine + 1);
  const tirages = Array.from({ length: h.tirages }, () => mediane(Array.from(d, () => d[Math.floor(alea() * d.length)])));
  const tri = Float64Array.from(tirages).sort();
  return {
    paires: d.length, ecart: mediane(d), p10: quantile(tri, 0.1), p90: quantile(tri, 0.9),
    partFauxAuDessus: d.filter((x) => x > 0).length / d.length, centDissues: centDissues(tirages),
  };
}

// Écart des médianes faux − vrai sans appariement, intervalle à 80 % par bootstrap de chaque groupe.
export function ecartBrut(corpus, m, h = HYPOTHESES) {
  const l = cascades(corpus);
  const f = valeurs(l, "false", m), v = valeurs(l, "true", m);
  const alea = rng(h.graine + 2);
  const re = (xs) => Array.from(xs, () => xs[Math.floor(alea() * xs.length)]);
  const tri = Float64Array.from({ length: h.tirages }, () => mediane(re(f)) - mediane(re(v))).sort();
  return { ecart: mediane(f) - mediane(v), p10: quantile(tri, 0.1), p90: quantile(tri, 0.9) };
}

export function verdict() {
  return Object.fromEntries(Object.keys(DELAI).map((c) => [c, {
    resume: resume(c),
    brut: Object.fromEntries(MESURES.map((m) => [m, ecartBrut(c, m)])),
    apparie: Object.fromEntries(MESURES.filter((m) => m !== "taille").map((m) => [m, ecartApparie(c, m)])),
  }]));
}
