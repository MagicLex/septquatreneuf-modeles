// Télécharge les séries trimestrielles du VAR de la dette (models/dette.js) et écrit data/dette-series.js.
// node scripts/series-dette.js
// Le site et les tests ne lisent que le module écrit : relancer ce script change les chiffres publiés.

import { writeFileSync } from "node:fs";

const INSEE = (idbank) => `https://bdm.insee.fr/series/sdmx/data/SERIES_BDM/${idbank}`;
const ECB = (key) => `https://data-api.ecb.europa.eu/service/data/${key}?format=csvdata&detail=dataonly`;
const OECD = (key) => `https://sdmx.oecd.org/public/rest/data/${key}?format=csvfile`;

export const SERIES = {
  solde: {
    titre: "Insee, comptes trimestriels base 2020, capacité (+) ou besoin (-) de financement des administrations publiques, valeur, CVS-CJO, M€",
    idbank: "011794759",
  },
  interetsVerses: {
    titre: "Insee, comptes trimestriels base 2020, intérêts versés par les administrations publiques (D41), valeur, CVS, M€",
    idbank: "011794584",
  },
  pib: {
    titre: "Insee, comptes trimestriels base 2020, produit intérieur brut total, valeur aux prix courants, CVS-CJO, M€",
    idbank: "011794859",
  },
  taux10: {
    titre: "BCE, statistiques de convergence, rendement des emprunts d'État à 10 ans, France (IRS.M.FR.L.L40.CI.0000.EUR.N.Z, fourni par la Banque de France), % par an, moyenne mensuelle",
    ecb: "IRS/M.FR.L.L40.CI.0000.EUR.N.Z",
  },
  taux3m: {
    titre: "OCDE, Main Economic Indicators, taux à court terme, France (IR3TIB : Pibor 3 mois, puis Euribor 3 mois), % par an, moyenne mensuelle",
    oecd: "OECD.SDD.STES,DSD_STES@DF_FINMARK,4.0/FRA.M.IR3TIB.PA.....",
  },
};

// L'API de l'OCDE répond parfois 500 puis 200 à la même requête : trois essais, 5 s d'écart.
async function get(url) {
  for (let essai = 1; ; essai++) {
    const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (r.ok) return r.text();
    if (essai === 3) throw new Error(`${url} : ${r.status}`);
    await new Promise((ok) => setTimeout(ok, 5000));
  }
}

async function insee(idbank) {
  const xml = await get(INSEE(idbank));
  const obs = [...xml.matchAll(/<Obs [^>]*TIME_PERIOD="(\d{4})-Q(\d)"[^>]*OBS_VALUE="([^"]+)"/g)].map((m) => [`${m[1]}T${m[2]}`, Number(m[3])]);
  return obs.sort((a, b) => a[0].localeCompare(b[0]));
}

// Moyenne trimestrielle de valeurs mensuelles ; un trimestre incomplet est laissé de côté.
function trimestres(mois) {
  const q = {};
  for (const [p, v] of mois) {
    const [a, m] = p.split("-").map(Number);
    (q[`${a}T${Math.ceil(m / 3)}`] ??= []).push(v);
  }
  return Object.entries(q).filter(([, v]) => v.length === 3).map(([k, v]) => [k, v.reduce((s, x) => s + x, 0) / 3]).sort((a, b) => a[0].localeCompare(b[0]));
}

function csv(texte, colPeriode, colValeur) {
  const [tete, ...lignes] = texte.trim().split(/\r?\n/).map((l) => l.split(","));
  const p = tete.indexOf(colPeriode), v = tete.indexOf(colValeur);
  if (p < 0 || v < 0) throw new Error(`colonnes ${colPeriode} ou ${colValeur} absentes : ${tete.join(",")}`);
  return lignes.filter((l) => l[v] !== "").map((l) => [l[p], Number(l[v])]);
}

const sortie = { telecharge: new Date().toISOString().slice(0, 10), series: {} };
for (const [k, s] of Object.entries(SERIES)) {
  const url = s.idbank ? INSEE(s.idbank) : s.ecb ? ECB(s.ecb) : OECD(s.oecd);
  const obs = s.idbank ? await insee(s.idbank) : trimestres(csv(await get(url), "TIME_PERIOD", "OBS_VALUE"));
  sortie.series[k] = { titre: s.titre, url, obs };
  console.log(k, obs.length, obs[0][0], obs.at(-1)[0]);
}
writeFileSync(new URL("../data/dette-series.js", import.meta.url), `// Généré par scripts/series-dette.js. Ne pas éditer à la main.\nexport const SERIES = ${JSON.stringify(sortie)};\n`);
