import { test } from "node:test";
import assert from "node:assert/strict";
import { SAILLANCE } from "../data/saillance.js";
import { COMPLETUDE, ETUDES } from "../data/visibilite.js";
import * as sai from "../models/saillance.js";
import * as vis from "../models/visibilite.js";

const proche = (a, b, tol = 1e-3) => assert.ok(Math.abs(a - b) < tol, `${a} ≠ ${b}`);

test("saillance : 21 années communes, de 2000 à 2020", () => {
  assert.deepEqual(sai.annees(), Array.from({ length: 21 }, (_, k) => 2000 + k));
  assert.deepEqual(Object.keys(SAILLANCE.base).map(Number), Array.from({ length: 10 }, (_, k) => 2016 + k));
});

test("saillance : homicides 1 375 en 2000, 914 en 2013 ; faits divers 654 sujets sur 26 045 en 2000", () => {
  assert.equal(SAILLANCE.etat4001[2000].homicides, 1375);
  assert.equal(SAILLANCE.etat4001[2013].homicides, 914);
  assert.deepEqual(SAILLANCE.ina[2000], { faitsDivers: 654, justice: 1759, total: 26045 });
});

test("saillance : écart le plus large en 2013, attention 252,3 contre homicides 66,5 (base 2000 = 100)", () => {
  const e = sai.ecartMax();
  assert.equal(e.annee, 2013);
  proche(e.attention, 252.322);
  proche(e.base, 66.473);
});

test("saillance : sur 2000-2020, l'attention ×1,088, les homicides ×0,849, les coups et blessures ×2,555", () => {
  proche(sai.sens("homicides").attention, 1.088);
  proche(sai.sens("homicides").base, 0.849);
  proche(sai.sens("coupsBlessures").base, 2.555);
  assert.equal(sai.sens("homicides").ecart, "plus");
  assert.equal(sai.sens("coupsBlessures").ecart, "moins");
});

test("saillance : sur les variations annuelles, aucune base ne co-varie avec l'attention (intervalles à 80 % autour de 0)", () => {
  const v = sai.verdict();
  for (const b of sai.BASES) {
    for (const e of Object.values(v.bases[b].elasticite)) {
      assert.equal(e.variations, 20);
      assert.equal(e.coVariation, false);
      assert.ok(e.p10 < 0 && e.p90 > 0);
    }
  }
  proche(v.bases.homicides.elasticite.faitsDivers.elasticite, 0.133);
  proche(v.bases.homicides.fourchette[0], -1.017);
  proche(v.bases.homicides.fourchette[1], 0.703);
});

test("saillance : le bootstrap par blocs est reproductible et respecte la longueur de la série", () => {
  assert.deepEqual(sai.elasticite("homicides"), sai.elasticite("homicides"));
  const e = sai.elasticite("homicides", "faitsDivers", { ...sai.HYPOTHESES, bloc: 1, tirages: 500 });
  assert.ok(e.p10 <= e.elasticite && e.elasticite <= e.p90);
});

test("saillance : les homicides passent en premier, avec leur source", () => {
  assert.equal(sai.BASES[0], "homicides");
  assert.match(COMPLETUDE.texte, /quasi-systématiquement connaissance/);
  assert.ok(COMPLETUDE.url && COMPLETUDE.archive && COMPLETUDE.page === 1);
});

test("visibilité : 5 rapports sur 15 décrivent un contenu réel amplifié, 3 par un acteur lié à un État", () => {
  assert.deepEqual(vis.decompte(), {
    rapports: 5,
    parClasse: { "État": 0, "lié à un État": 3, "étranger, sans État nommé": 1, "privé": 1 },
    etats: 3,
  });
});

test("visibilité : chaque cas a une classe connue, une citation du réel et une page par citation", () => {
  for (const r of vis.CAS) for (const o of r.operations) {
    assert.ok([...vis.ORDRE, "constat"].includes(o.classe), o.classe);
    assert.ok(o.reel.length > 0, o.nom);
    for (const c of [...o.acteur, ...o.reel, ...o.limite]) assert.ok(Number.isInteger(c.page) && c.page > 0 && c.texte.length > 0);
    if (o.classe !== "constat") assert.ok(o.acteur.length > 0, o.nom);
  }
});

test("visibilité : aucun parti français n'est nommé comme acteur", () => {
  const partis = /insoumise|\bLFI\b|rassemblement national|\bRN\b|renaissance|ensemble|parti socialiste|\bPS\b|républicains|\bLR\b|\bUDR\b|union des droites|reconquête|écologistes|horizons|modem|parti communiste|\bPCF\b/i;
  for (const r of vis.CAS) for (const o of r.operations) for (const a of o.acteur) assert.ok(!partis.test(a.texte), `${r.cle} ${o.nom} : ${a.texte}`);
});

test("visibilité : chaque étude dit ce qui a été lu et ce qui est reproduit", () => {
  for (const e of ETUDES) {
    assert.ok(e.lu && e.reproduction && e.annee && e.venue, e.cle);
    assert.ok(e.doi || e.url, e.cle);
  }
  assert.match(ETUDES.find((e) => e.cle === "allen2024").reproduction, /cité, non reproduit/);
});
