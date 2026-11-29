import { test } from "node:test";
import assert from "node:assert/strict";
import { DERIVE } from "../data/derive.js";
import * as d from "../models/derive.js";
import { rng } from "../models/montecarlo.js";
import { COW } from "../data/derive-cow.js";
import { KV_TABLE_I } from "../data/derive-sources.js";

const proche = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b} (± ${tol})`);

test("dérive : médiane de Kim-Fording sur un cas calculé à la main", () => {
  // Intervalles [0,5 ; 3,5], [3,5 ; 6,5], [6,5 ; 9,5] ; 40 % sous le deuxième : 3,5 + (10/30)·3.
  proche(d.mediane([{ pos: 2, part: 40 }, { pos: 5, part: 30 }, { pos: 8, part: 30 }]), 4.5, 1e-12);
  // Parts renormalisées, partis sans position écartés.
  proche(d.mediane([{ pos: 2, part: 20 }, { pos: 5, part: 15 }, { pos: 8, part: 15 }, { pos: null, part: 50 }]), 4.5, 1e-12);
});

test("dérive : R3, parts ParlGov de la France égales au premier tour officiel (Intérieur 2017, 2022)", () => {
  // Ministère de l'Intérieur, résultats définitifs du 1er tour, France entière, % des exprimés :
  // 2017 Leg_2017_Resultats_T1_c.xlsx ; 2022 resultats-par-niveau-fe-t1-france-entiere.txt.
  const officiel = {
    "2017-06-18": { "REM|R": 28.21, "UMP|LR": 15.77, FN: 13.2, FI: 11.03, PS: 7.44, V: 4.3, "UDF|MD": 4.12, UDI: 3.03, "d-droite": 2.76, PCF: 2.72, "d-gauche": 1.6, "DLR|DLF": 1.17, PRG: 0.47 },
    "2022-06-19": { "REM|R": 25.75, FI: 25.66, FN: 18.68, "UMP|LR": 10.42, "R!": 4.24, "d-gauche": 3.14, PE: 2.67, "d-droite": 2.33, "d-centre": 1.25, UDI: 0.87 },
  };
  for (const [date, parts] of Object.entries(officiel)) {
    const e = DERIVE.series.FRA.find((x) => x.date === date);
    for (const [nom, v] of Object.entries(parts)) proche(e.partis.find((p) => p.nom === nom).part, v, 0.1);
  }
});

test("dérive : le changement d'échelle Huber-Inglehart reproduit la moyenne ParlGov (drift-r3)", () => {
  assert.ok(DERIVE.controleRescale.length > 50);
  for (const [, nous, parlgov] of DERIVE.controleRescale) proche(nous, parlgov, 1e-3);
});

test("dérive : écarts types de position épinglés (drift-r3)", () => {
  proche(DERIVE.sigma.src, 0.655, 0.001);
  proche(DERIVE.sigma.fam, 1.233, 0.001);
  assert.ok(DERIVE.sigma.fam > DERIVE.sigma.src);
});

test("dérive : chaque coalition pondérée est entre ses membres et égale à leur moyenne pondérée", () => {
  let n = 0;
  for (const serie of Object.values(DERIVE.series))
    for (const e of serie)
      for (const c of e.coalitions) {
        const w = Object.entries(c.poids).filter(([, v]) => v > 0);
        if (!w.length) continue;
        const pos = w.map(([id]) => c.membresPos[id]);
        assert.ok(c.pos >= Math.min(...pos) - 1e-9 && c.pos <= Math.max(...pos) + 1e-9, `${c.porteur} ${e.date}`);
        const tot = w.reduce((s, [, v]) => s + v, 0);
        proche(c.pos, w.reduce((s, [id, v]) => s + c.membresPos[id] * v, 0) / tot, 1e-9);
        n++;
      }
  assert.ok(n > 10);
  const fra24 = DERIVE.series.FRA.at(-1);
  const ug = fra24.coalitions.find((c) => c.porteur === "UG");
  assert.deepEqual(Object.keys(ug.poids).sort(), ["1539", "2644", "686", "873"]);
  // UXD : candidats LR alliés au RN, à la position LR (ParlGov 658).
  assert.equal(fra24.coalitions.find((c) => c.porteur === "UXD").pos, fra24.coalitions.find((c) => c.porteur === "UXD").membresPos["658"]);
});

test("dérive : Bartlett à M = n par sommes partielles égal au calcul direct", () => {
  const z = d.normale(rng(3));
  for (const n of [5, 17, 40]) {
    const x = Array.from({ length: n }, (_, i) => i * 3.7), y = x.map(() => z());
    proche(d.penteHACPartielles(x, y), d.penteHAC(x, y).t, 1e-9);
  }
});

test("dérive : R6, la loi fixed-b simulée reproduit Kiefer-Vogelsang, table I", () => {
  const loi = d.loiFixedB("moyenne");
  for (const p of [0.9, 0.95, 0.975]) proche(d.quantile(loi, p), KV_TABLE_I.quantiles[p], 0.03);
  // La loi de la pente (Bunzel-Vogelsang 2005, théorème 1, F(r) = (1, r)) a des queues plus lourdes.
  assert.ok(d.quantile(d.loiFixedB("tendance"), 0.9) > d.quantile(loi, 0.9));
});

test("dérive : la règle est symétrique entre droite et gauche", () => {
  const z = d.normale(rng(5));
  const x = Array.from({ length: 20 }, (_, i) => i);
  const y = x.map((v) => 5 + 0.05 * v + 0.3 * z());
  const loi = d.loiFixedB();
  const p = d.repartition(loi, d.penteHAC(x, y).t);
  const q = d.repartition(loi, d.penteHAC(x, y.map((v) => 10 - v)).t);
  proche(p + q, 1, 2 / loi.length + 1e-3);
});

test("dérive : le seuil du contrôle de taille est 10 %, sans marge (drift-r2)", () => {
  assert.equal(d.tauxMax(), 0.1);
});

test("dérive : contrôle de taille, environ 10 % par côté sous le nul à n grand", () => {
  const t = d.tauxFaux(200, 0, { series: 2000 });
  proche(t.droite, 0.1, 0.03);
  proche(t.gauche, 0.1, 0.03);
});

test("dérive : France, verdict et chiffres épinglés", () => {
  const p = d.pente("FRA", "1945-01-01");
  assert.equal(p.n, 22);
  assert.ok(["droite", "gauche", "aucune", "non concluant"].includes(p.verdict));
  proche(p.pDroite + p.pGauche, 1, 1e-12);
  assert.ok(p.intervalle[0] <= p.parDecennie && p.parDecennie <= p.intervalle[1]);
  assert.equal(d.serie("FRA").at(-1).date, "2024-06-30");
});

test("dérive : R1, médiane égale à manifestoR median_voter_single (McDonald) sur les élections françaises", () => {
  // Sortie de derive/r1.sh : manifestoR 1.6.1, R 4.4.1, dplyr 1.1.4, adjusted = TRUE, échelle 0 à 10.
  const r = `1945-10-21,3.6040452882
1946-06-02,5.8123534783
1946-11-10,5.8987302419
1951-06-17,7.1690132500
1956-01-02,5.2030241682
1958-11-30,7.5418000000
1962-11-25,7.4968945652
1967-03-12,5.3632726950
1968-06-30,6.1538919048
1973-03-11,5.3539771930
1978-03-19,3.2689263158
1981-06-21,3.5574345833
1986-03-16,6.0006119681
1988-06-12,5.1596861702
1993-03-28,5.8816694241
1997-06-01,5.3569484891
2002-06-16,7.4601664865
2007-06-17,6.7287695795
2012-06-17,5.2174350000
2017-06-18,5.7609680787
2022-06-19,5.8230555556
2024-06-30,6.3943503215`.split("\n").map((l) => l.split(","));
  const s = d.serie("FRA");
  assert.equal(s.length, r.length);
  r.forEach(([date, kf], i) => { assert.equal(s[i].date, date); proche(s[i].mediane, Number(kf), 1e-9); });
});

test("dérive : R4, sens publiés par Caughey, O'Grady et Warshaw (2019) reproduits depuis leurs tirages", () => {
  const eu = (k) => Object.entries(COW.domaines[k].europe).sort().map(([b, v]) => [b, v.moyenne]);
  const val = (k, b) => COW.domaines[k].europe[b].moyenne;
  for (const k of Object.keys(COW.domaines)) assert.equal(COW.domaines[k].pays, 27);
  // « the European public has become more economically conservative in absolute terms since the 1980s » (p. 2)
  assert.ok(val("econ", "2015-2016") > val("econ", "1981-1982") + 0.5);
  // « mass economic conservatism plateaued ... During and immediately after the 2008-09 economic crisis, all groups
  // shifted sharply leftward ... reverted to its precrisis levels by ... 2016 » (p. 13)
  proche(val("econ", "1991-1992"), val("econ", "2007-2008"), 0.15);
  assert.ok(val("econ", "2011-2012") < val("econ", "2007-2008") - 0.3);
  proche(val("econ", "2015-2016"), val("econ", "2007-2008"), 0.1);
  // « economic mood has trended in a liberal direction since the mid-1990s » (p. 13)
  assert.ok(val("humeur", "2015-2016") < val("humeur", "1995-1996") - 0.4);
  // « somewhat less conservative on immigration and much less so on social issues » (p. 2)
  const baisseSoc = val("social", "1981-1982") - val("social", "2015-2016");
  const baisseImm = val("immigration", "1989-1990") - val("immigration", "2015-2016");
  assert.ok(baisseImm > 0 && baisseSoc > 2 * baisseImm);
  assert.equal(eu("econ").length, 18);
});

test("dérive : data/derive-resultats.js est celui que produit le modèle (France, test de boucle)", async () => {
  const { RESULTATS } = await import("../data/derive-resultats.js");
  const { residus, ...p } = d.pente("FRA", d.HYPOTHESES.fenetres.longue);
  assert.deepEqual(RESULTATS.pays.FRA.pentes.longue, JSON.parse(JSON.stringify(p)));
  assert.deepEqual(RESULTATS.pays.FRA.serie, JSON.parse(JSON.stringify(d.serie("FRA"))));
  assert.deepEqual(RESULTATS.pays.FRA.decennies, JSON.parse(JSON.stringify(d.decennies("FRA"))));
  assert.equal(RESULTATS.boucle.verdict, d.boucle().verdict);
});

test("dérive : aucune fenêtre publiée n'est décidée par le bruit Monte-Carlo", async () => {
  const { RESULTATS } = await import("../data/derive-resultats.js");
  for (const p of Object.values(RESULTATS.pays)) for (const q of Object.values(p.pentes)) assert.equal(q.auBord, false, `${q.code} ${q.depuis}`);
});
