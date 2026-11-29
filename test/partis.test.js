import { test } from "node:test";
import assert from "node:assert/strict";
import { partiDuGroupe, contreBudgetComplet, texteProgramme, total, ordre, ANNEE_CHIFFRAGE } from "../models/partis.js";
import { SCRUTINS } from "../data/scrutins.js";

test("un groupe est tenu par le parti d'au moins la moitié de ses membres, aucun à égalité", () => {
  assert.equal(partiDuGroupe({ A: 10, B: 9 }), "A");
  assert.equal(partiDuGroupe({ A: 10, B: 10 }), null);
  assert.equal(partiDuGroupe({ A: 6, B: 5, C: 5 }), null);
  assert.equal(partiDuGroupe({ A: 8, B: 5, C: 3 }), "A");
  assert.equal(partiDuGroupe({}), null);
});

test("contre-budget complet : dépenses et recettes chiffrées, même test pour tous", () => {
  assert.equal(contreBudgetComplet({ type: "contreBudget", depensesChiffrees: true, recettesChiffrees: true }), true);
  assert.equal(contreBudgetComplet({ type: "contreBudget", depensesChiffrees: true, recettesChiffrees: false }), false);
  assert.equal(contreBudgetComplet({ type: "plateforme", depensesChiffrees: true, recettesChiffrees: true }), false);
});

test("texte de programme : la plateforme d'abord, sinon le contre-budget complet ; un amendement exclu ne compte jamais", () => {
  const textes = [
    { id: "cb", parti: "X", type: "contreBudget", depensesChiffrees: true, recettesChiffrees: true, date: "2026-10-14" },
    { id: "pf", parti: "X", type: "plateforme", date: "2026-11-06" },
    { id: "cb2", parti: "Y", type: "contreBudget", depensesChiffrees: true, recettesChiffrees: true, date: "2026-10-06" },
    { id: "am", parti: "Z", type: "plateforme", date: "2026-10-01", exclu: "d'appel" },
  ];
  assert.equal(texteProgramme("X", textes).id, "pf");
  assert.equal(texteProgramme("Y", textes).id, "cb2");
  assert.equal(texteProgramme("Z", textes), null);
});

test("un total n'existe que pour un parti qui a un texte de programme, sur une seule année, avec ses mesures hors", () => {
  const textes = [{ id: "pf", parti: "X", type: "plateforme", date: "2026-11-06" }];
  const lignes = [{ mesure: "a", md: 2 }, { mesure: "b", md: 3 }, { mesure: "Impôt plancher de 2 %", md: null }];
  const t = total("X", textes, lignes);
  assert.equal(t.md, 5);
  assert.equal(t.annee, ANNEE_CHIFFRAGE);
  assert.deepEqual(t.hors, ["Impôt plancher de 2 %"]);
  assert.equal(total("Y", textes, lignes), null);
});

test("ordre : le parti de la page d'abord, sinon alphabétique", () => {
  const p = ["RN", "LFI", "PS", "Écologistes"].map((court) => ({ court }));
  assert.deepEqual(ordre(p).map((x) => x.court), ["Écologistes", "LFI", "PS", "RN"]);
  assert.deepEqual(ordre(p, "RN").map((x) => x.court), ["RN", "Écologistes", "LFI", "PS"]);
});

test("scrutins : chaque décompte par groupe somme au total publié (open data de l'Assemblée)", () => {
  assert.ok(SCRUTINS.length >= 6);
  for (const s of SCRUTINS) {
    for (const k of ["pour", "contre", "abstention"]) {
      const somme = Object.values(s.parGroupe).reduce((t, g) => t + g[k], 0);
      assert.equal(somme, s.total[k], `${s.legislature}/${s.numero} ${k}`);
    }
  }
  const s988 = SCRUTINS.find((s) => s.legislature === 17 && s.numero === 988);
  assert.deepEqual(s988.total, { pour: 288, contre: 54, abstention: 132 });
  assert.equal(s988.parGroupe.RN.abstention, 114);
});
