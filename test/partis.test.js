import { test } from "node:test";
import assert from "node:assert/strict";
import { entreeDuGroupe, partisCompares, marge, contreBudgetComplet, texteProgramme, total, ordre, ANNEE_CHIFFRAGE } from "../models/partis.js";
import { PARTIS, TEXTES, POSITIONS, SUJETS, SCRUTINS, RATTACHEMENTS, ANNEE_DEBAT } from "../data/partis.js";

test("un groupe est tenu par l'entrée d'au moins la moitié de ses membres, aucune à égalité, jamais « Aucune déclaration »", () => {
  assert.equal(entreeDuGroupe({ A: 10, B: 9 }), "A");
  assert.equal(entreeDuGroupe({ A: 10, B: 10 }), null);
  assert.equal(entreeDuGroupe({ A: 6, B: 5, C: 5 }), null);
  assert.equal(entreeDuGroupe({ A: 8, B: 5, C: 3 }), "A");
  assert.equal(entreeDuGroupe({ "Aucune déclaration": 9, A: 1 }), null);
  assert.equal(entreeDuGroupe({}), null);
});

test("liste des rattachements : déclarations pour 2027, parvenues en novembre 2026", () => {
  assert.equal(RATTACHEMENTS.annee, 2027);
  assert.equal(RATTACHEMENTS.titre, "Déclarations pour l'année 2027, parvenues en novembre 2026");
  const membres = Object.values(RATTACHEMENTS.groupes).reduce((t, g) => t + g.membres, 0);
  assert.equal(membres, 574);
});

test("partis comparés : dix partis, LIOT n'entre par aucun, le PCF entre par 9 membres sur 17", () => {
  const compares = partisCompares(PARTIS, RATTACHEMENTS.groupes);
  assert.deepEqual(compares.map((p) => p.court).sort(), ["Écologistes", "Horizons", "LFI", "LR", "MoDem", "PCF", "PS", "RN", "Renaissance", "UDR"].sort());
  assert.equal(entreeDuGroupe(RATTACHEMENTS.groupes.LIOT.rattachements), null);
  assert.deepEqual(marge(RATTACHEMENTS.groupes.GDR), { entree: "Parti communiste français", rattaches: 9, membres: 17 });
});

test("entrée partagée : chaque groupe concerné a exactement un parti qui le nomme, avec URL, citation et date", () => {
  const tenus = Object.entries(RATTACHEMENTS.groupes).map(([g, x]) => [g, entreeDuGroupe(x.rattachements)]).filter(([, e]) => e);
  const partagees = tenus.filter(([, e]) => tenus.filter(([, f]) => f === e).length > 1).map(([g]) => g);
  assert.deepEqual(partagees.sort(), ["DEM", "EPR"]);
  for (const g of partagees) {
    const nommant = PARTIS.filter((p) => p.groupe === g && p.partage);
    assert.equal(nommant.length, 1, g);
    const { url, citation, lu } = nommant[0].partage;
    assert.match(url, /^https:\/\//);
    assert.ok(citation.length > 20);
    assert.match(lu, /^\d{4}-\d{2}-\d{2}$/);
  }
  // Retirer la citation retire le parti, même règle pour tous.
  const sans = PARTIS.map((p) => (p.court === "MoDem" ? { ...p, partage: undefined } : p));
  assert.ok(!partisCompares(sans, RATTACHEMENTS.groupes).some((p) => p.court === "MoDem"));
});

test("contre-budget complet : dépenses et recettes chiffrées pour l'année débattue, même test pour tous", () => {
  const cb = { type: "contreBudget", anneeBudget: 2027, depensesChiffrees: true, recettesChiffrees: true };
  assert.equal(contreBudgetComplet(cb, 2027), true);
  assert.equal(contreBudgetComplet({ ...cb, recettesChiffrees: false }, 2027), false);
  assert.equal(contreBudgetComplet({ ...cb, anneeBudget: 2026 }, 2027), false);
  assert.equal(contreBudgetComplet({ ...cb, type: "plateforme" }, 2027), false);
});

test("texte de programme aujourd'hui : plateforme d'abord, sinon contre-budget complet 2027 ; le contre-budget 2026 du RN n'en est pas un", () => {
  const programme = Object.fromEntries(PARTIS.map((p) => [p.court, texteProgramme(p.court, TEXTES, ANNEE_DEBAT)?.type ?? null]));
  assert.deepEqual(programme, {
    LFI: "plateforme", PS: null, Écologistes: null, PCF: null, RN: null, UDR: null, LR: null,
    Renaissance: "plateforme", MoDem: "contreBudget", Horizons: "plateforme",
  });
});

test("un total n'existe que pour un parti qui a un texte de programme, sur une seule année, avec ses mesures hors", () => {
  const textes = [{ id: "pf", parti: "X", type: "plateforme", date: "2026-11-06" }];
  const lignes = [{ mesure: "a", md: 2 }, { mesure: "b", md: 3 }, { mesure: "Impôt plancher de 2 %", md: null }];
  const t = total("X", textes, lignes, 2027);
  assert.equal(t.md, 5);
  assert.equal(t.annee, ANNEE_CHIFFRAGE);
  assert.deepEqual(t.hors, ["Impôt plancher de 2 %"]);
  assert.equal(total("Y", textes, lignes, 2027), null);
});

test("positions : un texte connu, non exclu, du même parti ; une année, un sujet de la liste, un extrait", () => {
  const parId = Object.fromEntries(TEXTES.map((t) => [t.id, t]));
  assert.equal(TEXTES.length, new Set(TEXTES.map((t) => t.id)).size);
  for (const p of POSITIONS) {
    const t = parId[p.texte];
    assert.ok(t, p.texte);
    assert.ok(!t.exclu, `${p.texte} est exclu`);
    assert.equal(t.parti, p.parti);
    assert.ok(p.sujet in SUJETS, p.sujet);
    assert.ok([2024, 2025, 2026].includes(p.annee), String(p.annee));
    assert.ok(p.extrait.length > 3);
  }
  for (const t of TEXTES) {
    assert.match(t.url, /^https:\/\//, t.id);
    assert.match(t.date, /^\d{4}-\d{2}/, t.id);
    assert.ok(PARTIS.some((p) => p.court === t.parti), t.parti);
  }
  assert.deepEqual(TEXTES.filter((t) => t.exclu).map((t) => t.id).sort(), ["am2217-43", "am2790-4", "i3641", "i3692", "i748", "i749"].sort());
});

test("ordre : le parti de la page d'abord, sinon alphabétique", () => {
  const p = ["RN", "LFI", "PS", "Écologistes"].map((court) => ({ court }));
  assert.deepEqual(ordre(p).map((x) => x.court), ["Écologistes", "LFI", "PS", "RN"]);
  assert.deepEqual(ordre(p, "RN").map((x) => x.court), ["RN", "Écologistes", "LFI", "PS"]);
});

test("scrutins : chaque décompte par groupe somme au total publié ; chaque parti a son groupe dans chaque scrutin de sa législature", () => {
  assert.ok(SCRUTINS.length >= 6);
  for (const s of SCRUTINS) {
    for (const k of ["pour", "contre", "abstention"]) {
      const somme = Object.values(s.parGroupe).reduce((t, g) => t + g[k], 0);
      assert.equal(somme, s.total[k], `${s.legislature}/${s.numero} ${k}`);
    }
    for (const p of PARTIS) {
      const g = s.legislature === 17 ? p.groupe : p.groupe16;
      if (g) assert.ok(g in s.parGroupe, `${s.numero} ${g}`);
    }
  }
  const s988 = SCRUTINS.find((s) => s.legislature === 17 && s.numero === 988);
  assert.deepEqual(s988.total, { pour: 288, contre: 54, abstention: 132 });
  assert.equal(s988.parGroupe.RN.abstention, 114);
});
