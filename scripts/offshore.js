// Télécharge la richesse financière offshore des ménages français (EU Tax Observatory, Atlas of the
// Offshore World) et le PIB de la France en dollars courants (Banque mondiale), puis écrit
// data/offshore-series.js. node scripts/offshore.js
// Le site et les tests ne lisent que le module écrit : relancer ce script change les chiffres publiés.

import { writeFileSync } from "node:fs";

const ATLAS = "https://atlas-offshore-world.pages.dev/data/country_data.json";
const BANQUE_MONDIALE = "https://api.worldbank.org/v2/country/FRA/indicator/NY.GDP.MKTP.CD?format=json&date=2001:2023&per_page=100";

async function get(url) {
  for (let essai = 1; ; essai++) {
    const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (r.ok) return r.json();
    if (essai === 3) throw new Error(`${url} : HTTP ${r.status}`);
    await new Promise((ok) => setTimeout(ok, 2000 * essai));
  }
}

const atlas = await get(ATLAS);
const [meta, pib] = await get(BANQUE_MONDIALE);
const pibParAn = Object.fromEntries(pib.filter((x) => x.value != null).map((x) => [x.date, x.value / 1e9]));

const annees = Object.keys(atlas).sort();
const france = Object.fromEntries(annees.map((a) => {
  const f = atlas[a].find((x) => x.iso3 === "FRA");
  if (!pibParAn[a]) throw new Error(`PIB ${a} absent de la Banque mondiale`);
  return [a, { total: f.total, pctPib: f.pct_gdp, suisse: f.swiss, europe: f.europe, ameriques: f.americ, asie: f.asian, pib: Math.round(pibParAn[a] * 100) / 100 }];
}));

const sortie = {
  telecharge: new Date().toISOString().slice(0, 10),
  atlas: ATLAS,
  banqueMondiale: { url: BANQUE_MONDIALE, miseAJour: meta.lastupdated },
  france,
};
writeFileSync(new URL("../data/offshore-series.js", import.meta.url), `// Généré par scripts/offshore.js. Ne pas éditer à la main.\n// total, centres : richesse financière offshore des ménages résidents, milliards de dollars courants ; pctPib : % du PIB publié par l'Atlas ; pib : PIB de la France, milliards de dollars courants (Banque mondiale, NY.GDP.MKTP.CD).\nexport const OFFSHORE = ${JSON.stringify(sortie, null, 1)};\n`);
