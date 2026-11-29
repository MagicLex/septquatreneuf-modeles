import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { PROGRAMMES, SOURCES, RESTE_RN } from "../data/programmes.js";
import { COFOG_2024, THEMES, TRANSVERSAUX, DEPENSES_FISCALES } from "../data/themes.js";
import { soldeStatique, sur1000 } from "../models/statique.js";
import { simuler, multiplicateurNeutre } from "../models/uniforme.js";
import * as mc from "../models/montecarlo.js";
import { INSTRUMENTS, HORIZONS, BANDE_PIB, TAUX_VIEILLESSE } from "../data/multiplicateurs.js";
import { gainMensuel } from "../models/tva.js";
import * as smic from "../models/smic.js";
import { ENTREES as ENTREES_FISC } from "../data/fiscalite.js";
import { DONNEES as DONNEES_RETRAITES } from "../data/retraites.js";
import * as fp from "../models/fonctionpublique.js";
import * as residuels from "../models/residuels.js";

const { RN, NFP } = PROGRAMMES;
const proche = (a, b, tol = 0.05) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);

test("les totaux sont la somme des postes (principe 1)", () => {
  for (const p of [RN, NFP]) {
    proche(p.depenses.reduce((s, x) => s + x.md, 0), p.depensesMd, 1e-9);
    proche(p.financements.reduce((s, x) => s + x.md, 0), p.financementsMd, 1e-9);
  }
});

test("solde statique : RN 50,2, NFP 160,2", () => {
  proche(soldeStatique(RN), 50.18, 0.005);
  proche(soldeStatique(NFP), 160.15, 0.005);
});

test("multiplicateur unique 1,2 / 0,4 / 45 % : RN 18,6", () => {
  const r = simuler(RN);
  proche(r.dPIB, 70.28, 0.005);
  proche(r.deficit, 18.55, 0.005);
});

test("mêmes hypothèses 1,3 / 0,9 / 39 % : RN 22,8, NFP 68,0", () => {
  const h = { mult: 1.3, multNeg: 0.9, retour: 0.39 };
  proche(simuler(RN, h).deficit, 22.78, 0.005);
  proche(simuler(NFP, h).deficit, 67.96, 0.005);
});

test("le multiplicateur neutre annule bien le déficit", () => {
  for (const p of [RN, NFP]) proche(simuler(p, { mult: multiplicateurNeutre(p) }).deficit, 0, 1e-9);
});

test("ventile 1 000 € de coût RN : 86 immigration, 115 autres, 800 reste, 100 cases", () => {
  const [im, au, re] = sur1000(RN);
  proche(im.euros, 85.7, 0.1);
  proche(au.euros, 114.7, 0.1);
  proche(re.euros, 799.6, 0.1);
  assert.equal(im.cases + au.cases + re.cases, 100);
});

test("TVA énergie : 300 € TTC par mois rendent 36,25 €", () => {
  proche(gainMensuel(), 36.25, 1e-9);
});

test("Smic NFP : une personne seule à temps plein gagne 63,88 € par mois sur 122,05 € de salaire net", () => {
  const g = smic.gainMensuel(smic.NFP_2024);
  proche(g.total, 63.88, 1e-9);
  proche(g.salaireNet, 122.05, 1e-9);
  proche(g.primeActivite, -49, 1e-9);
  proche(g.salaireNet + g.primeActivite + g.rsa + g.aideLogement + g.prestationsFamiliales - g.impotRevenu, g.total, 1e-9);
});

test("Smic NFP : un seul Smic NFP sur le site, 1 600 € net (R3)", () => {
  assert.equal(smic.scenario(smic.NFP_2024).cible.net, 1600);
  assert.equal(ENTREES_FISC.aah.cibleNfp, 1600);
  assert.equal(DONNEES_RETRAITES.smicNFP.net, 1600);
  for (const k of ["programmeNFP", "montaigneSmic", "smicJuin2026", "plafondsLoyers2025"]) assert.ok(SOURCES[k]?.url, k);
});

test("Smic : chaque scénario nomme une cible nette ou brute, sa source et ses mois de 2027 ; aucun scénario par défaut", async () => {
  const cles = Object.keys(smic.SMIC.scenarios);
  assert.ok(cles.includes(smic.NFP_2024));
  for (const k of cles) {
    const s = smic.scenario(k);
    assert.match(k, /^[^:]+:[^:]+$/);
    assert.equal(Object.keys(s.cible).length, 1, k);
    assert.ok(["net", "brut"].includes(Object.keys(s.cible)[0]), k);
    assert.ok(SOURCES[s.source]?.url, `${k} : ${s.source}`);
    if (s.haussePoint) assert.ok(SOURCES[s.haussePoint.source]?.url, `${k} : ${s.haussePoint.source}`);
    else assert.ok(s.pointNonChiffre, k);
    assert.ok(s.moisEnVigueur2027 >= 0 && s.moisEnVigueur2027 <= 12, k);
  }
  assert.equal(smic.scenario(smic.NFP_2024).moisEnVigueur2027, 12);
  const { ENTREES: SE } = await import("../data/smic.js");
  for (const x of SE.sansNiveauNational) for (const t of x.textes) assert.ok(SOURCES[t]?.url, `${x.parti} : ${t}`);
  assert.throws(() => smic.gainMensuel());
  assert.throws(() => smic.scenario("NFP:inconnu"));
});

test("Smic : data/smic-points.json est la sortie de scripts/smic-points.js (point 2027 de chaque texte)", async () => {
  const { texte, SORTIE } = await import("../scripts/smic-points.js");
  assert.equal(readFileSync(SORTIE, "utf8"), texte());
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

test("Monte-Carlo à 3 ans, graine 749 : RN 21,2, NFP 63,8, P(RN < NFP) = 1", () => {
  const r = mc.simuler(PROGRAMMES);
  proche(r.RN.mediane, 21.17, 0.01);
  proche(r.NFP.mediane, 63.81, 0.01);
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

test("budget à 1 000 € : fonctions Insee 2024, recettes 899 € calculées en Md€ (tableau 3.201)", async () => {
  const b = await import("../models/budget.js");
  const p = b.parts(5);
  assert.equal(p.length, 6);
  proche(p.reduce((s, x) => s + x.euros, 0), 1000, 1e-9);
  proche(p[0].euros, 414.54, 0.01);
  proche(b.recettes(), 898.9, 0.05);
  proche(b.versMois(71), 42.5, 0.1);
});

test("recettes pour 1 000 € : série Insee 3.201 de 1995 à 2025, même valeur que le budget pour son année", async () => {
  const b = await import("../models/budget.js");
  const { FRANCE } = await import("../data/programmes.js");
  const s = b.recettesParAn();
  assert.equal(s[0].annee, 1995);
  assert.equal(s.at(-1).annee, 2025);
  assert.equal(s.length, 31);
  proche(s[0].euros, 908.7, 0.05);
  proche(s.at(-1).euros, 911.6, 0.05);
  proche(s.find((x) => x.annee === FRANCE.annee).euros, b.recettes(), 1e-9);
});

test("point d'indice : +1 % coûte 2,171 Md€ en 2023 (fiche d'impact), versants compris", () => {
  const c = fp.cout2023();
  proche(c.E + c.T + c.H, 7.6 / 3.5, 1e-9);
  proche(c.E, 1.0286, 1e-4);
});

test("point d'indice en 2027 : +1 % = 2,449 Md€ (2,405 à 2,475), +10 % NFP = 24,5 Md€", () => {
  const [bas, central, haut] = fp.HYPOTHESES.map((h) => fp.pointIndice2027(h));
  proche(central.total, 2.4493, 1e-4);
  proche(bas.total, 2.4052, 1e-4);
  proche(haut.total, 2.4749, 1e-4);
  proche(central.E + central.T + central.H, central.total, 1e-12);
  assert.ok(bas.total <= central.total && central.total <= haut.total);
  proche(fp.haussePoint(10), 24.49, 0.01);
  assert.equal(NFP.depenses.find((x) => x.poste.startsWith("Point d'indice")).md, 24.5);
});

test("point d'indice : facteurs 2023 à 2027 tirés des données", () => {
  const g = fp.croissance2023a2025();
  proche(g.T, 1.0329 * 1.018, 1e-12);
  proche(fp.assietteCNRACL(), 60, 1e-9);
  proche(fp.mesuresPonctuelles(), 1.0204, 1e-4);
  proche(fp.volume2025a2027().E, (111.4 + 52.8) / (107.0 + 49.2), 1e-12);
  proche(fp.pointIndice2027().r, 1.0287, 1e-4);
});

test("la fiche d'impact inclut les cotisations employeur : elle dépasse 1 % des traitements bruts indexés", () => {
  const p = fp.pointIndice2027("bas");
  assert.ok(p.T + p.H > fp.borneBrutTH(), `${p.T + p.H} ≤ ${fp.borneBrutTH()}`);
  proche(fp.borneBrutTH(), 0.824, 0.001);
});

test("classes sous 19 élèves : 67 967 postes et 5,51 Md€ (3,68 à 10,70)", () => {
  const [bas, central, haut] = fp.HYPOTHESES.map((h) => fp.classes(h));
  assert.equal(Math.round(central.postes.elementaire), 14337);
  assert.equal(Math.round(central.postes.college), 53630);
  assert.equal(Math.round(central.total), 67967);
  proche(central.md, 5.51, 0.005);
  proche(bas.md, 3.68, 0.005);
  proche(haut.md, 10.7, 0.005);
  assert.equal(Math.round(haut.postes.preelementaire), 11046);
  assert.equal(Math.round(haut.postes.lyceeGT), 52875);
  assert.equal(NFP.depenses.find((x) => x.poste.startsWith("Classes")).md, 5.5);
});

test("coûts unitaires 2027 : enseignant 77 222 € et 82 022 €, +1 % enseignants 0,637 Md€, 10 000 soignants 0,521 Md€", () => {
  proche(fp.coutEnseignant("premier"), 77222, 1);
  proche(fp.coutEnseignant("second"), 82022, 1);
  proche(fp.unPourCentEnseignants(), 0.637, 0.001);
  proche(fp.dixMilleSoignants(), 0.521, 0.001);
});

test("résidus R1 : RN sans reste (32,3 moins ses 19 postes sortis laisse 0,19, arrondi, G1), immigration 8 moins 3,8, 2,6 et 1,2, autres économies 4,4 moins 3,6 et 0,7 ; NFP sans reste, ses postes Montaigne font 29 à 0,02 près", () => {
  assert.equal(RN.depenses.filter((x) => x.residuel).length, 0);
  proche(RESTE_RN, 0.19, 1e-9);
  const residus = RN.financements.filter((x) => x.residuel);
  assert.deepEqual(residus.map((x) => [x.poste, x.md]), [["Restrictions liées à l'immigration", 0.4], ["Autres économies", 0.1]]);
  assert.equal(NFP.depenses.filter((x) => x.residuel).length, 0);
  const listeMontaigne = NFP.depenses.filter((x) => x.immigration || x.modele === "residuels" || x.source === "montaigneNFPmicro");
  // Écart : arrondis de la liste (28,99) et la ligne transports, 1,2 dans la liste, 0,49 + 0,70 dans sa méthode.
  proche(listeMontaigne.reduce((s, x) => s + (x.mdMontaigne ?? x.md), 0), 29, 0.02);
});

test("restes NFP 2027 : APL 1,63, logements 1,74 (1,41 à 2,62), PTZ 0,75 (0,04 à 1,21), RLS 0,88, VSS 2,04 (à 2,53), TVA transports 0,89, musées 0,34 Md€", () => {
  const R = residuels.mesuresNFP();
  const pins = { apl: [1.635, 1.635, 1.668], logements: [1.409, 1.736, 2.618], ptz: [0.038, 0.746, 1.209], rls: [0.882, 0.882, 1.13], vss: [2.038, 2.038, 2.529], transportsTva: [0.524, 0.892, 0.892], musees: [0.312, 0.341, 0.351] };
  for (const [k, [b, c, h]] of Object.entries(pins)) {
    proche(R[k].bas, b, 0.001); proche(R[k].central, c, 0.001); proche(R[k].haut, h, 0.001);
    assert.ok(R[k].bas <= R[k].central && R[k].central <= R[k].haut, k);
  }
  // Coût d'un PTZ : avantage de taux 2024 du compte du logement sur le nombre de prêts 2024, porté en 2027.
  proche(R.ptz.coutPret, 27769, 1);
  for (const x of NFP.depenses.filter((x) => x.modele === "residuels")) assert.equal(x.md, Math.round(R[x.residu].central * 10) / 10, x.poste);
});

test("restes RN 2027 : prisons 0, carte Vitale 0,19 (0,11 à 0,41), assurance chômage 0 Md€", () => {
  const R = residuels.mesuresRN();
  const pins = { prisons: [0, 0, 0], carteVitale: [0.107, 0.187, 0.41], chomage: [0, 0, 0] };
  for (const [k, [b, c, h]] of Object.entries(pins)) {
    proche(R[k].bas, b, 0.001); proche(R[k].central, c, 0.001); proche(R[k].haut, h, 0.001);
    assert.ok(R[k].bas <= R[k].central && R[k].central <= R[k].haut, k);
  }
  for (const x of RN.depenses.filter((x) => x.modele === "residuels")) assert.equal(x.md, Math.round(R[x.residu].central * 10) / 10, x.poste);
});

test("restes RN : PTZ du 3e enfant à 12,6 hors des 85 Md€ de Montaigne (G1), huit postes sans paramètre ou sans base au chiffre Montaigne", () => {
  const ptz = RN.depenses.find((x) => x.residu === "ptz3");
  assert.ok(ptz.chiffreMontaigne && ptz.md === 12.6);
  const M = RN.depenses.filter((x) => x.chiffreMontaigne && x.residu && x.residu !== "ptz3");
  assert.deepEqual(M.map((x) => x.residu), ["enseignants", "hausses10", "apprentissage", "isJeunes", "police", "cantines", "etudiantsMedecine", "importations"]);
  for (const x of [ptz, ...M]) assert.ok(!x.modele && SOURCES[x.source], x.poste);
});

test("restes NFP : chaque poste sans paramètre porte le chiffre Montaigne, affiché comme tel", () => {
  const M = NFP.depenses.filter((x) => x.source === "montaigneNFPmicro");
  assert.equal(M.length, 12);
  for (const x of M) assert.ok(x.chiffreMontaigne && !x.modele, x.poste);
  // La gratuité ciblée garde la part Montaigne de sa ligne (1,2 = TVA 0,49 + gratuité 0,70).
  proche(M.find((x) => x.poste.startsWith("Gratuité ciblée")).md, 0.702, 0.001);
});
test("fiscalité 2027 : TVA énergie 14,9, AAH 10,2, flat tax 11,1, IR 14 tranches 4,05 (bas −8,78), IR avant 30 ans 5,0, part du 2e enfant 3,25, AF aux Français 1,68, accise 5,3, successions RN 0,96 et NFP −1,08, ISF 5,39, CVAE 4,11, Dutreil 1,39, demi-part des veuves 1,10, épargne salariale 4,0, heures supplémentaires 3,42, dividendes 12,81, surcotisation 0,50, CSG progressive −43,06, médecins en cumul 0,30 (0,26 à 0,34) Md€, fourchettes ordonnées", async () => {
  const { MESURES, FISCALITE } = await import("../models/fiscalite.js");
  proche(MESURES.tvaEnergie.central, 14.89, 1e-9);
  proche(MESURES.aahSmicNfp.central, 10.15, 1e-9);
  proche(MESURES.finFlatTax.central, 11.1, 1e-9);
  proche(MESURES.ir14Tranches.central, 4.05, 1e-9);
  proche(MESURES.ir14Tranches.bas, -8.78, 1e-9);
  proche(MESURES.irMoins30.central, 5.0, 1e-9);
  proche(MESURES.part2eEnfant.central, 3.25, 1e-9);
  proche(MESURES.afFrancais.central, 1.68, 1e-9);
  proche(MESURES.acciseElectricite.central, 5.3, 1e-9);
  proche(MESURES.successionsRn.central, 0.96, 1e-9);
  proche(MESURES.successionsNfp.central, -1.08, 1e-9);
  proche(MESURES.isfClimat.central, 5.39, 1e-9);
  proche(MESURES.cvae.central, 4.11, 1e-9);
  proche(MESURES.dutreil.central, 1.39, 1e-9);
  proche(MESURES.demiPartVeuves.central, 1.1, 1e-9);
  proche(MESURES.partageValeur.central, 4.0, 1e-9);
  proche(MESURES.heuresSup.central, 3.42, 1e-9);
  proche(MESURES.dividendesCotisations.central, 12.81, 1e-9);
  proche(MESURES.surcotisation.central, 0.5, 1e-9);
  proche(MESURES.csgProgressive.central, -43.06, 1e-9);
  proche(MESURES.medecinsCumul.central, 0.3, 1e-9);
  proche(MESURES.medecinsCumul.bas, 0.26, 1e-9);
  proche(MESURES.medecinsCumul.haut, 0.34, 1e-9);
  for (const [k, m] of Object.entries(MESURES)) assert.ok(m.bas <= m.central && m.central <= m.haut, k);
  proche(MESURES.aahSmicNfp.aah2027 + MESURES.aahSmicNfp.gainMensuel, 1600, 0.011);
  const pin = readFileSync(new URL("../openfisca/requirements.txt", import.meta.url), "utf8");
  assert.ok(pin.includes(`openfisca-france==${FISCALITE.openfiscaFrance}`), "data/fiscalite.json vient de la version épinglée");
});

test("un coût net n'est jamais un financement : la part encaissée ρ ne le réduit pas", () => {
  for (const p of [RN, NFP]) assert.ok(p.financements.every((f) => f.md >= 0), p.court);
  const succ = NFP.depenses.find((x) => x.fiscalite === "successionsNfp");
  assert.ok(succ?.coutNet && succ.md > 0);
  const sansRho = mc.simuler(PROGRAMMES, { realisationMin: 1 });
  const avecRho = mc.simuler(PROGRAMMES, { realisationMin: 0 });
  const seulement = { ...PROGRAMMES, NFP: { ...NFP, financements: [] } };
  assert.equal(mc.simuler(seulement, { realisationMin: 1 }).NFP.mediane, mc.simuler(seulement, { realisationMin: 0 }).NFP.mediane);
  assert.ok(avecRho.NFP.mediane > sansRho.NFP.mediane);
});

test("fiscalité : les postes chiffrés par 749 portent le chiffre du modèle", async () => {
  const { MESURES } = await import("../models/fiscalite.js");
  const postes = [...RN.depenses, ...RN.financements, ...NFP.depenses, ...NFP.financements].filter((x) => x.fiscalite);
  assert.equal(postes.length, 21);
  for (const x of postes) assert.equal(x.md, x.coutNet ? -MESURES[x.fiscalite].central : MESURES[x.fiscalite].central);
  for (const x of postes) assert.equal(x.modele, "fiscalite");
});

test("budget par thème : les groupes COFOG 2024 font les fonctions et le total Insee", () => {
  const { groupes, fonctions, total } = COFOG_2024;
  for (const [f, md] of Object.entries(fonctions)) {
    proche(Object.entries(groupes).filter(([g]) => g.startsWith(`${f}.`)).reduce((s, [, x]) => s + x, 0), md, 0.002);
  }
  proche(Object.values(groupes).reduce((s, x) => s + x, 0), total, 0.002);
  assert.equal(Object.keys(groupes).length, 69);
});

test("budget par thème : chaque groupe COFOG est dans un seul thème, les thèmes font 1 000 €", async () => {
  const b = await import("../models/budget.js");
  const tous = THEMES.flatMap((t) => t.groupes);
  assert.equal(new Set(tous).size, tous.length);
  assert.deepEqual([...tous].sort(), Object.keys(COFOG_2024.groupes).sort());
  const t = b.themes();
  proche(t.reduce((s, x) => s + x.euros, 0), 1000, 1e-9);
  const e = Object.fromEntries(t.map((x) => [x.nom, x.euros]));
  proche(e["Vieillesse et survivants"], 258.74, 0.01);
  proche(e["Santé"], 156.21, 0.01);
  proche(e["Intérêts de la dette"], 35.21, 0.01);
  proche(e["Défense"], 32.42, 0.01);
  proche(e["Chômage"], 29.02, 0.01);
  proche(e["Police, justice, prisons"], 26.42, 0.01);
});

test("budget par thème : postes transversaux et dépenses fiscales sur 1 000 € de dépense publique", async () => {
  const b = await import("../models/budget.js");
  const e = Object.fromEntries(b.transversaux().map((x) => [x.nom, x]));
  proche(e["Ukraine"].euros, 0.538, 0.0005);
  proche(e["Immigration et asile"].euros, 2.0, 0.005);
  proche(e["Immigration et asile"].large.euros, 4.67, 0.005);
  proche(e["Contribution à l'Union européenne"].euros, 13.32, 0.005);
  proche(e["Énergie"].euros, 3.41, 0.005);
  proche(e["Aides aux entreprises"].euros, 34.5, 0.005);
  proche(b.depensesFiscales().euros, 53.48, 0.005);
});

test("budget par thème : chaque chiffre cité a sa source (principe 2)", () => {
  const cles = [
    ...THEMES.flatMap((t) => t.debat.map((d) => d.source)),
    ...TRANSVERSAUX.flatMap((t) => [t.source, t.large?.source, t.perimetresSource]),
    DEPENSES_FISCALES.source,
  ].flat().filter(Boolean);
  for (const k of cles) assert.ok(SOURCES[k]?.titre && SOURCES[k]?.url, `source manquante : ${k}`);
});

test("retraites : revalorisation égale aux salaires, écart d'indexation nul", async () => {
  const r = await import("../models/retraites.js");
  proche(r.ecartIndexation([0.02, 0.01, 0.03], [1.02, 1.01, 1.03]), 0, 1e-12);
  proche(r.ecartIndexation([0.03], [1.01]), 0.0198, 0.0001);
});

test("retraites : cible du minimum contributif = 1 600 € nets du Smic NFP, bruts au taux plein 9,1 %", async () => {
  const r = await import("../models/retraites.js");
  proche(r.cibleMico(), 1600 / 0.909, 1e-9);
  proche(r.cibleMico(), 1760.2, 0.05);
});

test("retraites : données de la réforme de 2023 (étude d'impact 3,3 / 5,3 / 7,5, 17,7 en 2030) et 2027 entre tendance et interpolation", async () => {
  const { DONNEES: D } = await import("../data/retraites.js");
  assert.deepEqual(D.reforme2023.rendements, { 2024: 3.3, 2025: 5.3, 2026: 7.5, 2030: 17.7 });
  const r27 = D.reforme2023.rendement2027;
  assert.ok(r27.bas >= 7.5 + (7.5 - 3.3) / 2 - 1e-9 && r27.central <= 7.5 + (17.7 - 7.5) / 4 + 1e-9);
});

test("retraites : abaque du COR, 0,2 point de PIB pour 0,3 an d'âge moyen, cohérent avec la Drees à 15 % près", async () => {
  // Drees : 60 à 62 ans vaut 0,52 point de PIB en 2030 ; COR 2015 (doc. 13, 27 mai 2015) : +11 mois femmes, +6 mois hommes.
  const { DONNEES: D } = await import("../data/retraites.js");
  const parAnDrees = D.reforme2010.age62[2030] / ((11 + 6) / 2 / 12);
  const parAnCOR = 0.2 / 0.3;
  assert.ok(Math.abs(parAnDrees / parAnCOR - 1) < 0.15, `${parAnDrees} contre ${parAnCOR}`);
});

test("retraites 2027, Md€ pour les finances publiques : RN 8,7, NFP 59,1, indexation 6,3 ; ω et emploi de 2023 hors fourchette (principe 11)", async () => {
  const r = (await import("../models/retraites.js")).mesures();
  proche(r.RN.financesPubliques.central, 8.72, 0.01);
  proche(r.RN.financesPubliques.bas, 3.16, 0.01);
  proche(r.RN.financesPubliques.haut, 17.94, 0.01);
  proche(r.RN.systeme.central, 7.92, 0.01);
  proche(r.RN.systeme.haut, 13.75, 0.01);
  proche(r.NFP.financesPubliques.central, 59.09, 0.01);
  proche(r.RN.sensibilites.omega, -DONNEES_RETRAITES.autresDepenses.part * DONNEES_RETRAITES.carrieresLongues.partAvant20.central * (await import("../models/retraites.js")).r10(["age62", "duree2014"]).central, 1e-9);
  proche(r.NFP.sensibilites.omega, -DONNEES_RETRAITES.autresDepenses.part * (await import("../models/retraites.js")).r10().central, 1e-9);
  proche(r.NFP.sensibilites.emploi2023, 1.01, 0.01);
  proche(r.NFP.systeme.central, 52.82, 0.01);
  proche(r.NFPindexation.financesPubliques.central, 6.34, 0.01);
  proche(r.NFPindexation.cumul2025a2027, 8.49, 0.01);
  for (const k of ["RN", "NFP", "NFPindexation"]) {
    const x = r[k].financesPubliques;
    assert.ok(x.bas <= x.central && x.central <= x.haut);
  }
});

test("retraites : part RN avant 20 ans des générations 2027 (Cnav 10 à 15 %, SRE 19,8 % pour 1965)", () => {
  const D = DONNEES_RETRAITES;
  assert.deepEqual(D.carrieresLongues.partAvant20, { bas: 0.1, central: 0.125, haut: 0.198 });
  assert.equal(D.carrieresLongues.partAvant20.haut, D.carrieresLongues.sreParGeneration[1965]);
});

test("retraites : durée à 160 trimestres, terme de la Cour au haut de fourchette RN seulement", async () => {
  const r = await import("../models/retraites.js");
  const D = DONNEES_RETRAITES;
  assert.deepEqual(D.dureeRN.cour2035, { A: 3.1, B: 0.8, C: 3.2 });
  assert.deepEqual(D.dureeRN.depenses2027Md2024, { bas: 0.8, central: 0.95, haut: 1.1 });
  const d = r.dureeRNHaut();
  const p = D.revalorisation[2025] * D.revalorisation[2026] * D.revalorisation[2027].haut;
  proche(d.systeme, (11 / 4) * 1.1 * p, 1e-9);
  proche(d.financesPubliques, d.systeme * (1 + 3.2 / 3.1), 1e-9);
  proche(d.sensibiliteOmega, d.systeme * (1 - D.autresDepenses.part + 3.2 / 3.1), 1e-9);
  const m = r.mesures().RN;
  const a = r.dureeAutres().systeme;
  proche(m.systeme.central, r.abrogationRN().central + a.central, 1e-12);
  proche(m.systeme.bas, r.abrogationRN(false).bas, 1e-12);
  proche(m.systeme.haut, r.abrogationRN().haut + d.systeme + a.haut, 1e-12);
});

test("retraites : 42 annuités pour les autres, de 169 à 168 trimestres (Cour, graphique 38, DAR − 1 trimestre)", async () => {
  const r = await import("../models/retraites.js");
  const D = DONNEES_RETRAITES;
  const d = D.dureeAutres;
  const q = D.courTrimestre;
  assert.equal(d.trimestresLoi, 169);
  assert.equal(d.trimestresRN, 168);
  assert.deepEqual(q.solde2027Md2024, { bas: 0.35, central: 0.41, haut: 0.45 });
  // Lecture contrôlée par la Cour, p. 95 : un trimestre fait « de l'ordre de quatre fois » moins qu'un an,
  // et le milliard n'est atteint « à la baisse en 2034 seulement ».
  const ratio = (D.dureeRN.cour2035.A + D.dureeRN.cour2035.B) / q.solde2035Md2024;
  assert.ok(ratio > 3 && ratio < 5, `ratio ${ratio}`);
  assert.ok(q.solde2027Md2024.haut < 1);
  const p = (r27) => D.revalorisation[2025] * D.revalorisation[2026] * r27;
  const s = D.carrieresLongues.partAvant20;
  const x = r.dureeAutres();
  proche(x.systeme.central, (1 - s.central) * 1 * 0.41 * p(D.revalorisation[2027].central), 1e-12);
  proche(x.systeme.haut, (1 - s.bas) * 1 * 0.45 * p(D.revalorisation[2027].haut), 1e-12);
  // ω = 0 dans la fourchette (règle R4, expost-pensions-r2) ; ω de 2010 en sensibilité.
  proche(x.financesPubliques.central, x.systeme.central * (1 + 3.2 / 3.9), 1e-12);
  proche(x.financesPubliques.haut, x.systeme.haut * (1 + 3.2 / 3.9), 1e-12);
  proche(x.sensibiliteOmega.central, x.systeme.central * (1 - D.autresDepenses.part + 3.2 / 3.9), 1e-12);
  d.trimestresLoi = 170;
  try {
    proche(r.dureeAutres().systeme.central, 2 * x.systeme.central, 1e-12);
  } finally {
    d.trimestresLoi = 169;
  }
});

test("retraites : NFP 40 annuités, bas 0, centre un an · Δq / 4, haut un trimestre · Δq (Cour, r3)", async () => {
  const r = await import("../models/retraites.js");
  const D = DONNEES_RETRAITES;
  assert.deepEqual(D.dureeNFP.trimestres2014, { 1965: 169, 1966: 169, 1967: 170 });
  assert.equal(D.dureeNFP.trimestresNFP, 160);
  const { A, B, C } = D.dureeRN.cour2035;
  const un = r.trimestreSurUnAn();
  proche(un, (0.95 * (A + B)) / A / 4, 1e-12);
  // Un an fait un peu moins que quatre trimestres : l'échelle d'un an est sous la lecture d'un trimestre.
  assert.ok(un < D.courTrimestre.solde2027Md2024.central);
  const p = (r27) => D.revalorisation[2025] * D.revalorisation[2026] * r27;
  const x = r.dureeNFP();
  assert.equal(x.systeme.bas, 0);
  assert.equal(x.financesPubliques.bas, 0);
  proche(x.systeme.central, 9 * un * p(D.revalorisation[2027].central), 1e-12);
  proche(x.systeme.haut, 10 * 0.45 * p(D.revalorisation[2027].haut), 1e-12);
  proche(x.financesPubliques.central, x.systeme.central * (1 + C / (A + B)), 1e-12);
  proche(x.sensibiliteOmega.central, x.systeme.central * (1 - D.autresDepenses.part + C / (A + B)), 1e-12);
  const m = r.mesures().NFP;
  proche(m.financesPubliques.central - m.composantes.fpAge.central - m.composantes.mico.central - m.composantes.aspa.central - m.composantes.rsa.central, x.financesPubliques.central, 1e-9);
  // Même fonction que le terme RN : effetDuree(1, 1 − s) redonne dureeAutres.
  const s = D.carrieresLongues.partAvant20;
  proche(r.effetDuree(1, { bas: 1 - s.haut, central: 1 - s.central, haut: 1 - s.bas }).systeme.central, r.dureeAutres().systeme.central, 1e-12);
});

test("retraites : mesures() écrit en quatre appels de cout() redonne exactement les résultats de 2024", async () => {
  const r = await import("../models/retraites.js");
  // Sortie de mesures() avant cout(), modèles 939d8ac, écrite par JSON (un double s'y relit à l'identique).
  const avant = JSON.parse(readFileSync(new URL("./retraites-2024.json", import.meta.url), "utf8"));
  assert.deepEqual(JSON.parse(JSON.stringify(r.mesures())), avant);
});

test("retraites, partis d'aujourd'hui : loi de 2027 (Cnav 2026-07), 62 ans 9 mois et 170 trimestres", () => {
  assert.deepEqual(DONNEES_RETRAITES.loi2027, { ageLegal: 62.75, trimestres: 170 });
  assert.deepEqual(DONNEES_RETRAITES.plfss2027Reforme2023, { initial: 1.8, suspension: 1.0, net: 0.8 });
});

test("retraites, partis d'aujourd'hui : une ligne par clé, textes de data/partis.js, fourchettes ordonnées, hors avec raison", async () => {
  const { TEXTES } = await import("../data/partis.js");
  const l = (await import("../models/retraites.js")).lignesPartis();
  assert.equal(new Set(l.map((x) => x.cle)).size, l.length);
  for (const x of l) {
    for (const t of x.textes ?? [x.texte]) assert.ok(TEXTES.some((y) => y.id === t), `texte inconnu : ${t}`);
    if (x.md == null) assert.ok(x.raison, x.cle);
    else for (const k of ["systeme", "financesPubliques"]) assert.ok(x[k].bas <= x[k].central && x[k].central <= x[k].haut, x.cle);
  }
  assert.deepEqual(l.filter((x) => x.md == null).map((x) => x.mesure), [
    "Retraites agricoles à 85 % du Smic",
    "Indexation différenciée des pensions",
    "Sous-indexer les hautes retraites",
    "Retraite à la durée de cotisation",
    "Réparation du système de retraites actuel",
  ]);
});

test("retraites, partis d'aujourd'hui 2027, Md€ pour les finances publiques (bas, centre, haut)", async () => {
  const l = (await import("../models/retraites.js")).lignesPartis();
  const attendu = {
    "LFI:avc2026-secu-ch1:Retraite à 60 ans pour 40 annuités": [3.62, 37.28, 41.2],
    "LFI:avc2026-secu-ch1:Pension d'une carrière complète au Smic": [9.42, 16.33, 22.47],
    "LFI:avc2026-secu-ch1:Minimum vieillesse au seuil de pauvreté": [2.25, 2.25, 2.27],
    "PS:psProjet2026:Âge légal à 62 ans": [3.62, 4.07, 4.65],
    "PS:psProjet2026:Durée de 43 annuités": [-1.73, -0.79, 0],
    "Écologistes:ecoProg2026:Retraite à 62 ans": [3.62, 4.07, 4.65],
    "Écologistes:ecoProg2026:Minimum contributif et Aspa au seuil de pauvreté": [0, 12.31, 18.47],
    "Écologistes:ecoProg2026:Cotisations vieillesse +0,2 point par an": [-5.71, -3.46, -1.17],
    "Renaissance:attalMesure-zero-deficit-2037:Année blanche en 2028": [0, 0, 0],
    "Horizons:philippe-retraites:Retraite à 65 ans et 45 ans de cotisation": [-3.06, -2.89, -2.47],
    // RN : PPL n° 284, 62 ans et 168 trimestres (règle G1 de rn-today-design-r1) ; le 1,9 Md€ du parti n'entre pas.
    "RN:cbRn2027:Réforme des retraites de Marine Le Pen": [4.96, 5.65, 6.37],
    "MoDem:modem2027:Année blanche sur les pensions en 2027": [-6.51, -6.51, -5.63],
    // Fin de l'indexation automatique : coefficient 1 sans vote (modem2769) ; en 2027, l'année blanche le fixe déjà.
    "MoDem:modem2027:Fin de l'indexation automatique des pensions": [0, 0, 0],
  };
  const chiffrees = l.filter((x) => x.md != null);
  assert.deepEqual(chiffrees.map((x) => x.cle), Object.keys(attendu));
  for (const x of chiffrees) {
    const [b, c, h] = attendu[x.cle];
    proche(x.financesPubliques.bas, b, 0.005);
    proche(x.financesPubliques.central, c, 0.005);
    proche(x.financesPubliques.haut, h, 0.005);
    assert.equal(x.md, x.financesPubliques.central);
  }
});

test("retraites, règles de pensions-partis-design : premier pas (G8), deux lectures (G9, G10), relèvement (G2), 10 trimestres (condition)", async () => {
  const r = await import("../models/retraites.js");
  const D = DONNEES_RETRAITES;
  const l = Object.fromEntries(r.lignesPartis().map((x) => [x.mesure, x]));
  const p = (r27) => D.revalorisation[2025] * D.revalorisation[2026] * r27;
  // G8 : LFI, « puis abaisser » ; le bas est l'abrogation seule (R23), le centre 60 ans et 160 trimestres.
  const lfi = l["Retraite à 60 ans pour 40 annuités"];
  assert.equal(lfi.systeme.bas, r.r23().bas);
  proche(lfi.systeme.central, r.r23().central + r.r10(["age62"]).central + 10 * r.trimestreSurUnAn() * p(D.revalorisation[2027].central), 1e-9);
  // Condition : 10 trimestres, au-delà des simulations de la Cour (un trimestre, un an) ; par trimestre, le haut est
  // la lecture d'un trimestre, le centre l'an ramené au trimestre : aucune droite prolongée.
  proche(lfi.composantes.duree0.systeme.haut, 10 * D.courTrimestre.solde2027Md2024.haut * p(D.revalorisation[2027].haut), 1e-9);
  assert.deepEqual(r.c27Plusieurs(), { bas: Math.min(D.courTrimestre.solde2027Md2024.bas, r.trimestreSurUnAn()), central: r.trimestreSurUnAn(), haut: D.courTrimestre.solde2027Md2024.haut });
  // G8 sans premier pas énoncé : Écologistes, bas 0.
  assert.equal(l["Minimum contributif et Aspa au seuil de pauvreté"].systeme.bas, 0);
  // G9 : PS 43 annuités, 172 trimestres dès 2027 (Δq = −2) ou la trajectoire de la loi (Δq = 0).
  const ps = l["Durée de 43 annuités"];
  assert.equal(ps.systeme.haut, 0);
  proche(ps.systeme.bas, r.effetDuree(-2, 1).systeme.bas, 1e-12);
  // G10 : uniquement la patronale déplafonnée, ou toutes les cotisations vieillesse ; les deux lectures sont les bornes.
  const a = r.cotisations(0.2);
  const t = r.cotisationsToutes(0.2);
  const eco = l["Cotisations vieillesse +0,2 point par an"].financesPubliques;
  proche(eco.haut, -a.bas, 1e-12);
  proche(eco.bas, -t.haut, 1e-12);
  proche(eco.central, -(a.central + t.central) / 2, 1e-12);
  // Toutes les cotisations, au centre (a = 1, θ = 0, θ lié = 1) : patronale + salariale déplafonnées, plus plafonnées
  // au rapport 6,3 / 7,3, la patronale plafonnée nette des prélèvements perdus.
  const m = (0.2 / 100) * D.cotisations.masse2025 * (1 + D.salaires.smpt2026) * (1 + D.salaires.smpt2027.central);
  proche(t.central, m * (2 + (6.3 / 7.3) * (2 - D.prelevementsHorsRetraite.taux.central)), 1e-9);
  // G2 et règle croisée : Horizons, 9 trimestres d'âge en dix ans ; bas 1/10, centre et haut un trimestre (loi de 2023).
  const h = r.relevement(65, 10);
  assert.deepEqual(h.trimestres, { bas: 0.9, central: 1, haut: 1 });
  proche(h.systeme.central, -1 * (7.5 - 3.3) / 2, 1e-12);
  assert.deepEqual(r.progressif(170 - 180, 10, 1), { bas: -1, central: -1, haut: -1 });
  // MoDem : coefficient 1 en 2027 au lieu de la revalorisation légale.
  proche(l["Année blanche sur les pensions en 2027"].systeme.central, D.indexation.masse2027.central * (1 / D.revalorisation[2027].central - 1), 1e-9);
});

test("RN 2027 (cbRn2027) : AME, RSA et carte Vitale sur les fonctions de 2024 ; audiovisuel sans Arte, 0 au bas ; économies en négatif", async () => {
  const e = await import("../models/economiesrn.js");
  const { DONNEES: E } = await import("../data/economiesrn.js");
  const l = Object.fromEntries(e.lignesPartis().map((x) => [x.mesure, x.financesPubliques]));
  const neg = (x) => ({ bas: -x.haut, central: -x.central, haut: -x.bas });
  assert.deepEqual(l["AME remplacée par l'AMU"], neg(e.ame()));
  assert.deepEqual(l["Prestations de solidarité réservées après 5 ans de travail"], neg(e.rsa()));
  const a = l["Privatisation de l'audiovisuel public"];
  const sansArte = Object.values(E.audiovisuel.perimetre).reduce((t, x) => t + x, 0) - E.audiovisuel.perimetre.arteFrance;
  proche(a.bas, -sansArte / 1000, 1e-12);
  assert.equal(a.haut, 0);
  proche(a.central, -3.21141, 1e-9);
  // La ligne de 2024 ne bouge pas.
  proche(e.audiovisuel().central, 3.50952, 1e-9);
  assert.deepEqual(residuels.lignesPartis().map((x) => x.financesPubliques), [residuels.prisons2027(), residuels.carteVitale()]);
  // Prisons (G4) : place nette à 0,27 M€ (coût moyen de la Cour) au bas, 1 266 / 3 814 au haut ; 14 529 ou 30 000 places ;
  // 94,2 / 5 700 au bas, 1/7 au centre et au haut.
  const { DONNEES: DRes } = await import("../data/residuels.js");
  proche(DRes.prisons2027.depenses / DRes.prisons2027.placesNettes, 0.332, 0.0005);
  const p = residuels.prisons2027();
  proche(p.bas, 0.068, 0.0005);
  proche(p.central, 1.003, 0.0005);
  proche(p.haut, 1.491, 0.0005);
});

test("économies RN : entrées citées (Drees 12 218, Cnaf 15,6 %, AME 1 340 et 1 137,3, hôpital 61,5 %, audiovisuel hors France Médias Monde 3 509,52)", async () => {
  const { DONNEES: E } = await import("../data/economiesrn.js");
  assert.equal(E.rsa.depenses2023, 12218);
  assert.deepEqual(E.rsa.autres2023, { primeActivite: 10545, ass: 1727 });
  assert.equal(E.rsa.partHorsUE, 0.156);
  assert.equal(E.pib2023, 2822.5);
  assert.equal(E.ame.droitCommun2025, 1340);
  assert.equal(E.ame.credits2027, 1137.3);
  assert.equal(E.ame.partGardee.central, 0.615);
  assert.deepEqual(E.audiovisuel.perimetre, { franceTelevisions: 2378.65, radioFrance: 645.6, arteFrance: 298.11, ina: 102.92, tv5Monde: 84.24 });
  // Sénat, PLF 2027 : total 3 816,51 M€ moins France Médias Monde 306,98, au centime d'arrondi près.
  proche(Object.values(E.audiovisuel.perimetre).reduce((t, x) => t + x, 0), 3816.51 - E.audiovisuel.franceMediasMonde, 0.011);
  assert.ok(!("franceMediasMonde" in E.audiovisuel.perimetre));
});

test("économies RN 2027 : RSA 1,59, AME 0,54, audiovisuel hors France Médias Monde 3,51 Md€, fourchettes ordonnées", async () => {
  const m = await import("../models/economiesrn.js");
  const { DONNEES: E } = await import("../data/economiesrn.js");
  const r = m.mesures();
  const rsa27 = (E.rsa.depenses2023 * DONNEES_RETRAITES.pib.md2027) / E.pib2023 / 1000;
  proche(r.rsa.central, rsa27 * 0.156 * 0.75, 1e-9);
  proche(r.rsa.bas, rsa27 * 0.156 * 0.5, 1e-9);
  proche(r.ame.central, (m.ame2027() * (1 - 0.615)) / 1000, 1e-9);
  proche(r.ame.bas, (1137.3 * 0.2) / 1000, 1e-9);
  proche(r.audiovisuel.central, 3.50952, 1e-9);
  proche(r.audiovisuel.bas, 3.50952 / 2, 1e-9);
  proche(r.rsa.central, 1.59, 0.005);
  proche(r.rsa.haut, 4.24, 0.005);
  proche(r.ame.central, 0.54, 0.005);
  for (const x of Object.values(r)) assert.ok(x.bas <= x.central && x.central <= x.haut);
});

test("économies RN : lignes de programmes.js = modèle, chiffres Montaigne étiquetés, allocations familiales non comptées deux fois", async () => {
  const r = (await import("../models/economiesrn.js")).mesures();
  const f = PROGRAMMES.RN.financements;
  for (const [k, poste] of [["rsa", "RSA réservé aux étrangers ayant 5 ans de travail"], ["ame", "AME remplacée par une aide d'urgence vitale"], ["audiovisuel", "Privatisation de l'audiovisuel public hors France Médias Monde"]]) {
    const l = f.find((x) => x.poste === poste);
    assert.equal(l.modele, "economiesrn");
    proche(l.md, r[k].central, 0.05);
  }
  assert.deepEqual(f.filter((x) => x.chiffreMontaigne).map((x) => [x.poste, x.md]), [["Réforme de l'asile", 1.2], ["Suppression des ARS", 3.6]]);
  assert.equal(f.filter((x) => x.fiscalite === "afFrancais").length, 1);
  assert.ok(f.filter((x) => x.modele === "economiesrn").every((x) => !x.fiscalite));
  const nomsPhare = new Set(f.filter((x) => x.phare).map((x) => (typeof x.phare === "string" ? x.phare : x.poste)));
  assert.deepEqual([...nomsPhare], ["Restrictions liées à l'immigration", "Allocations familiales réservées aux Français"]);
});

test("retraites : les trois lignes de programmes.js portent le coût pour les finances publiques du modèle", async () => {
  const r = (await import("../models/retraites.js")).mesures();
  const ligne = (p, poste) => PROGRAMMES[p].depenses.find((x) => x.poste === poste);
  for (const [p, k] of [["RN", "RN"], ["NFP", "NFP"], ["NFP", "NFPindexation"]]) {
    const l = ligne(p, r[k].poste);
    assert.equal(l.modele, "retraites");
    proche(l.md, r[k].financesPubliques.central, 0.05);
  }
});

test("ukraine : coût pour l'État par année, 2022 à 2025, brut, part extérieure et coût national (design annees r2)", async () => {
  const u = await import("../models/ukraine.js");
  const b = await import("../models/budget.js");
  const c = u.coutParAn();
  assert.deepEqual(c.map((x) => x.annee), [2022, 2023, 2024, 2025]);
  const attendu = {
    2022: { armees: 114, fondsBrut: 0, fondsExterne: 0, fondsNational: 0, refugies: 482, national: 596, brut: 596 },
    2023: { armees: 397, fondsBrut: 201.06, fondsExterne: 0, fondsNational: 201.06, refugies: 322, national: 920.06, brut: 920.06 },
    2024: { armees: 547, fondsBrut: 352.53, fondsExterne: 170.42, fondsNational: 182.11, refugies: 231, national: 960.11, brut: 1130.53 },
    2025: { armees: 588, fondsBrut: 372.28, fondsExterne: 347.34, fondsNational: 24.94, refugies: 165, national: 777.94, brut: 1125.28 },
  };
  for (const x of c) for (const [k, v] of Object.entries(attendu[x.annee])) proche(x[k], v, 0.005);
  // Chaque poste est net de son financement extérieur dans le coût national : le fonds de soutien n'est jamais compté brut.
  for (const x of c) proche(x.national, x.brut - x.fondsExterne, 1e-9);
  const t = u.coutBudgetaire();
  assert.equal(t.annee, 2025);
  proche(t.md, 0.77794, 1e-5);
  proche(t.sur1000, 0.4538, 0.0005);
  proche(t.parHabitant, 11.26, 0.01);
  // Le poste de la page Budget : brut, l'année COFOG, sans la protection temporaire (déjà dans Immigration).
  const poste = b.transversaux().find((x) => x.nom === "Ukraine");
  proche(poste.md, u.posteBudget(), 1e-12);
  proche(poste.md, 0.89953, 1e-5);
});

test("ukraine : cumuls officiels, prêts à part, FEP comptée une fois", async () => {
  const u = await import("../models/ukraine.js");
  const { COUT_ETAT, FEP_BRUT, REFUGIES, SOURCES_UKRAINE, MILITAIRE, HUMANITAIRE, PRETS, UE } = await import("../data/ukraine.js");
  const k = u.cumuls();
  proche(k.refugies, 1.2, 1e-9);
  proche(k.humanitaire, 0.4716, 1e-9);
  proche(k.prets, 0.4, 1e-9);
  assert.equal(k.militaire.md, 6.5);
  proche(k.variation, 6.5 - (5.9 + 2.3), 1e-9);
  assert.deepEqual(u.types().map((t) => t.md), [6.5, 1.2, 0.4716, 0.4]);
  assert.equal(COUT_ETAT.refugies.parAn, REFUGIES.parAn);
  proche(UE.facilite.dons + UE.facilite.prets, UE.facilite.total, 1e-9);
  proche(u.partUE().donsFacilite, 2.975, 1e-9);
  // La part via l'UE ne porte que sur le budget de l'Union : la FEP, hors budget de l'Union, n'y est pas.
  assert.ok(!Object.keys(u.partUE()).some((c) => /fep/i.test(c)));
  const sources = [
    ...Object.values(COUT_ETAT).flatMap((x) => x.sources ?? [x.source]), FEP_BRUT.source, REFUGIES.source, MILITAIRE.annoncesSource, MILITAIRE.cleFep.source,
    ...MILITAIRE.editions.map((x) => x.source), MILITAIRE.cessions.source, HUMANITAIRE.source, ...PRETS.map((x) => x.source),
    ...Object.values(UE).map((x) => x.source),
  ];
  for (const s of sources) assert.ok(SOURCES_UKRAINE[s]?.url, s);
});

test("ukraine : ligne France du Kiel Institute, version 31, feuille Country Summary (€)", async () => {
  const { KIEL } = await import("../data/ukraine.js");
  const f = KIEL.find((p) => p.pays === "France");
  assert.deepEqual(
    [f.financier, f.humanitaire, f.militaire, f.total, f.pib2021, f.pctPib, f.pctPibAvecUE],
    [0.7994, 0.87563, 6.231603, 7.906632, 2500.87, 0.316155, 1.086102],
  );
  assert.equal(KIEL.length, 41);
  for (const p of KIEL) proche(p.financier + p.humanitaire + p.militaire, p.total, 2e-6);
});

test("ukraine : comparaison Kiel sur les 20 plus gros PIB, rang et médiane", async () => {
  const u = await import("../models/ukraine.js");
  const c = u.comparaison();
  assert.equal(c.n, 20);
  assert.equal(c.rang, 10);
  proche(c.mediane, 0.278893, 1e-6);
  proche(c.ratio, 1.1336, 0.0005);
  const e = u.comparaison(20, "pctPibAvecUE");
  assert.equal(e.rang, 6);
  proche(e.ratio, 1.4923, 0.0005);
  // Le coût officiel ne lit aucune valeur Kiel.
  assert.doesNotMatch(readFileSync(new URL("../models/ukraine.js", import.meta.url), "utf8").match(/export function coutBudgetaire[\s\S]*?\n}/)[0], /KIEL|kiel/);
});

test("immigration : la mission et l'AME font le cœur du poste transversal (article et page Budget d'accord)", async () => {
  const { DEPENSE } = await import("../data/immigration.js");
  const im = await import("../models/immigration.js");
  assert.equal(DEPENSE.mission.p303 + DEPENSE.mission.p104, DEPENSE.mission.total);
  proche((DEPENSE.mission.total + DEPENSE.postes.find((x) => /AME/.test(x.nom)).euros) / 1e9, im.COEUR, 1e-9);
  proche(im.postesCoeur(DEPENSE).reduce((s, x) => s + x.md, 0), im.COEUR, 1e-9);
  assert.ok(im.postesCoeur(DEPENSE).every((x) => x.md > 0));
});

test("immigration : mission et AME chaque année de 2021 à 2025, 2025 détaillé, même total que la série", async () => {
  const { DEPENSE, DEPENSE_2025 } = await import("../data/immigration.js");
  const im = await import("../models/immigration.js");
  const s = im.depenseParAn();
  assert.deepEqual(s.map((x) => x.annee), [2021, 2022, 2023, 2024, 2025]);
  [2.80074, 3.229442211, 3.414215865, 3.349904735, 3.266883586].forEach((v, i) => proche(s[i].md, v, 1e-9));
  // 2024 de la série = cœur du poste transversal, base de la comparaison avec les programmes de juin 2024.
  proche(s.find((x) => x.annee === DEPENSE.annee).md, im.COEUR, 1e-9);
  assert.equal(DEPENSE_2025.mission.p303 + DEPENSE_2025.mission.p104, DEPENSE_2025.mission.total);
  proche(im.postesCoeur().reduce((t, x) => t + x.md, 0), s.at(-1).md, 1e-9);
  assert.ok(im.postesCoeur().every((x) => x.md > 0));
  proche(s.at(-1).sur1000, 1.906, 0.001);
});

test("immigration : même fonction pour les deux partis, RN 5,38 Md€ d'économies (1,6 fois le cœur), NFP 0,13 Md€ de coûts", async () => {
  const im = await import("../models/immigration.js");
  const r = im.programmes();
  for (const k of ["RN", "NFP"]) proche(r[k].couverture.coeur, r[k].md / im.COEUR, 1e-12);
  assert.equal(r.RN.sens, "economies");
  assert.equal(r.NFP.sens, "couts");
  // RN : RSA et AME (économies RN), asile et reste Montaigne, allocations familiales (fiscalité).
  proche(r.RN.md, RN.financements.filter((x) => x.immigration).reduce((s, x) => s + x.md, 0), 1e-9);
  assert.equal(RN.financements.filter((x) => x.immigration).length, 5);
  assert.deepEqual([...r.RN.sources].sort(), ["749", "Montaigne"]);
  proche(r.RN.md, 5.38, 0.005);
  proche(r.RN.couverture.coeur, 1.61, 0.005);
  proche(r.RN.couverture.large, 0.69, 0.005);
  proche(r.NFP.md, 0.13, 1e-9);
  proche(r.NFP.couverture.coeur, 0.04, 0.005);
  assert.deepEqual([...r.NFP.sources].sort(), ["749", "Montaigne"]);
});

test("immigration : 77 % des économies RN chiffrées par Montaigne portent sur des prestations de droit commun", async () => {
  const im = await import("../models/immigration.js");
  const d = im.partDroitCommun();
  proche(d.total, 8.3, 1e-9);
  proche(d.part, 6.4 / 8.3, 1e-12);
});

test("immigration : asile par habitant, France 220,2 pour 100 000, 8e de l'UE ; UE27 177,9", async () => {
  const im = await import("../models/immigration.js");
  const a = im.asileUE();
  assert.equal(a.pays.length, 27);
  proche(a.pays.find((x) => x.code === "FR").parHabitant, 220.2, 0.05);
  proche(a.ue27.parHabitant, 177.9, 0.05);
  assert.equal(a.rangFrance, 8);
});

test("immigration : OCDE en Md€ au PIB 2025, de -25,4 à +30,5 Md€ ; études françaises de -14,66 à +1,5 Md€", async () => {
  const im = await import("../models/immigration.js");
  const o = Object.fromEntries(im.ocde().map((x) => [x.cle, x.md]));
  proche(o.C2, -25.4, 0.05);
  proche(o.A, 30.5, 0.05);
  proche(im.etudesFr().bas, -14.66, 0.01);
  proche(im.etudesFr().haut, 1.5, 0.01);
});

test("immigration : études françaises, CEPII tableau 4 (1979 à 2011), de -0,49 à +0,05 % du PIB", async () => {
  const D = await import("../data/immigration.js");
  assert.deepEqual([D.ETUDES_FR.bas, D.ETUDES_FR.haut, D.ETUDES_FR.periode], [-0.49, 0.05, "1979-2011"]);
});

test("immigration : séries cohérentes (titres, sources connues)", async () => {
  const D = await import("../data/immigration.js");
  D.TITRES.total.forEach((t, i) => assert.equal(D.TITRES.motifs.reduce((s, m) => s + m.n[i], 0), t));
  const cles = [D.STOCK.source, D.TITRES.source, D.ELOIGNEMENTS.source, D.ELOIGNEMENTS.ecart.source, D.NATIONALITE.source, D.EMPLOI.source, D.OCDE.source, D.PIB.source, D.MONTAIGNE_RN.source,
    ...D.ASILE_UE.source, ...D.ETUDES_FR.source, ...D.DEPENSE.postes.map((x) => x.source), ...D.DEPENSE_2025.postes.map((x) => x.source), D.DEPENSE_2025.mission.source, ...Object.values(D.DEPENSE_PAR_AN).flatMap((x) => x.sources), D.DEPENSE.ameBeneficiaires.source, D.DEPENSE_2025.ameBeneficiaires.source,
    ...Object.values(D.ASILE).flatMap((x) => [x.source ?? []].flat()), "programmeRN2024", "programmeNFP2024", "montaigneNFPmicro"];
  for (const c of cles) assert.ok(SOURCES[c], `source inconnue : ${c}`);
});

test("services publics NFP : entrées citées (DEPP 1 920 et 2 450, 653, 3 172 ; Insee 9 817, 19,7 % ; Onape 19 450 ; Cour 13 000 et 17 % ; COFOG 18,963 ; Sénat 474,9 et 500,8)", async () => {
  const { DONNEES: D, SOURCES_SERVICES_PUBLICS: S } = await import("../data/servicespublics.js");
  assert.deepEqual(D.ecole.restaurationMenages2014, { premier: 1920, second: 2450 });
  assert.equal(D.ecole.restaurationMenages2014.premier + D.ecole.restaurationMenages2014.second, 4370);
  assert.equal(D.ecole.restaurationTotale2014.premier + D.ecole.restaurationTotale2014.second, 9295);
  proche(4370 / 9295, 0.47, 0.005);
  assert.equal(D.ecole.transports2024, 653);
  assert.equal(D.ecole.fournitures2024, 3172);
  assert.equal(D.autonomie.pauvresParType.reduce((s, g) => s + g.n, 0), 9817);
  assert.equal(D.autonomie.intensite, 0.197);
  assert.equal(D.creches.coutRevientPSU2024, 19450);
  assert.equal(D.creches.coutPublicAccueilFormel, 13000);
  proche(Object.values(D.creches.financementPSU2022).reduce((s, x) => s + x, 0), 1, 1e-9);
  assert.equal(D.creches.financementPSU2022.familles, D.creches.partFamilles);
  const dp = D.creches.depensePublique2024;
  proche(dp.brancheFamille + dp.collectivites + dp.etat, dp.total, 1);
  assert.equal(COFOG_2024.groupes["08.2"], 18.963);
  proche(["08.1", "08.2", "08.3", "08.4", "08.5", "08.6"].reduce((s, g) => s + COFOG_2024.groupes[g], 0), COFOG_2024.fonctions["08"], 1e-9);
  assert.equal(D.sport.budgetEtat2027, 474_900);
  assert.equal(D.sport.programme219, 500.8);
  proche(D.montaigne.ecoleComposantes.scolarisation + D.montaigne.ecoleComposantes.fournitures + D.montaigne.ecoleComposantes.periscolaire, D.montaigne.ecoleComposantes.tous, 1e-9);
  for (const k of Object.keys(S)) assert.ok(S[k].titre && S[k].url.startsWith("http"), k);
  for (const k of ["amendementIICF987", "amendementII4126", "amendementII1587"]) assert.match(S[k].titre, /d'appel/);
});

test("services publics NFP 2027 : école 12,44, autonomie 1,99, crèches 7,78, culture et sport 15,10 Md€, fourchettes ordonnées", async () => {
  const sp = await import("../models/servicespublics.js");
  const r = sp.mesures();
  const pins = { ecole: [5.164, 12.439, 14.805], autonomie: [0.924, 1.993, 22.806], creches: [3.471, 7.782, 8.621], cultureSport: [3.14, 15.104, 16.635] };
  for (const [k, [b, c, h]] of Object.entries(pins)) {
    proche(r[k].bas, b, 0.001);
    proche(r[k].central, c, 0.001);
    proche(r[k].haut, h, 0.001);
    assert.ok(r[k].bas <= r[k].central && r[k].central <= r[k].haut, k);
  }
  // L'internat (17,02 % du second degré) n'est qu'au haut ; sans lui et sans l'effet de fréquentation
  // (holfordRabe2022), le haut est le central.
  proche(r.ecole.internat, 0.1702, 0.0001);
  const internat = r.ecole.composantes.avecInternat.cantineSecond - r.ecole.composantes.tous.cantineSecond;
  proche(internat, 0.607, 0.001);
  proche(r.ecole.haut - r.ecole.effetFrequentation - internat, r.ecole.central, 1e-9);
  // Chaque borne de la culture et du sport ne diffère que par sa base.
  const s = r.cultureSport.sport;
  proche(s.haut - s.central, (59.7 + 180.444) / 1000, 1e-9);
  proche(s.deplafonnement, 0.02792, 1e-5);
  proche(r.cultureSport.culture.cible, 31.35, 1e-9);
  proche(r.cultureSport.culture.haut, 31.35 - 18.963, 1e-9);
  proche(sp.ucPauvres(), 6_753_000, 1);
});

test("services publics NFP : lignes de programmes.js = modèle, périscolaire Montaigne étiqueté", async () => {
  const r = (await import("../models/servicespublics.js")).mesures();
  const { DONNEES: D } = await import("../data/servicespublics.js");
  const d = PROGRAMMES.NFP.depenses.filter((x) => x.modele === "servicespublics");
  assert.deepEqual(d.map((x) => x.poste), ["Gratuité intégrale à l'école", "Garantie d'autonomie des jeunes", "Culture à 1 % du PIB, sport à 1 % du budget de l'État", "500 000 places en crèche ou autre mode de garde"]);
  const k = { "Gratuité intégrale à l'école": "ecole", "Garantie d'autonomie des jeunes": "autonomie", "Culture à 1 % du PIB, sport à 1 % du budget de l'État": "cultureSport", "500 000 places en crèche ou autre mode de garde": "creches" };
  for (const l of d) {
    proche(l.md, r[k[l.poste]].central, 0.05);
    assert.equal(l.mdMontaigne, D.montaigne[k[l.poste]]);
  }
  assert.equal(d[0].partMontaigne, D.montaigne.ecoleComposantes.periscolaire);
  assert.ok(PROGRAMMES.RN.depenses.every((x) => x.modele !== "servicespublics"));
});

test("prix et salaires : TVA sur les produits essentiels, postes Insee existants, méthode de la TVA énergie, déclencheur non atteint", async () => {
  const t = ENTREES_FISC.tvaEssentiels;
  const { FISCALITE } = await import("../data/fiscalite.js");
  const m = FISCALITE.mesures.tvaEssentiels;
  for (const c of t.categoriesAmdt16) for (const p of c.postes) assert.ok(p === "miel" || t.postes2023[p], p);
  for (const p of t.hygiene.postes) assert.ok(t.postes2023[p], p);
  // Les postes alimentaires reprennent la consommation Insee de 2023 à 5 % près (champ IPC contre COICOP 2018).
  const alim = Object.entries(t.postes2023).filter(([k]) => k.startsWith("11")).reduce((s, [, v]) => s + v.md2023, 0);
  proche(alim / t.consoInsee2023.alimentationCP011, 1, 0.05);
  assert.ok(m.siEnVigueur.bas <= m.siEnVigueur.central && m.siEnVigueur.central <= m.siEnVigueur.haut);
  assert.equal(m.declencheurAtteint, false);
  assert.ok(t.declencheur.prevision2027 < 0.02);
  assert.deepEqual([m.bas, m.central], [0, 0]);
  assert.equal(m.haut, m.siEnVigueur.haut);
  proche(m.siEnVigueur.central, 5.75, 0.01);
});

test("prix et salaires : blocage des prix sans compensation, fini avant 2027 (PPL n° 419), haut = TVA perdue sur l'écart", async () => {
  const prix = await import("../models/prix.js");
  const { DONNEES } = await import("../data/prix.js");
  assert.equal(DONNEES.compensationEtat, 0);
  assert.equal(prix.finiAvant2027(), true);
  const b = prix.blocage();
  assert.deepEqual([b.bas, b.central], [0, 0]);
  assert.equal(prix.tvaPerdue("electricite").perte, 0);
  proche(b.haut, 3.43, 0.01);
});

test("prix et salaires : indexation, règle de la PPL n° 1774, croisée avec le point +10 %, plafond de deux fois le médian", () => {
  for (const h of ["bas", "haut"]) assert.ok(fp.facteurIndexation(h) > 1);
  assert.ok(fp.partSousPlafond("bas") < fp.partSousPlafond("haut") && fp.partSousPlafond("haut") < 1);
  const i = ["bas", "central", "haut"].map((h) => fp.indexation(h));
  assert.ok(i[0] <= i[1] && i[1] <= i[2]);
  proche(i[1], 10.64, 0.01);
  proche(fp.indexation("bas"), fp.haussePoint(100 * (fp.facteurIndexation("bas") - 1), "bas") * 1.1 * fp.partSousPlafond("bas"), 1e-9);
});

test("prix et salaires : indexation des partis d'aujourd'hui, première hausse au 1er mars 2027, lignes NFP inchangées", async () => {
  const { INDEXATION } = await import("../data/fonctionpublique.js");
  const p = INDEXATION.premiereHausse2027;
  for (const h of ["bas", "central", "haut"]) proche(fp.facteurIndexation(h, p), 1.01245, 1e-5);
  proche(fp.indexation("bas", p), 2.774, 0.001);
  proche(fp.indexation("central", p), 2.857, 0.001);
  proche(fp.indexation("haut", p), 4.309, 0.001);
  proche(fp.indexation("central"), 10.64, 0.01);
  assert.equal(fp.facteurIndexation("bas", "2028-03"), 1);
});

test("fonctionpublique : parts B et C, REP, infirmiers scolaires et lignes des partis d'aujourd'hui (fonctionpublique-partis r2 et r4), pins de 2024 inchangés", async () => {
  // Pins de 2024 : les arguments ajoutés sont optionnels.
  proche(fp.haussePoint(10), 24.49, 0.01);
  proche(fp.indexation("central"), 10.642, 0.001);
  assert.deepEqual(fp.classes("central"), fp.classes("central", fp.LECTURES.central));
  // Part B et C de la masse brute des fonctionnaires : État 25,3 % (figure 7) et 36,6 % (figure 2), central au milieu ; T 79,1 %, H 47,0 %.
  const pct = (x) => Math.round(1000 * x) / 10;
  assert.deepEqual(["bas", "central", "haut"].map((h) => pct(fp.partBC(h).E)), [25.3, 30.9, 36.6]);
  assert.deepEqual([pct(fp.partBC().T), pct(fp.partBC().H)], [79.1, 47.0]);
  // Élèves en REP et REP+ : la répartition entre niveaux conserve le total publié.
  const rep = fp.elevesRep();
  assert.equal(Math.round(rep.preelementaire + rep.elementaire), 435693 + 662564);
  // Infirmiers scolaires : 7 500 postes, entrée et coût global de la catégorie 1117, CAS sur l'échelon 1.
  assert.deepEqual(["bas", "central", "haut"].map((h) => Math.round((7500 * fp.coutInfirmier(h)) / 1e6) / 1e3), [0.468, 0.504, 0.54]);
  const l = Object.fromEntries(fp.lignesPartis().map((x) => [x.cle, x]));
  const md = (k) => Math.round(1000 * l[k].md) / 1000;
  assert.deepEqual(Object.keys(l).map((k) => [k, l[k].md == null ? null : md(k)]), [
    ["LFI:avc2026-economie-ch2:Point d'indice +10 %", 24.493],
    ["LFI:avc2026-economie-ch2:Indexation des traitements sur l'inflation", 2.857],
    ["LFI:avc2026-futur-ch2:Classes sous 19 élèves", 5.506],
    ["PS:psProjet2026:Point d'indice ciblé sur les catégories C et B", null],
    ["PS:psProjet2026:Classes de 19 élèves au plus", 5.506],
    ["Écologistes:ecoProg2026:Indexation du point d'indice sur l'inflation", 2.726],
    ["Écologistes:ecoProg2026:Rémunération des catégories C et B +10 %", 12.099],
    ["Écologistes:ecoProg2026:Rémunération des catégories A qui ont perdu en pouvoir d'achat", null],
    ["Écologistes:ecoProg2026:Salaires des enseignants +15 % en cinq ans", 1.911],
    ["Écologistes:ecoProg2026:Classes de 19 élèves, 12 en REP et REP+", 0.761],
    ["Écologistes:ecoProg2026:7 500 infirmiers scolaires", 0.504],
    ["Renaissance:attalMesure-revalorisation-salaires-professeurs:Enseignants +200 € nets par mois", 1.426],
    ["Renaissance:attalMesure-revalorisation-salaires-professeurs:Enseignants en milieu de carrière jusqu'à +500 € nets", null],
    ["Renaissance:attalMesure-vingt-eleves-par-classe:Moins de 20 élèves par classe en primaire", 0.132],
    ["Horizons:philippe-ecole:Salaires des enseignants +20 % sur le quinquennat", 2.549],
    ["Horizons:philippe-ecole:Classes réduites en maternelle et primaire", null],
    ["Horizons:philippe-sante:10 000 infirmiers en pratique avancée", 0.104],
  ]);
  // Règle de calendrier : « en cinq ans » compte 1/5 en 2027 (+15 % donne 3 %) ; « dès la rentrée 2027 », 4 mois sur 12.
  proche(l["Écologistes:ecoProg2026:Salaires des enseignants +15 % en cinq ans"].md, 3 * fp.unPourCentEnseignants(), 1e-12);
  assert.equal(l["Renaissance:attalMesure-revalorisation-salaires-professeurs:Enseignants +200 € nets par mois"].part2027, 4 / 12);
  // « primaire » : élémentaire seul (bas), préélémentaire et élémentaire (haut), à 20, 1/5 ; central au milieu.
  const r = l["Renaissance:attalMesure-vingt-eleves-par-classe:Moins de 20 élèves par classe en primaire"];
  assert.deepEqual([r.bas, r.central, r.haut].map((x) => Math.round(1000 * x) / 1000), [0.087, 0.132, 0.178]);
  const { TEXTES } = await import("../data/partis.js");
  for (const x of Object.values(l)) {
    assert.ok(TEXTES.some((t) => t.id === x.texte && t.parti === x.parti), x.cle);
    assert.equal(x.montaigne.chiffre, null, x.cle);
    if (x.md == null) assert.ok(x.raison.length > 0, x.cle);
    else assert.ok(x.bas <= x.central && x.central <= x.haut, x.cle);
  }
});

test("prix et salaires : Smic à 1 600 € nets, allègements 2025 reproduits à 5 % (groupe d'experts 76,8 Md€), fourchette ordonnée", async () => {
  const { SMIC, ENTREES } = await import("../data/smic.js");
  const f = SMIC.scenarios["NFP:programme2024"].financesPubliques;
  proche(f.allegements2025Md / f.allegements2025Experts, 1, ENTREES.financesPubliques.reproduction.tolerance);
  const h = f.hypotheses;
  assert.ok(h.bas.cout <= h.central.cout && h.central.cout <= h.haut.cout);
  // Le Smic des allègements reste celui du 1er janvier 2026 : la hausse baisse les allègements.
  for (const k of ["bas", "central", "haut"]) assert.ok(h[k].allegements < 0);
  // Pas de double compte avec le point +10 % et l'indexation : rien au centre pour les rémunérations publiques.
  assert.equal(h.central.remunerationsPubliques, 0);
  assert.ok(h.haut.emploisPerdus > 0 && h.bas.emploisPerdus === 0);
  proche(f.smicHoraireCible, SMIC.scenarios["NFP:programme2024"].smicHoraireCible, 1e-9);
});

test("prix et salaires : les quatre lignes de programmes.js portent leur modèle et le chiffre Montaigne", () => {
  const ligne = (p, poste) => [...p.depenses, ...p.financements].find((x) => x.poste === poste);
  const attendu = [
    [RN, "TVA supprimée sur les produits essentiels (si forte inflation)", "fiscalite", 6.7],
    [NFP, "Smic à 1 600 € net", "smic", 19],
    [NFP, "Indexation des salaires sur l'inflation", "fonctionpublique", 10.5],
    [NFP, "Blocage des prix des produits essentiels", "prix", 9],
  ];
  for (const [p, poste, modele, montaigne] of attendu) {
    const l = ligne(p, poste);
    assert.ok(l, poste);
    assert.equal(l.modele, modele);
    assert.equal(l.mdMontaigne, montaigne);
  }
});

test("évaluations ex post (principe 11) : une fiche par ligne chiffrée par un modèle, même champ pour tous les partis", async () => {
  const { EXPOST } = await import("../data/expost.js");
  const cle = (x) => x.cle ? `${x.modele}|${x.cle}` : `${x.partie}|${x.modele}|${x.poste}`;
  // Juin 2024 : une fiche par ligne RN et NFP chiffrée par un modèle. Partis d'aujourd'hui : une fiche par ligne chiffrée de chaque modèle, sous la clé de la ligne.
  const lignes = ["RN", "NFP"].flatMap((partie) => [...PROGRAMMES[partie].depenses, ...PROGRAMMES[partie].financements].filter((x) => x.modele).map((x) => ({ partie, modele: x.modele, poste: x.poste })))
    .concat(ENTREES_FISC.partis.lignes.filter((l) => l.mesure).map((l) => ({ modele: "fiscalite", cle: l.cle })))
    .concat((await import("../models/retraites.js")).lignesPartis().filter((l) => l.md != null).map((l) => ({ modele: "retraites", cle: l.cle })))
    .concat(fp.lignesPartis().filter((l) => l.md != null).map((l) => ({ modele: "fonctionpublique", cle: l.cle })))
    .concat((await import("../models/economiesrn.js")).lignesPartis().filter((l) => l.md != null).map((l) => ({ modele: "economiesrn", cle: l.cle })))
    .concat(residuels.lignesPartis().filter((l) => l.md != null).map((l) => ({ modele: "residuels", cle: l.cle })))
    .concat(Object.keys(smic.SMIC.scenarios).filter((k) => k !== smic.NFP_2024).map((k) => ({ modele: "smic", cle: `${k}:smic` })));
  assert.deepEqual(EXPOST.map(cle).sort(), lignes.map(cle).sort());
  for (const f of EXPOST.filter((f) => f.cle)) assert.ok(f.cle.startsWith(`${f.partie}:`), f.cle);
  for (const f of EXPOST) {
    assert.ok(["utilisée", "apparentée", "aucune"].includes(f.statut), cle(f));
    assert.ok(f.texte.length > 0 && f.recherche.length > 0, cle(f));
  }
});

test("élasticité du revenu imposable par groupe : Insee, Économie et statistique 467-468, tableau 4, modèle 6 (0,01 ; 0,00 ; 0,31), modèle 5 à 0,50", async () => {
  const { MESURES } = await import("../models/fiscalite.js");
  const e = ENTREES_FISC.elasticiteRevenuImposable;
  assert.deepEqual(e.groupes.map((g) => [g.de, g.a, g.valeur]), [[10, 60, 0.01], [60, 90, 0], [90, 100, 0.31]]);
  assert.equal(e.ensemble, 0.02);
  assert.equal(e.alternativeP90, 0.5);
  assert.ok(MESURES.ir14Tranches.basAlternativeP90 < MESURES.ir14Tranches.bas);
  // RN, part du 2e enfant : familles au plafond sous le 9e décile, l'effet de comportement reste sous 0,01 Md€.
  proche(MESURES.part2eEnfant.bas, MESURES.part2eEnfant.basStatique, 0.01);
});

test("dette : au solde primaire stabilisant, le ratio ne bouge pas", async () => {
  const dt = await import("../models/dette.js");
  for (const [d, r, g] of [[115.7, 2.3, 2.0], [60, 4, 1], [120, 1, 5]]) proche(dt.ratioSuivant(d, r, g, dt.soldePrimaireStabilisant(d, r, g)), d, 1e-9);
  for (const [d, g] of [[115.7, 2.0], [90, 3.5]]) proche((d * 100) / (100 + g) - dt.soldeStabilisant(d, g), d, 1e-9);
});

test("dette : solde stabilisant du Rapport dette PLF 2027 (tableau 1) et déficit primaire stabilisant de la Cour (tableaux 8 et 18), à l'arrondi des entrées", async () => {
  const { tresor, cour } = (await import("../models/dette.js")).reproductions();
  assert.equal(tresor.length, 6);
  assert.equal(cour.length, 7);
  for (const x of [...tresor, ...cour]) proche(x.calcule, x.publie, 0.1);
});

test("dette : règle de passage, θ = 1 / durée de vie (AFT) et B = déficit 2027 (PLF), h calé sur la 1re année du choc AFT", async () => {
  const dt = await import("../models/dette.js");
  proche(dt.THETA, 365 / (8 * 365 + 139), 1e-12);
  assert.equal(dt.CALAGE.B, 156.4);
  assert.equal(dt.CALAGE.h, 0.684);
  const [a1, a2, a5] = dt.reproductions().aft;
  assert.ok(a1.cale && !a2.cale && !a5.cale);
  proche(a1.calcule, 3.4, 0.01);
  // Contrôles hors calage : 2e année à 0,5 Md€ ; 5e année à 1,1 Md€ (le programme d'émission de l'AFT n'est pas public).
  proche(a2.calcule, 8.1, 0.5);
  proche(a5.calcule, 20.26, 0.01);
  proche(a5.calcule, 19.2, 1.1);
});

test("dette : prélèvements à poids égaux (choix 749), étendue des six efforts", async () => {
  const dt = await import("../models/dette.js");
  const six = dt.effortParPrelevement(), moy = dt.effortStabilisant("prelevements");
  assert.equal(six.length, 6);
  const xs = six.map((x) => x.X ?? dt.MAX_EFFORT);
  assert.ok(Math.min(...xs) <= moy && moy <= Math.max(...xs));
});

test("dette : reproduction de BdF WP 1019, VAR(4) sur 1990T1-2023T4 : 131 observations, cône 10-90 de 2028 et probabilité de hausse", async () => {
  const { wp } = (await import("../models/dette.js")).reproductions();
  const [r28, r27] = wp;
  assert.equal(r28.calcule.observations, 131);
  proche(r28.calcule.largeur, r28.largeur, 0.5);
  proche(r28.calcule.probHausse, r28.probHausse, 0.01);
  [0.389, 0.837, 0.188, 0.751].forEach((x, j) => proche(r28.calcule.r2[j], x, 0.03));
  // Échantillon arrêté en 2022T4 : le cône est proche, la probabilité dépend de la référence BdF, non publiée.
  proche(r27.calcule.largeur, r27.largeur, 1.5);
  proche(r27.calcule.largeur, 23.4, 0.05);
  proche(r27.calcule.probHausse, 0.576, 0.001);
});

test("dette : séries trimestrielles complètes de 1990T1 au dernier trimestre commun", async () => {
  const dt = await import("../models/dette.js");
  const n = dt.niveaux();
  assert.equal(n[0].p, "1990T1");
  assert.equal(n.at(-1).p, dt.DERNIER);
  assert.ok(n.every((x) => Number.isFinite(x.g) && Number.isFinite(x.pb) && Number.isFinite(x.t3) && Number.isFinite(x.t10)));
});

test("dette : simulation déterministe à la graine 749, mêmes tirages pour chaque scénario", async () => {
  const dt = await import("../models/dette.js");
  const a = dt.simuler("plf"), b = dt.simuler("plf"), c = dt.simuler("constant");
  assert.deepEqual(a.annees, b.annees);
  assert.equal(a.annees[0].dette[0], c.annees[0].dette[0]);
  const fin = a.annees.at(-1);
  assert.equal(fin.a, 2036);
  assert.ok(fin.dette[0] < fin.dette[1] && fin.dette[1] < fin.dette[2]);
  assert.equal(a.centDette.length, 100);
  proche(a.reference[0].d, 119.3, 0.05);
  proche(fin.dette[1], 117.7, 0.05);
  proche(c.annees.at(-1).dette[1], 153.8, 0.05);
  proche(a.probHausse5ans, 0.541, 0.001);
  proche(c.probHausse5ans, 0.966, 0.001);
});

test("dette : l'effort stabilisant a deux lignes, dépense et prélèvements, chacune avec ses instruments Mésange", async () => {
  const dt = await import("../models/dette.js");
  const { INSTRUMENTS } = await import("../data/multiplicateurs.js");
  assert.deepEqual(Object.keys(dt.VOIES), ["depense", "prelevements"]);
  for (const v of Object.values(dt.VOIES)) for (const k of v.instruments) assert.ok(INSTRUMENTS[k]?.solde, k);
  for (const v of ["depense", "prelevements"]) {
    const X = dt.effortStabilisant(v), t = dt.deterministe(v, X);
    assert.ok(X > 0);
    proche(t.at(-1).d, t[0].d, 0.01);
  }
});

test("dette : chaque source citée existe", async () => {
  const D = await import("../data/dette.js");
  const cles = [D.OBSERVE.dette.source, D.OBSERVE.pib.source, D.OBSERVE.trimestre.source, D.PLF2027.source, D.COUR.source, D.HCFP.source, D.WP1019.source,
    D.COMMISSION.source, D.MONTAIGNE.source, ...D.SEUILS.map((s) => s.source), ...Object.values(D.ETAT).map((x) => x.source)];
  for (const c of cles) assert.ok(D.SOURCES_DETTE[c], `source inconnue : ${c}`);
});

test("dette : la dichotomie vaut sur chaque voie montrée (ratio 2036 décroissant en l'effort), et un effort nul signifie qu'aucun point de la plage n'atteint la cible", async () => {
  const dt = await import("../models/dette.js");
  const cible = dt.deterministe("plf")[0].d, fin = (v, x) => dt.deterministe(v, x).at(-1).d;
  for (const v of ["depense", "prelevements", ...dt.PRELEVEMENTS]) {
    const X = v in dt.VOIES ? dt.effortStabilisant(v) : dt.effortParPrelevement().find((x) => x.instrument === v).X;
    const grille = Array.from({ length: dt.MAX_EFFORT * 4 + 1 }, (_, k) => fin(v, k / 4));
    if (X === null) assert.ok(Math.min(...Array.from({ length: dt.MAX_EFFORT * 20 + 1 }, (_, k) => fin(v, k / 20))) > cible, v);
    else grille.forEach((d, k) => k && assert.ok(d <= grille[k - 1] + 1e-9, `${v} : le ratio remonte à ${k / 4} point`));
  }
});

test("fraude fiscale : le tableau 1 de la Cour se reconstruit, 2025 rejoint le bilan de la DGFiP (design fraude-fiscale r1)", async () => {
  const f = await import("../models/fraudefiscale.js");
  assert.ok(f.controleTableau1() <= 0.011, "droits rectifiés et résultats totaux = somme de leurs postes, à l'arrondi près");
  const c = f.controleParAn();
  assert.deepEqual([c[0].annee, c.at(-1).annee], [2015, 2025]);
  proche(c.at(-1).notifie, 17.1, 0.001);
  proche(c.at(-1).encaisse, 11.4, 0.001);
  proche(c.find((x) => x.annee === 2024).notifie, 16.68, 0.001);
  for (const x of c) assert.ok(x.encaisse < x.notifie, `${x.annee} : l'encaissé reste sous le notifié`);
});

test("fraude fiscale : manques à gagner officiels de TVA et d'IS, fourchettes publiées", async () => {
  const f = await import("../models/fraudefiscale.js");
  const { TVA, IS } = await import("../data/fraudefiscale.js");
  const t = f.tva(2019);
  proche(t.centre, TVA.centre2019Publie, 0.005);
  proche(t.bas, 6.90, 0.005);
  proche(t.haut, 9.14, 0.005);
  for (const x of f.tvaSerie()) assert.ok(x.centre >= TVA.fourchette.bas && x.centre <= TVA.fourchette.haut, `${x.annee} dans la fourchette de 6 à 10 Md€`);
  const periode = Object.entries(IS.parAn).filter(([a]) => a >= IS.fourchette.de && a <= IS.fourchette.a).map(([, v]) => v);
  proche(Math.min(...periode), IS.fourchette.bas, 0.05);
  proche(Math.max(...periode), IS.fourchette.haut, 0.05);
});

test("fraude fiscale : DNVSF et STDR rebâtis depuis les données de la Cour (ODbL)", async () => {
  const f = await import("../models/fraudefiscale.js");
  const { STDR } = await import("../data/fraudefiscale.js");
  for (const x of f.dnvsf()) proche(x.md, x.publie, 1e-6);
  const s = f.stdr();
  assert.equal(s.lignes, 27604, "les tranches du tableau 8 font 27 604 dossiers");
  proche(s.avoirsMd, STDR.totalPublie.avoirs / 1e9, 1e-6);
  proche(s.plusDe5M.partDossiers * 100, STDR.totalPublie.pctDossiersPlus5M, 0.005);
  proche(s.plusDe5M.partAvoirs * 100, STDR.totalPublie.pctAvoirsPlus5M, 0.005);
  proche(s.plusDuMillion.partAvoirs * 100, 74.60, 0.01);
  proche(s.plusDuMillion.partDossiers * 100, 21.86, 0.01);
  for (const a of s.parAn) proche(a.m, STDR.recettesPubliees[a.annee], 0.5);
  proche(s.totalRecettes, STDR.recettesPubliees.total, 0.5);
});

test("fraude fiscale : richesse offshore en % du PIB rebâtie depuis l'Atlas et la Banque mondiale", async () => {
  const f = await import("../models/fraudefiscale.js");
  const o = f.offshore();
  assert.deepEqual([o[0].annee, o.at(-1).annee], [2001, 2023]);
  for (const x of o) {
    proche(x.total, x.totalPublie, 0.03);
    proche(x.pctPib, x.pctPibPublie, 0.05);
  }
});

test("fraude fiscale : aucune classe additionnée, chaque ligne du graphique de tête nomme sa population", async () => {
  const f = await import("../models/fraudefiscale.js");
  const lignes = f.tete();
  for (const l of lignes) {
    assert.ok(l.population, `${l.nom} : population nommée`);
    assert.ok(["detectee", "evaluee", "nonPublie"].includes(l.classe), `${l.nom} : classe connue`);
    if (l.classe === "evaluee") assert.ok(l.bas <= l.valeur && l.valeur <= l.haut, `${l.nom} : centre dans la fourchette`);
    if (l.classe === "nonPublie") assert.equal(l.valeur, null);
  }
  assert.equal(lignes.filter((l) => l.classe === "nonPublie").length, 3);
});

test("immigration-economie : Nations unies 2024, monde 2,9 % en 1990 et 3,7 % en 2024, France 10,3 % et 13,8 %", async () => {
  const ie = await import("../models/immigration-economie.js");
  const m = ie.migrants();
  proche(m.debut.monde, 2.889, 0.001);
  proche(m.fin.monde, 3.725, 0.001);
  proche(m.debut.france, 10.335, 0.001);
  proche(m.fin.france, 13.805, 0.001);
  assert.deepEqual(m.effectifs, { monde: [153916063, 304021813], france: [5890023, 9186757] });
});

test("immigration-economie : CEPII tableau 4, contribution nette des immigrés de -0,49 à +0,05 % du PIB, négative 6 années sur 7", async () => {
  const ie = await import("../models/immigration-economie.js");
  const c = ie.contributions();
  assert.deepEqual([c.bas, c.haut, c.negatives, c.n], [-0.49, 0.05, 6, 7]);
  assert.deepEqual(c.annees.map((x) => x.annee), [1979, 1984, 1989, 1995, 2001, 2006, 2011]);
});

test("immigration-economie : d'Albis et al. tableau 1, PIB par habitant +0,17 à +0,32 %, chômage -0,16 à -0,12 point aux horizons 0 à 2", async () => {
  const ie = await import("../models/immigration-economie.js");
  const r = ie.reponses(), a = ie.reponses("asile");
  assert.deepEqual(r.pib.fourchette, [0.17, 0.32]);
  assert.deepEqual(r.chomage.fourchette, [-0.16, -0.12]);
  assert.deepEqual(r.solde.fourchette, [0.11, 0.11]);
  assert.equal(a.pib.fourchette, null);
  assert.deepEqual(a.chomage.fourchette, [-0.21, -0.08]);
});

test("immigration-economie : effets publiés sur les salaires (Hunt, Edo, Ortega et Verdugo), sources connues", async () => {
  const ie = await import("../models/immigration-economie.js");
  const D = await import("../data/immigration-economie.js");
  const t = ie.travail();
  assert.equal(t.lignes.length, 3);
  assert.match(t.lignes[0].effet, /\+0,3 point au plus/);
  assert.match(t.lignes[0].effet, /jusqu'à -1,3 %/);
  assert.match(t.lignes[1].effet, /1976/);
  assert.match(t.lignes[2].effet, /\+3,3 %/);
  for (const k of [...D.TRAVAIL.map((x) => x.source), D.MIGRANTS_MONDE.source, D.DALBIS2018.source, D.EXERGUE.source, "chojnicki2013"]) assert.ok(D.SOURCES_IMMIGRATION_ECONOMIE[k], `source inconnue : ${k}`);
  assert.equal(D.CEPII_T4.source, "cepii2018");
});

test("fraude fiscale : écart de TVA de la Commission rebâti, et bilan 2025 du ministère", async () => {
  const f = await import("../models/fraudefiscale.js");
  const { CONTROLE, TVA_COMMISSION } = await import("../data/fraudefiscale.js");
  for (const a of Object.keys(TVA_COMMISSION.parAn).map(Number)) {
    const t = f.tvaCommission(a);
    proche(t.md, t.mdPublie, 0.001);
    proche(t.pct, t.pctPublie, 0.05);
  }
  assert.equal(f.tvaCommission().annee, 2023);
  const z = f.controleParAn().at(-1);
  proche(z.notifie, CONTROLE.bilan2025.notifie, 0.001);
  proche(z.encaisse, CONTROLE.bilan2025.encaisse, 0.001);
});

test("programme 2027 : chaque ligne fiscale hors modèle a un libellé", async () => {
  const { LIBELLES_FISCAUX_HORS } = await import("../data/lignes2027.js");
  for (const l of ENTREES_FISC.partis.lignes.filter((l) => l.hors)) assert.ok(LIBELLES_FISCAUX_HORS[l.cle.split(":")[2]], l.cle);
});

test("programme 2027 : chaque ligne fiscale chiffrée a un instrument Mésange, pour chaque parti", async () => {
  const { programme2027 } = await import("../models/programme2027.js");
  const partis = [...new Set(ENTREES_FISC.partis.lignes.filter((l) => l.mesure).map((l) => l.cle.split(":")[0]))];
  assert.ok(partis.length >= 5, partis.join(", "));
  for (const p of partis) {
    const prog = programme2027(p);
    for (const x of [...prog.depenses, ...prog.financements].filter((x) => x.modele === "fiscalite")) assert.ok(x.cat, `${p} ${x.poste}`);
  }
});

test("programme 2027 : chaque ligne de chaque parti a sa rubrique dans SUJET_2027, null ou une clé de SUJETS", async () => {
  const { programme2027 } = await import("../models/programme2027.js");
  const { SUJET_2027 } = await import("../data/lignes2027.js");
  const { PARTIS, SUJETS } = await import("../data/partis.js");
  let n = 0;
  for (const { court } of PARTIS) {
    const prog = programme2027(court);
    for (const x of [...prog.depenses, ...prog.financements, ...prog.nonChiffrees]) {
      n++;
      assert.notEqual(x.sujet, undefined, `${court} : ${x.poste ?? x.mesure} sans entrée dans SUJET_2027`);
      assert.ok(x.sujet === null || x.sujet in SUJETS, `${court} : ${x.poste ?? x.mesure} -> ${x.sujet}`);
    }
  }
  assert.ok(n >= 80, `${n} lignes`);
  for (const v of Object.values(SUJET_2027)) assert.ok(v === null || v in SUJETS, v);
  assert.equal(programme2027("PS").depenses.concat(programme2027("PS").financements).find((x) => x.cle.endsWith(":csg")).sujet, "csg");
});

test("programme 2027 : les rubriques et « hors » somment au solde de chaque parti, bornes comprises", async () => {
  const { programme2027 } = await import("../models/programme2027.js");
  const { PARTIS, SUJETS } = await import("../data/partis.js");
  for (const { court } of PARTIS) {
    const p = programme2027(court), r = Object.entries(p.rubriques);
    for (const [k] of r) assert.ok(k === "hors" || k in SUJETS, `${court} ${k}`);
    assert.equal(r.reduce((s, [, x]) => s + x.n, 0), p.couverture.chiffrees, court);
    for (const b of ["bas", "central", "haut"]) assert.ok(Math.abs(r.reduce((s, [, x]) => s + x[b], 0) - p.solde[b]) < 1e-9, `${court} ${b}`);
  }
  const { rubriques: eco } = programme2027("Écologistes"), { rubriques: rn } = programme2027("RN");
  assert.equal(eco.retraites.n, 4);
  assert.equal(rn.impotRevenu.n, 4);
  assert.equal(programme2027("LR").couverture.chiffrees, 0);
});

test("programme 2027 : lignes chiffrées de LFI rangées comme en 2024, solde en somme des bornes, mesures sans chiffre listées", async () => {
  const { programme2027 } = await import("../models/programme2027.js");
  const p = programme2027("LFI");
  const r = (x) => Math.round(100 * x) / 100;
  assert.deepEqual([r(p.depensesMd), r(p.financementsMd)], [102.45, 31.65]);
  assert.deepEqual([r(p.solde.bas), r(p.solde.central), r(p.solde.haut)], [17.68, 70.79, 107.53]);
  proche(p.solde.central, p.depensesMd - p.financementsMd, 1e-9);
  assert.deepEqual(p.couverture, { chiffrees: 12, total: 43 });
  // Entonnoir : mesures, dont paramètre donné par les textes du parti (chaque mesure chiffrée l'a), dont chiffrées.
  assert.deepEqual(p.entonnoir, { mesures: 43, mesurables: 36, chiffrees: 12 });
  // Même règle pour le RN, lu par le même lecteur.
  assert.deepEqual(programme2027("RN").entonnoir, { mesures: 124, mesurables: 56, chiffrees: 17 });
  for (const x of p.nonChiffrees) {
    assert.equal(typeof x.parametre, "boolean", x.mesure);
    if (x.parametre) assert.ok(x.passage?.length > 10 && x.passage !== "aucun paramètre dans le texte", x.mesure);
    if (!x.parametre) assert.ok(x.passage === "aucun paramètre dans le texte" && x.manque, x.mesure);
    assert.equal(Boolean(x.texte), Boolean(x.texteUrl), x.mesure);
  }
  // Chaque ligne une fois, à sa place : coût en dépenses, recette en financements, toutes en positif au centre.
  assert.ok([...p.depenses, ...p.financements].every((x) => x.md > 0 && x.bas <= x.md && x.md <= x.haut && x.cat), "postes");
  assert.equal(new Set([...p.depenses, ...p.financements].map((x) => x.cle)).size, p.couverture.chiffrees);
  // Une mesure sans chiffre porte son modèle ou sa raison, et n'est pas aussi chiffrée.
  const chiffrees = new Set([...p.depenses, ...p.financements].map((x) => x.poste));
  for (const x of p.nonChiffrees) {
    assert.ok(x.mesure && (x.modele || x.raison), JSON.stringify(x));
    assert.ok(!chiffrees.has(x.mesure), x.mesure);
  }
  assert.equal(new Set(p.nonChiffrees.map((x) => x.mesure)).size, p.nonChiffrees.length);
  // Même simulation qu'en 2024, sur un seul programme.
  const s = mc.simuler({ LFI: p }).LFI;
  assert.ok(s.p10 <= s.mediane && s.mediane <= s.p90);
  assert.equal(mc.simuler({ LFI: p }).comparaison, undefined);
});

// Les valeurs saisies avant la série générée (Insee 3.301, 2024) : aucun chiffre publié ne bouge.
const COFOG_2024_SAISI = {
  total: 1671.794, subventions: 57.67,
  fonctions: { "01": 181.103, "02": 54.199, "03": 52.113, "04": 166.073, "05": 30.285, "06": 42.129, "07": 261.156, "08": 43.068, "09": 148.64, "10": 693.029 },
  groupes: {
    "01.1": 42.818, "01.2": 4.881, "01.3": 53.78, "01.4": 19.881, "01.5": 0.006, "01.6": 0.867, "01.7": 58.87, "01.8": 0,
    "02.1": 47.702, "02.2": 0.229, "02.3": 2.007, "02.4": 1.682, "02.5": 2.58,
    "03.1": 28.896, "03.2": 7.937, "03.3": 8.295, "03.4": 5.12, "03.5": 0, "03.6": 1.865,
    "04.1": 45.257, "04.2": 6.199, "04.3": 15.461, "04.4": 1.625, "04.5": 60.689, "04.6": 1.621, "04.7": 11.183, "04.8": 21.429, "04.9": 2.609,
    "05.1": 15.862, "05.2": 5.2, "05.3": 4.269, "05.4": 1.678, "05.5": 1.76, "05.6": 1.516,
    "06.1": 8.415, "06.2": 27.23, "06.3": 2.848, "06.4": 1.819, "06.5": 0, "06.6": 1.817,
    "07.1": 43.715, "07.2": 91.789, "07.3": 109.338, "07.4": 7.958, "07.5": 6.708, "07.6": 1.648,
    "08.1": 15.569, "08.2": 18.963, "08.3": 7.56, "08.4": 0.744, "08.5": 0, "08.6": 0.232,
    "09.1": 42.176, "09.2": 63.779, "09.3": 1.156, "09.4": 12.308, "09.5": 8.622, "09.6": 20.023, "09.7": 0, "09.8": 0.575,
    "10.1": 83.899, "10.2": 391.954, "10.3": 40.608, "10.4": 66.711, "10.5": 48.521, "10.6": 21.147, "10.7": 36.461, "10.8": 0, "10.9": 3.728,
  },
};

test("série COFOG : 2024 égale chaque valeur saisie avant elle, 30 années de 1995 à 2024", async () => {
  const { COFOG } = await import("../data/cofog-series.js");
  assert.deepEqual(Object.keys(COFOG.annees).map(Number), Array.from({ length: 30 }, (_, i) => 1995 + i));
  const { annee, ...c } = COFOG_2024;
  assert.equal(annee, 2024);
  assert.deepEqual(c, COFOG_2024_SAISI);
  for (const a of Object.values(COFOG.annees)) {
    assert.equal(Object.keys(a.groupes).length, 69, String(a.annee));
    // 69 groupes arrondis au million par l'Insee : l'écart à son total reste sous 69 × 0,0005 Md€.
    proche(Object.values(a.groupes).reduce((s, x) => s + x, 0), a.total, 0.0345);
  }
});

test("série COFOG : chaque année, les thèmes font 1 000 € ; Vieillesse et survivants de 1995 à 2024", async () => {
  const b = await import("../models/budget.js");
  const { COFOG } = await import("../data/cofog-series.js");
  for (const c of Object.values(COFOG.annees)) proche(b.themes(c).reduce((s, x) => s + x.euros, 0), 1000, 1e-9);
  const s = Object.fromEntries(b.themeParAn("Vieillesse et survivants").map((x) => [x.annee, x.euros]));
  assert.equal(Object.keys(s).length, 30);
  proche(s[1995], 226.0, 0.05);
  proche(s[2019], 267.6, 0.05);
  proche(s[2020], 257.3, 0.05);
  proche(s[2024], 258.74, 0.01);
  proche(s[2024], b.themes().find((t) => t.nom === "Vieillesse et survivants").euros, 1e-12);
  assert.throws(() => b.themeParAn("Retraites"));
});

test("vieillesse : pensions DREES 395,3 Md€, 236,4 € ; le reste n'est pas appelé contenu de 10.2 et 10.3", async () => {
  const b = await import("../models/budget.js");
  const v = b.vieillesse();
  proche(v.md, 432.562, 1e-9);
  proche(v.pensions.euros, 236.45, 0.01);
  proche(v.reste.md, 37.262, 1e-9);
  proche(v.reste.euros, v.euros - v.pensions.euros, 1e-9);
  assert.deepEqual(v.horsPensions.map((x) => x.md), [4.9, 11.3]);
  assert.ok(v.horsPensions.reduce((s, x) => s + x.md, 0) < v.reste.md);
});

test("cases de 10 € : la grille fait 100 au plus fort reste", async () => {
  const b = await import("../models/budget.js");
  const v = b.vieillesse();
  assert.deepEqual(b.casesGaufre([v.euros, 1000 - v.euros]), [26, 74]);
  assert.deepEqual(b.casesGaufre([333.4, 333.3, 333.3]), [34, 33, 33]);
  assert.deepEqual(b.casesGaufre([5, 995]), [1, 99]);
});
