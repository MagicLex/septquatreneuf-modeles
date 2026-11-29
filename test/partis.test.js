import { test } from "node:test";
import assert from "node:assert/strict";
import { entreeDuGroupe, partisCompares, marge, contreBudgetComplet, texteProgramme, editeurValide, total, ordre, pagesPartis, ANNEE_CHIFFRAGE } from "../models/partis.js";
import { PARTIS, TEXTES, POSITIONS, SUJETS, SCRUTINS, RATTACHEMENTS, ANNEE_DEBAT, CANDIDATS, DIRIGEANTS, PORTRAITS, DESCRIPTIONS } from "../data/partis.js";

const contexte = (p) => ({ candidats: CANDIDATS, groupe: p.groupe });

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

test("texte de programme aujourd'hui : plateforme d'abord, sinon contre-budget complet 2027 ; le contre-budget 2026 du RN n'en est pas un ; sans désignation, la plateforme d'un candidat ne compte pas", () => {
  const programme = Object.fromEntries(PARTIS.map((p) => [p.court, texteProgramme(p.court, TEXTES, ANNEE_DEBAT, contexte(p))?.type ?? null]));
  assert.deepEqual(programme, {
    LFI: "plateforme", PS: "plateforme", Écologistes: "plateforme", PCF: null, RN: "contreBudget", UDR: null, LR: null,
    Renaissance: "plateforme", MoDem: "contreBudget", Horizons: "plateforme",
  });
  const rn = PARTIS.find((p) => p.court === "RN");
  assert.equal(texteProgramme("RN", TEXTES, ANNEE_DEBAT, contexte(rn)).id, "cbRn2027");
  assert.equal(contreBudgetComplet(TEXTES.find((t) => t.id === "cbRn2026"), ANNEE_DEBAT), false);
});

test("un total n'existe que pour un parti qui a un texte de programme, sur une seule année, avec ses mesures hors", () => {
  const textes = [{ id: "pf", parti: "X", type: "plateforme", editeur: "candidat", date: "2026-11-06" }];
  const lignes = [{ mesure: "a", md: 2 }, { mesure: "b", md: 3 }, { mesure: "Impôt plancher de 2 %", md: null }];
  const t = total("X", textes, lignes, 2027, { candidats: { X: { citation: "candidat", designation: { url: "https://x", citation: "candidat de X", lu: "2026-11-29" } } } });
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
    if (p.url) assert.match(p.url, /^https:\/\//);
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

test("éditeur : chaque texte de programme a un éditeur valide ; une plateforme de candidat repose sur sa déclaration ; un groupe compte pour le parti qui le tient", () => {
  for (const p of PARTIS) {
    const t = texteProgramme(p.court, TEXTES, ANNEE_DEBAT, contexte(p));
    if (!t) continue;
    assert.ok(["parti", "candidat", `groupe:${p.groupe}`].includes(t.editeur), `${p.court} ${t.editeur}`);
    if (t.editeur === "candidat") {
      const c = CANDIDATS[p.court];
      assert.match(c.url, /^https:\/\//);
      assert.match(c.lu, /^\d{4}-\d{2}-\d{2}$/);
      assert.match(c.citation, /candidat/i);
      assert.match(c.designation.url, /^https:\/\//);
      assert.match(c.designation.lu, /^\d{4}-\d{2}-\d{2}$/);
    }
  }
  for (const t of TEXTES.filter((t) => ["plateforme", "contreBudget"].includes(t.type))) assert.ok(t.editeur, t.id);
  // Sans déclaration de candidature, la plateforme ne compte pas ; un contre-budget d'un autre groupe non plus.
  // Sans page de désignation, la plateforme d'un candidat ne compte pas (même règle pour Attal et Philippe).
  for (const k of ["Renaissance", "Horizons"]) {
    const p = PARTIS.find((x) => x.court === k);
    assert.equal(texteProgramme(k, TEXTES, ANNEE_DEBAT, contexte(p)).type, "plateforme");
    const sans = { ...CANDIDATS, [k]: { ...CANDIDATS[k], designation: null } };
    assert.equal(texteProgramme(k, TEXTES, ANNEE_DEBAT, { candidats: sans, groupe: p.groupe }), null);
  }
  assert.equal(editeurValide({ editeur: "groupe:DEM" }, "Renaissance", { groupe: "EPR" }), false);
  assert.equal(texteProgramme("MoDem", TEXTES, ANNEE_DEBAT, contexte(PARTIS.find((p) => p.court === "MoDem"))).id, "modem2027");
  assert.ok(DESCRIPTIONS.modem2027.length >= 1);
});

test("pages des partis : une par parti comparé, ordre alphabétique, chemin parti-<slug>.html en ASCII minuscule", () => {
  const pages = pagesPartis(PARTIS, RATTACHEMENTS.groupes);
  assert.deepEqual(pages.map((x) => x.court), ordre(partisCompares(PARTIS, RATTACHEMENTS.groupes)).map((p) => p.court));
  assert.equal(pages.length, 10);
  for (const x of pages) assert.match(x.chemin, /^parti-[a-z]+\.html$/);
  assert.equal(new Set(pages.map((x) => x.slug)).size, pages.length);
  assert.equal(pages.find((x) => x.court === "Écologistes").chemin, "parti-ecologistes.html");
});

test("personne de chaque parti : candidat déclaré, sinon dirigeant, jamais les deux, chacun cité à sa source", () => {
  for (const p of partisCompares(PARTIS, RATTACHEMENTS.groupes)) {
    const c = CANDIDATS[p.court], d = DIRIGEANTS[p.court];
    assert.ok(!(c && d), p.court);
    for (const x of [c, d].filter(Boolean)) {
      assert.match(x.url, /^https:\/\//);
      assert.match(x.lu, /^\d{4}-\d{2}-\d{2}$/);
      assert.ok(x.citation.length > 20 && x.nom.length > 3, p.court);
    }
  }
});

test("candidats : chaque citation dit la candidature ; chaque personne a son genre pour l'accord", () => {
  for (const [k, c] of Object.entries(CANDIDATS)) assert.match(c.citation, /candidat|candidature/i, k);
  for (const x of [...Object.values(CANDIDATS), ...Object.values(DIRIGEANTS)]) assert.ok(["f", "m"].includes(x.genre), x.nom);
});

test("texte de programme : ajouter des candidats sans texte publié par eux ne change aucun parti de rang 1", () => {
  const rang1 = Object.fromEntries(partisCompares(PARTIS, RATTACHEMENTS.groupes).map((p) => [p.court, texteProgramme(p.court, TEXTES, ANNEE_DEBAT, contexte(p))?.id ?? null]));
  assert.deepEqual(rang1, { LFI: "avc2026-economie-ch2", PS: "psProjet2026", "Écologistes": "ecoProg2026", PCF: null, RN: "cbRn2027", UDR: null, LR: null, Renaissance: "attalMesure-aucune-hausse-impot-heritage", MoDem: "modem2027", Horizons: "philippe-programme" });
});

test("portraits : un par parti comparé, rang de la source 1 à 3, chaque source de rang supérieur écartée avec sa raison", () => {
  for (const p of partisCompares(PARTIS, RATTACHEMENTS.groupes)) {
    const x = PORTRAITS[p.court];
    assert.ok(x, p.court);
    assert.match(x.photo, /^portrait-[a-z-]+$/);
    assert.ok([1, 2, 3].includes(x.rang), p.court);
    if (x.rang > 1) assert.ok(x.ecartes.some((e) => e.rang === 1), `${p.court} : source de rang 1 non lue`);
    for (const e of x.ecartes) {
      assert.ok(e.rang < x.rang, p.court);
      assert.match(e.url, /^https:\/\//);
      assert.ok(e.raison.length > 15, p.court);
    }
  }
  assert.equal(new Set(Object.values(PORTRAITS).map((x) => x.photo)).size, Object.keys(PORTRAITS).length);
});
