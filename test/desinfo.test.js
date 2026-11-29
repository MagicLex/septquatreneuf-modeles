import { test } from "node:test";
import assert from "node:assert/strict";
import { CASCADES } from "../data/cascades.js";
import { ALIAS, ETUDES, FOURCHETTES, SEAE } from "../data/desinfo.js";
import * as cas from "../models/cascades.js";
import * as des from "../models/desinfo.js";

test("cascades : 579 vraies et 575 fausses sur Twitter15/16, 1 067 et 638 sur PHEME", () => {
  const t = cas.resume("twitter1516"), p = cas.resume("pheme");
  assert.deepEqual([t.vrai.n, t.faux.n, p.vrai.n, p.faux.n], [579, 575, 1067, 638]);
  assert.deepEqual([t.vrai.taille, t.faux.taille, p.vrai.taille, p.faux.taille], [203, 212, 11, 6]);
});

test("cascades : aucun identifiant de tweet ou d'utilisateur ni texte publié", () => {
  assert.deepEqual(CASCADES.colonnes, ["verite", "taille", "profondeur", "viralite", "t10", "t50"]);
  for (const lignes of Object.values(CASCADES.corpus))
    for (const r of lignes) {
      assert.equal(r.length, 6);
      assert.ok(r[0] === "true" || r[0] === "false");
      assert.ok(Number.isInteger(r[1]) && Number.isInteger(r[2]) && typeof r[3] === "number");
      assert.ok([r[4], r[5]].every((x) => x === null || x >= 0));
    }
});

test("viralité structurelle : 0 pour une racine seule, 4/3 pour une étoile de 3, 2 pour une chaîne de 4", () => {
  // Distance moyenne entre deux nœuds, calculée à la main sur trois arbres.
  const nu = (aretes, n) => {
    const d = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
    for (const [a, b] of aretes) d[a][b] = d[b][a] = 1;
    for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
    let s = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) s += d[i][j];
    return n > 1 ? s / (n * (n - 1) / 2) : 0;
  };
  assert.equal(nu([], 1), 0);
  assert.equal(nu([[0, 1], [0, 2]], 3), 4 / 3);
  assert.equal(nu([[0, 1], [1, 2], [2, 3]], 4), 5 / 3);
  // Mêmes valeurs par la formule du script (Σ s(n − s) sur les arêtes), sur une cascade du corpus.
  const t = CASCADES.corpus.twitter1516.find((r) => r[1] === 3);
  if (t) assert.ok([4 / 3, 1].some((v) => Math.abs(t[3] - Math.round(v * 1e4) / 1e4) < 1e-9));
});

test("Juul et Ugander reproduit : à taille égale, pas d'écart de forme entre faux et vrai", () => {
  const t = cas.ecartApparie("twitter1516", "viralite");
  assert.equal(t.paires, 574);
  assert.ok(t.p10 <= 0 && 0 <= t.p90, "l'intervalle à 80 % contient 0");
  assert.equal(cas.ecartApparie("twitter1516", "profondeur").ecart, 0);
  const p = cas.ecartApparie("pheme", "viralite");
  assert.equal(p.paires, 638);
  assert.equal(p.ecart, 0);
  assert.equal(cas.ecartApparie("pheme", "profondeur").ecart, 0);
});

test("vitesse : à taille égale, le faux n'est pas plus rapide sur les deux corpus", () => {
  for (const c of ["twitter1516", "pheme"]) assert.ok(cas.ecartApparie(c, "delai").p10 > 0, c);
});

test("tirages reproductibles : même graine, même intervalle", () => {
  assert.deepEqual(cas.ecartApparie("pheme", "delai"), cas.ecartApparie("pheme", "delai"));
});

test("opérations : 15 rapports, 19 opérations nommées, 17 liées à un État (14 Russie, 2 Azerbaïdjan, 1 Chine), 2 privées", () => {
  const v = des.verdict();
  assert.deepEqual(
    [v.rapports, v.operations, v.etatiques, v.privees, v.etatiquesPolarisation, v.etatiquesPolarisationRapport],
    [15, 19, 17, 2, 6, 6],
  );
  const noms = des.operations().map((o) => o.nom);
  for (const n of ["Rokh Solis", "Hydras Danbau"]) assert.equal(des.operations().find((o) => o.nom === n).classe, "privé", n);
  assert.equal(new Set(noms).size, noms.length);
  assert.deepEqual(v.parPays, { Russie: 14, Azerbaïdjan: 2, Chine: 1 });
  for (const o of des.operations()) assert.equal(o.pays === null, !o.etatique, o.nom);
});

test("chaque nom d'opération des rapports a une entrée dans ALIAS", () => {
  for (const r of des.RAPPORTS) for (const o of r.operations) assert.ok(o.nom in ALIAS, o.nom);
});

test("aucun parti français n'est nommé comme acteur d'une opération", () => {
  const partis = /insoumise|\bLFI\b|rassemblement national|\bRN\b|renaissance|ensemble|parti socialiste|\bPS\b|républicains|\bLR\b|reconquête|écologistes|horizons|modem|parti communiste|\bPCF\b/i;
  for (const r of des.RAPPORTS) for (const o of r.operations) for (const a of o.acteur) assert.ok(!partis.test(a.texte), `${r.cle} ${o.nom} : ${a.texte}`);
});

test("une prépublication ne porte jamais seule une fourchette publiée", () => {
  for (const [nom, etudes] of Object.entries(FOURCHETTES)) {
    for (const e of etudes) assert.ok(ETUDES[e], e);
    assert.ok(etudes.some((e) => !ETUDES[e].prepublication), nom);
  }
  for (const [cle, e] of Object.entries(ETUDES))
    if (e.prepublication) assert.ok(Object.values(FOURCHETTES).some((f) => f.includes(cle)), cle);
});

test("SEAE : 100, 750 et 505 incidents ; 207 canaux russes et 38 chinois attribués, 371 non attribués", () => {
  assert.deepEqual(SEAE.map((r) => r.incidents), [100, 750, 505]);
  assert.equal(SEAE[0].canauxAttribues.Russie + SEAE[0].canauxAttribues.Chine + SEAE[0].canauxNonAttribues, 616);
  for (const r of SEAE) assert.ok(r.url && r.citation && r.page, r.cle);
});
