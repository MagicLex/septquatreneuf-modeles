import { test } from "node:test";
import assert from "node:assert/strict";
import { PROGRAMMES } from "../data/programmes.js";
import { soldeStatique, sur1000 } from "../models/statique.js";
import { simuler, multiplicateurNeutre } from "../models/uniforme.js";
import * as mc from "../models/montecarlo.js";
import { gainMensuel } from "../models/tva.js";

const { RN, NFP } = PROGRAMMES;
const proche = (a, b, tol = 0.05) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);

test("les postes listés reconstituent les totaux Montaigne", () => {
  for (const p of [RN, NFP]) {
    proche(p.depenses.reduce((s, x) => s + x.md, 0), p.depensesMd);
    proche(p.financements.reduce((s, x) => s + x.md, 0), p.financementsMd, 0.6);
  }
});

test("solde statique : RN 71, NFP 179 (Montaigne)", () => {
  assert.equal(soldeStatique(RN), 71);
  assert.equal(soldeStatique(NFP), 179);
});

test("multiplicateur unique 1,2 / 0,4 / 45 % : RN 27,6", () => {
  const r = simuler(RN);
  proche(r.dPIB, 96.4);
  proche(r.deficit, 27.6);
});

test("mêmes hypothèses 1,3 / 0,9 / 39 % : RN 32,8, NFP 79,8", () => {
  const h = { mult: 1.3, multNeg: 0.9, retour: 0.39 };
  proche(simuler(RN, h).deficit, 32.8);
  proche(simuler(NFP, h).deficit, 79.8);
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

test("Monte-Carlo : multiplicateurs nuls redonnent le solde statique", () => {
  const r = mc.simuler(PROGRAMMES, { tirages: 500, attenuationMin: 0, realisationMin: 1, retourMin: 0, retourMax: 0 });
  proche(r.RN.mediane, 71, 1e-9);
  proche(r.NFP.mediane, 179, 1e-9);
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
