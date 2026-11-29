// Convergence des revenus entre pays (Barro et Sala-i-Martin 1992 ; Patel, Sandefur et Subramanian 2021)
// et rang de la France par PIB aux PPA. Données : data/poids-coupes.js, produit par scripts/poids/series.py.

import { COUPES } from "../data/poids-coupes.js";
import { POIDS } from "../data/poids-series.js";

const ENSEMBLES = ["SUN", "CSK", "YUG"];
const SUCCESSEURS = new Set("ARM AZE BLR EST GEO KAZ KGZ LVA LTU MDA RUS TJK TKM UKR UZB CZE SVK BIH HRV MKD MNE SRB SVN".split(" "));

// Rang par PIB aux PPA (Maddison) parmi les pays de l'année : l'URSS, la Tchécoslovaquie et la Yougoslavie
// jusqu'en 1991, leurs successeurs ensuite.
export function rang(code, a) {
  const liste = Object.entries(COUPES.maddisonPays)
    .filter(([c]) => (a <= 1991 ? !SUCCESSEURS.has(c) : !ENSEMBLES.includes(c)))
    .map(([c, s]) => { const x = s.find((y) => y[0] === a); return x && [c, x[1] * x[2]]; })
    .filter(Boolean)
    .sort((p, q) => q[1] - p[1]);
  return { rang: liste.findIndex(([c]) => c === code) + 1, sur: liste.length, devant: liste.slice(0, 12).map(([c]) => c) };
}

// Convergence non conditionnelle : (1/s) ln(y1/y0) = α − ((1 − e^(−βs)) / s) ln y0 + ε, moindres carrés non linéaires
// (Gauss-Newton), écarts-types robustes HC1. Retourne β, son écart-type, n et la demi-vie en années.
export function beta(y0, y1, s) {
  const x = y0.map(Math.log), g = y0.map((v, i) => Math.log(y1[i] / v) / s), n = x.length;
  let a = g.reduce((t, v) => t + v, 0) / n, b = 0.01;
  const res = () => g.map((gi, i) => gi - (a - ((1 - Math.exp(-b * s)) / s) * x[i]));
  const jac = () => x.map((xi) => [1, -Math.exp(-b * s) * xi]);
  for (let k = 0; k < 200; k++) {
    const r = res(), J = jac();
    const [A, B, C] = [J.reduce((t, j) => t + j[0] * j[0], 0), J.reduce((t, j) => t + j[0] * j[1], 0), J.reduce((t, j) => t + j[1] * j[1], 0)];
    const u = J.reduce((t, j, i) => t + j[0] * r[i], 0), v = J.reduce((t, j, i) => t + j[1] * r[i], 0), det = A * C - B * B;
    const da = (C * u - B * v) / det, db = (A * v - B * u) / det;
    a += da; b += db;
    if (Math.abs(da) < 1e-14 && Math.abs(db) < 1e-14) break;
  }
  const r = res(), J = jac();
  const A = J.reduce((t, j) => t + j[0] * j[0], 0), B = J.reduce((t, j) => t + j[0] * j[1], 0), C = J.reduce((t, j) => t + j[1] * j[1], 0), det = A * C - B * B;
  const inv = [[C / det, -B / det], [-B / det, A / det]];
  const M = [[0, 0], [0, 0]];
  J.forEach((j, i) => { for (const p of [0, 1]) for (const q of [0, 1]) M[p][q] += j[p] * j[q] * r[i] * r[i]; });
  const V11 = [0, 1].reduce((t, p) => t + [0, 1].reduce((u, q) => u + inv[1][p] * M[p][q] * inv[q][1], 0), 0) * (n / (n - 2));
  const k = (1 - Math.exp(-b * s)) / s;
  return { beta: b, se: Math.sqrt(V11), n, demiVie: -Math.log(2) / Math.log(1 - k) };
}

export const CARBURANTS = new Set(COUPES.carburants);

// R1 : Patel, Sandefur et Subramanian 2021, p. 5 : 2000-2019, Penn World Table 10.0, sans les pays de moins
// d'un million d'habitants ni les producteurs de pétrole du FMI. Publié : β 0,00425 (0,00156), n 124.
export const PST = { an: 2021, beta: 0.00425, se: 0.00156, n: 124, debut: 2000, fin: 2019 };
export function reproductionPST() {
  const l = COUPES.pwt.filter(([c, , , p0, p1]) => !CARBURANTS.has(c) && p0 >= 1 && p1 >= 1);
  return beta(l.map((x) => x[1] / x[3]), l.map((x) => x[2] / x[4]), PST.fin - PST.debut);
}

// R2 : la même régression sur Maddison 2023, de chaque année de départ à la dernière année, mêmes exclusions.
export function convergenceMaddison(a0, a1 = POIDS.maddison.fin) {
  const l = Object.entries(COUPES.maddisonPays)
    .filter(([c]) => !ENSEMBLES.includes(c) && !CARBURANTS.has(c))
    .map(([, s]) => [s.find((x) => x[0] === a0), s.find((x) => x[0] === a1)])
    .filter(([x, y]) => x && y && x[2] >= 1000 && y[2] >= 1000);
  return { a0, a1, ...beta(l.map(([x]) => x[1]), l.map(([, y]) => y[1]), a1 - a0) };
}

// Première année de départ à partir de laquelle β est positif pour chaque départ jusqu'à 2010 (R2).
export function debutConvergence(dernier = 2010) {
  let a = dernier;
  while (a > 1960 && convergenceMaddison(a - 1).beta > 0) a--;
  return a;
}
