// Écrit data/derive-resultats.js : les résultats de models/derive.js, pour le site et le navigateur,
// qui ne relancent pas les 10 000 tirages. test/derive.test.js vérifie que le fichier livré est
// celui que produit le modèle. Depuis modeles/ : node derive/resultats.mjs
import { writeFileSync } from "node:fs";
import * as d from "../models/derive.js";
import { DERIVE } from "../data/derive.js";

export const NOMS = {
  AUT: "Autriche", BEL: "Belgique", CHE: "Suisse", DEU: "Allemagne", DNK: "Danemark", FIN: "Finlande", FRA: "France",
  GBR: "Royaume-Uni", IRL: "Irlande", ISL: "Islande", ITA: "Italie", LUX: "Luxembourg", NLD: "Pays-Bas", NOR: "Norvège",
  SWE: "Suède", ESP: "Espagne", GRC: "Grèce", PRT: "Portugal",
};

const sansResidus = ({ residus, ...r }) => r;

// Médiane, année par année, des médianes des autres pays (interpolées entre leurs élections).
function autresParAnnee(autres) {
  const series = autres.map((c) => d.serie(c));
  const out = [];
  for (let a = 1946; a <= 2024; a++) {
    const v = series.map((s) => {
      if (a < s[0].annee || a > s.at(-1).annee) return null;
      const j = s.findIndex((e) => e.annee >= a);
      if (j === 0) return s[0].mediane;
      const w = (a - s[j - 1].annee) / (s[j].annee - s[j - 1].annee);
      return s[j - 1].mediane + w * (s[j].mediane - s[j - 1].mediane);
    }).filter((x) => x != null).sort((x, y) => x - y);
    if (v.length >= autres.length / 2) out.push({ annee: a, mediane: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length / 4)], p75: v[Math.floor((3 * v.length) / 4)], n: v.length });
  }
  return out;
}

export function resultats() {
  const { longue, recente } = d.HYPOTHESES.fenetres;
  const pays = {};
  for (const c of d.pays()) {
    const recentSeul = DERIVE.pays2000.includes(c);
    pays[c] = {
      nom: NOMS[c],
      serie: d.serie(c, recentSeul ? recente : longue),
      pentes: {
        ...(recentSeul ? {} : { longue: sansResidus(d.pente(c, longue)) }),
        recente: sansResidus(d.pente(c, recente)),
      },
      decennies: recentSeul ? [] : d.decennies(c),
    };
  }
  const loiM = d.loiFixedB("moyenne"), loiT = d.loiFixedB("tendance");
  const q = (l) => Object.fromEntries([0.9, 0.95, 0.975, 0.99].map((p) => [p, d.quantile(l, p)]));
  return {
    hypotheses: d.HYPOTHESES,
    sigma: DERIVE.sigma,
    pays,
    autres: autresParAnnee(DERIVE.pays.filter((c) => c !== "FRA")),
    boucle: d.boucle(),
    contagion: d.contagion(),
    fixedB: { moyenne: q(loiM), tendance: q(loiT) },
    tauxMax: d.tauxMax(),
    margeMC: d.margeMC(),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  writeFileSync(new URL("../data/derive-resultats.js", import.meta.url),
    `// Généré par derive/resultats.mjs depuis models/derive.js. Ne pas éditer à la main.\nexport const RESULTATS = ${JSON.stringify(resultats())};\n`);
  console.log("data/derive-resultats.js écrit");
}
