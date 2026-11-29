import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import * as D from "../data/fraude-sociale.js";
import * as m from "../models/fraude-sociale.js";

const proche = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);

test("fraude sociale : chaque chiffre porte sa source, sa page et une seule étiquette (E, D, R, X)", () => {
  const S = D.SOURCES_FRAUDE_SOCIALE;
  for (const s of Object.values(S)) assert.ok(s.titre && /^https:\/\//.test(s.url), s.titre);
  const figures = [D.TOTAL, D.TABLEAU_HCFIPS_2024, ...D.BRANCHES, D.URSSAF_HCFIPS, ...D.CNAF_ESTIMEE, ...Object.values(D.DETECTEE), D.DETECTEE_TOTAL, D.RECOUVRE, ...D.ERREURS, D.TAUX];
  for (const f of figures) {
    assert.ok(["E", "D", "R", "X"].includes(f.label), JSON.stringify(f).slice(0, 80));
    assert.ok(S[f.source], f.source);
    assert.ok(Number.isInteger(f.page) && f.page > 0, `${f.source} : page`);
  }
  for (const b of D.BRANCHES) for (const x of [b.base, b.confirme, b.couverture].filter(Boolean)) assert.ok(S[x.source] && x.page, b.cle);
  for (const [, [s, p]] of Object.entries(D.DETECTEE.maladie.sources)) assert.ok(S[s] && p, s);
  for (const v of D.NATIONALITE.verifiees) assert.ok(S[v.source] && v.date, v.source);
  // Le titre de chaque source nomme la page de chaque chiffre qui la cite.
  for (const f of [...D.BRANCHES, ...D.ERREURS, D.TAUX, D.RECOUVRE, D.DETECTEE_TOTAL, D.TOTAL])
    assert.match(S[f.source].titre, new RegExp(`p\\. ${f.page}\\b`), `${f.source} p. ${f.page}`);
});

test("fraude sociale : estimations par branche, dernières publiées (HCFiPS 2026, Cour exercices 2024 et 2025, Cnav 2025)", () => {
  assert.equal(D.TOTAL.md, 14);
  const b = Object.fromEntries(D.BRANCHES.map((x) => [x.cle, x]));
  assert.deepEqual([b.famille.bas, b.famille.haut, b.famille.taux.bas, b.famille.taux.haut, b.famille.annee], [3.8, 4.7, 4.6, 5.7, 2023]);
  assert.deepEqual([b.maladie.bas, b.maladie.haut, b.maladie.couverture.part], [1.8, 2.4, 0.44]);
  assert.deepEqual([b.vieillesse.central, b.vieillesse.taux.central, b.vieillesse.annee, b.vieillesse.bas], [0.076, 0.054, 2023, null]);
  assert.deepEqual([b.chomage.central, b.chomage.annee], [0.184, 2012]);
  assert.deepEqual([b.cotisations.central, b.cotisations.annee], [5.3, 2025]);
  const g = m.branches();
  assert.deepEqual(g.map((x) => x.groupe), ["prestations", "cotisations"]);
  assert.deepEqual(g[0].lignes.map((l) => l.cle), ["famille", "maladie", "chomage", "vieillesse"]);
  assert.deepEqual(g[0].lignes.map((l) => l.detecte), [0.508775524, 0.437, null, 0.02]);
  // Valeur centrale seulement où la source en publie une : ni la Caf 2023 ni la Cnam.
  assert.equal(b.famille.central, null);
  assert.equal(b.maladie.central, null);
});

test("fraude sociale : reproductions, taux × base publiée = montant publié à l'arrondi de la source, sommes et variations", () => {
  const r = Object.fromEntries(m.reproductions().map((x) => [x.cle, x]));
  for (const x of Object.values(r)) assert.ok(x.ok, x.nom);
  // Caf 2023 : 4,6 % et 5,7 % de 81,8 Md€.
  proche(r.caf2023bas.central, 3.7628, 1e-9);
  proche(r.caf2023haut.central, 4.6626, 1e-9);
  // Cnav : 0,054 % de 141,9 Md€ ; la base de toute la branche (149,6 Md€) ne redonne pas 76 M€.
  proche(r.cnav2023.central, 0.076626, 1e-9);
  assert.equal(m.tauxFoisBase(0.054, 3, 149.6, 1, 0.076, 3).ok, false);
  proche(r.hcfips2024.calcule, 12.98, 1e-9);
  assert.deepEqual(r.recouvre.calcule, [542, 611, 681]);
  const g = m.croissanceCaf();
  assert.equal(Math.round(g[2025] * 100), 13);
  assert.equal(Math.round(g[2024] * 100), 20);
  proche(g.depuis2022, 0.4478, 0.0001);
  proche(r.erreursCaf.commun[0], 8.85 / 0.1055, 1e-9);
  proche(r.erreursCaf.commun[1], 8.95 / 0.1045, 1e-9);
});

test("fraude sociale : incohérences des sources, chacune tranchée d'une façon", () => {
  const i = m.incoherences();
  // 1. Cnam 2024 : 365 subi, 263 évité. L'ordre de la Cour (exercice 2024, p. 39) donnerait + 66 % en 2025, contre les + 20 % publiés.
  assert.deepEqual(i.cnam2024.retenu, { subi: 365, evite: 263 });
  assert.equal(D.DETECTEE.maladie.parAn[2024], 365);
  assert.equal(Math.round(i.cnam2024.hausse2025Retenue * 100), 20);
  assert.ok(i.cnam2024.hausse2025Inverse > 0.6);
  // 2. Caf 2023 : 374,1 M€ ; seul ce montant redonne les + 6 % et + 20 % imprimés.
  assert.equal(D.DETECTEE.famille.parAn[2023], 374.1);
  assert.equal(Math.round(i.caf2023.variationRetenue * 100), 6);
  assert.ok(i.caf2023.variationImprime > 1 && i.caf2023.hausse2024Imprime < 0);
  // 3. Note 94 : ses euros ne vont pas avec ses taux, et ils ne sont repris nulle part.
  assert.equal(i.note94.ok, false);
  const exporte = JSON.stringify(Object.entries(D).filter(([k]) => k !== "NOTE_94_NON_UTILISEE").map(([, v]) => v));
  assert.doesNotMatch(exporte, /"taux":\{"bas":7\.4/);
  // 4. Datation par l'année des données : 2018, 2020, 2022, 2023 ; l'estimation que la Cour date « en 2023 » est celle de 2022.
  assert.deepEqual(i.datation.anneeDonnees, [2018, 2020, 2022, 2023]);
  const e22 = D.CNAF_ESTIMEE.find((x) => x.annee === 2022);
  assert.deepEqual([e22.bas, e22.haut, e22.central, e22.note], [3.47, 4.33, 3.9, 95]);
});

test("fraude sociale : détectée, recouvrée et erreurs gardées à part, jamais additionnées", () => {
  const s = m.detecteeParBranche();
  assert.deepEqual(s.map((x) => [x.cle, x.pts[0][0], x.pts.at(-1)[0]]), [["famille", 2022, 2025], ["maladie", 2023, 2025], ["vieillesse", 2024, 2025]]);
  assert.deepEqual(s.find((x) => x.cle === "maladie").pts.map((p) => p[1]), [297, 365, 437]);
  const p = m.partDetecteeCaf();
  assert.equal(p.annee, 2023);
  proche(p.bas, 374.1 / 4700);
  proche(p.haut, 374.1 / 3800);
  proche(m.recouvre().partDetecte2024, 681 / 2060);
  // Le code du modèle n'additionne aucune valeur d'une étiquette à une valeur d'une autre.
  const code = readFileSync(new URL("../models/fraude-sociale.js", import.meta.url), "utf8");
  assert.doesNotMatch(code, /(ERREURS|DETECTEE|RECOUVRE)[^;\n]*\+[^;\n]*(BRANCHES|TOTAL\.md|CNAF_ESTIMEE)/);
  assert.doesNotMatch(code, /(BRANCHES|TOTAL\.md|CNAF_ESTIMEE)[^;\n]*\+[^;\n]*(ERREURS|DETECTEE|RECOUVRE)/);
  assert.deepEqual(m.erreurs().map((e) => e.label), ["X", "X", "X"]);
});

test("fraude sociale : taux par prestation, annexe 3 du HCFiPS, deux lignes hors fraude stricte écartées", () => {
  const t = m.taux();
  assert.deepEqual(t.map((g) => g.groupe), ["allocations", "professionnels", "cotisations"]);
  assert.deepEqual([t[0].lignes[0].nom, t[0].lignes[0].bas, t[0].lignes[0].haut], ["RSA", 13.2, 17.8]);
  assert.equal(D.TAUX.lignes.length, 24);
  assert.ok(!D.TAUX.lignes.some((l) => /micro|assiette/i.test(l.nom)));
  for (const l of D.TAUX.lignes) assert.ok((l.bas != null && l.haut > l.bas && l.central == null) || (l.central != null && l.bas == null), l.nom);
});

test("fraude sociale : aucune valeur par nationalité, aucun nombre sur la nationalité dans le verdict", () => {
  const cles = [];
  const parcourir = (o) => { if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) { cles.push(k); parcourir(v); } };
  for (const [nom, v] of Object.entries(D)) if (nom !== "NATIONALITE") parcourir(v);
  assert.ok(cles.length > 100);
  for (const k of cles) assert.doesNotMatch(k, /nationalit|etranger|étranger|francais|français|foreign|french/i, k);
  // NATIONALITE ne porte que du texte, des dates et la description de l'échantillon de la note 372 (2 000 pensions, 16 cas).
  const nombres = [];
  const chiffres = (o, chemin) => { for (const [k, v] of Object.entries(o)) typeof v === "number" ? nombres.push(`${chemin}.${k}`) : v && typeof v === "object" && chiffres(v, `${chemin}.${k}`); };
  chiffres(D.NATIONALITE, "N");
  assert.deepEqual(nombres.map((n) => n.replace(/\.\d+\./, ".i.")).sort(), ["N.variable.i.page", "N.variable.i.page", "N.verifiees.i.echantillon.annee", "N.verifiees.i.echantillon.cas", "N.verifiees.i.echantillon.note", "N.verifiees.i.echantillon.page", "N.verifiees.i.echantillon.pensions"].sort());
  const v = m.verdict();
  assert.equal(v.phrases.length, 2);
  for (const p of v.phrases.filter((x) => /nationalit|étranger|Français/i.test(x))) assert.doesNotMatch(p, /\d/, p);
  assert.doesNotMatch(m.nationalite().constat, /\d/);
});
