// Modèle 3 : multiplicateurs par catégorie, incertitude simulée.
//
// Chaque poste reçoit la fourchette CBO de sa catégorie. Un tirage :
//   u        ~ U(0,1) commun à toutes les catégories (état de l'économie)
//   m_c      = bas_c + (haut_c − bas_c) · (κ·u + (1−κ)·u_c)
//   α        ~ U(αmin, 1)   atténuation : la BCE peut freiner, le CBO supposait que non
//   τ        ~ U(τmin, τmax) retour fiscal
//   ρ        ~ U(ρmin, 1)   part des financements réellement encaissée
//   ΔPIB     = α · (Σ m_c·D_c − ρ · Σ m_c·F_c)
//   déficit  = D − ρ·F − τ·ΔPIB
//
// Les deux programmes passent par les mêmes tirages (nombres aléatoires communs) :
// la différence entre eux ne vient que de leur contenu.

import { MULTIPLICATEURS } from "../data/multiplicateurs.js";

export const HYPOTHESES = {
  tirages: 10_000,
  graine: 749,
  correlation: 0.7,
  attenuationMin: 0.5,
  retourMin: 0.4,
  retourMax: 0.5,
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

// Montants par catégorie, mis à l'échelle du total Montaigne
// (la somme des postes publiés diffère parfois du total par arrondi).
export function parCategorie(postes, total) {
  const somme = postes.reduce((s, x) => s + x.md, 0);
  const out = {};
  for (const x of postes) out[x.cat] = (out[x.cat] ?? 0) + (x.md * total) / somme;
  return out;
}

const quantile = (tri, q) => tri[Math.min(tri.length - 1, Math.floor(q * tri.length))];

export function simuler(programmes, h = HYPOTHESES) {
  const H = { ...HYPOTHESES, ...h };
  const alea = rng(H.graine);
  const cats = Object.keys(MULTIPLICATEURS);
  const prep = Object.fromEntries(
    Object.entries(programmes).map(([k, p]) => [
      k,
      { p, D: parCategorie(p.depenses, p.depensesMd), F: parCategorie(p.financements, p.financementsMd), res: new Float64Array(H.tirages) },
    ]),
  );

  for (let i = 0; i < H.tirages; i++) {
    const u = alea();
    const m = {};
    for (const c of cats) {
      const { bas, haut } = MULTIPLICATEURS[c];
      m[c] = bas + (haut - bas) * (H.correlation * u + (1 - H.correlation) * alea());
    }
    const alpha = H.attenuationMin + (1 - H.attenuationMin) * alea();
    const tau = H.retourMin + (H.retourMax - H.retourMin) * alea();
    const rho = H.realisationMin + (1 - H.realisationMin) * alea();
    for (const k in prep) {
      const { p, D, F, res } = prep[k];
      let impulsion = 0;
      for (const c in D) impulsion += m[c] * D[c];
      for (const c in F) impulsion -= rho * m[c] * F[c];
      res[i] = p.depensesMd - rho * p.financementsMd - tau * alpha * impulsion;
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
  let n = 0;
  for (let i = 0; i < H.tirages; i++) if (prep[a].res[i] < prep[b].res[i]) n++;
  sortie.comparaison = { a, b, probAInferieur: n / H.tirages };
  return sortie;
}

// 100 issues représentatives : les centiles 0,5 %, 1,5 %, … 99,5 %.
export function centDissues(tirages) {
  const tri = Float64Array.from(tirages).sort();
  return Array.from({ length: 100 }, (_, i) => quantile(tri, (i + 0.5) / 100));
}
