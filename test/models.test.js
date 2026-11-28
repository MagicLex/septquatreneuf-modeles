import { test } from "node:test";
import assert from "node:assert/strict";
import { PROGRAMMES } from "../data/programmes.js";
import { soldeStatique, sur1000 } from "../models/statique.js";
import { simuler, multiplicateurNeutre } from "../models/uniforme.js";
import * as mc from "../models/montecarlo.js";
import { INSTRUMENTS, HORIZONS, BANDE_PIB, TAUX_VIEILLESSE } from "../data/multiplicateurs.js";
import { gainMensuel } from "../models/tva.js";

const { RN, NFP } = PROGRAMMES;
const proche = (a, b, tol = 0.05) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);

test("les totaux sont la somme des postes (principe 1)", () => {
  for (const p of [RN, NFP]) {
    proche(p.depenses.reduce((s, x) => s + x.md, 0), p.depensesMd, 1e-9);
    proche(p.financements.reduce((s, x) => s + x.md, 0), p.financementsMd, 1e-9);
  }
});

test("solde statique : RN 71, NFP 178,5", () => {
  assert.equal(soldeStatique(RN), 71);
  assert.equal(soldeStatique(NFP), 178.5);
});

test("multiplicateur unique 1,2 / 0,4 / 45 % : RN 27,6", () => {
  const r = simuler(RN);
  proche(r.dPIB, 96.4);
  proche(r.deficit, 27.6);
});

test("mêmes hypothèses 1,3 / 0,9 / 39 % : RN 32,8, NFP 79,5", () => {
  const h = { mult: 1.3, multNeg: 0.9, retour: 0.39 };
  proche(simuler(RN, h).deficit, 32.8);
  proche(simuler(NFP, h).deficit, 79.5);
});

test("le multiplicateur neutre annule bien le déficit", () => {
  for (const p of [RN, NFP]) proche(simuler(p, { mult: multiplicateurNeutre(p) }).deficit, 0, 1e-9);
});

test("sur 1 000 € de coût RN : 94 immigration, 71 autres, 835 reste, 100 cases", () => {
  const [im, au, re] = sur1000(RN);
  proche(im.euros, 94.1, 0.1);
  proche(au.euros, 70.6, 0.1);
  proche(re.euros, 835.3, 0.1);
  assert.equal(im.cases + au.cases + re.cases, 100);
});

test("TVA énergie : 300 € TTC par mois rendent 36,25 €", () => {
  proche(gainMensuel(), 36.25, 1e-9);
});

test("Mésange : soldes et PIB des tableaux de la partie 4.1 (G2017/04)", () => {
  assert.deepEqual(HORIZONS, [1, 2, 3, 5, 10]);
  const source = {
    investissementPublic: [[0.49, 0.26, 0.40, 0.70, 0.82], [1.31, 1.38, 1.22, 0.93, 0.57]],
    depensePublique: [[0.53, 0.32, 0.35, 0.54, 0.68], [0.78, 1.06, 1.03, 0.86, 0.53]],
    cotisationsEmployeurs: [[0.72, 0.42, 0.27, 0.24, 0.17], [0.20, 0.55, 0.76, 0.97, 1.29]],
    cotisationsSalaries: [[0.73, 0.47, 0.39, 0.38, 0.24], [0.38, 0.72, 0.75, 0.77, 1.14]],
    tva: [[0.80, 0.36, 0.28, 0.37, 0.44], [0.32, 0.66, 0.72, 0.81, 0.78]],
    csg: [[0.81, 0.50, 0.43, 0.52, 0.54], [0.41, 0.84, 0.90, 0.81, 0.80]],
    impotRevenu: [[0.81, 0.50, 0.42, 0.51, 0.50], [0.41, 0.83, 0.88, 0.81, 0.87]],
    taxeCarbone: [[0.68, 0.15, 0.14, 0.24, 0.28], [0.51, 0.80, 0.75, 0.87, 0.86]],
  };
  for (const [c, [solde, pib]] of Object.entries(source)) {
    assert.deepEqual(INSTRUMENTS[c].solde, solde, c);
    assert.deepEqual(INSTRUMENTS[c].pib, pib, c);
  }
  assert.deepEqual(BANDE_PIB[2], [1.1, 0.85, 1.17]);
});

test("cotisations vieillesse : 10,66 % employeur, 7,30 % salarié sur 17,96 %", () => {
  proche(TAUX_VIEILLESSE.employeur, 10.66, 1e-9);
  proche(TAUX_VIEILLESSE.salarie, 7.3, 1e-9);
  const { mix, solde } = INSTRUMENTS.cotisationsVieillesse;
  proche(mix.cotisationsEmployeurs + mix.cotisationsSalaries, 1, 1e-12);
  proche(solde[2], (10.66 * 0.27 + 7.30 * 0.39) / 17.96, 1e-12);
});

test("chaque poste porte un instrument connu", () => {
  for (const p of [RN, NFP])
    for (const x of [...p.depenses, ...p.financements]) assert.ok(INSTRUMENTS[x.cat]?.solde?.length === 5, `${x.poste} : ${x.cat}`);
});

test("Monte-Carlo : déterministe, bornes cohérentes", () => {
  const a = mc.simuler(PROGRAMMES, { tirages: 2000 });
  const b = mc.simuler(PROGRAMMES, { tirages: 2000 });
  assert.equal(a.RN.mediane, b.RN.mediane);
  for (const k of ["RN", "NFP"]) {
    const s = a[k];
    assert.ok(s.p025 <= s.p10 && s.p10 <= s.mediane && s.mediane <= s.p90 && s.p90 <= s.p975);
    assert.ok(s.p975 <= PROGRAMMES[k].depensesMd, "le déficit ne dépasse pas le coût brut");
  }
});

test("Monte-Carlo à 3 ans, graine 749 : RN 28,6, NFP 66,0, P(RN < NFP) = 1", () => {
  const r = mc.simuler(PROGRAMMES);
  proche(r.RN.mediane, 28.6, 0.01);
  proche(r.NFP.mediane, 66.03, 0.01);
  assert.equal(r.comparaison.probAInferieur, 1);
});

test("Monte-Carlo : financements encaissés, tirages entre les bornes de la bande Insee", () => {
  const r = mc.simuler(PROGRAMMES, { realisationMin: 1 });
  const [point, bas, haut] = BANDE_PIB[2];
  for (const k of ["RN", "NFP"]) {
    const p = PROGRAMMES[k];
    const retour = -mc.retourParInstrument(p).reduce((s, x) => s + x.ecart, 0);
    const solde = (s) => p.depensesMd - p.financementsMd - retour * s;
    for (const x of r[k].tirages) assert.ok(x >= solde(haut / point) - 1e-9 && x <= solde(bas / point) + 1e-9);
  }
});

test("Monte-Carlo : un horizon absent de Mésange est refusé", () => {
  assert.throws(() => mc.simuler(PROGRAMMES, { horizon: 4 }), /horizon 4/);
});

test("budget à 1 000 € : fonctions Insee 2024, recettes 898 €", async () => {
  const b = await import("../models/budget.js");
  const p = b.parts(5);
  assert.equal(p.length, 6);
  proche(p.reduce((s, x) => s + x.euros, 0), 1000, 1e-9);
  proche(p[0].euros, 414.7, 0.1);
  proche(b.recettes(), 898.2, 0.1);
  proche(b.versMois(71), 42.5, 0.1);
});
