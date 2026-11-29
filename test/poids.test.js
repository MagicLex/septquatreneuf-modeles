import { test } from "node:test";
import assert from "node:assert/strict";
import { POIDS } from "../data/poids-series.js";
import { COUPES } from "../data/poids-coupes.js";
import * as p from "../models/poids.js";
import * as cv from "../models/convergence.js";

const proche = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b} (± ${tol})`);
const val = (s, a) => s.find((x) => x[0] === a)?.[1];

test("poids : R1, β de Patel, Sandefur et Subramanian 2021 (p. 5) retrouvé sur Penn World Table 10.0", () => {
  // Publié : 2000-2019, 124 pays, β 0,00425, écart-type 0,00156, demi-vie 170 ans.
  const r = cv.reproductionPST();
  proche(r.beta, cv.PST.beta, 0.00005);
  proche(r.se, cv.PST.se, 0.00005);
  proche(r.demiVie, 170, 2);
  // Un pays de plus que l'article : la liste exacte de PST n'est pas publique sous une forme lisible ici.
  assert.equal(r.n, 125);
});

test("poids : moindres carrés non linéaires, β retrouvé sur des données construites", () => {
  // y1 = y0 · exp(s · (α − k · ln y0)) avec k = (1 − e^(−βs)) / s : le résidu est nul, β doit revenir exactement.
  const s = 20, b = 0.012, a = 0.15, k = (1 - Math.exp(-b * s)) / s;
  const y0 = [500, 900, 1500, 3000, 6000, 12000, 25000, 40000];
  const y1 = y0.map((y) => y * Math.exp(s * (a - k * Math.log(y))));
  proche(cv.beta(y0, y1, s).beta, b, 1e-9);
});

test("poids : R2, signe de PST (p. 4) sur Maddison 2023, divergence jusqu'en 1988, convergence après 1995", () => {
  // PST, sur Maddison 2020 jusqu'en 2018 : β négatif pour les départs de 1960 à 1995. Ici, de 1989 à 1994, β est proche de zéro.
  for (let a = 1960; a <= 1988; a++) assert.ok(cv.convergenceMaddison(a).beta < 0, `départ ${a}`);
  for (let a = 1989; a < 1995; a++) assert.ok(Math.abs(cv.convergenceMaddison(a).beta / cv.convergenceMaddison(a).se) < 1.96, `départ ${a}`);
  for (let a = 1995; a <= 2010; a++) assert.ok(cv.convergenceMaddison(a).beta > 0, `départ ${a}`);
  assert.equal(cv.debutConvergence(), 1993);
  // PST trouvent β significatif après 1995 sur Maddison 2020 ; sur Maddison 2023 il ne l'est pas à 95 %.
  for (let a = 1995; a <= 2010; a++) { const r = cv.convergenceMaddison(a); assert.ok(r.beta / r.se < 1.96, `départ ${a}`); }
});

test("poids : R3, le monde compte un peu plus de 3 milliards d'habitants en 1960 (WPP 2024)", () => {
  proche(val(POIDS.population.WLD, 1960) / 1e6, 3.015, 0.001);
});

test("poids : R4, PIB mondial par habitant de 2022 de Maddison retrouvé à 0,5 % par la règle d'agrégation", () => {
  const nous = (val(POIDS.pib.WLD, 2022) * 1e6) / val(POIDS.maddison.popMonde, 2022);
  proche(nous / POIDS.maddison.mondeParHabitant2022, 1, 0.005);
});

test("poids : le partage du PIB entre population et revenu par habitant est exact", () => {
  for (const c of ["FRA", "DEU", "GBR", "ITA", "ESP", "USA", "CHN", "IND"]) {
    const d = p.decomposition(c, 1960, POIDS.maddison.fin);
    proche(d.population + d.revenu, d.total, 1e-12);
  }
});

test("poids : le total mondial de Maddison ne compte jamais un pays et son ancien ensemble", () => {
  // Monde = somme des pays hors successeurs de l'URSS, de la Tchécoslovaquie et de la Yougoslavie.
  const succ = new Set("ARM AZE BLR EST GEO KAZ KGZ LVA LTU MDA RUS TJK TKM UKR UZB CZE SVK BIH HRV MKD MNE SRB SVN".split(" "));
  for (const a of [1960, 1991, 2022]) {
    const somme = Object.entries(COUPES.maddisonPays).filter(([c]) => !succ.has(c)).reduce((t, [, s]) => { const x = s.find((y) => y[0] === a); return t + (x ? (x[1] * x[2]) / 1e6 : 0); }, 0);
    proche(somme / val(POIDS.pib.WLD, a), 1, 1e-4);
  }
});

test("poids : aucune année de projection, chaque série s'arrête à sa dernière année observée", () => {
  assert.equal(POIDS.population.WLD.at(-1)[0], 2023);
  for (const c of p.LIGNES) assert.ok(POIDS.pppsh[c].at(-1)[0] <= 2025, c);
  for (const s of ["population", "pib", "exportations", "militaire"]) for (const c of p.LIGNES) assert.ok(POIDS[s][c].length > 0, `${s} ${c}`);
});

test("poids : les dix indicateurs de richesse de la loi n° 2015-411, dans l'ordre du rapport", () => {
  assert.deepEqual(POIDS.nir.map((i) => i.cle), ["emploi", "recherche", "dette", "sante", "satisfaction", "inegalites", "pauvrete", "sorties", "carbone", "sols"]);
  for (const i of POIDS.nir) for (const s of Object.values(i.series)) assert.ok(s.length >= 6, i.cle);
});

test("poids : la France pèse moins dans le PIB mondial en 2022 qu'en 1960, mais son PIB par habitant reste au-dessus du monde", () => {
  const d = p.decomposition("FRA", 1960, 2022);
  assert.ok(d.total < 0 && d.population < 0);
  assert.ok(d.fin.relatif > 1);
});
