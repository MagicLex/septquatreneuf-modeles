// Modèle 3 : effet de chaque mesure sur le solde public, Mésange 2017, incertitude simulée.
//
// Chaque poste porte un instrument (data/multiplicateurs.js). À l'horizon h, la part de
// son montant ex ante X qui reste sur le solde primaire est r(h), lue dans Mésange.
// Un tirage :
//   s        ~ U(bas_h, haut_h)  bande à 95 % du bootstrap Insee 2024, relative à son point,
//                                commune à tous les instruments (hypothèse 749)
//   ρ        ~ U(ρmin, 1)        part des financements réellement encaissée
//   reste(X) = X · (1 − (1 − r(h)) · s)
//   déficit  = Σ reste(dépenses) − ρ · Σ reste(financements)
//
// Les deux programmes passent par les mêmes tirages (nombres aléatoires communs) :
// la différence entre eux ne vient que de leur contenu.

import { INSTRUMENTS, HORIZONS, BANDE_PIB } from "../data/multiplicateurs.js";

export const HYPOTHESES = {
  tirages: 10_000,
  graine: 749,
  horizon: 3,
  realisationMin: 0.6,
};

// mulberry32 : générateur déterministe, mêmes résultats sur toute machine.
export function rng(graine) {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function indiceHorizon(h) {
  const j = HORIZONS.indexOf(Number(h));
  if (j < 0) throw new Error(`horizon ${h} absent de Mésange (${HORIZONS.join(", ")} ans)`);
  return j;
}

// Montant ex ante par instrument.
export function parInstrument(postes) {
  const out = {};
  for (const x of postes) {
    if (!INSTRUMENTS[x.cat]) throw new Error(`instrument inconnu : ${x.cat} (${x.poste})`);
    out[x.cat] = (out[x.cat] ?? 0) + x.md;
  }
  return out;
}

const exAnte = (m) => Object.values(m).reduce((s, x) => s + x, 0);
// Part du montant que l'activité rend au solde : X · (1 − r).
const retour = (m, j) => Object.entries(m).reduce((s, [c, x]) => s + x * (1 - INSTRUMENTS[c].solde[j]), 0);

export const quantile = (tri, q) => tri[Math.min(tri.length - 1, Math.floor(q * tri.length))];

export function simuler(programmes, h = HYPOTHESES) {
  const H = { ...HYPOTHESES, ...h };
  const j = indiceHorizon(H.horizon);
  const [point, bas, haut] = BANDE_PIB[j];
  const alea = rng(H.graine);
  const prep = Object.fromEntries(
    Object.entries(programmes).map(([k, p]) => {
      const D = parInstrument(p.depenses), F = parInstrument(p.financements);
      return [k, { D: exAnte(D), dD: retour(D, j), F: exAnte(F), dF: retour(F, j), res: new Float64Array(H.tirages) }];
    }),
  );

  for (let i = 0; i < H.tirages; i++) {
    const s = (bas + (haut - bas) * alea()) / point;
    const rho = H.realisationMin + (1 - H.realisationMin) * alea();
    for (const k in prep) {
      const { D, dD, F, dF, res } = prep[k];
      res[i] = D - dD * s - rho * (F - dF * s);
    }
  }

  const sortie = {};
  for (const k in prep) {
    const res = prep[k].res;
    const tri = Float64Array.from(res).sort();
    sortie[k] = {
      tirages: res,
      mediane: quantile(tri, 0.5),
      p10: quantile(tri, 0.1),
      p90: quantile(tri, 0.9),
      p025: quantile(tri, 0.025),
      p975: quantile(tri, 0.975),
      probAutofinance: res.filter((x) => x <= 0).length / res.length,
    };
  }
  const [a, b] = Object.keys(prep);
  if (b === undefined) return sortie;
  let n = 0;
  for (let i = 0; i < H.tirages; i++) if (prep[a].res[i] < prep[b].res[i]) n++;
  sortie.comparaison = { a, b, probAInferieur: n / H.tirages };
  return sortie;
}

// Écart au chiffrage statique, par instrument, au point central (s = 1, ρ = 1) :
// ce que l'activité rend ou reprend. Sert la comparaison avec l'Institut Montaigne.
export function retourParInstrument(p, horizon = HYPOTHESES.horizon) {
  const j = indiceHorizon(horizon);
  const D = parInstrument(p.depenses), F = parInstrument(p.financements);
  return Object.keys(INSTRUMENTS)
    .filter((c) => D[c] || F[c])
    .map((c) => {
      const dep = D[c] ?? 0, fin = F[c] ?? 0, r = INSTRUMENTS[c].solde[j];
      return { cat: c, label: INSTRUMENTS[c].label, depenses: dep, financements: fin, r, ecart: -(dep - fin) * (1 - r) };
    });
}

// 100 issues représentatives : les centiles 0,5 %, 1,5 %, … 99,5 %.
export function centDissues(tirages) {
  const tri = Float64Array.from(tirages).sort();
  return Array.from({ length: 100 }, (_, i) => quantile(tri, (i + 0.5) / 100));
}
